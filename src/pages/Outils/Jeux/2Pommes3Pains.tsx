import React, { useEffect, useMemo, useRef, useState } from 'react';

/**
 * Jeu "2 pommes, 3 pain" (pomme, pain, pomme de pin) — thème maths
 * Règles symboliques:
 *  - 🍎 Pomme  => (1 pomme, 0 pain)
 *  - 🍞 Pain   => (0 pomme, 1 pain)
 *  - 🌲 Pomme de pin => (1 pomme, 2 pains)
 *
 * Mécanique des manches:
 *  - Manche 1: 3 symboles aléatoires
 *  - Chaque manche suivante: +1 symbole jusqu'à 10
 *  - Au-delà de 10 symboles: remplacement aléatoire d'un des 10
 *  - Le joueur entre le total de pommes & de pains
 *
 * Modes:
 *  - Chronomètre: terminer 20 manches le plus vite possible (option "vies")
 *  - Survie: faire le plus de manches d'affilée, timer par manche configurable + vies optionnelles
 *
 * Intégration: collez ce composant dans votre app React (Vite/CRA).
 * Nécessite Tailwind pour le style (facultatif mais recommandé).
 */

const SYMBOLS = ['apple', 'bread', 'pinecone'] as const;

type SymbolKey = (typeof SYMBOLS)[number];

type Mode = 'chrono' | 'survival';

function randomSymbol(): SymbolKey {
  const i = Math.floor(Math.random() * SYMBOLS.length);
  return SYMBOLS[i];
}

function iconFor(sym: SymbolKey) {
  switch (sym) {
    case 'apple':
      return '🍎';
    case 'bread':
      return '🍞';
    case 'pinecone':
      // Pas d'emoji universel de pomme de pin ; on combine une pomme + pin pour l'idée
      return '🌲'; // représente "pomme de pin"
  }
}

function labelFor(sym: SymbolKey) {
  switch (sym) {
    case 'apple':
      return 'Pomme';
    case 'bread':
      return 'Pain';
    case 'pinecone':
      return 'Pomme de pin';
  }
}

function valueOf(sym: SymbolKey) {
  switch (sym) {
    case 'apple':
      return { apples: 1, breads: 0 };
    case 'bread':
      return { apples: 0, breads: 1 };
    case 'pinecone':
      return { apples: 1, breads: 2 };
  }
}

function sumTotals(arr: SymbolKey[]) {
  return arr.reduce(
    (acc, s) => {
      const v = valueOf(s);
      acc.apples += v.apples;
      acc.breads += v.breads;
      return acc;
    },
    { apples: 0, breads: 0 }
  );
}

const prettyMs = (ms: number) => {
  const s = Math.floor(ms / 1000);
  const mm = Math.floor(s / 60)
    .toString()
    .padStart(2, '0');
  const ss = (s % 60).toString().padStart(2, '0');
  const cs = Math.floor((ms % 1000) / 10)
    .toString()
    .padStart(2, '0');
  return `${mm}:${ss}.${cs}`;
};

