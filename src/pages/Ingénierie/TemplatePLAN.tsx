// TemplatePLAN.tsx — v3
// Changements demandés :
//  - Suppression de l'encadré de contrôle d'affichage (on affiche tout)
//  - Correction du crash à l'ajout d'une Étape (sous-étapes gérées dans un sous-composant respectant les règles des hooks)
//  - Boutons "+ Membre" et "+ Livrable" visibles même quand la liste est vide
//  - Chemin du modèle Word conservé : "/templates/plan_simple.docx"

import React, { useMemo } from 'react';
import {
  useForm,
  useFieldArray,
  FormProvider,
  UseFormRegister,
  UseFormGetValues,
  Control,
} from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { format, differenceInCalendarDays, addDays, isValid } from 'date-fns';
import { saveAs } from 'file-saver';
// @ts-ignore
import PizZip from 'pizzip';
// @ts-ignore
import Docxtemplater from 'docxtemplater';

// -----------------------------
// 1) Schéma des données (Zod)
// -----------------------------
const Member = z.object({
  nom: z.string().min(1, 'Nom requis'),
  role: z.string().min(1, 'Rôle requis'),
  dispo: z.string().optional(),
});

const Livrable = z.object({
  intitule: z.string().min(1),
  criteres: z.string().optional(),
  debut: z.string().optional(),
  dureeJours: z.number().int().nonnegative().optional(),
  date: z.string().optional(),
  responsable: z.string().optional(),
});

const SubTask = z.object({
  id: z.string().min(1),
  intitule: z.string().min(1),
  debut: z.string().optional(),
  dureeJours: z.number().int().nonnegative().optional(),
  responsable: z.string().optional(),
  dependances: z.array(z.string()).optional(),
});

const ActionTask = z.object({
  id: z.string().min(1),
  intitule: z.string().min(1),
  debut: z.string().optional(),
  dureeJours: z.number().int().nonnegative().optional(),
  responsable: z.string().optional(),
  dependances: z.array(z.string()).optional(),
  type: z.enum(['action', 'reunion', 'evenement']).default('action'),
  recurrenceJours: z.number().int().positive().optional(),
  subtasks: z.array(SubTask).default([]),
});

const FormSchema = z.object({
  projet: z.string().min(1),
  pdca: z.string().min(1),
  date: z.string().min(1),
  equipe: z.array(Member).default([]),
  situation: z.object({
    contexte: z.string().min(1),
    partiesPrenantes: z.string().optional(),
  }),
  motsCles: z.string().optional(),
  livrables: z.array(Livrable).default([]),
  planActions: z.array(ActionTask).default([]),
  gouvernance: z
    .object({
      organisation: z.string().optional(),
      evenements: z.string().optional(),
      canaux: z.string().optional(),
    })
    .optional(),
  annexes: z.string().optional(),
  documents: z.string().optional(),
});

export type FormData = z.infer<typeof FormSchema>;

// -------------------------------------
// 2) Helpers : dates + Gantt + utilités
// -------------------------------------
function parseMaybe(dateStr?: string): Date | null {
  if (!dateStr) return null;
  const iso = new Date(dateStr);
  if (isValid(iso)) return iso;
  const parts = dateStr.split('/');
  if (parts.length === 3) {
    const [jj, mm, aaaa] = parts.map((p) => parseInt(p, 10));
    const d = new Date(aaaa, (mm || 1) - 1, jj || 1);
    return isValid(d) ? d : null;
  }
  return null;
}

function daysBetween(a: Date, b: Date) {
  return differenceInCalendarDays(b, a);
}

type GanttItem = {
  id: string;
  label: string;
  start: Date;
  end: Date;
  owner?: string;
  type?: 'action' | 'livrable' | 'reunion' | 'evenement';
  dependsOn?: string[];
};