export default function ApplesBreadGame() {
  // SETTINGS
  const [mode, setMode] = useState<Mode>('chrono');
  const [livesSetting, setLivesSetting] = useState<number>(0); // 0 = pas de vies
  const [survivalTimerSec, setSurvivalTimerSec] = useState<number>(10);

  // GAME STATE
  const [symbols, setSymbols] = useState<SymbolKey[]>([]);
  const [round, setRound] = useState<number>(0);
  const [applesInput, setApplesInput] = useState<string>('');
  const [breadsInput, setBreadsInput] = useState<string>('');
  const [feedback, setFeedback] = useState<null | { ok: boolean; msg: string }>(
    null
  );
  const [running, setRunning] = useState<boolean>(false);
  const [livesLeft, setLivesLeft] = useState<number>(0);
  const [score, setScore] = useState<number>(0); // survival only

  // Chrono state
  const [chronoStart, setChronoStart] = useState<number | null>(null);
  const [chronoEnd, setChronoEnd] = useState<number | null>(null);

  // Per-round timer (survival)
  const [timeLeftMs, setTimeLeftMs] = useState<number>(0);
  const timerRef = useRef<number | null>(null);

  // BESTS in localStorage
  const [bestTimeMs, setBestTimeMs] = useState<number | null>(null);
  const [bestStreak, setBestStreak] = useState<number | null>(null);

  useEffect(() => {
    const bt = localStorage.getItem('abg_best_time');
    const bs = localStorage.getItem('abg_best_streak');
    if (bt) setBestTimeMs(Number(bt));
    if (bs) setBestStreak(Number(bs));
  }, []);

  const totals = useMemo(() => sumTotals(symbols), [symbols]);

  // TIMER logic for survival
  useEffect(() => {
    if (!running || mode !== 'survival') return;
    if (timeLeftMs <= 0) return; // handled by another effect

    const id = window.setInterval(() => {
      setTimeLeftMs((t) => t - 100);
    }, 100);
    return () => window.clearInterval(id);
  }, [running, mode, timeLeftMs]);

  useEffect(() => {
    if (!running || mode !== 'survival') return;
    if (timeLeftMs <= 0) {
      // Timeout -> manche perdue
      loseRound('Temps écoulé ❌');
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [timeLeftMs]);

  function resetInputs() {
    setApplesInput('');
    setBreadsInput('');
  }

  function seedFirstRound() {
    const arr: SymbolKey[] = [];
    for (let i = 0; i < 3; i++) arr.push(randomSymbol());
    setSymbols(arr);
    setRound(1);
    resetInputs();
  }

  function addOrReplaceSymbol() {
    setSymbols((prev) => {
      const next = [...prev];
      if (next.length < 10) {
        next.push(randomSymbol());
      } else {
        const idx = Math.floor(Math.random() * next.length);
        next[idx] = randomSymbol();
      }
      return next;
    });
  }

  function startGame() {
    setRunning(true);
    setFeedback(null);
    setChronoEnd(null);
    setScore(0);
    setLivesLeft(livesSetting);
    seedFirstRound();

    if (mode === 'chrono') {
      setChronoStart(performance.now());
    } else {
      setTimeLeftMs(survivalTimerSec * 1000);
    }
  }

  function stopGame() {
    setRunning(false);
  }

  function nextRound() {
    setRound((r) => r + 1);
    addOrReplaceSymbol();
    resetInputs();
    setFeedback(null);
    if (mode === 'survival') {
      setTimeLeftMs(survivalTimerSec * 1000);
    }
  }

  function winRound() {
    if (mode === 'chrono') {
      if (round >= 20) {
        // Finish
        const end = performance.now();
        setChronoEnd(end);
        setRunning(false);
        const total = end - (chronoStart ?? end);
        if (bestTimeMs == null || total < bestTimeMs) {
          setBestTimeMs(total);
          localStorage.setItem('abg_best_time', String(total));
        }
        setFeedback({ ok: true, msg: '🎉 Terminé !' });
      } else {
        setFeedback({ ok: true, msg: '✅' });
        nextRound();
      }
    } else {
      // survival
      const newScore = score + 1;
      setScore(newScore);
      if (bestStreak == null || newScore > bestStreak) {
        setBestStreak(newScore);
        localStorage.setItem('abg_best_streak', String(newScore));
      }
      setFeedback({ ok: true, msg: '✅' });
      nextRound();
    }
  }

  function loseRound(message = 'Mauvaise réponse ❌') {
    if (mode === 'chrono') {
      if (livesLeft > 0) {
        setLivesLeft((v) => v - 1);
        setFeedback({ ok: false, msg: `${message} (vie perdue)` });
        // On recommence la même manche (mêmes symboles)
        resetInputs();
      } else {
        setFeedback({ ok: false, msg: `${message} — partie terminée` });
        setRunning(false);
        setChronoEnd(performance.now());
      }
    } else {
      // survival -> fin immédiate (ou décrément des vies si activées)
      if (livesLeft > 0) {
        setLivesLeft((v) => v - 1);
        setFeedback({ ok: false, msg: `${message} (vie perdue)` });
        // On passe quand même à la manche suivante pour éviter de bloquer
        nextRound();
      } else {
        setFeedback({ ok: false, msg: `${message} — série terminée` });
        setRunning(false);
      }
    }
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!running) return;
    const A = parseInt(applesInput, 10);
    const B = parseInt(breadsInput, 10);
    if (Number.isNaN(A) || Number.isNaN(B)) {
      setFeedback({ ok: false, msg: 'Veuillez entrer deux entiers.' });
      return;
    }
    const ok = A === totals.apples && B === totals.breads;
    if (ok) winRound();
    else loseRound();
  }

  // Convenience: Enter for validation, R pour restart quand fini
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key.toLowerCase() === 'r' && !running) {
        startGame();
      }
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [running, mode, livesSetting, survivalTimerSec]);

  const progress = useMemo(() => {
    if (mode !== 'chrono' || !running) return null;
    return Math.min(1, (round - 1) / 20);
  }, [mode, running, round]);

  return (
    <div className="mx-auto max-w-3xl p-4">
      <header className="mb-4 flex items-center justify-between">
        <h1 className="text-2xl font-bold">Jeu - 2 pommes, 3 pains</h1>
        <div className="flex gap-2">
          <SettingsPopover
            mode={mode}
            setMode={setMode}
            livesSetting={livesSetting}
            setLivesSetting={setLivesSetting}
            survivalTimerSec={survivalTimerSec}
            setSurvivalTimerSec={setSurvivalTimerSec}
            disabled={running}
          />
          {!running ? (
            <button
              className="rounded-2xl bg-blue-600 px-4 py-2 text-white shadow hover:bg-blue-700"
              onClick={startGame}
            >
              Démarrer
            </button>
          ) : (
            <button
              className="rounded-2xl bg-slate-200 px-4 py-2 shadow hover:bg-slate-300"
              onClick={stopGame}
            >
              Pause
            </button>
          )}
        </div>
      </header>

      <div className="mb-4 grid grid-cols-1 gap-3 md:grid-cols-3">
        <InfoCard title="Mode">
          {mode === 'chrono' ? 'Chronomètre (20 manches)' : 'Survie'}
        </InfoCard>
        <InfoCard title="Vies">
          {livesSetting > 0 ? `${livesLeft}/${livesSetting}` : '—'}
        </InfoCard>
        {mode === 'survival' ? (
          <InfoCard title="Timer">
            {running
              ? `${(timeLeftMs / 1000).toFixed(1)} s`
              : `${survivalTimerSec} s`}
          </InfoCard>
        ) : (
          <InfoCard title="Manche">
            {running ? `${round}/20` : round > 0 ? `${round}/20` : '—'}
          </InfoCard>
        )}
      </div>

      {mode === 'chrono' && running && progress != null && (
        <div className="mb-4 h-3 w-full overflow-hidden rounded bg-slate-200">
          <div
            className="h-full bg-green-500 transition-all"
            style={{ width: `${progress * 100}%` }}
          />
        </div>
      )}

      <div className="mb-4 rounded-2xl border p-4 shadow-sm">
        <h2 className="mb-2 text-lg font-semibold">Symboles</h2>
        {symbols.length === 0 ? (
          <p className="text-slate-500">
            Cliquez sur « Démarrer » pour lancer la partie.
          </p>
        ) : (
          <div className="flex flex-wrap gap-2">
            {symbols.map((s, i) => (
              <div
                key={i}
                className="flex items-center gap-2 rounded-xl border bg-white px-3 py-2 shadow-sm"
                title={labelFor(s)}
              >
                <span className="text-xl" aria-hidden>
                  {iconFor(s)}
                </span>
                <span className="text-sm text-slate-700">{labelFor(s)}</span>
              </div>
            ))}
          </div>
        )}
      </div>

      <form
        onSubmit={handleSubmit}
        className="mb-3 flex flex-col gap-3 md:flex-row"
      >
        <div className="flex flex-1 items-center gap-2">
          <label className="w-28 text-sm text-slate-600">
            Nombre de pommes
          </label>
          <input
            inputMode="numeric"
            pattern="[0-9]*"
            className="flex-1 rounded-xl border px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500"
            value={applesInput}
            onChange={(e) =>
              setApplesInput(e.target.value.replace(/[^0-9]/g, ''))
            }
            disabled={!running}
          />
        </div>
        <div className="flex flex-1 items-center gap-2">
          <label className="w-28 text-sm text-slate-600">Nombre de pains</label>
          <input
            inputMode="numeric"
            pattern="[0-9]*"
            className="flex-1 rounded-xl border px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500"
            value={breadsInput}
            onChange={(e) =>
              setBreadsInput(e.target.value.replace(/[^0-9]/g, ''))
            }
            disabled={!running}
          />
        </div>
        <button
          type="submit"
          disabled={!running}
          className="rounded-2xl bg-green-600 px-4 py-2 font-medium text-white shadow hover:bg-green-700 disabled:opacity-50"
        >
          Valider
        </button>
      </form>

      <div className="mb-4 min-h-[28px]">
        {feedback && (
          <div
            className={`rounded-xl px-3 py-2 text-sm ${
              feedback.ok
                ? 'bg-green-50 text-green-700'
                : 'bg-red-50 text-red-700'
            }`}
          >
            {feedback.msg}
          </div>
        )}
      </div>

      {/* Stats / Résultats */}
      <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
        <InfoCard title="Total actuel (solution)">
          <span className="font-mono">
            {totals.apples} pomme(s), {totals.breads} pain(s)
          </span>
        </InfoCard>
        {mode === 'chrono' ? (
          <InfoCard title="Chrono">
            {chronoStart && running && !chronoEnd && (
              <LiveChrono since={chronoStart} />
            )}
            {chronoEnd && chronoStart && (
              <span className="font-mono">
                {prettyMs(chronoEnd - chronoStart)}
              </span>
            )}
            {!running && !chronoEnd && bestTimeMs != null && (
              <span className="text-sm text-slate-600">
                Meilleur: {prettyMs(bestTimeMs)}
              </span>
            )}
          </InfoCard>
        ) : (
          <InfoCard title="Score (survie)">{score}</InfoCard>
        )}
      </div>

      <footer className="mt-6 text-xs text-slate-500">
        Astuce: appuyez sur <kbd className="rounded border px-1">R</kbd> pour
        relancer quand la partie est arrêtée.
      </footer>
    </div>
  );
}

function InfoCard({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-2xl border p-3 shadow-sm">
      <div className="mb-1 text-xs font-semibold uppercase tracking-wide text-slate-500">
        {title}
      </div>
      <div className="text-slate-800">{children}</div>
    </div>
  );
}

function LiveChrono({ since }: { since: number }) {
  const [, force] = useState(0);
  useEffect(() => {
    const id = setInterval(() => force((n) => n + 1), 31);
    return () => clearInterval(id);
  }, []);
  return (
    <span className="font-mono">{prettyMs(performance.now() - since)}</span>
  );
}

function SettingsPopover(props: {
  mode: Mode;
  setMode: (m: Mode) => void;
  livesSetting: number;
  setLivesSetting: (n: number) => void;
  survivalTimerSec: number;
  setSurvivalTimerSec: (n: number) => void;
  disabled?: boolean;
}) {
  const {
    mode,
    setMode,
    livesSetting,
    setLivesSetting,
    survivalTimerSec,
    setSurvivalTimerSec,
    disabled,
  } = props;
  const [open, setOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    function onDocClick(e: MouseEvent) {
      if (!panelRef.current) return;
      if (!panelRef.current.contains(e.target as Node)) setOpen(false);
    }
    if (open) document.addEventListener('mousedown', onDocClick);
    return () => document.removeEventListener('mousedown', onDocClick);
  }, [open]);

  return (
    <div className="relative">
      <button
        type="button"
        aria-haspopup
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        disabled={disabled}
        className="rounded-2xl border px-3 py-2 shadow-sm hover:bg-slate-50 disabled:opacity-50"
        title={
          disabled ? 'Paramètres verrouillés pendant la partie' : 'Paramètres'
        }
      >
        Paramètres
      </button>
      {open && (
        <div
          ref={panelRef}
          className="absolute right-0 z-10 mt-2 w-80 rounded-2xl border bg-white p-3 shadow-xl"
        >
          <div className="mb-2 text-sm font-semibold">Mode de jeu</div>
          <div className="mb-3 grid grid-cols-2 gap-2">
            <button
              onClick={() => setMode('chrono')}
              className={`rounded-xl border px-3 py-2 text-sm ${
                mode === 'chrono' ? 'border-blue-600 ring-2 ring-blue-200' : ''
              }`}
            >
              Chronomètre
            </button>
            <button
              onClick={() => setMode('survival')}
              className={`rounded-xl border px-3 py-2 text-sm ${
                mode === 'survival'
                  ? 'border-blue-600 ring-2 ring-blue-200'
                  : ''
              }`}
            >
              Survie
            </button>
          </div>

          <div className="mb-3">
            <div className="mb-1 text-sm font-semibold">
              Système de vies (optionnel)
            </div>
            <input
              type="range"
              min={0}
              max={5}
              value={livesSetting}
              onChange={(e) => setLivesSetting(parseInt(e.target.value, 10))}
              className="w-full"
            />
            <div className="mt-1 text-xs text-slate-600">
              Vies: {livesSetting}
            </div>
          </div>

          {mode === 'survival' && (
            <div className="mb-1">
              <div className="mb-1 text-sm font-semibold">
                Timer par manche (secondes)
              </div>
              <input
                type="range"
                min={3}
                max={30}
                value={survivalTimerSec}
                onChange={(e) =>
                  setSurvivalTimerSec(parseInt(e.target.value, 10))
                }
                className="w-full"
              />
              <div className="mt-1 text-xs text-slate-600">
                {survivalTimerSec} s
              </div>
            </div>
          )}

          <div className="mt-3 text-right">
            <button
              onClick={() => setOpen(false)}
              className="rounded-xl bg-slate-900 px-3 py-2 text-sm text-white hover:bg-black"
            >
              Fermer
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