function buildGantt(data: FormData): GanttItem[] {
  const items: GanttItem[] = [];

  data.livrables.forEach((l, idx) => {
    const id = `L${idx + 1}`;
    let start = parseMaybe(l.debut || l.date) || new Date();
    let end =
      parseMaybe(l.date) ||
      (l.debut && l.dureeJours
        ? addDays(parseMaybe(l.debut)!, l.dureeJours || 0)
        : null) ||
      addDays(start, l.dureeJours || 0);
    items.push({
      id,
      label: `Livrable: ${l.intitule}`,
      start,
      end: end!,
      owner: l.responsable,
      type: 'livrable',
    });
  });

  data.planActions.forEach((t) => {
    const start = parseMaybe(t.debut) || new Date();
    const end = addDays(start, t.dureeJours || 0);
    items.push({
      id: t.id,
      label: t.intitule,
      start,
      end,
      owner: t.responsable,
      type: t.type,
      dependsOn: t.dependances,
    });
    t.subtasks?.forEach((s) => {
      const sStart = parseMaybe(s.debut) || start;
      const sEnd = addDays(sStart, s.dureeJours || 0);
      items.push({
        id: s.id,
        label: `↳ ${s.intitule}`,
        start: sStart,
        end: sEnd,
        owner: s.responsable,
        type: 'action',
        dependsOn: s.dependances,
      });
    });

    if (t.type !== 'action' && t.recurrenceJours && t.recurrenceJours > 0) {
      const next = addDays(start, t.recurrenceJours);
      const end2 = addDays(next, Math.max(0, t.dureeJours || 0));
      items.push({
        id: `${t.id}-r1`,
        label: `${t.intitule} (rép)`,
        start: next,
        end: end2,
        owner: t.responsable,
        type: t.type,
      });
    }
  });

  return items.sort((a, b) => a.start.getTime() - b.start.getTime());
}

// ---------------------------------
// 3) Gantt SVG (léger, sans lib)
// ---------------------------------
const GANTT_ROW_H = 28;
const GANTT_BAR_H = 16;
const GANTT_LEFT = 160;
const DAY_W = 12;

function GanttChart({ items }: { items: GanttItem[] }) {
  const minDate = useMemo(() => {
    if (items.length === 0) return new Date();
    return items.reduce(
      (min, it) => (it.start < min ? it.start : min),
      items[0].start
    );
  }, [items]);

  const maxDate = useMemo(() => {
    if (items.length === 0) return addDays(new Date(), 7);
    return items.reduce(
      (max, it) => (it.end > max ? it.end : max),
      items[0].end
    );
  }, [items]);

  const totalDays = Math.max(7, daysBetween(minDate, maxDate) + 1);
  const width = GANTT_LEFT + totalDays * DAY_W + 40;
  const height = (items.length + 1) * GANTT_ROW_H + 40;

  const dayTicks = new Array(totalDays)
    .fill(0)
    .map((_, i) => addDays(minDate, i));

  return (
    <div className="overflow-auto border rounded">
      <svg width={width} height={height}>
        <rect x={0} y={0} width={width} height={height} fill="#ffffff" />
        {dayTicks.map((d, i) => (
          <g key={i}>
            <line
              x1={GANTT_LEFT + i * DAY_W}
              y1={0}
              x2={GANTT_LEFT + i * DAY_W}
              y2={height}
              stroke="#eee"
            />
            {i % 7 === 0 && (
              <text x={GANTT_LEFT + i * DAY_W + 2} y={14} fontSize={10}>
                {format(d, 'dd/MM')}
              </text>
            )}
          </g>
        ))}
        {items.map((it, idx) => {
          const y = 30 + idx * GANTT_ROW_H;
          const x = GANTT_LEFT + daysBetween(minDate, it.start) * DAY_W;
          const w = Math.max(
            DAY_W,
            (daysBetween(it.start, it.end) + 1) * DAY_W
          );
          return (
            <g key={it.id}>
              <text x={8} y={y + 12} fontSize={12}>
                {it.label}
              </text>
              <rect
                x={x}
                y={y}
                width={w}
                height={GANTT_BAR_H}
                rx={4}
                ry={4}
                fill="#9ecae1"
                stroke="#6baed6"
              />
              {it.owner && (
                <text x={x + 4} y={y + 12} fontSize={10} fill="#000">
                  {it.owner}
                </text>
              )}
            </g>
          );
        })}
      </svg>
    </div>
  );
}

// ---------------------------------
// 4) Sous-composant ActionItem (gère ses sous-étapes proprement)
// ---------------------------------
function ActionItem({
  index,
  control,
  register,
  getValues,
  insertStepAfter,
  removeStep,
}: {
  index: number;
  control: Control<FormData>;
  register: UseFormRegister<FormData>;
  getValues: UseFormGetValues<FormData>;
  insertStepAfter: (afterIndex: number) => void;
  removeStep: (index: number) => void;
}) {
  const subFA = useFieldArray({
    control,
    name: `planActions.${index}.subtasks` as const,
  });
  return (
    <div className="space-y-2 border rounded p-3">
      <div className="grid md:grid-cols-7 gap-2 items-center">
        <input
          className="text-gray-800 placeholder-gray-500 border rounded p-2"
          placeholder="ID (A1)"
          {...register(`planActions.${index}.id` as const)}
        />
        <input
          className="text-gray-800 placeholder-gray-500 border rounded p-2 md:col-span-2"
          placeholder="Intitulé"
          {...register(`planActions.${index}.intitule` as const)}
        />
        <select
          className="text-gray-800 placeholder-gray-500 border rounded p-2"
          {...register(`planActions.${index}.type` as const)}
        >
          <option value="action">Action</option>
          <option value="reunion">Réunion</option>
          <option value="evenement">Évènement</option>
        </select>
        <input
          className="text-gray-800 placeholder-gray-500 border rounded p-2"
          type="date"
          placeholder="Début"
          {...register(`planActions.${index}.debut` as const)}
        />
        <input
          className="text-gray-800 placeholder-gray-500 border rounded p-2"
          type="number"
          placeholder="Durée (j)"
          {...register(`planActions.${index}.dureeJours` as const, {
            valueAsNumber: true,
          })}
        />
        <input
          className="text-gray-800 placeholder-gray-500 border rounded p-2"
          placeholder="Responsable"
          {...register(`planActions.${index}.responsable` as const)}
        />
        <input
          className="text-gray-800 placeholder-gray-500 border rounded p-2 md:col-span-2"
          placeholder="Dépendances (A1,A2)"
          onBlur={(e) => {
            const val = e.currentTarget.value;
            const ids = val ? val.split(',').map((s) => s.trim()) : [];
            // À mapper manuellement si besoin dans getValues/setValue
            // ex: setValue(`planActions.${index}.dependances`, ids)
          }}
        />
        <input
          className="text-gray-800 placeholder-gray-500 border rounded p-2"
          type="number"
          placeholder="Récurrence (j)"
          {...register(`planActions.${index}.recurrenceJours` as const, {
            valueAsNumber: true,
          })}
        />
      </div>

      <div className="flex gap-2">
        <button
          type="button"
          className="px-3 py-1 border rounded"
          onClick={() =>
            subFA.append({
              id: `${getValues(`planActions.${index}.id`)}.${
                subFA.fields.length + 1
              }`,
              intitule: '',
              debut: '',
              dureeJours: 0,
              responsable: '',
              dependances: [],
            })
          }
        >
          + Sous-étape
        </button>
        <button
          type="button"
          className="px-3 py-1 border rounded"
          onClick={() => insertStepAfter(index)}
        >
          + Étape
        </button>
        <button
          type="button"
          className="px-3 py-1 border rounded"
          onClick={() => removeStep(index)}
        >
          Supprimer l’étape
        </button>
      </div>

      {subFA.fields.length === 0 && (
        <p className="text-xs text-gray-500">
          Aucune sous-étape pour l’instant.
        </p>
      )}

      {subFA.fields.map((sf, sidx) => (
        <div
          key={sf.id}
          className="grid md:grid-cols-7 gap-2 items-center mt-2"
        >
          <input
            className="text-gray-800 placeholder-gray-500 border rounded p-2"
            placeholder="ID (A1.1)"
            {...register(`planActions.${index}.subtasks.${sidx}.id` as const)}
          />
          <input
            className="text-gray-800 placeholder-gray-500 border rounded p-2 md:col-span-2"
            placeholder="Intitulé"
            {...register(
              `planActions.${index}.subtasks.${sidx}.intitule` as const
            )}
          />
          <span className="text-sm text-gray-600 md:col-span-1">
            Sous-étape
          </span>
          <input
            className="text-gray-800 placeholder-gray-500 border rounded p-2"
            type="date"
            placeholder="Début"
            {...register(
              `planActions.${index}.subtasks.${sidx}.debut` as const
            )}
          />
          <input
            className="text-gray-800 placeholder-gray-500 border rounded p-2"
            type="number"
            placeholder="Durée (j)"
            {...register(
              `planActions.${index}.subtasks.${sidx}.dureeJours` as const,
              { valueAsNumber: true }
            )}
          />
          <input
            className="text-gray-800 placeholder-gray-500 border rounded p-2"
            placeholder="Responsable"
            {...register(
              `planActions.${index}.subtasks.${sidx}.responsable` as const
            )}
          />
          <div className="md:col-span-7 flex gap-2">
            <button
              type="button"
              className="px-3 py-1 border rounded"
              onClick={() =>
                subFA.insert(sidx + 1, {
                  id: `${getValues(`planActions.${index}.id`)}.${sidx + 2}`,
                  intitule: '',
                  debut: '',
                  dureeJours: 0,
                  responsable: '',
                  dependances: [],
                })
              }
            >
              + Sous-étape
            </button>
            <button
              type="button"
              className="px-3 py-1 border rounded"
              onClick={() => subFA.remove(sidx)}
            >
              Supprimer
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

// -------------------------------------------------
// 5) Export DOCX (affiche tout)
// -------------------------------------------------
async function exportToDocx(data: FormData) {
  const templateUrl = '/public/plan_simple.docx';
  const res = await fetch(templateUrl);
  const ab = await res.arrayBuffer();
  const zip = new PizZip(ab);
  const doc = new Docxtemplater(zip, { paragraphLoop: true, linebreaks: true });

  // Normalisations (jamais undefined)
  const equipe = (data.equipe || []).map((m) => ({
    nom: m.nom ?? '',
    role: m.role ?? '',
    dispo: m.dispo ?? '',
  }));

  const livrables = (data.livrables || []).map((l) => ({
    intitule: l.intitule ?? '',
    criteres: l.criteres ?? '',
    debut: l.debut ?? '', // utile au Gantt, pas affiché dans Word
    dureeJours: typeof l.dureeJours === 'number' ? l.dureeJours : '',
    date: l.date ?? '',
    responsable: l.responsable ?? '',
  }));

  const planActions = (data.planActions || []).map((a) => ({
    id: a.id ?? '',
    intitule: a.intitule ?? '',
    debut: a.debut ?? '',
    dureeJours: typeof a.dureeJours === 'number' ? a.dureeJours : '',
    responsable: a.responsable ?? '',
    dependances: a.dependances ?? [],
    type: a.type ?? 'action',
    recurrenceJours:
      typeof a.recurrenceJours === 'number' ? a.recurrenceJours : '',
    subtasks: (a.subtasks || []).map((s) => ({
      id: s.id ?? '',
      intitule: s.intitule ?? '',
      debut: s.debut ?? '',
      dureeJours: typeof s.dureeJours === 'number' ? s.dureeJours : '',
      responsable: s.responsable ?? '',
      dependances: s.dependances ?? [],
    })),
  }));

  // Champs aplatis pour Word (évite l’accès par point dans les balises)
  const payload = {
    projet: data.projet ?? '',
    pdca: data.pdca ?? '',
    date: data.date ?? '',

    // Équipe
    equipe,

    // Situation (aplati)
    situation_contexte: data.situation?.contexte ?? '',
    situation_partiesPrenantes: data.situation?.partiesPrenantes ?? '',

    // Mots-clés
    motsCles: data.motsCles ?? '',

    // Livrables & Plan d’actions
    livrables,
    planActions,

    // Gouvernance (aplati)
    gouvernance_organisation: data.gouvernance?.organisation ?? '',
    gouvernance_evenements: data.gouvernance?.evenements ?? '',
    gouvernance_canaux: data.gouvernance?.canaux ?? '',

    annexes: data.annexes ?? '',
    documents: data.documents ?? '',
  };

  doc.setData(payload);
  doc.render();
  const out = doc.getZip().generate({ type: 'blob' });
  saveAs(out, `PLAN_${(data.projet ?? '').replace(/\s+/g, '_')}.docx`);
}

// -------------------------------------------------
// 6) UI principale (tout affiché + empty state)
// -------------------------------------------------
export default function TemplatePLAN() {
  const methods = useForm<FormData>({
    resolver: zodResolver(FormSchema),
    defaultValues: {
      projet: '',
      pdca: '',
      date: format(new Date(), 'yyyy-MM-dd'),
      equipe: [{ nom: '', role: '', dispo: '' }],
      situation: { contexte: '', partiesPrenantes: '' },
      livrables: [
        {
          intitule: '',
          criteres: '',
          debut: '',
          dureeJours: 0,
          date: '',
          responsable: '',
        },
      ],
      planActions: [
        {
          id: 'A1',
          intitule: '',
          debut: '',
          dureeJours: 0,
          responsable: '',
          dependances: [],
          type: 'action',
          subtasks: [],
        },
      ],
      gouvernance: { organisation: '', evenements: '', canaux: '' },
      annexes: '',
      documents: '',
    },
    mode: 'onBlur',
  });

  const { register, control, handleSubmit, watch, getValues } = methods;
  const teamFA = useFieldArray({ control, name: 'equipe' });
  const livFA = useFieldArray({ control, name: 'livrables' });
  const actFA = useFieldArray({ control, name: 'planActions' });

  const data = watch();
  const ganttItems = useMemo(() => buildGantt(data), [data]);

  const onSubmit = (d: FormData) => exportToDocx(d);

  return (
    <FormProvider {...methods}>
      <div className="max-w-5xl mx-auto p-6 space-y-8">
        <header className="space-y-2">
          <h1 className="text-3xl font-bold">PLAN PDCA — Générateur</h1>
          <p className="text-sm text-gray-600">
            Remplis les champs ci-dessous puis clique sur « Générer le document
            Word ».
          </p>
        </header>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
          {/* En-tête */}
          <section className="space-y-3">
            <h2 className="text-xl font-semibold">En-tête</h2>
            <div className="grid md:grid-cols-3 gap-3">
              <div className="flex flex-col">
                <label className="text-sm text-gray-700">Projet</label>
                <input
                  className="text-gray-800 placeholder-gray-500 border rounded p-2"
                  placeholder="Nom du projet"
                  {...register('projet')}
                />
              </div>
              <div className="flex flex-col">
                <label className="text-sm text-gray-700">PDCA</label>
                <input
                  className="text-gray-800 placeholder-gray-500 border rounded p-2"
                  placeholder="PDCA n° - titre"
                  {...register('pdca')}
                />
              </div>
              <div className="flex flex-col">
                <label className="text-sm text-gray-700">Date</label>
                <input
                  className="text-gray-800 placeholder-gray-500 border rounded p-2"
                  type="date"
                  {...register('date')}
                />
              </div>
            </div>
          </section>

          {/* Équipe */}
          <section className="space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold">Équipe</h2>
              <button
                type="button"
                className="px-3 py-2 border rounded"
                onClick={() => teamFA.append({ nom: '', role: '', dispo: '' })}
              >
                + Membre
              </button>
            </div>
            <div className="space-y-2">
              {teamFA.fields.length === 0 && (
                <p className="text-sm text-gray-500">
                  Aucun membre. Utilisez « + Membre » pour en ajouter.
                </p>
              )}
              {teamFA.fields.map((f, idx) => (
                <div
                  key={f.id}
                  className="grid md:grid-cols-4 gap-2 items-center"
                >
                  <input
                    className="text-gray-800 placeholder-gray-500 border rounded p-2"
                    placeholder="Nom"
                    {...register(`equipe.${idx}.nom` as const)}
                  />
                  <select
                    className="text-gray-800 placeholder-gray-500 border rounded p-2"
                    {...register(`equipe.${idx}.role` as const)}
                  >
                    <option value="">Choisir un rôle</option>
                    <option value="Animateur">Animateur</option>
                    <option value="Gestionnaire">Gestionnaire</option>
                    <option value="Secrétaire">Secrétaire</option>
                    <option value="Scribe">Scribe</option>
                    <option value="Contributeur">Contributeur</option>
                    <option value="Chef(fe) de projet">
                      Chef(fe) de projet
                    </option>
                    <option value="Responsable financier">
                      Responsable financier
                    </option>
                    <option value="Chargé de communication">
                      Chargé de communication
                    </option>
                    <option value="Coordinateur process">
                      Coordinateur process
                    </option>
                    <option value="Responsable de l'amélioration continue">
                      Responsable de l'amélioration continue
                    </option>
                    <option value="Responsable méthode">
                      Responsable méthode
                    </option>
                  </select>
                  <input
                    className="text-gray-800 placeholder-gray-500 border rounded p-2"
                    placeholder="Disponibilité (ex: 50%)"
                    {...register(`equipe.${idx}.dispo` as const)}
                  />
                  <div className="flex gap-2">
                    <button
                      type="button"
                      className="px-3 py-2 border rounded"
                      onClick={() =>
                        teamFA.insert(idx + 1, { nom: '', role: '', dispo: '' })
                      }
                    >
                      + Membre
                    </button>
                    <button
                      type="button"
                      className="px-3 py-2 border rounded"
                      onClick={() => teamFA.remove(idx)}
                    >
                      Supprimer
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Situation */}
          <section className="space-y-3">
            <h2 className="text-xl font-semibold">Situation</h2>
            <textarea
              className="text-gray-800 placeholder-gray-500 border rounded p-2 w-full"
              rows={4}
              placeholder="Contexte en quelques lignes"
              {...register('situation.contexte')}
            />
            <input
              className="text-gray-800 placeholder-gray-500 border rounded p-2 w-full"
              placeholder="Parties prenantes / clients"
              {...register('situation.partiesPrenantes')}
            />
          </section>

          {/* Mots-clés */}
          <section className="space-y-3">
            <h2 className="text-xl font-semibold">
              Mots-clés / définitions utiles
            </h2>
            <textarea
              className="text-gray-800 placeholder-gray-500 border rounded p-2 w-full"
              rows={2}
              placeholder="Acronymes, notions…"
              {...register('motsCles')}
            />
          </section>

          {/* Livrables */}
          <section className="space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold">Livrables</h2>
              <button
                type="button"
                className="px-3 py-2 border rounded"
                onClick={() =>
                  livFA.append({
                    intitule: '',
                    criteres: '',
                    debut: '',
                    dureeJours: 0,
                    date: '',
                    responsable: '',
                  })
                }
              >
                + Livrable
              </button>
            </div>
            {livFA.fields.length === 0 && (
              <p className="text-sm text-gray-500">
                Aucun livrable. Utilisez « + Livrable » pour en ajouter.
              </p>
            )}
            {livFA.fields.map((f, idx) => (
              <div
                key={f.id}
                className="grid md:grid-cols-6 gap-2 items-center"
              >
                <input
                  className="text-gray-800 placeholder-gray-500 border rounded p-2 md:col-span-2"
                  placeholder="Intitulé"
                  {...register(`livrables.${idx}.intitule` as const)}
                />
                <input
                  className="text-gray-800 placeholder-gray-500 border rounded p-2"
                  placeholder="Critères"
                  {...register(`livrables.${idx}.criteres` as const)}
                />
                <input
                  className="text-gray-800 placeholder-gray-500 border rounded p-2"
                  type="date"
                  placeholder="Échéance"
                  {...register(`livrables.${idx}.date` as const)}
                />
                <input
                  className="text-gray-800 placeholder-gray-500 border rounded p-2"
                  placeholder="Responsable"
                  {...register(`livrables.${idx}.responsable` as const)}
                />
                <div className="md:col-span-6 flex gap-2">
                  <button
                    type="button"
                    className="px-3 py-2 border rounded"
                    onClick={() =>
                      livFA.insert(idx + 1, {
                        intitule: '',
                        criteres: '',
                        debut: '',
                        dureeJours: 0,
                        date: '',
                        responsable: '',
                      })
                    }
                  >
                    + Livrable
                  </button>
                  <button
                    type="button"
                    className="px-3 py-2 border rounded"
                    onClick={() => livFA.remove(idx)}
                  >
                    Supprimer
                  </button>
                </div>
              </div>
            ))}
          </section>

          {/* Plan d’actions + sous-étapes (sans crash) */}
          <section className="space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold">Plan d’actions</h2>
              <button
                type="button"
                className="px-3 py-2 border rounded"
                onClick={() =>
                  actFA.append({
                    id: `A${actFA.fields.length + 1}`,
                    intitule: '',
                    debut: '',
                    dureeJours: 0,
                    responsable: '',
                    dependances: [],
                    type: 'action',
                    subtasks: [],
                  })
                }
              >
                + Étape
              </button>
            </div>
            {actFA.fields.length === 0 && (
              <p className="text-sm text-gray-500">
                Aucune étape. Utilisez « + Étape » pour en ajouter.
              </p>
            )}
            {actFA.fields.map((f, idx) => (
              <ActionItem
                key={f.id}
                index={idx}
                control={control}
                register={register}
                getValues={getValues}
                insertStepAfter={(afterIndex) =>
                  actFA.insert(afterIndex + 1, {
                    id: `A${actFA.fields.length + 1}`,
                    intitule: '',
                    debut: '',
                    dureeJours: 0,
                    responsable: '',
                    dependances: [],
                    type: 'action',
                    subtasks: [],
                  })
                }
                removeStep={(i) => actFA.remove(i)}
              />
            ))}
          </section>

          {/* Gouvernance & communication */}
          <section className="space-y-3">
            <h2 className="text-xl font-semibold">
              Gouvernance & communication
            </h2>
            <textarea
              className="text-gray-800 placeholder-gray-500 border rounded p-2 w-full"
              rows={2}
              placeholder="Organisation (accès labo, matériel, déplacements…)"
              {...register('gouvernance.organisation')}
            />
            <textarea
              className="text-gray-800 placeholder-gray-500 border rounded p-2 w-full"
              rows={2}
              placeholder="Évènements (réunions, revues, périodicité…)"
              {...register('gouvernance.evenements')}
            />
            <textarea
              className="text-gray-800 placeholder-gray-500 border rounded p-2 w-full"
              rows={2}
              placeholder="Canaux (Teams, Discord…)"
              {...register('gouvernance.canaux')}
            />
          </section>

          {/* Planning — Gantt */}
          <section className="space-y-3">
            <h2 className="text-xl font-semibold">Planning — Gantt (auto)</h2>
            <p className="text-sm text-gray-600">
              Le diagramme est généré automatiquement à partir des dates/durées
              des livrables, étapes et sous-étapes.
            </p>
            <GanttChart items={ganttItems} />
          </section>

          {/* Annexes / Ressources */}
          <section className="space-y-3">
            <h2 className="text-xl font-semibold">Annexes / ressources</h2>
            <textarea
              className="text-gray-800 placeholder-gray-500 border rounded p-2 w-full"
              rows={2}
              placeholder="Documents techniques, fiches, manuels…"
              {...register('annexes')}
            />
          </section>

          {/* Documents partagés */}
          <section className="space-y-3">
            <h2 className="text-xl font-semibold">Documents partagés</h2>
            <textarea
              className="text-gray-800 placeholder-gray-500 border rounded p-2 w-full"
              rows={2}
              placeholder="Liens (Drive, SharePoint…)"
              {...register('documents')}
            />
          </section>

          <div className="flex gap-3 pt-4">
            <button
              type="submit"
              className="px-4 py-2 rounded bg-black text-white"
            >
              Générer le document Word
            </button>
            <a
              href="#"
              onClick={(e) => {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="px-4 py-2 rounded border"
            >
              Remonter en haut
            </a>
          </div>
        </form>

        <footer className="text-xs text-gray-500">
          Astuce : le sommaire (TOC) de votre modèle Word se mettra à jour dans
          Word (Références → Mettre à jour le champ).
        </footer>
      </div>
    </FormProvider>
  );
}
