import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  Download,
  BookOpen,
  FileText,
  Calculator,
  ChevronRight,
} from 'lucide-react';
import LaTeX from '../../../components/LaTeX';
import {
  Demonstration,
  Remark,
  Example,
  FormulaBox,
  Prerequisites,
} from '../../../components/CourseSection';

const MechanicsClassique: React.FC = () => {
  const [activeSection, setActiveSection] = useState<string>('');

  const sections = [
    {
      id: 'introduction',
      title: 'Introduction',
      subsections: [],
    },
    {
      id: 'statique',
      title: '1. Modélisation des actions mécaniques (statique)',
      subsections: [
        "Qu'est-ce qu'une action mécanique ?",
        'Graphe des liaisons',
        'Schéma cinématique',
        'Torseur des actions mécaniques ou Torseur statique',
        'Tableau des liaisons usuelles en statique',
      ],
    },
    {
      id: 'cinématique',
      title: '2. Cinématique',
      subsections: [
        'Référentiel',
        'Position, Vitesse et Accélération',
        'Mouvement rectiligne',
        'Mouvement circulaire et repère de Frenet',
        'Torseur cinématique',
        'Tableau des liaisons usuelles',
      ],
    },
    {
      id: 'cinétique',
      title: '3. Cinétique',
      subsections: [
        'Le théorème de Noether',
        'Torseur cinétique',
        'Puissance cinétique et Énergie cinétique',
      ],
    },
    {
      id: 'dynamique',
      title: '4. Dynamique',
      subsections: [
        'Première loi de Newton : Principe d’inertie',
        'Deuxième loi de Newton : Principe Fondamentale de la Dynamique (PFD)',
        'Troisième loi de Newton : Principe des actions réciproques',
        'Forces usuelles',
        'Solide en rotation',
        'Torseur dynamique',
      ],
    },
    {
      id: 'énergie',
      title: '5. Énergie',
      subsections: [
        'Énergie cinétique',
        'Travail d’une force et Théorème de l’énergie cinétique',
        'Énergies usuelles',
      ],
    },
  ];

  const fiches = [
    { title: 'Formulaire de cinématique', type: 'Formulaire', size: '2 pages' },
    {
      title: 'Lois de Newton - Synthèse',
      type: 'Fiche synthèse',
      size: '1 page',
    },
    { title: 'Énergies mécaniques', type: 'Formulaire', size: '1 page' },
    {
      title: 'Oscillateur harmonique',
      type: 'Fiche synthèse',
      size: '2 pages',
    },
  ];

  return (
    <div className="min-h-screen cosmic-bg">
      {/* Header */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 border-b border-slate-700/50">
        <div className="max-w-4xl mx-auto">
          <Link
            to="/domaine/mechanics"
            className="inline-flex items-center text-green-400 hover:text-green-300 transition-colors mb-6"
          >
            <ArrowLeft size={20} className="mr-2" />
            Retour à "Mécanique Classique"
          </Link>

          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-slate-50 mb-4">
              Mécanique Classique
            </h1>
            <p className="text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed">
              Étude du mouvement des corps et des forces qui les gouvernent dans
              le cadre de la physique classique.
            </p>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sommaire */}
          <div className="lg:col-span-1">
            <div className="glass-card p-6 sticky top-20">
              <h2 className="text-xl font-bold text-slate-50 mb-4 flex items-center">
                <BookOpen size={20} className="mr-2 text-green-400" />
                Sommaire
              </h2>
              <nav className="space-y-2">
                {sections.map((section) => (
                  <div key={section.id}>
                    <div className="flex items-center justify-between px-3 py-2 rounded-lg hover:bg-slate-700/30 transition-colors">
                      {/* 👉 Titre cliquable qui redirige */}
                      <a
                        href={`#${section.id}`}
                        className="text-slate-300 text-sm font-medium hover:text-green-400 transition-colors"
                      >
                        {section.title}
                      </a>

                      {/* 👉 Flèche indépendante qui toggle, uniquement si sous-sections */}
                      {section.subsections &&
                        section.subsections.length > 0 && (
                          <button
                            onClick={() =>
                              setActiveSection(
                                activeSection === section.id ? '' : section.id
                              )
                            }
                            className="p-1"
                          >
                            <ChevronRight
                              size={16}
                              className={`text-slate-400 transition-transform ${
                                activeSection === section.id ? 'rotate-90' : ''
                              }`}
                            />
                          </button>
                        )}
                    </div>

                    {/* Sous-sections */}
                    {activeSection === section.id && section.subsections && (
                      <div className="ml-4 mt-2 space-y-1">
                        {section.subsections.map((sub, index) => (
                          <a
                            key={index}
                            href={`#${section.id}-${index}`}
                            className="block px-2 py-1 text-xs text-slate-400 hover:text-green-400 transition-colors"
                          >
                            {sub}
                          </a>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </nav>
            </div>
          </div>

          {/* Contenu principal */}
          <div className="lg:col-span-3">
            <Prerequisites
              items={[
                {
                  title: 'Opérateurs vectoriels',
                  href: '',
                },
                { title: 'Calcul différentiel', href: '' },
              ]}
            />
            {/* Introduction */}
            <section id="introduction" className="glass-card p-8 mb-8">
              <h2 className="text-2xl font-bold text-slate-50 mb-6">
                Introduction
              </h2>

              {/* Image d'illustration */}
              <div className="mb-6">
                <img
                  src="https://images.pexels.com/photos/60582/newton-s-cradle-balls-sphere-action-60582.jpeg?auto=compress&cs=tinysrgb&w=800"
                  alt="Pendule de Newton illustrant les lois de la mécanique"
                  className="w-full h-64 object-cover rounded-lg"
                />
                <p className="text-sm text-slate-400 mt-2 text-center italic">
                  Le pendule de Newton illustre parfaitement les principes de
                  conservation en mécanique classique
                </p>
              </div>

              <div className="prose prose-invert max-w-none">
                <p className="text-slate-300 leading-relaxed mb-4">
                  La mécanique newtonienne, ou mécanique classique, est la
                  branche de la physique qui étudie les mouvements des corps
                  soumis à des forces. Elle tire son nom de Isaac Newton, un
                  célèbre mathématicien et physicien du{' '}
                  <LaTeX>{'{XVII}^{ème}'}</LaTeX> siècle. Cette théorie décrit
                  de façon réaliste de nombreux phénomènes à l’échelle locale –
                  ni trop grande, ni trop petite et à des vitesses faibles
                  devant celle de la lumière. Cela en fait un outil fondamental
                  très largement utilisé dans de nombreux domaines tels que
                  l’ingénieur, la robotique et la mécanique des fluides.
                </p>
                <p className="text-slate-300 leading-relaxed">
                  La mécanique newtonienne repose sur les lois du mouvement
                  formulées par Isaac Newton. Nous verrons comment les
                  interpréter et les utiliser pour modéliser des systèmes
                  mécaniques.
                </p>
                <p className="text-slate-300 leading-relaxed">
                  On distingue plusieurs ramifications. Chacune d’entres elles
                  permettent de répondre à une question différente :
                  <ul>
                    <li style={{ textIndent: '2em' }}>
                      • La cinématique : <em>Comment ça bouge ?</em> La
                      cinématique s’intéresse à la façon dont les objets se
                      déplacent sans s’intéresser aux causes du mouvement. On
                      détermine des grandeurs telles que la position, la vitesse
                      et l’accélération en fonction du temps. Notion principale
                      : équations horaires.
                    </li>
                    <li style={{ textIndent: '2em' }}>
                      • Le cinétique : <em>Quelles grandeurs physiques ?</em> La
                      cinétique, souvent confondue avec la dynamique,
                      s’intéresse aux grandeurs physiques faisant le lien entre
                      les actions mécaniques et les mouvements. Notion
                      principale : théorème de l’énergie cinétique.
                    </li>
                    <li style={{ textIndent: '2em' }}>
                      • La dynamique : <em>Pourquoi ça bouge ?</em> La dynamique
                      s’intéresse aux actions qui provoquent le mouvement ou qui
                      le modifient. On relie notamment le mouvement aux forces
                      en jeu et à la masse. Notion principale : lois de Newton.
                    </li>
                  </ul>
                </p>
              </div>
            </section>

            {/* Section 1: Statique */}
            <section id="statique" className="scroll-mt-24 glass-card p-8 mb-8">
              <h2 className="text-2xl font-bold text-slate-50 mb-6">
                1. Modélisation des actions mécaniques (statique)
              </h2>

              {/* Image pour la cinématique */}
              <div className="mb-6">
                <img
                  src="https://images.pexels.com/photos/2280549/pexels-photo-2280549.jpeg?auto=compress&cs=tinysrgb&w=800"
                  alt="Trajectoire d'une particule dans l'espace"
                  className="w-full h-48 object-cover rounded-lg"
                />
                <p className="text-sm text-slate-400 mt-2 text-center italic">
                  Visualisation de trajectoires complexes dans l'espace
                </p>
              </div>

              <div className="space-y-6">
                <div id="statique-0" className="scroll-mt-24">
                  <h3
                    id="Qu'est-ce qu'une action mécanique ?"
                    className="text-xl font-semibold text-slate-200 mb-4"
                  >
                    Qu'est-ce qu'une action mécanique ?
                  </h3>
                  <p className="text-slate-300 mb-4">
                    Un mouvement est caractérisé par l’action d’un système sur
                    un autre. Il est possible de représenter ces actions par des
                    graphes, des schémas et des outils mécaniques permettant de
                    se préparer convenablement à la cinématique et à la
                    dynamique. Une action mécanique est modélisée par une force.
                    Elle peut être une force agissant à distance comme la
                    gravitée ou le magnétisme ou une force de contact comme un
                    appui, un ressort ou des frottements.
                  </p>
                  <p className="text-slate-300 mb-4">
                    Une liaison est une interaction permanente entre deux
                    solides, qui contraint un mouvement relatif. Dans un repère
                    spatial à trois dimensions, il existe <LaTeX>{'6'}</LaTeX>{' '}
                    mouvements possibles : <LaTeX>{'3'}</LaTeX> translations
                    suivant chacun des axes et <LaTeX>{'3'}</LaTeX> rotations
                    autour de chacun des axes. Un degré de liberté est un
                    mouvement qui n’est pas bloqué par une liaison. Il existe{' '}
                    <LaTeX>{'12'}</LaTeX> liaisons usuelles normalisées
                    permettant de modéliser la plupart des systèmes mécaniques.
                    Elles sont définies par la norme : NF EN 23952 / ISO 3952-1.
                  </p>

                  <FormulaBox title="Tableau des liaisons usuelles :">
                    <table className="table-auto border-collapse border border-gray-400 mx-auto mt-6">
                      <thead>
                        <tr>
                          <th className="border border-gray-400 px-4 py-2 text-center">
                            Liaison
                          </th>
                          <th className="border border-gray-400 px-4 py-2 text-center">
                            Représentation 2D
                          </th>
                          <th className="border border-gray-400 px-4 py-2 text-center">
                            Représentation 3D
                          </th>
                          <th className="border border-gray-400 px-4 py-2 text-center">
                            DDL
                          </th>
                          <th className="border border-gray-400 px-4 py-2 text-center">
                            Exemple
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td className="border border-gray-400 px-4 py-2">
                            Encastrement
                          </td>
                          <td className="border border-gray-400 px-4 py-2">
                            <img
                              src="https://res.cloudinary.com/dgsvjcdfk/image/upload/v1756473548/Encastrement_2D_idxa3f.png"
                              className="w-[100%] h-auto object-cover rounded-lg mx-auto"
                            />
                          </td>
                          <td className="border border-gray-400 px-4 py-2 text-center">
                            <img
                              src="https://res.cloudinary.com/dgsvjcdfk/image/upload/v1756473553/Encastrement_3D_s0vmdn.png"
                              className="w-[100%] h-auto object-cover rounded-lg mx-auto"
                            />
                          </td>
                          <td className="border border-gray-400 px-4 py-2">
                            <LaTeX>{'0'}</LaTeX>
                          </td>
                          <td className="border border-gray-400 px-4 py-2"></td>
                        </tr>
                        <tr>
                          <td className="border border-gray-400 px-4 py-2">
                            Glissière de direction{' '}
                            <LaTeX>{'\\overrightarrow{x}'}</LaTeX>
                          </td>
                          <td className="border border-gray-400 px-4 py-2">
                            <img
                              src="https://res.cloudinary.com/dgsvjcdfk/image/upload/v1756473558/Glissi%C3%A8re_2D_xyuyky.png"
                              className="w-[100%] h-auto object-cover rounded-lg mx-auto"
                            />
                          </td>
                          <td className="border border-gray-400 px-4 py-2 text-center">
                            <img
                              src="https://res.cloudinary.com/dgsvjcdfk/image/upload/v1756473533/Glissi%C3%A8re_3D_ruhvyw.png"
                              className="w-[100%] h-auto object-cover rounded-lg mx-auto"
                            />
                          </td>
                          <td className="border border-gray-400 px-4 py-2">
                            <LaTeX>{'1'}</LaTeX>
                          </td>
                          <td className="border border-gray-400 px-4 py-2">
                            Tiroir de meuble
                          </td>
                        </tr>
                        <tr>
                          <td className="border border-gray-400 px-4 py-2">
                            Pivot d'axe{' '}
                            <LaTeX>
                              {'\\left(A,\\space \\overrightarrow{x}\\right)'}
                            </LaTeX>
                          </td>
                          <td className="border border-gray-400 px-4 py-2">
                            <img
                              src="https://res.cloudinary.com/dgsvjcdfk/image/upload/v1756473581/Pivot_2D_pcdjyo.png"
                              className="w-[100%] h-auto object-cover rounded-lg mx-auto"
                            />
                          </td>
                          <td className="border border-gray-400 px-4 py-2 text-center">
                            <img
                              src="https://res.cloudinary.com/dgsvjcdfk/image/upload/v1756473576/Pivot_3D_fae4eb.png"
                              className="w-[100%] h-auto object-cover rounded-lg mx-auto"
                            />
                          </td>
                          <td className="border border-gray-400 px-4 py-2">
                            <LaTeX>{'1'}</LaTeX>
                          </td>
                          <td className="border border-gray-400 px-4 py-2">
                            Roulement à bille
                          </td>
                        </tr>
                        <tr>
                          <td className="border border-gray-400 px-4 py-2">
                            Hélicoïdale d'axe{' '}
                            <LaTeX>
                              {'\\left(A,\\space \\overrightarrow{x}\\right)'}
                            </LaTeX>
                          </td>
                          <td className="border border-gray-400 px-4 py-2">
                            <img
                              src="https://res.cloudinary.com/dgsvjcdfk/image/upload/v1756473570/H%C3%A9lico%C3%AFdale_2D_lmpbuk.png"
                              className="w-[100%] h-auto object-cover rounded-lg mx-auto"
                            />
                          </td>
                          <td className="border border-gray-400 px-4 py-2 text-center">
                            <img
                              src="https://res.cloudinary.com/dgsvjcdfk/image/upload/v1756473564/H%C3%A9lico%C3%AFdale_3D_ct5h8i.png"
                              className="w-[100%] h-auto object-cover rounded-lg mx-auto"
                            />
                          </td>
                          <td className="border border-gray-400 px-4 py-2">
                            <LaTeX>{'1'}</LaTeX>
                          </td>
                          <td className="border border-gray-400 px-4 py-2">
                            Vis dans un écrou
                          </td>
                        </tr>
                        <tr>
                          <td className="border border-gray-400 px-4 py-2">
                            Pivot glissant d'axe{' '}
                            <LaTeX>
                              {'\\left(A,\\space \\overrightarrow{x}\\right)'}
                            </LaTeX>
                          </td>
                          <td className="border border-gray-400 px-4 py-2">
                            <img
                              src="https://res.cloudinary.com/dgsvjcdfk/image/upload/v1756473626/Pivot_Glissant_2D_bkjs7l.png"
                              className="w-[100%] h-auto object-cover rounded-lg mx-auto"
                            />
                          </td>
                          <td className="border border-gray-400 px-4 py-2 text-center">
                            <img
                              src="https://res.cloudinary.com/dgsvjcdfk/image/upload/v1756473631/Pivot_Glissant_3D_qfzzke.png"
                              className="w-[100%] h-auto object-cover rounded-lg mx-auto"
                            />
                          </td>
                          <td className="border border-gray-400 px-4 py-2">
                            <LaTeX>{'2'}</LaTeX>
                          </td>
                          <td className="border border-gray-400 px-4 py-2">
                            Réglage d'une selle de vélo
                          </td>
                        </tr>
                        <tr>
                          <td className="border border-gray-400 px-4 py-2">
                            Rotule à doigt de centre <LaTeX>{'A'}</LaTeX>{' '}
                            bloquée en <LaTeX>{'\\overrightarrow{x}'}</LaTeX>
                          </td>
                          <td className="border border-gray-400 px-4 py-2">
                            <img
                              src="https://res.cloudinary.com/dgsvjcdfk/image/upload/v1756473615/Rotule_%C3%80_Doigts_2D_djmwzj.png"
                              className="w-[100%] h-auto object-cover rounded-lg mx-auto"
                            />
                          </td>
                          <td className="border border-gray-400 px-4 py-2 text-center">
                            <img
                              src="https://res.cloudinary.com/dgsvjcdfk/image/upload/v1756473621/Rotule_%C3%80_Doigts_3D_vpiddm.png"
                              className="w-[100%] h-auto object-cover rounded-lg mx-auto"
                            />
                          </td>
                          <td className="border border-gray-400 px-4 py-2">
                            <LaTeX>{'2'}</LaTeX>
                          </td>
                          <td className="border border-gray-400 px-4 py-2">
                            Joystick
                          </td>
                        </tr>
                        <tr>
                          <td className="border border-gray-400 px-4 py-2">
                            Rotule de centre <LaTeX>{'A'}</LaTeX>
                          </td>
                          <td className="border border-gray-400 px-4 py-2">
                            <img
                              src="https://res.cloudinary.com/dgsvjcdfk/image/upload/v1756473604/Rotule_2D_l18dbz.png"
                              className="w-[100%] h-auto object-cover rounded-lg mx-auto"
                            />
                          </td>
                          <td className="border border-gray-400 px-4 py-2 text-center">
                            <img
                              src="https://res.cloudinary.com/dgsvjcdfk/image/upload/v1756473609/Rotule_3D_n4vh06.png"
                              className="w-[100%] h-auto object-cover rounded-lg mx-auto"
                            />
                          </td>
                          <td className="border border-gray-400 px-4 py-2">
                            <LaTeX>{'3'}</LaTeX>
                          </td>
                          <td className="border border-gray-400 px-4 py-2"></td>
                        </tr>
                        <tr>
                          <td className="border border-gray-400 px-4 py-2">
                            Plane de normale{' '}
                            <LaTeX>{'\\overrightarrow{y}'}</LaTeX>
                          </td>
                          <td className="border border-gray-400 px-4 py-2">
                            <img
                              src="https://res.cloudinary.com/dgsvjcdfk/image/upload/v1756473701/Plane_2D_b4b76i.png"
                              className="w-[100%] h-auto object-cover rounded-lg mx-auto"
                            />
                          </td>
                          <td className="border border-gray-400 px-4 py-2 text-center">
                            <img
                              src="https://res.cloudinary.com/dgsvjcdfk/image/upload/v1756473726/Plane_3D_cpybyp.png"
                              className="w-[100%] h-auto object-cover rounded-lg mx-auto"
                            />
                          </td>
                          <td className="border border-gray-400 px-4 py-2">
                            <LaTeX>{'3'}</LaTeX>
                          </td>
                          <td className="border border-gray-400 px-4 py-2">
                            Souris d'ordinateur sur un bureau
                          </td>
                        </tr>
                        <tr>
                          <td className="border border-gray-400 px-4 py-2">
                            Annulaire en <LaTeX>{'A'}</LaTeX> d'axe{' '}
                            <LaTeX>
                              {'\\left(A,\\space \\overrightarrow{x}\\right)'}
                            </LaTeX>
                          </td>
                          <td className="border border-gray-400 px-4 py-2">
                            <img
                              src="https://res.cloudinary.com/dgsvjcdfk/image/upload/v1756473537/Annulaire_2D_ltekzn.png"
                              className="w-[100%] h-auto object-cover rounded-lg mx-auto"
                            />
                          </td>
                          <td className="border border-gray-400 px-4 py-2 text-center">
                            <img
                              src="https://res.cloudinary.com/dgsvjcdfk/image/upload/v1756473543/Annulaire_3D_x1lmzr.png"
                              className="w-[100%] h-auto object-cover rounded-lg mx-auto"
                            />
                          </td>
                          <td className="border border-gray-400 px-4 py-2">
                            <LaTeX>{'4'}</LaTeX>
                          </td>
                          <td className="border border-gray-400 px-4 py-2">
                            Bille dans une gouttière de rayon équivalent
                          </td>
                        </tr>
                        <tr>
                          <td className="border border-gray-400 px-4 py-2">
                            Rectiligne d'axe{' '}
                            <LaTeX>
                              {'\\left(A,\\space \\overrightarrow{x}\\right)'}
                            </LaTeX>{' '}
                            et de normale <LaTeX>{'\\overrightarrow{y}'}</LaTeX>
                          </td>
                          <td className="border border-gray-400 px-4 py-2">
                            <img
                              src="https://res.cloudinary.com/dgsvjcdfk/image/upload/v1756473593/Rectiligne_2D_rnrual.png"
                              className="w-[100%] h-auto object-cover rounded-lg mx-auto"
                            />
                          </td>
                          <td className="border border-gray-400 px-4 py-2 text-center">
                            <img
                              src="https://res.cloudinary.com/dgsvjcdfk/image/upload/v1756473598/Rectiligne_3D_k69fho.png"
                              className="w-[100%] h-auto object-cover rounded-lg mx-auto"
                            />
                          </td>
                          <td className="border border-gray-400 px-4 py-2">
                            <LaTeX>{'4'}</LaTeX>
                          </td>
                          <td className="border border-gray-400 px-4 py-2">
                            Cylindre sur un plan
                          </td>
                        </tr>
                        <tr>
                          <td className="border border-gray-400 px-4 py-2">
                            Ponctuelle en <LaTeX>{'A'}</LaTeX> et de normale{' '}
                            <LaTeX>{'\\overrightarrow{y}'}</LaTeX>
                          </td>
                          <td className="border border-gray-400 px-4 py-2">
                            <img
                              src="https://res.cloudinary.com/dgsvjcdfk/image/upload/v1756473736/Ponctuelle_2D_rxuyxw.png"
                              className="w-[100%] h-auto object-cover rounded-lg mx-auto"
                            />
                          </td>
                          <td className="border border-gray-400 px-4 py-2 text-center">
                            <img
                              src="https://res.cloudinary.com/dgsvjcdfk/image/upload/v1756473587/Ponctuelle_3D_ryhqdk.png"
                              className="w-[100%] h-auto object-cover rounded-lg mx-auto"
                            />
                          </td>
                          <td className="border border-gray-400 px-4 py-2">
                            <LaTeX>{'5'}</LaTeX>
                          </td>
                          <td className="border border-gray-400 px-4 py-2">
                            Bille sur une table
                          </td>
                        </tr>
                        <tr>
                          <td className="border border-gray-400 px-4 py-2">
                            Libre (pas de contact){' '}
                            <LaTeX>
                              {'\\left(A,\\space \\overrightarrow{x}\\right)'}
                            </LaTeX>
                          </td>
                          <td className="border border-gray-400 px-4 py-2"></td>
                          <td className="border border-gray-400 px-4 py-2 text-center"></td>
                          <td className="border border-gray-400 px-4 py-2">
                            <LaTeX>{'6'}</LaTeX>
                          </td>
                          <td className="border border-gray-400 px-4 py-2"></td>
                        </tr>
                      </tbody>
                    </table>
                  </FormulaBox>

                  <Remark>
                    Bien que la liaison hélicoïdale soit la combinaison d’une
                    translation est d’une rotation, elle ne possède qu’un seul
                    degré de liberté, car ces deux mouvements sont
                    indissociables l’un de l’autre.
                  </Remark>
                  <p className="text-slate-300 mb-4">
                    Lorsque deux systèmes indéformables n’ont pas de mouvement
                    relatif, lorsque leur mouvement est le même sous l’action
                    d’une force, on dit qu’ils forment une Classe d’Equivalence
                    Cinématique (CEC). Cela se traduit par une liaison
                    encastrement, aucun mouvement n’est autorisé.
                  </p>
                </div>

                <div id="statique-1" className="scroll-mt-24">
                  <h3 className="text-xl font-semibold text-slate-200 mb-4">
                    Graphe des liaisons
                  </h3>
                  <p className="text-slate-300 mb-4">
                    Le graphe des liaisons est un graphique composé de nœuds et
                    d’arrêtes représentant les interactions dans un système. Les
                    nœuds sont les classes d’équivalences et les arrêtes les
                    liaisons. Les directions et centres des liaisons sont
                    précisés lorsqu’ils sont connus.
                  </p>
                  <Example title="Vélo">
                    <p className="mb-2">
                      Prenons un exemple que nous suivrons tout au long de ce
                      document. On considère le système suivant, un vélo de
                      route simplifié : les freins, poignets de frein et système
                      de transmission ne sont pas pris en compte. On suppose
                      chaque pièce homogène – masse volumique constante – et
                      indéformable. On commence par identifier les CEC. Les CEC
                      sont souvent représentées par des couleurs et notées entre
                      crochet :
                      <ul>
                        <li style={{ textIndent: '2em' }}>
                          • Ensemble {'{'}
                          <em>cadre</em>
                          {'}'} en noir
                        </li>
                        <li style={{ textIndent: '2em' }}>
                          • Ensemble {'{'}
                          <em>pédalier</em>
                          {'}'} en magenta
                        </li>
                        <li style={{ textIndent: '2em' }}>
                          • Ensemble {'{'}
                          <em>roue arrière</em>
                          {'}'} en rouge
                        </li>
                        <li style={{ textIndent: '2em' }}>
                          • Ensemble {'{'}
                          <em>roue avant</em>
                          {'}'} en orange
                        </li>
                        <li style={{ textIndent: '2em' }}>
                          • Ensemble {'{'}
                          <em>selle</em>
                          {'}'} en bleu
                        </li>
                        <li style={{ textIndent: '2em' }}>
                          • Ensemble {'{'}
                          <em>guidon</em>
                          {'}'} en vert
                        </li>
                      </ul>
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 justify-items-center items-center">
                      <div className="w-[70%]">
                        <img
                          src="https://res.cloudinary.com/dgsvjcdfk/image/upload/v1752833027/V%C3%A9lo_ygqftq.png"
                          className="w-[90%] h-auto object-cover rounded-lg mx-auto"
                        />
                        <p className="text-sm text-slate-400 mt-2 text-center italic">
                          Vélo
                        </p>
                      </div>
                      <div className="w-[70%]">
                        <img
                          src="https://res.cloudinary.com/dgsvjcdfk/image/upload/v1752833024/Sch%C3%A9ma_V%C3%A9lo_CEC_jjbr5g.png"
                          className="w-[90%] h-auto object-cover rounded-lg mx-auto"
                        />
                        <p className="text-sm text-slate-400 mt-2 text-center italic">
                          Vélo schématisé avec CEC colorées
                        </p>
                      </div>
                    </div>
                    <p className="mb-2">
                      Après avoir placé un (ou plusieurs) repère(s) et des
                      points aux centres des liaisons, on identifie les types de
                      liaisons mécaniques. Afin de simplifier le problème, on
                      suppose que les quadrilatères <LaTeX>{'ABCO'}</LaTeX> et{' '}
                      <LaTeX>{'OBCD'}</LaTeX> sont des parallélogrammes. On note{' '}
                      <LaTeX>{'\\alpha'}</LaTeX> l’angle{' '}
                      <LaTeX>
                        {
                          '\\left(\\widehat{\\overrightarrow{x_0},\\space \\overrightarrow{x_1}}\\right)'
                        }
                      </LaTeX>{' '}
                      et <LaTeX>{'\\beta'}</LaTeX> l’angle{' '}
                      <LaTeX>
                        {
                          '\\left(\\widehat{\\overrightarrow{x_0},\\space \\overrightarrow{x_2}}\\right)'
                        }
                      </LaTeX>
                      .
                    </p>
                    <img
                      src="https://res.cloudinary.com/dgsvjcdfk/image/upload/v1752833027/Sch%C3%A9ma_V%C3%A9lo_Rep%C3%A8re_v71bks.png"
                      className="w-[50%] h-auto object-cover rounded-lg mx-auto"
                    />
                    <p className="text-sm text-slate-400 mt-2 text-center italic">
                      Vélo schématisé avec repères placés
                    </p>
                    <p className="mb-2">
                      Liste des liaisons :
                      <ul>
                        <li style={{ textIndent: '2em' }}>
                          • Lorsque l’on pédale, le pédalier est en rotation par
                          rapport au {'{'}
                          <em>pédalier</em>
                          {'}'}. L’unique degré de liberté est une rotation de
                          centre <LaTeX>{'O'}</LaTeX> autour de l’axe{' '}
                          <LaTeX>{'\\overrightarrow{z_0}'}</LaTeX>. C’est un
                          pivot d’axe{' '}
                          <LaTeX>
                            {'\\left(O,\\space \\overrightarrow{z_0}\\right)'}
                          </LaTeX>
                          .
                        </li>
                        <li style={{ textIndent: '2em' }}>
                          • Le {'{'}
                          <em>cadre</em>
                          {'}'} est également en mouvement de rotation par
                          rapport à la roue {'{'}
                          <em>roue arrière</em>
                          {'}'} autour de l’axe{' '}
                          <LaTeX>{'\\overrightarrow{z_0}'}</LaTeX>. C’est une
                          liaison pivot d’axe{' '}
                          <LaTeX>{'(A,\\space \\overrightarrow{z_0})'}</LaTeX>.
                        </li>
                        <li style={{ textIndent: '2em' }}>
                          • La {'{'}
                          <em>selle</em>
                          {'}'} peut être réglée en hauteur suivant l’axe{' '}
                          <LaTeX>{'\\overrightarrow{x_2}'}</LaTeX> et en
                          orientation autour de l’axe{' '}
                          <LaTeX>{'\\overrightarrow{x_2}'}</LaTeX> par rapport
                          au {'{'}
                          <em>cadre</em>
                          {'}'}. C’est un pivot glissant d’axe{' '}
                          <LaTeX>
                            {'\\left(B,\\space \\overrightarrow{x_2}\\right)'}
                          </LaTeX>
                          .
                        </li>
                        <li style={{ textIndent: '2em' }}>
                          • Le {'{'}
                          <em>guidon</em>
                          {'}'} permet de tourner. Il est en rotation par
                          rapport au {'{'}
                          <em>cadre</em>
                          {'}'}. C’est un pivot d’axe{' '}
                          <LaTeX>
                            {'\\left(C,\\space \\overrightarrow{x_2}\\right)'}
                          </LaTeX>
                          .
                        </li>
                        <li style={{ textIndent: '2em' }}>
                          • Le {'{'}
                          <em>guidon</em>
                          {'}'} est également en rotation par rapport à la {'{'}
                          <em>roue avant</em>
                          {'}'}. C’est un pivot d’axe{' '}
                          <LaTeX>
                            {'\\left(D,\\space \\overrightarrow{z_0}\\right)'}
                          </LaTeX>
                          .
                        </li>
                      </ul>
                    </p>
                    <p className="mb-2">Le graphe des liaisons s’écrit :</p>
                    <img
                      src="https://res.cloudinary.com/dgsvjcdfk/image/upload/v1752837400/Graphe_Des_Liaisons_V%C3%A9lo_lozlin.png"
                      className="w-[70%] h-auto object-cover rounded-lg mx-auto"
                    />
                    <p className="text-sm text-slate-400 mt-2 text-center italic">
                      Graphe des liaisons du vélo
                    </p>
                  </Example>
                </div>

                <div id="statique-2" className="scroll-mt-24">
                  <h3 className="text-xl font-semibold text-slate-200 mb-4">
                    Schéma cinématique
                  </h3>
                  <p className="text-slate-300 mb-4">
                    Une fois les classes d’équivalences et les liaisons bien
                    identifiées, on représente les liaisons sur le schéma par
                    leur représentation normalisée. Attention à l’orientation.
                    Dans notre exemple, les liaisons entre les classes {'{'}
                    <em>cadre</em>
                    {'}'} et {'{'}
                    <em>pédalier</em>
                    {'}'} et entre les classes {'{'}
                    <em>cadre</em>
                    {'}'} et {'{'}
                    <em>guidon</em>
                    {'}'} sont des pivots, cependant l’axe n’est pas le même.
                  </p>
                  <Example title="Mouvement rectiligne uniforme">
                    <p className="mb-2">
                      On établit le schéma cinématique du vélo :
                    </p>
                    <img
                      src="https://res.cloudinary.com/dgsvjcdfk/image/upload/v1752833023/Sch%C3%A9ma_Cin%C3%A9matique_V%C3%A9lo_gnixnc.png"
                      className="w-[70%] h-auto object-cover rounded-lg mx-auto"
                    />
                    <p className="text-sm text-slate-400 mt-2 text-center italic">
                      Schéma cinématique du vélo
                    </p>
                  </Example>
                </div>

                <div id="statique-3" className="scroll-mt-24">
                  <h3 className="text-xl font-semibold text-slate-200 mb-4">
                    Torseur des actions mécaniques ou Torseur statique
                  </h3>
                  <p className="text-slate-300 mb-4">
                    Un torseur est un outil fondamental de la mécanique
                    compactant l’écriture de vecteur. Le torseur des actions
                    mécaniques regroupe les vecteurs force résultante{' '}
                    <LaTeX>{'\\overrightarrow{R}'}</LaTeX> et moment résultant{' '}
                    <LaTeX>{'\\overrightarrow{M}'}</LaTeX> d’un ensemble{' '}
                    <LaTeX>{'1'}</LaTeX> sur un ensemble <LaTeX>{'0'}</LaTeX>{' '}
                    dans un repère <LaTeX>{'\\mathfrak{R}'}</LaTeX>. Il faut
                    également préciser le point d’observation des forces{' '}
                    <LaTeX>{'A'}</LaTeX>. En effet, lorsque la direction d'une
                    force ne passe pas par le point <LaTeX>{'A'}</LaTeX>, elle
                    crée un moment.
                  </p>
                  <FormulaBox title="Le torseur des actions mécaniques s’écrit :">
                    <LaTeX>
                      {
                        '{\\left\\{\\mathcal{T}_{1\\to 0}\\right\\}}_{A,\\space \\mathfrak{R}}={\\left\\{\\begin{array}{cl}\\overrightarrow{R_{1\\to 0}}\\\\\\overrightarrow{M_{A,\\space 1\\to 0}}\\end{array}\\right\\}}_{A,\\space \\mathfrak{R}}'
                      }
                    </LaTeX>
                  </FormulaBox>
                  <p className="text-slate-300 mb-4">
                    Les vecteurs <LaTeX>{'\\overrightarrow{R}'}</LaTeX> et{' '}
                    <LaTeX>{'\\overrightarrow{M}'}</LaTeX> peuvent ensuite être
                    exprimés en fonction de leurs composantes. Soit le repère de
                    l’espace{' '}
                    <LaTeX>
                      {
                        '\\mathfrak{R}=\\left(O,\\overrightarrow{x},\\overrightarrow{y},\\overrightarrow{z}\\right)'
                      }
                    </LaTeX>
                    .
                  </p>
                  <FormulaBox title="Forme développée du torseur des actions mécaniques :">
                    <LaTeX>
                      {
                        '{\\left\\{\\begin{array}{cl}\\overrightarrow{R_{1\\to 0}}\\\\\\overrightarrow{M_{A,\\space 1\\to 0}}\\end{array}\\right\\}}_{A,\\space \\mathfrak{R}}={\\left\\{\\begin{array}{cl}R_{x,\\space 1\\to 0}\\overrightarrow{x}+R_{y,\\space 1\\to 0}\\overrightarrow{y}+R_{z,\\space 1\\to 0}\\overrightarrow{z}\\\\M_AR_{x,\\space 1\\to 0}\\overrightarrow{x}+M_AR_{y,\\space 1\\to 0}\\overrightarrow{y}+M_AR_{z,\\space 1\\to 0}\\overrightarrow{z}\\end{array}\\right\\}}_{A,\\space \\mathfrak{R}}'
                      }
                    </LaTeX>
                  </FormulaBox>
                  <p className="text-slate-300 mb-4">
                    Ces composantes sont habituellement désignées par une lettre
                    : <LaTeX>{'X'}</LaTeX>, <LaTeX>{'Y'}</LaTeX> et{' '}
                    <LaTeX>{'Z'}</LaTeX> pour les translations (respectivement
                    les composantes de <LaTeX>{'\\overrightarrow{R}'}</LaTeX>{' '}
                    selon les axes <LaTeX>{'\\overrightarrow{x}'}</LaTeX>,{' '}
                    <LaTeX>{'\\overrightarrow{y}'}</LaTeX> et{' '}
                    <LaTeX>{'\\overrightarrow{z}'}</LaTeX>) et{' '}
                    <LaTeX>{'L'}</LaTeX>, <LaTeX>{'M'}</LaTeX> et{' '}
                    <LaTeX>{'N'}</LaTeX> pour les rotations (respectivement les
                    composantes de <LaTeX>{'\\overrightarrow{M}'}</LaTeX> autour
                    des axes <LaTeX>{'\\overrightarrow{x}'}</LaTeX>,{' '}
                    <LaTeX>{'\\overrightarrow{y}'}</LaTeX> et{' '}
                    <LaTeX>{'\\overrightarrow{z}'}</LaTeX>).
                  </p>
                  <FormulaBox title="">
                    <LaTeX>
                      {
                        '{\\left\\{\\mathcal{T}_{1\\to 0}\\right\\}}_{A,\\space \\mathfrak{R}}={\\left\\{\\begin{array}{cl}X&L\\\\Y&M\\\\Z&N\\end{array}\\right\\}}_{A,\\space \\mathfrak{R}}'
                      }
                    </LaTeX>
                  </FormulaBox>
                  <p className="text-slate-300 mb-4">
                    Soit une force <LaTeX>{'\\overrightarrow{F}'}</LaTeX> au
                    point d’application <LaTeX>{'P'}</LaTeX>. Le moment généré
                    par cette force au point <LaTeX>{'A'}</LaTeX> est donnée par
                    :
                  </p>
                  <FormulaBox title="Moment d'une force :" important>
                    <LaTeX>
                      {
                        '\\overrightarrow{M_A\\overrightarrow{F}}=\\overrightarrow{AP}\\wedge \\overrightarrow{F}'
                      }
                    </LaTeX>
                  </FormulaBox>
                  <p className="text-slate-300 mb-4">
                    Transporter un torseur est une action consistant à changer
                    le point de réduction d’un torseur d’un point{' '}
                    <LaTeX>{'A'}</LaTeX> à un point <LaTeX>{'B'}</LaTeX>. La
                    résultante des forces étant la même quelque soit le point
                    depuis lequel elle est observée, un transport de torseur
                    revient à exprimer le moment résultant au nouveau point de
                    réduction. Le moment au point <LaTeX>{'B'}</LaTeX> de{' '}
                    <LaTeX>{'\\overrightarrow{F}'}</LaTeX> lorsqu’il est connu
                    en <LaTeX>{'A'}</LaTeX> est donnée par la formule du
                    transport des moment (ou formule de Varignon) :
                  </p>
                  <FormulaBox title="Formule de Varignon :" important>
                    <LaTeX>
                      {
                        '\\overrightarrow{M_B\\overrightarrow{F}}=\\overrightarrow{M_A\\overrightarrow{F}}+\\overrightarrow{BA}\\wedge \\overrightarrow{F}'
                      }
                    </LaTeX>
                  </FormulaBox>
                  <Demonstration title="Formule de Varignon">
                    <p className="mb-3">
                      On exprime le moment de{' '}
                      <LaTeX>{'\\overrightarrow{F}'}</LaTeX> au point{' '}
                      <LaTeX>{'B'}</LaTeX> :
                    </p>
                    <div className="text-center">
                      <LaTeX>
                        {
                          '\\overrightarrow{M_B\\overrightarrow{F}}=\\overrightarrow{BP}\\wedge \\overrightarrow{F}'
                        }
                      </LaTeX>
                    </div>
                    <br />
                    <p className="mb-3">
                      D'après la relation de Chasles :{' '}
                      <LaTeX>
                        {
                          '\\overrightarrow{BP}=\\overrightarrow{BA}+\\overrightarrow{AP}'
                        }
                      </LaTeX>
                    </p>
                    <div className="text-center">
                      <LaTeX>
                        {
                          '\\overrightarrow{M_B\\overrightarrow{F}}=\\overrightarrow{AP}\\wedge \\overrightarrow{F}+\\overrightarrow{BA}\\wedge \\overrightarrow{F}'
                        }
                      </LaTeX>
                    </div>
                    <br />
                    <p className="mb-3">
                      Par définition :{' '}
                      <LaTeX>
                        {
                          '\\overrightarrow{M_A\\overrightarrow{F}}=\\overrightarrow{AP}\\wedge \\overrightarrow{F}'
                        }
                      </LaTeX>
                    </p>
                    <div className="text-center">
                      <LaTeX>
                        {
                          '\\overrightarrow{M_B\\overrightarrow{F}}=\\overrightarrow{M_A\\overrightarrow{F}}+\\overrightarrow{BA}\\wedge \\overrightarrow{F}'
                        }
                      </LaTeX>
                    </div>
                  </Demonstration>
                  <FormulaBox title="En résumé :" important>
                    <LaTeX>
                      {
                        '{\\left\\{\\mathcal{T}_{1\\to 0}\\right\\}}_{A,\\space \\mathfrak{R}}={\\left\\{\\begin{array}{cl}\\overrightarrow{R_{1\\to 0}}\\\\\\overrightarrow{M_{A,\\space 1\\to 0}}\\end{array}\\right\\}}_{A,\\space \\mathfrak{R}}={\\left\\{\\begin{array}{cl}\\sum_{i}{}{\\overrightarrow{F_{i,\\space 1\\to 0}}}\\\\\\sum_{i}{}{\\overrightarrow{AP_i}\\wedge \\overrightarrow{F_{i,\\space 1\\to 0}}}\\end{array}\\right\\}}_{A,\\space \\mathfrak{R}}={\\left\\{\\begin{array}{cl}X&L\\\\Y&M\\\\Z&N\\end{array}\\right\\}}_{A,\\space \\mathfrak{R}}'
                      }
                    </LaTeX>
                  </FormulaBox>
                </div>

                <div id="statique-4" className="scroll-mt-24">
                  <h3 className="text-xl font-semibold text-slate-200 mb-4">
                    Tableau des liaisons usuelles en statique
                  </h3>
                  <p className="text-slate-300 mb-4">
                    Les composantes du torseur des actions mécaniques
                    correspondent aux liaisons entre les solides concernés. Une
                    liberté de mouvement est définie par un <LaTeX>{'0'}</LaTeX>
                    , car il n’y a pas de force pour la bloquer. On donne alors
                    la forme des torseurs des liaisons usuelles.
                  </p>
                  <FormulaBox title="Tableau des liaisons usuelles :">
                    <table className="table-auto border-collapse border border-gray-400 mx-auto mt-6">
                      <thead>
                        <tr>
                          <th className="border border-gray-400 px-4 py-2 text-center">
                            Liaison
                          </th>
                          <th className="border border-gray-400 px-4 py-2 text-center">
                            Représentation 2D
                          </th>
                          <th className="border border-gray-400 px-4 py-2 text-center">
                            Représentation 3D
                          </th>
                          <th className="border border-gray-400 px-4 py-2 text-center">
                            DDL
                          </th>
                          <th className="border border-gray-400 px-4 py-2 text-center">
                            Torseur statique
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td className="border border-gray-400 px-4 py-2">
                            Encastrement
                          </td>
                          <td className="border border-gray-400 px-4 py-2">
                            <img
                              src="https://res.cloudinary.com/dgsvjcdfk/image/upload/v1756473548/Encastrement_2D_idxa3f.png"
                              className="w-[100%] h-auto object-cover rounded-lg mx-auto"
                            />
                          </td>
                          <td className="border border-gray-400 px-4 py-2 text-center">
                            <img
                              src="https://res.cloudinary.com/dgsvjcdfk/image/upload/v1756473553/Encastrement_3D_s0vmdn.png"
                              className="w-[100%] h-auto object-cover rounded-lg mx-auto"
                            />
                          </td>
                          <td className="border border-gray-400 px-4 py-2">
                            <LaTeX>{'0'}</LaTeX>
                          </td>
                          <td className="border border-gray-400 px-4 py-2">
                            <LaTeX>
                              {
                                '{\\left\\{\\begin{array}{cl}X&L\\\\Y&M\\\\Z&N\\end{array}\\right\\}}_{A,\\space \\mathfrak{R}}'
                              }
                            </LaTeX>
                          </td>
                        </tr>
                        <tr>
                          <td className="border border-gray-400 px-4 py-2">
                            Glissière de direction{' '}
                            <LaTeX>{'\\overrightarrow{x}'}</LaTeX>
                          </td>
                          <td className="border border-gray-400 px-4 py-2">
                            <img
                              src="https://res.cloudinary.com/dgsvjcdfk/image/upload/v1756473558/Glissi%C3%A8re_2D_xyuyky.png"
                              className="w-[100%] h-auto object-cover rounded-lg mx-auto"
                            />
                          </td>
                          <td className="border border-gray-400 px-4 py-2 text-center">
                            <img
                              src="https://res.cloudinary.com/dgsvjcdfk/image/upload/v1756473533/Glissi%C3%A8re_3D_ruhvyw.png"
                              className="w-[100%] h-auto object-cover rounded-lg mx-auto"
                            />
                          </td>
                          <td className="border border-gray-400 px-4 py-2">
                            <LaTeX>{'1'}</LaTeX>
                          </td>
                          <td className="border border-gray-400 px-4 py-2">
                            <LaTeX>
                              {
                                '{\\left\\{\\begin{array}{cl}0&L\\\\Y&M\\\\Z&N\\end{array}\\right\\}}_{A,\\space \\mathfrak{R}}'
                              }
                            </LaTeX>
                          </td>
                        </tr>
                        <tr>
                          <td className="border border-gray-400 px-4 py-2">
                            Pivot d'axe{' '}
                            <LaTeX>
                              {'\\left(A,\\space \\overrightarrow{x}\\right)'}
                            </LaTeX>
                          </td>
                          <td className="border border-gray-400 px-4 py-2">
                            <img
                              src="https://res.cloudinary.com/dgsvjcdfk/image/upload/v1756473581/Pivot_2D_pcdjyo.png"
                              className="w-[100%] h-auto object-cover rounded-lg mx-auto"
                            />
                          </td>
                          <td className="border border-gray-400 px-4 py-2 text-center">
                            <img
                              src="https://res.cloudinary.com/dgsvjcdfk/image/upload/v1756473576/Pivot_3D_fae4eb.png"
                              className="w-[100%] h-auto object-cover rounded-lg mx-auto"
                            />
                          </td>
                          <td className="border border-gray-400 px-4 py-2">
                            <LaTeX>{'1'}</LaTeX>
                          </td>
                          <td className="border border-gray-400 px-4 py-2">
                            <LaTeX>
                              {
                                '{\\left\\{\\begin{array}{cl}X&0\\\\Y&M\\\\Z&N\\end{array}\\right\\}}_{A,\\space \\mathfrak{R}}'
                              }
                            </LaTeX>
                          </td>
                        </tr>
                        <tr>
                          <td className="border border-gray-400 px-4 py-2">
                            Hélicoïdale d'axe{' '}
                            <LaTeX>
                              {'\\left(A,\\space \\overrightarrow{x}\\right)'}
                            </LaTeX>
                          </td>
                          <td className="border border-gray-400 px-4 py-2">
                            <img
                              src="https://res.cloudinary.com/dgsvjcdfk/image/upload/v1756473570/H%C3%A9lico%C3%AFdale_2D_lmpbuk.png"
                              className="w-[100%] h-auto object-cover rounded-lg mx-auto"
                            />
                          </td>
                          <td className="border border-gray-400 px-4 py-2 text-center">
                            <img
                              src="https://res.cloudinary.com/dgsvjcdfk/image/upload/v1756473564/H%C3%A9lico%C3%AFdale_3D_ct5h8i.png"
                              className="w-[100%] h-auto object-cover rounded-lg mx-auto"
                            />
                          </td>
                          <td className="border border-gray-400 px-4 py-2">
                            <LaTeX>{'1'}</LaTeX>
                          </td>
                          <td className="border border-gray-400 px-4 py-2">
                            <LaTeX>
                              {
                                '{\\left\\{\\begin{array}{cl}X&L\\\\Y&M\\\\Z&N\\end{array}\\right\\}}_{A,\\space \\mathfrak{R}}'
                              }
                            </LaTeX>
                          </td>
                        </tr>
                        <tr>
                          <td className="border border-gray-400 px-4 py-2">
                            Pivot glissant d'axe{' '}
                            <LaTeX>
                              {'\\left(A,\\space \\overrightarrow{x}\\right)'}
                            </LaTeX>
                          </td>
                          <td className="border border-gray-400 px-4 py-2">
                            <img
                              src="https://res.cloudinary.com/dgsvjcdfk/image/upload/v1756473626/Pivot_Glissant_2D_bkjs7l.png"
                              className="w-[100%] h-auto object-cover rounded-lg mx-auto"
                            />
                          </td>
                          <td className="border border-gray-400 px-4 py-2 text-center">
                            <img
                              src="https://res.cloudinary.com/dgsvjcdfk/image/upload/v1756473631/Pivot_Glissant_3D_qfzzke.png"
                              className="w-[100%] h-auto object-cover rounded-lg mx-auto"
                            />
                          </td>
                          <td className="border border-gray-400 px-4 py-2">
                            <LaTeX>{'2'}</LaTeX>
                          </td>
                          <td className="border border-gray-400 px-4 py-2">
                            <LaTeX>
                              {
                                '{\\left\\{\\begin{array}{cl}0&0\\\\Y&M\\\\Z&N\\end{array}\\right\\}}_{A,\\space \\mathfrak{R}}'
                              }
                            </LaTeX>
                          </td>
                        </tr>
                        <tr>
                          <td className="border border-gray-400 px-4 py-2">
                            Rotule à doigt de centre <LaTeX>{'A'}</LaTeX>{' '}
                            bloquée en <LaTeX>{'\\overrightarrow{x}'}</LaTeX>
                          </td>
                          <td className="border border-gray-400 px-4 py-2">
                            <img
                              src="https://res.cloudinary.com/dgsvjcdfk/image/upload/v1756473615/Rotule_%C3%80_Doigts_2D_djmwzj.png"
                              className="w-[100%] h-auto object-cover rounded-lg mx-auto"
                            />
                          </td>
                          <td className="border border-gray-400 px-4 py-2 text-center">
                            <img
                              src="https://res.cloudinary.com/dgsvjcdfk/image/upload/v1756473621/Rotule_%C3%80_Doigts_3D_vpiddm.png"
                              className="w-[100%] h-auto object-cover rounded-lg mx-auto"
                            />
                          </td>
                          <td className="border border-gray-400 px-4 py-2">
                            <LaTeX>{'2'}</LaTeX>
                          </td>
                          <td className="border border-gray-400 px-4 py-2">
                            <LaTeX>
                              {
                                '{\\left\\{\\begin{array}{cl}X&L\\\\Y&0\\\\Z&0\\end{array}\\right\\}}_{A,\\space \\mathfrak{R}}'
                              }
                            </LaTeX>
                          </td>
                        </tr>
                        <tr>
                          <td className="border border-gray-400 px-4 py-2">
                            Rotule de centre <LaTeX>{'A'}</LaTeX>
                          </td>
                          <td className="border border-gray-400 px-4 py-2">
                            <img
                              src="https://res.cloudinary.com/dgsvjcdfk/image/upload/v1756473604/Rotule_2D_l18dbz.png"
                              className="w-[100%] h-auto object-cover rounded-lg mx-auto"
                            />
                          </td>
                          <td className="border border-gray-400 px-4 py-2 text-center">
                            <img
                              src="https://res.cloudinary.com/dgsvjcdfk/image/upload/v1756473609/Rotule_3D_n4vh06.png"
                              className="w-[100%] h-auto object-cover rounded-lg mx-auto"
                            />
                          </td>
                          <td className="border border-gray-400 px-4 py-2">
                            <LaTeX>{'3'}</LaTeX>
                          </td>
                          <td className="border border-gray-400 px-4 py-2">
                            <LaTeX>
                              {
                                '{\\left\\{\\begin{array}{cl}X&0\\\\Y&0\\\\Z&0\\end{array}\\right\\}}_{A,\\space \\mathfrak{R}}'
                              }
                            </LaTeX>
                          </td>
                        </tr>
                        <tr>
                          <td className="border border-gray-400 px-4 py-2">
                            Plane de normale{' '}
                            <LaTeX>{'\\overrightarrow{y}'}</LaTeX>
                          </td>
                          <td className="border border-gray-400 px-4 py-2">
                            <img
                              src="https://res.cloudinary.com/dgsvjcdfk/image/upload/v1756473701/Plane_2D_b4b76i.png"
                              className="w-[100%] h-auto object-cover rounded-lg mx-auto"
                            />
                          </td>
                          <td className="border border-gray-400 px-4 py-2 text-center">
                            <img
                              src="https://res.cloudinary.com/dgsvjcdfk/image/upload/v1756473726/Plane_3D_cpybyp.png"
                              className="w-[100%] h-auto object-cover rounded-lg mx-auto"
                            />
                          </td>
                          <td className="border border-gray-400 px-4 py-2">
                            <LaTeX>{'3'}</LaTeX>
                          </td>
                          <td className="border border-gray-400 px-4 py-2">
                            <LaTeX>
                              {
                                '{\\left\\{\\begin{array}{cl}0&L\\\\Y&0\\\\0&N\\end{array}\\right\\}}_{A,\\space \\mathfrak{R}}'
                              }
                            </LaTeX>
                          </td>
                        </tr>
                        <tr>
                          <td className="border border-gray-400 px-4 py-2">
                            Annulaire en <LaTeX>{'A'}</LaTeX> d'axe{' '}
                            <LaTeX>
                              {'\\left(A,\\space \\overrightarrow{x}\\right)'}
                            </LaTeX>
                          </td>
                          <td className="border border-gray-400 px-4 py-2">
                            <img
                              src="https://res.cloudinary.com/dgsvjcdfk/image/upload/v1756473537/Annulaire_2D_ltekzn.png"
                              className="w-[100%] h-auto object-cover rounded-lg mx-auto"
                            />
                          </td>
                          <td className="border border-gray-400 px-4 py-2 text-center">
                            <img
                              src="https://res.cloudinary.com/dgsvjcdfk/image/upload/v1756473543/Annulaire_3D_x1lmzr.png"
                              className="w-[100%] h-auto object-cover rounded-lg mx-auto"
                            />
                          </td>
                          <td className="border border-gray-400 px-4 py-2">
                            <LaTeX>{'4'}</LaTeX>
                          </td>
                          <td className="border border-gray-400 px-4 py-2">
                            <LaTeX>
                              {
                                '{\\left\\{\\begin{array}{cl}0&0\\\\Y&0\\\\Z&0\\end{array}\\right\\}}_{A,\\space \\mathfrak{R}}'
                              }
                            </LaTeX>
                          </td>
                        </tr>
                        <tr>
                          <td className="border border-gray-400 px-4 py-2">
                            Rectiligne d'axe{' '}
                            <LaTeX>
                              {'\\left(A,\\space \\overrightarrow{x}\\right)'}
                            </LaTeX>{' '}
                            et de normale <LaTeX>{'\\overrightarrow{y}'}</LaTeX>
                          </td>
                          <td className="border border-gray-400 px-4 py-2">
                            <img
                              src="https://res.cloudinary.com/dgsvjcdfk/image/upload/v1756473593/Rectiligne_2D_rnrual.png"
                              className="w-[100%] h-auto object-cover rounded-lg mx-auto"
                            />
                          </td>
                          <td className="border border-gray-400 px-4 py-2 text-center">
                            <img
                              src="https://res.cloudinary.com/dgsvjcdfk/image/upload/v1756473598/Rectiligne_3D_k69fho.png"
                              className="w-[100%] h-auto object-cover rounded-lg mx-auto"
                            />
                          </td>
                          <td className="border border-gray-400 px-4 py-2">
                            <LaTeX>{'4'}</LaTeX>
                          </td>
                          <td className="border border-gray-400 px-4 py-2">
                            <LaTeX>
                              {
                                '{\\left\\{\\begin{array}{cl}0&0\\\\Y&0\\\\0&N\\end{array}\\right\\}}_{A,\\space \\mathfrak{R}}'
                              }
                            </LaTeX>
                          </td>
                        </tr>
                        <tr>
                          <td className="border border-gray-400 px-4 py-2">
                            Ponctuelle en <LaTeX>{'A'}</LaTeX> et de normale{' '}
                            <LaTeX>{'\\overrightarrow{y}'}</LaTeX>
                          </td>
                          <td className="border border-gray-400 px-4 py-2">
                            <img
                              src="https://res.cloudinary.com/dgsvjcdfk/image/upload/v1756473736/Ponctuelle_2D_rxuyxw.png"
                              className="w-[100%] h-auto object-cover rounded-lg mx-auto"
                            />
                          </td>
                          <td className="border border-gray-400 px-4 py-2 text-center">
                            <img
                              src="https://res.cloudinary.com/dgsvjcdfk/image/upload/v1756473587/Ponctuelle_3D_ryhqdk.png"
                              className="w-[100%] h-auto object-cover rounded-lg mx-auto"
                            />
                          </td>
                          <td className="border border-gray-400 px-4 py-2">
                            <LaTeX>{'5'}</LaTeX>
                          </td>
                          <td className="border border-gray-400 px-4 py-2">
                            <LaTeX>
                              {
                                '{\\left\\{\\begin{array}{cl}0&0\\\\Y&0\\\\0&0\\end{array}\\right\\}}_{A,\\space \\mathfrak{R}}'
                              }
                            </LaTeX>
                          </td>
                        </tr>
                        <tr>
                          <td className="border border-gray-400 px-4 py-2">
                            Libre (pas de contact){' '}
                            <LaTeX>
                              {'\\left(A,\\space \\overrightarrow{x}\\right)'}
                            </LaTeX>
                          </td>
                          <td className="border border-gray-400 px-4 py-2"></td>
                          <td className="border border-gray-400 px-4 py-2 text-center"></td>
                          <td className="border border-gray-400 px-4 py-2">
                            <LaTeX>{'6'}</LaTeX>
                          </td>
                          <td className="border border-gray-400 px-4 py-2">
                            <LaTeX>
                              {
                                '{\\left\\{\\begin{array}{cl}0&0\\\\0&0\\\\0&0\\end{array}\\right\\}}_{A,\\space \\mathfrak{R}}'
                              }
                            </LaTeX>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </FormulaBox>
                </div>
              </div>
            </section>

            {/* Section 2: Cinématique */}
            <section
              id="cinématique"
              className="scroll-mt-24 glass-card p-8 mb-8"
            >
              <h2 className="text-2xl font-bold text-slate-50 mb-6">
                2. Cinématique
              </h2>

              {/* Image pour la dynamique */}
              <div className="mb-6">
                <img
                  src="https://images.pexels.com/photos/159298/gears-cogs-machine-machinery-159298.jpeg?auto=compress&cs=tinysrgb&w=800"
                  alt="Mécanisme illustrant les forces et le mouvement"
                  className="w-full h-48 object-cover rounded-lg"
                />
                <p className="text-sm text-slate-400 mt-2 text-center italic">
                  Les engrenages : un exemple concret d'application des lois de
                  Newton
                </p>
              </div>

              <div className="space-y-6">
                <div id="cinématique-0" className="scroll-mt-24">
                  <h3 className="text-xl font-semibold text-slate-200 mb-4">
                    Référentiel
                  </h3>
                  <p className="text-slate-300 mb-4">
                    En mécanique, un mouvement est relatif, il dépend de
                    l’observateur. Un exemple très simple est celui d’un
                    observateur A dans une voiture en mouvement et un
                    observateur B immobile sur le bord de la route. Du point de
                    vue de l’observateur B, c’est la personne A qui est en
                    mouvement.
                  </p>
                  <p className="text-slate-300 mb-4">
                    La première étape dans l’étude d’un système est de définir
                    un référentiel. Un référentiel est composé d’un repère
                    d’espace, d’une origine et d’une horloge pour mesurer le
                    temps. Il est choisi en fonction de la situation.
                  </p>
                  <p className="text-slate-300 mb-4">
                    Un référentiel terrestre est centré sur le centre de Terre.
                    C’est un choix intéressant par exemple pour étudier le
                    mouvement d’un projectile en chute libre.
                  </p>
                  <p className="text-slate-300 mb-4">
                    Un référentiel galiléen ou inertiel est un référentiel dans
                    lequel le principe d’inertie – la première loi de Newton –
                    s’applique. Un objet soumis à des forces qui se compensent
                    se déplace en mouvement rectiligne uniforme. Un mouvement
                    rectiligne uniforme est un mouvement à vitesse constante,
                    l’accélération est nulle.
                  </p>
                  <Remark>
                    Remarque : Un référentiel terrestre n’est pas parfaitement
                    galiléen à cause de la rotation de la Terre.
                  </Remark>
                </div>

                <div id="cinématique-1" className="scroll-mt-24">
                  <h3 className="text-xl font-semibold text-slate-200 mb-4">
                    Position, Vitesse et Accélération
                  </h3>
                  <p className="text-slate-300 mb-4">
                    On décrit le mouvement avec des grandeurs vectorielles
                    fonction du temps. On note <LaTeX>{'O'}</LaTeX> l’origine du
                    repère et <LaTeX>{'M'}</LaTeX> un point de l’espace. La
                    position du point M par rapport à l’origine en fonction du
                    temps est donnée par le vecteur{' '}
                    <LaTeX>{'\\overrightarrow{OM}\\left(t\\right)'}</LaTeX>.
                  </p>
                  <FormulaBox
                    title="La vitesse est définie comme la variation du vecteur position par rapport au temps :"
                    important
                  >
                    <LaTeX>
                      {
                        '\\overrightarrow{v}\\left(t\\right)=\\frac{d\\overrightarrow{OM}\\left(t\\right)}{dt}'
                      }
                    </LaTeX>
                  </FormulaBox>
                  <FormulaBox
                    title="L’accélération est la variation de la vitesse par rapport au temps :"
                    important
                  >
                    <LaTeX>
                      {
                        '\\overrightarrow{a}\\left(t\\right)=\\frac{d\\overrightarrow{v}\\left(t\\right)}{dt}=\\frac{d^2\\overrightarrow{OM}\\left(t\\right)}{dt^2}'
                      }
                    </LaTeX>
                  </FormulaBox>
                  <p className="text-slate-300 mb-4">
                    Les équations horaires décrivent la position et la vitesse
                    d’un solide par intégrations successives de l’accélération.
                    Elles sont ensuite représentées dans un graphique.
                  </p>
                  <p className="text-slate-300 mb-4">
                    Les dérivées par rapport au temps sont parfois notées avec
                    un point. Le nombre de point correspond au nombre de fois
                    que l’on dérive. C’est la notation de Newton.
                  </p>
                  <FormulaBox title="Notation de Newton">
                    <LaTeX>
                      {
                        '\\overrightarrow{v}\\left(t\\right)=\\dot{\\overrightarrow{x}}\\left(t\\right)'
                      }
                    </LaTeX>{' '}
                    et{' '}
                    <LaTeX>
                      {
                        '\\overrightarrow{a}\\left(t\\right)=\\ddot{\\overrightarrow{x}}\\left(t\\right)'
                      }
                    </LaTeX>
                  </FormulaBox>
                </div>

                <div id="cinématique-2" className="scroll-mt-24">
                  <h3 className="text-xl font-semibold text-slate-200 mb-4">
                    Mouvement rectiligne
                  </h3>
                  <p className="text-slate-300 mb-4">
                    Un mouvement est rectiligne lorsque la trajectoire décrite
                    est une droite. Pour un tel mouvement, il est préférable de
                    choisir un repère cartésien pour le référentiel d’étude. Le
                    cas le plus simple est celui où l’accélération est nulle. On
                    parle alors de Mouvement Rectiligne Uniforme (MRU). Les
                    équations horaires s’écrivent :
                  </p>
                  <FormulaBox title="Équations horaires dans un MRU :">
                    <LaTeX>
                      {
                        '\\left\\{\\begin{array}{cl}\\overrightarrow{a}\\left(t\\right)=\\overrightarrow{0}\\\\\\overrightarrow{v}\\left(t\\right)=\\overrightarrow{v_0}+\\int_{0}^{t}{\\overrightarrow{a}\\left(\\tau\\right)d\\tau}=\\overrightarrow{v_0}\\\\\\overrightarrow{OM}\\left(t\\right)=\\overrightarrow{{OM}_0}+\\int_{0}^{t}{\\overrightarrow{v}\\left(\\tau\\right)d\\tau}=\\overrightarrow{v_0}t+\\overrightarrow{{OM}_0}\\end{array}\\right.'
                      }
                    </LaTeX>
                  </FormulaBox>
                  <p className="text-slate-300 mb-4">
                    Avec <LaTeX>{'\\overrightarrow{{OM}_0}'}</LaTeX> et{' '}
                    <LaTeX>{'\\overrightarrow{v_0}'}</LaTeX> respectivement les
                    vecteurs position et vitesse au début du mouvement étudié.
                    On remarque que pour un MRU, la vitesse est constante en
                    norme et en direction.
                  </p>
                  <p className="text-slate-300 mb-4">
                    Un Mouvement Rectiligne Uniformément Accéléré (MRUA) décrit
                    deux référentiels en mouvement relatif avec une accélération
                    constante.
                  </p>
                  <FormulaBox
                    title="Équations horaires dans un MRUA :"
                    important
                  >
                    <LaTeX>
                      {
                        '\\left\\{\\begin{array}{cl}\\overrightarrow{a}\\left(t\\right)=\\overrightarrow{a_0}\\\\\\overrightarrow{v}\\left(t\\right)=\\overrightarrow{a_0}t+\\overrightarrow{v_0}\\\\\\overrightarrow{OM}\\left(t\\right)=\\frac{1}{2}\\overrightarrow{a_0}t^2+\\overrightarrow{v_0}t+\\overrightarrow{{OM}_0}\\end{array}\\right.'
                      }
                    </LaTeX>
                  </FormulaBox>
                  <p className="text-slate-300 mb-4">
                    On remarque que dans le cas d’un MRUA, l’équation de la
                    vitesse est une fonction affine représentant ainsi
                    l’équation d’une droite, ce qui est bien descriptif d’un
                    mouvement rectiligne.
                  </p>
                  <Example title="Mouvement rectiligne uniforme">
                    <p className="mb-2">
                      On note <LaTeX>{'G'}</LaTeX> le centre de gravité du vélo
                      et{' '}
                      <LaTeX>
                        {
                          '\\mathfrak{R}=\\left(O,\\space \\overrightarrow{x},\\space \\overrightarrow{y},\\space \\overrightarrow{z}\\right)'
                        }
                      </LaTeX>
                      . On suppose l’accélération du point <LaTeX>{'G'}</LaTeX>{' '}
                      constante, telle que{' '}
                      <LaTeX>
                        {'\\overrightarrow{a_G}=a_0\\overrightarrow{x_0}'}
                      </LaTeX>{' '}
                      et <LaTeX>{'a_0=1\\space m.s^{-2}'}</LaTeX>. Le mouvement
                      est rectiligne uniforme et horizontale avec une vitesse
                      initiale de <LaTeX>{'10\\space km.h^{-1}'}</LaTeX> et une
                      position initiale <LaTeX>{'x_0=0\\space m'}</LaTeX>.
                    </p>
                    <img
                      src="https://res.cloudinary.com/dgsvjcdfk/image/upload/v1752833023/Sch%C3%A9ma_Cin%C3%A9matique_V%C3%A9lo_gnixnc.png"
                      className="w-[70%] h-auto object-cover rounded-lg mx-auto"
                    />
                    <p className="text-sm text-slate-400 mt-2 text-center italic">
                      Schéma de la situation
                    </p>
                    <p className="mb-2">
                      Il faut commencer par convertir les grandeurs dans les
                      mêmes unités :{' '}
                      <LaTeX>{'3.6\\space km.h^{-1}=1\\space m.s^{-1}'}</LaTeX>.
                    </p>
                    <p className="mb-2">
                      Equations horaires sur l’axe{' '}
                      <LaTeX>{'\\overrightarrow{x}'}</LaTeX> :
                    </p>
                    <img
                      src="https://res.cloudinary.com/dgsvjcdfk/image/upload/v1752833023/Sch%C3%A9ma_Cin%C3%A9matique_V%C3%A9lo_gnixnc.png"
                      className="w-[70%] h-auto object-cover rounded-lg mx-auto"
                    />
                    <p className="text-sm text-slate-400 mt-2 text-center italic">
                      Réprésentation graphique de la position, de la vitesse et
                      de l'accélération
                    </p>
                  </Example>
                  <p className="text-slate-300 mb-4">
                    Ces équations permettent par exemple de connaître
                    l’accélération, la vitesse et la position du vélo à un
                    instant <LaTeX>{'t'}</LaTeX>, la distance parcourue durant
                    un intervalle de temps <LaTeX>{'\\Delta t'}</LaTeX> ou
                    encore le temps écoulé pour parcourir une distance{' '}
                    <LaTeX>{'\\Delta x'}</LaTeX>.
                  </p>
                </div>

                <div id="cinématique-3" className="scroll-mt-24">
                  <h3 className="text-xl font-semibold text-slate-200 mb-4">
                    Mouvement circulaire et repère de Frenet
                  </h3>
                  <p className="text-slate-300 mb-4">
                    Un mouvement est circulaire lorsque la trajectoire décrit un
                    cercle ou un arc de cercle. Dans le cas d’un mouvement
                    circulaire, il n’est pas conseillé d’utiliser un repère
                    cartésien, car les composantes des grandeurs vectorielles
                    évoluent de façon non linéaire au cours du mouvement. Cela
                    conduit rapidement à des calculs considérablement lourds. On
                    utilise généralement un repère mobile polaire qui évolue
                    dans le sens du mouvement. C’est le repère de Frenet.
                  </p>
                  <p className="text-slate-300 mb-4">
                    Le repère de Frenet est un repère local. On considère un
                    mouvement circulaire de centre <LaTeX>{'O'}</LaTeX> et de
                    rayon <LaTeX>{'R'}</LaTeX> décrit par un solide représenté
                    par le point <LaTeX>{'M'}</LaTeX>. Le repère de Frenet est
                    alors centré sur <LaTeX>{'M'}</LaTeX>. On définit l’axe
                    tangent au mouvement <LaTeX>{'T'}</LaTeX> porté par le
                    vecteur unitaire <LaTeX>{'\\overrightarrow{u_T}'}</LaTeX> et
                    l’axe normal au mouvement <LaTeX>{'N'}</LaTeX> porté par le
                    vecteur unitaire <LaTeX>{'\\overrightarrow{u_N}'}</LaTeX>{' '}
                    dirigé vers le centre de rotation. Dans le cas d’un
                    mouvement circulaire en trois dimensions, on définit
                    également l’axe <LaTeX>{'B'}</LaTeX> porté par le vecteur
                    unitaire{' '}
                    <LaTeX>
                      {
                        '\\overrightarrow{u_B}=\\overrightarrow{u_T}\\wedge \\overrightarrow{u_N}'
                      }
                    </LaTeX>
                    .
                  </p>
                  <p className="text-slate-300 mb-4">
                    On décrit un mouvement circulaire à partir des grandeurs
                    angulaires. Lors du parcours du point <LaTeX>{'M'}</LaTeX>{' '}
                    sur le cercle, on note :
                    <ul>
                      <li style={{ textIndent: '2em' }}>
                        • <LaTeX>{'\\theta\\left(t\\right)'}</LaTeX> l’angle
                        parcouru au cours du temps en <LaTeX>{'rad'}</LaTeX>,
                        tel que <LaTeX>{'Rd\\theta=dl=dOM'}</LaTeX> un élément
                        de déplacement tangentiel à la trajectoire.
                      </li>
                      <li style={{ textIndent: '2em' }}>
                        • <LaTeX>{'\\omega\\left(t\\right)'}</LaTeX> la vitesse
                        angulaire en <LaTeX>{'rad.s^{-1}'}</LaTeX>, telle que{' '}
                        <LaTeX>
                          {
                            '\\omega\\left(t\\right)=\\frac{d\\theta\\left(t\\right)}{dt}'
                          }
                        </LaTeX>
                        . On a donc{' '}
                        <LaTeX>
                          {
                            '\\omega\\left(t\\right)=\\frac{v\\left(t\\right)}{R}'
                          }
                        </LaTeX>
                        .
                      </li>
                      <li style={{ textIndent: '2em' }}>
                        • <LaTeX>{'\\alpha\\left(t\\right)'}</LaTeX>{' '}
                        l’accélération angulaire en{' '}
                        <LaTeX>{'rad.s^{-2}'}</LaTeX>, telle que{' '}
                        <LaTeX>
                          {
                            '\\alpha\\left(t\\right)=\\frac{d\\omega\\left(t\\right)}{dt}=\\frac{d^2\\theta\\left(t\\right)}{dt^2}'
                          }
                        </LaTeX>
                        . On a donc{' '}
                        <LaTeX>
                          {
                            '\\alpha\\left(t\\right)=\\frac{a\\left(t\\right)}{R}'
                          }
                        </LaTeX>
                        .
                      </li>
                    </ul>
                  </p>
                  <FormulaBox title="Changement de repère :">
                    <p className="text-slate-300 mb-2">
                      Le passage du repère{' '}
                      <LaTeX>
                        {
                          '\\left(O,\\space \\overrightarrow{i},\\space \\overrightarrow{j}\\right)'
                        }
                      </LaTeX>{' '}
                      au repère{' '}
                      <LaTeX>
                        {
                          '\\left(O,\\space \\overrightarrow{u_T},\\space \\overrightarrow{u_N}\\right)'
                        }
                      </LaTeX>{' '}
                      permet d’écrire :
                    </p>
                    <LaTeX>
                      {
                        '\\left\\{\\begin{array}{cl}\\overrightarrow{u_T}=\\cos\\left(\\theta\\left(t\\right)\\right)\\overrightarrow{i}+\\sin\\left(\\theta\\left(t\\right)\\right)\\overrightarrow{j}\\\\\\overrightarrow{u_N}=-\\sin\\left(\\theta\\left(t\\right)\\right)\\overrightarrow{i}+\\cos\\left(\\theta\\left(t\\right)\\right)\\overrightarrow{j}\\end{array}\\right.'
                      }
                    </LaTeX>
                  </FormulaBox>
                  <Remark>
                    Remarque : Les vecteurs unitaires dépendent du temps{' '}
                    <LaTeX>{'t'}</LaTeX>, il faut alors faire attention lorsque
                    l'on les dérives.
                  </Remark>
                  <FormulaBox title="Dérivée des vecteurs unitaires :">
                    <LaTeX>
                      {
                        '\\left\\{\\begin{array}{cl}\\frac{d\\overrightarrow{u_T}}{dt}=\\frac{d\\theta\\left(t\\right)}{dt}\\left(-\\sin\\left(\\theta\\left(t\\right)\\right)\\overrightarrow{i}+\\cos\\left(\\theta\\left(t\\right)\\right)\\overrightarrow{j}\\right)=\\omega\\left(t\\right)\\overrightarrow{u_N}\\\\\\frac{d\\overrightarrow{u_N}}{dt}=\\frac{d\\theta\\left(t\\right)}{dt}\\left(-\\cos\\left(\\theta\\left(t\\right)\\right)\\overrightarrow{i}-\\sin\\left(\\theta\\left(t\\right)\\right)\\overrightarrow{j}\\right)=-\\omega\\left(t\\right)\\overrightarrow{u_T}\\end{array}\\right.\\Rightarrow\\left\\{\\begin{array}{cl}\\frac{d\\overrightarrow{u_T}}{dt}=\\frac{v\\left(t\\right)}{R}\\overrightarrow{u_N}\\\\\\frac{d\\overrightarrow{u_N}}{dt}=-\\frac{v\\left(t\\right)}{R}\\overrightarrow{u_T}\\end{array}\\right.'
                      }
                    </LaTeX>
                  </FormulaBox>
                  <p className="text-slate-300 mb-4">
                    Cette dernière égalité permet d’exprimer simplement le
                    vecteur accélération dans le repère de Frenet permettant
                    ensuite d’exprimer les équations horaires.
                  </p>
                  <FormulaBox
                    title="Vecteur accélération dans le repère de Frenet :"
                    important
                  >
                    <LaTeX>
                      {
                        '\\overrightarrow{a}\\left(t\\right)=\\frac{dv\\left(t\\right)}{dt}\\overrightarrow{u_T}+\\frac{v^2\\left(t\\right)}{R}\\overrightarrow{u_N}'
                      }
                    </LaTeX>
                  </FormulaBox>
                  <Demonstration title="Vecteur accélération dans le repère de Frenet">
                    <p className="mb-3">Par définition :</p>
                    <div className="text-center">
                      <LaTeX>
                        {
                          '\\overrightarrow{a}\\left(t\\right)=\\frac{d\\overrightarrow{v}\\left(t\\right)}{dt}'
                        }
                      </LaTeX>
                      <br />
                      <LaTeX>
                        {
                          '=\\frac{d\\left(v\\left(t\\right).\\overrightarrow{u_T}\\right)}{dt}'
                        }
                      </LaTeX>
                      , car la vitesse est tangente à la trajectoire
                    </div>
                    <br />
                    <p className="mb-3">
                      Dérivation de la forme{' '}
                      <LaTeX>{'d\\left(uv\\right)=vdu+udv'}</LaTeX> :
                    </p>
                    <div className="text-center">
                      <LaTeX>
                        {
                          '\\overrightarrow{a}\\left(t\\right)=\\frac{dv\\left(t\\right)}{dt}\\overrightarrow{u_T}+v\\left(t\\right)\\frac{d\\overrightarrow{u_T}}{dt}'
                        }
                      </LaTeX>
                    </div>
                    <br />
                    <p className="mb-3">
                      Dérivation du vecteur{' '}
                      <LaTeX>{'\\overrightarrow{u_T}'}</LaTeX> :
                    </p>
                    <div className="text-center">
                      <LaTeX>
                        {
                          '\\overrightarrow{a}\\left(t\\right)=\\frac{dv\\left(t\\right)}{dt}\\overrightarrow{u_T}+\\frac{v^2\\left(t\\right)}{R}\\overrightarrow{u_N}'
                        }
                      </LaTeX>
                    </div>
                  </Demonstration>
                  <p className="text-slate-300 mb-4">
                    La composante de l’accélération selon{' '}
                    <LaTeX>{'\\overrightarrow{u_T}'}</LaTeX> est l’accélération
                    dans le sens du mouvement, c’est l’accélération tangentielle{' '}
                    <LaTeX>{'\\overrightarrow{a_T}'}</LaTeX>. On y retrouve
                    l’expression de l’accélération dans le cas d’un mouvement
                    rectiligne. La deuxième composant est l’accélération
                    centripète <LaTeX>{'\\overrightarrow{u_N}'}</LaTeX>. Cette
                    dernière s’oppose à un phénomène bien connu, l’effet
                    centrifuge. En effet, lorsque l’on se trouve dans un système
                    en rotation, par exemple une voiture négociant un virage, on
                    subit une accélération qui nous entraîne vers l’extérieur du
                    virage. On emploi abusivement le terme de force centrifuge.
                    Il ne s’agit pas d’une force au même titre que les forces à
                    distance ou les forces de contact, c’est pourquoi il est
                    plus juste de parler d’effet centrifuge, mais qui se ressent
                    comme une force de norme <LaTeX>{'m\\frac{v^2}{R}'}</LaTeX>,
                    avec <LaTeX>{'m'}</LaTeX> la masse (<LaTeX>{'kg'}</LaTeX>).
                    Ces forces fictives sont cependant parfois appelée forces
                    d’entraînement.
                  </p>
                  <Remark>
                    Le facteur <LaTeX>{'\\frac{1}{R}'}</LaTeX> très présent dans
                    cette partie, est ce que l’on appelle la courbure d’un arc,
                    il vaut <LaTeX>{'\\frac{1}{R}'}</LaTeX> pour le cercle. La
                    courbure est homogène à l’inverse d’une longueur et exprime
                    l’importance avec laquelle l’arc se détache d’une droite :
                    une courbure élevée traduit un arc proche d’une portion de
                    droite. En analysant ce qu’il se passe dans la condition
                    limite, lorsque <LaTeX>{'R'}</LaTeX> tend vers l’infini,{' '}
                    <LaTeX>{'\\frac{1}{R}'}</LaTeX> tend vers{' '}
                    <LaTeX>{'0'}</LaTeX>, la composante normale de
                    l’accélération devient nulle, on se retrouve avec les mêmes
                    équations que pour les mouvements rectilignes. Un cercle
                    dont le rayon est très grand, apparaît localement comme une
                    droite tout comme la Terre nous apparaît plate à notre
                    échelle.
                  </Remark>
                  <p className="text-slate-300 mb-4">
                    De même que pour les mouvements rectilignes, on parle de
                    Mouvement Circulaire Uniforme (MCU) lorsque que
                    l’accélération angulaire est nulle, la vitesse angulaire est
                    par conséquent constante. De ce fait, la vitesse
                    tangentielle l’est aussi, car le rayon est le même à tout
                    instant du mouvement. On déduit également que la vitesse
                    normale est nulle et la norme du vecteur{' '}
                    <LaTeX>{'\\overrightarrow{OM}'}</LaTeX> est constante égale
                    à <LaTeX>{'R'}</LaTeX>, le point <LaTeX>{'M'}</LaTeX> ne
                    s’éloigne ni ne se rapproche du centre <LaTeX>{'O'}</LaTeX>.
                  </p>
                  <FormulaBox title="Équations horaires dans un MCU :">
                    <LaTeX>
                      {
                        '\\left\\{\\begin{array}{cl}\\alpha\\left(t\\right)=0\\\\\\omega\\left(t\\right)={\\omega}_0+\\int_{0}^{t}{\\alpha\\left(\\tau\\right)d\\tau}={\\omega}_0\\\\\\theta\\left(t\\right)={\\theta}_0+\\int_{0}^{t}{\\omega\\left(\\tau\\right)d\\tau}={\\omega}_0t+{\\theta}_0\\end{array}\\right.\\Rightarrow\\left\\{\\begin{array}{cl}\\overrightarrow{a}\\left(t\\right)=\\frac{d\\overrightarrow{v}\\left(t\\right)}{dt}=R{\\omega}_0\\frac{du_T}{dt}=R{{\\omega}_0}^2\\overrightarrow{u_N}\\\\\\overrightarrow{v}\\left(t\\right)=\\frac{d\\overrightarrow{OM}}{dt}=-R\\frac{d\\overrightarrow{u_N}}{dt}=R{\\omega}_0\\overrightarrow{u_T}\\\\\\overrightarrow{OM}\\left(t\\right)=-R\\overrightarrow{u_N}\\end{array}\\right.'
                      }
                    </LaTeX>
                  </FormulaBox>
                  <p className="text-slate-300 mb-4">
                    Un Mouvement Circulaire Uniformément Accéléré (MCUA) est un
                    mouvement circulaire où l’accélération angulaire est
                    constante.
                  </p>
                  <FormulaBox
                    title="Équations horaires dans un MCUA :"
                    important
                  >
                    <LaTeX>
                      {
                        '\\left\\{\\begin{array}{cl}\\alpha\\left(t\\right)={\\alpha}_0\\\\\\omega\\left(t\\right)={\\alpha}_0t+{\\omega}_0\\\\\\theta\\left(t\\right)=\\frac{1}{2}{\\alpha}_0t^2+{\\omega}_0t+{\\theta}_0\\end{array}\\right.\\Rightarrow\\left\\{\\begin{array}{cl}\\overrightarrow{a}\\left(t\\right)=R{\\alpha}_0\\overrightarrow{u_T}+R{\\left({\\alpha}_0t+{{\\omega}_0}\\right)}^2\\overrightarrow{u_N}\\\\\\overrightarrow{v}\\left(t\\right)=R\\left({\\alpha}_0t+{\\omega}_0\\right)\\overrightarrow{u_T}\\\\\\overrightarrow{OM}\\left(t\\right)=-R\\overrightarrow{u_N}\\end{array}\\right.'
                      }
                    </LaTeX>
                  </FormulaBox>
                  <p className="text-slate-300 mb-4">
                    On remarque que l’accélération possède cette fois une
                    composante tangentielle qui est conséquence de la variation
                    de la vitesse.
                  </p>
                </div>

                <div id="cinématique-4" className="scroll-mt-24">
                  <h3 className="text-xl font-semibold text-slate-200 mb-4">
                    Torseur cinématique
                  </h3>
                  <p className="text-slate-300 mb-4">
                    Le torseur cinématique permet de décrire le champ de vitesse
                    de translation <LaTeX>{'\\overrightarrow{V}'}</LaTeX> et
                    rotation <LaTeX>{'\\overrightarrow{\\Omega}'}</LaTeX> d’un
                    ensemble <LaTeX>{'1'}</LaTeX> par rapport à un ensemble{' '}
                    <LaTeX>{'0'}</LaTeX>. La résultante du torseur cinématique
                    est le vecteur rotation{' '}
                    <LaTeX>{'\\overrightarrow{\\Omega}'}</LaTeX>. Tous les
                    points appartenant à la même classe d’équivalent sont en
                    rotation autour du même point à vitesse angulaire égale. On
                    appelle ce point le Centre Instantané de Rotation (CIR)
                    représenté par le point <LaTeX>{'I'}</LaTeX> (dans l’espace,
                    on parle d’axe instantané de rotation et il est représenté
                    par une droite). En revanche, la vitesse de translation de
                    chaque point par rapport au CIR dépend de la distance entre
                    le point considéré et <LaTeX>{'I'}</LaTeX>. Ce que l’on
                    observé très bien dans l’étude des mouvements circulaires.
                    La vitesse est proportionnelle au rayon de la trajectoire.
                    Ainsi, il est nécessaire de préciser le point considéré dans
                    l’expression du vecteur vitesse.
                  </p>
                  <FormulaBox title="Torseur cinématique :" important>
                    <LaTeX>
                      {
                        '{\\left\\{{\\mathcal{V}}_{1\\to 0}\\right\\}}_{A,\\space \\mathfrak{R}}={\\left\\{\\overrightarrow{{\\Omega}_{1\\to 0}}\\right\\}}_{A,\\space \\mathfrak{R}}'
                      }
                    </LaTeX>{' '}
                    et{' '}
                    <LaTeX>
                      {
                        '\\overrightarrow{V_{A,\\space 1\\to 0}}=\\overrightarrow{AI}\\wedge \\overrightarrow{{\\Omega}_{1\\to 0}}'
                      }
                    </LaTeX>
                  </FormulaBox>
                  <p className="text-slate-300 mb-4">
                    La méthode de transport du torseur cinématique du point{' '}
                    <LaTeX>{'A'}</LaTeX> au point <LaTeX>{'B'}</LaTeX> et
                    équivalent à celle du torseur des actions mécaniques. Le
                    vecteur rotation ne dépend pas du point de réduction, il est
                    donc le même quelque soit le point considéré. Pour le
                    vecteur vitesse, on applique la formule de Varignon :
                  </p>
                  <FormulaBox title="Torseur cinématique :" important>
                    <LaTeX>
                      {
                        '\\overrightarrow{V_{B,\\space 1\\to 0}}=\\overrightarrow{V_{A,\\space 1\\to 0}}+\\overrightarrow{BA}\\wedge \\overrightarrow{{\\Omega}_{1\\to 0}}'
                      }
                    </LaTeX>
                  </FormulaBox>
                  <p className="text-slate-300 mb-4">
                    En mécanique newtonienne – à notre échelle – les vitesses
                    s’additionnent. Une balle lancée à une vitesse de{' '}
                    <LaTeX>{'v_1'}</LaTeX> depuis un véhicule en mouvement par
                    rapport à la route à une vitesse <LaTeX>{'v_2'}</LaTeX> dans
                    le même sens que <LaTeX>{'v_1'}</LaTeX>, la balle se
                    déplacera à une vitesse <LaTeX>{'v_1+v_2'}</LaTeX> par
                    rapport à la route. Ou encore, une personne marchant sur un
                    tapis roulant à la même vitesse que le tapis mais en sens
                    opposé, apparaîtra immobile pour un observateur extérieur.
                    C’est la loi de composition des mouvements.
                  </p>
                  <FormulaBox title="Torseur cinématique :" important>
                    <LaTeX>
                      {
                        '\\overrightarrow{V_{2\\to 0}}=\\overrightarrow{V_{2\\to 1}}+\\overrightarrow{V_{1\\to 0}}'
                      }
                    </LaTeX>
                  </FormulaBox>
                </div>

                <div id="cinématique-5" className="scroll-mt-24">
                  <h3 className="text-xl font-semibold text-slate-200 mb-4">
                    Tableau des liaisons usuelles
                  </h3>
                </div>
              </div>
            </section>

            {/* Section 3: Cinétique */}
            <section
              id="cinétique"
              className="scroll-mt-24 glass-card p-8 mb-8"
            >
              <h2 className="text-2xl font-bold text-slate-50 mb-6">
                3. Cinétique
              </h2>

              {/* Image pour l'énergie */}
              <div className="mb-6">
                <img
                  src="https://images.pexels.com/photos/2280571/pexels-photo-2280571.jpeg?auto=compress&cs=tinysrgb&w=800"
                  alt="Transformation d'énergie en mécanique"
                  className="w-full h-48 object-cover rounded-lg"
                />
                <p className="text-sm text-slate-400 mt-2 text-center italic">
                  Les transformations d'énergie sont au cœur de la mécanique
                </p>
              </div>

              <div className="space-y-6">
                <p className="text-slate-300 mb-4">
                  Avant d’étudier la dynamique et les causes du mouvement, il
                  est important de connaître les grandeurs mécaniques associées
                  au mouvement. Ces grandeurs ne sont pas arbitraires, elles
                  sont liées à des propriétés fondamentales de l’espace et du
                  temps. C’est là qu’intervient un théorème majeur de la
                  physique moderne, le théorème de Noether.
                </p>
                <div id="cinétique-0" className="scroll-mt-24">
                  <h3 className="text-xl font-semibold text-slate-200 mb-4">
                    Le théorème de Noether
                  </h3>
                  <p className="text-slate-300 mb-4">
                    Ce théorème fût formulé par Emmy Noether en 1915 et affirme
                    – de façon simplifiée – que chaque symétrie de
                    l’espace-temps correspond à une loi de conservation. Prenons
                    une expérience, si le résultat d’une expérience est
                    invariant au changement d’un paramètre, alors une grandeur
                    physique est conservée. Considérons une expérience comme
                    lancer un objet ou une réaction chimique et on isole cette
                    expérience des perturbations extérieures. On constate que le
                    résultat de l’expérience est le même peu importe où elle est
                    effectuée dans l’univers à condition que les autres
                    paramètres initiaux soient inchangés. On dit que l’univers
                    est symétrique par translation. D’après le théorème de
                    Noether, une grandeur physique est conservée. L’univers
                    possède un certain nombre de symétrie, par la suite nous
                    nous en intéresserons à trois :
                    <ul>
                      <li style={{ textIndent: '2em' }}>
                        • Invariance par translation{' '}
                        <LaTeX>{'\\Longrightarrow'}</LaTeX> conservation de la
                        quantité de mouvement{' '}
                        <LaTeX>{'\\overrightarrow{p}'}</LaTeX> (
                        <LaTeX>{'kg.m.s^{-1}'}</LaTeX>)
                      </li>
                      <li style={{ textIndent: '2em' }}>
                        • Invariance par rotation{' '}
                        <LaTeX>{'\\Longrightarrow'}</LaTeX> conservation du
                        moment cinétique ou quantité de mouvement de rotation{' '}
                        <LaTeX>{'\\overrightarrow{L}'}</LaTeX> (
                        <LaTeX>{'kg.m^2.s^{-1}'}</LaTeX>)
                      </li>
                      <li style={{ textIndent: '2em' }}>
                        • Invariance dans le temps{' '}
                        <LaTeX>{'\\Longrightarrow'}</LaTeX> conservation de
                        l’énergie <LaTeX>{'E'}</LaTeX> (<LaTeX>{'J'}</LaTeX>)
                      </li>
                    </ul>
                  </p>
                </div>

                <div id="cinétique-1" className="scroll-mt-24">
                  <h3 className="text-xl font-semibold text-slate-200 mb-4">
                    Torseur cinétique
                  </h3>
                  <p className="text-slate-300 mb-4">
                    Le torseur cinétique regroupe les grandeurs cinétiques : le
                    vecteur quantité de mouvement dont il est la résultante et
                    le vecteur moment cinétique. Le vecteur quantité de
                    mouvement s’exprime à partir du vecteur vitesse{' '}
                    <LaTeX>{'\\overrightarrow{V}'}</LaTeX>. Soit un ensemble
                    matériel <LaTeX>{'\\Sigma'}</LaTeX> et un point matériel{' '}
                    <LaTeX>{'M\\in\\Sigma'}</LaTeX>.
                  </p>
                  <FormulaBox title="Vecteur quantité de mouvement :">
                    <LaTeX>
                      {
                        '\\overrightarrow{p}=\\int_{M\\in\\Sigma}{}{\\overrightarrow{V}\\left(M\\right)dm}'
                      }
                    </LaTeX>
                  </FormulaBox>
                  <p className="text-slate-300 mb-4">
                    Le moment cinétique est le moment de la quantité de
                    mouvement par rapport à un point <LaTeX>{'A'}</LaTeX>. Il
                    représente la répartition de la quantité de mouvement autour
                    du point <LaTeX>{'A'}</LaTeX>.
                  </p>
                  <FormulaBox title="Moment cinétique :">
                    <LaTeX>
                      {
                        '\\overrightarrow{L}=\\int_{M\\in\\Sigma}{}{\\overrightarrow{AM}\\wedge \\overrightarrow{V}\\left(M\\right)dm}'
                      }
                    </LaTeX>
                  </FormulaBox>
                  <p className="text-slate-300 mb-4">
                    On exprime le torseur cinétique d’un ensemble{' '}
                    <LaTeX>{'1'}</LaTeX> sur un ensemble <LaTeX>{'0'}</LaTeX>{' '}
                    par rapport au point <LaTeX>{'A'}</LaTeX>.
                  </p>
                  <FormulaBox title="Torseur cinétique :" important>
                    <LaTeX>
                      {
                        '{\\left\\{{\\mathcal{C}}_{1\\to 0}\\right\\}}_{A,\\space \\mathfrak{R}}={\\left\\{\\begin{array}{cl}\\overrightarrow{p_{1\\to 0}}\\\\\\overrightarrow{L_{A,\\space 1\\to 0}}\\end{array}\\right\\}}_{A,\\space \\mathfrak{R}}'
                      }
                    </LaTeX>
                  </FormulaBox>
                  <p className="text-slate-300 mb-4">
                    On applique la formule de Varignon pour transporter le
                    vecteur moment cinétique du point <LaTeX>{'A'}</LaTeX> au
                    point <LaTeX>{'B'}</LaTeX> :
                  </p>
                  <FormulaBox title="Formule de Varignon :">
                    <LaTeX>
                      {
                        '\\overrightarrow{L_{B,\\space 1\\to 0}}=\\overrightarrow{L_{A,\\space 1\\to 0}}+\\overrightarrow{BA}\\wedge \\overrightarrow{p_{1\\to 0}}'
                      }
                    </LaTeX>
                  </FormulaBox>
                </div>

                <div id="cinétique-2" className="scroll-mt-24">
                  <h3 className="text-xl font-semibold text-slate-200 mb-4">
                    Puissance cinétique et Énergie cinétique
                  </h3>
                  <p className="text-slate-300 mb-4">
                    La puissance cinétique <LaTeX>{'P'}</LaTeX> (
                    <LaTeX>{'W'}</LaTeX>) est la puissance instantanée
                    développée par les actions mécaniques sur un ensemble
                    matériel. Elle s’exprime comme le comoment des torseurs
                    statique et cinématique.
                  </p>
                  <FormulaBox title="Formule de Varignon :" important>
                    <LaTeX>
                      {
                        'P={\\left\\{{\\mathcal{T}}_{1\\to 0}\\right\\}}_{A,\\space \\mathfrak{R}}\\odot{\\left\\{{\\mathcal{V}}_{1\\to 0}\\right\\}}_{A,\\space \\mathfrak{R}}=\\overrightarrow{R_{1\\to 0}}.\\overrightarrow{V_{A,\\space 1\\to 0}}+\\overrightarrow{M_{A,\\space 1\\to 0}}.\\overrightarrow{{\\Omega}_{1\\to 0}}'
                      }
                    </LaTeX>
                  </FormulaBox>
                  <p className="text-slate-300 mb-4">
                    L’énergie cinétique <LaTeX>{'E_c'}</LaTeX> est l’énergie que
                    possède un corps en mouvement. Un corps est au repos lorsque
                    son énergie cinétique est nulle, donc lorsque sa vitesse et
                    sa vitesse de rotation sont toutes deux nulles. On
                    interprète la puissance comme le taux de variation de
                    l’énergie, le débit auquel l’énergie est transférée :{' '}
                    <LaTeX>{'1\\space W=1\\space J.s^{-1}'}</LaTeX>.
                  </p>
                  <FormulaBox title="Énergie cinétique :" important>
                    <LaTeX>{'E=Pt\\Leftrightarrow dE=Pdt'}</LaTeX>
                  </FormulaBox>
                  <p className="text-slate-300 mb-4">
                    L’énergie cinétique sera approfondie plus tard.
                  </p>
                </div>
              </div>
            </section>

            {/* Section 4: Dynamique */}
            <section
              id="dynamique"
              className="scroll-mt-24 glass-card p-8 mb-8"
            >
              <h2 className="text-2xl font-bold text-slate-50 mb-6">
                4. Dynamique
              </h2>

              {/* Image pour les oscillations */}
              <div className="mb-6">
                <img
                  src="https://images.pexels.com/photos/2280568/pexels-photo-2280568.jpeg?auto=compress&cs=tinysrgb&w=800"
                  alt="Pendule simple illustrant les oscillations"
                  className="w-full h-48 object-cover rounded-lg"
                />
                <p className="text-sm text-slate-400 mt-2 text-center italic">
                  Le pendule simple : archétype de l'oscillateur harmonique
                </p>
              </div>

              <div className="space-y-6">
                <p className="text-slate-300 mb-4">
                  Lors de l’étude d’un système mécanique, l’accélération n’est
                  pas toujours connue et n’est même pas toujours constante. Pour
                  la déterminer, nous devons nous intéresser aux actions qui
                  affectent le mouvement. La dynamique repose sur les trois lois
                  fondamentales du mouvement formulées par Isaac Newton au{' '}
                  <LaTeX>{'{XVII}^{ème}'}</LaTeX> siècle.
                </p>
                <div id="dynamique-0" className="scroll-mt-24">
                  <h3 className="text-xl font-semibold text-slate-200 mb-4">
                    Première loi de Newton : Principe d’inertie
                  </h3>
                  <p className="text-slate-300 mb-4">
                    Enoncé :{' '}
                    <em>
                      Dans un référentiel galiléen, tout corps isolé ou soumis à
                      des forces qui se compensent reste au repos ou en
                      mouvement rectiligne uniforme.
                    </em>
                  </p>
                  <p className="text-slate-300 mb-4">
                    Pour rappel, un mouvement rectiligne est dit uniforme
                    lorsque l’accélération est nulle. La vitesse est donc
                    constante. Un corps au repos dans le cas particulier où la
                    vitesse nulle. Le principe d’inertie nous dit que si l’on
                    exerce aucune force sur un objet alors s’il est au repos, il
                    le restera et s’il possède une vitesse non nulle, alors son
                    mouvement décrira une ligne droite sur un temps infini.
                    Prenons l’exemple d’une balle dans plusieurs situations :
                    <ul>
                      <li style={{ textIndent: '2em' }}>
                        • Si la balle est immobile sur le sol, elle ne bougera
                        que si l’on exerce une quelconque force dessus.
                        L’origine de cette force n’est pas nécessairement
                        humaine, elle peut être dû au vent ou à la gravité.
                      </li>
                      <li style={{ textIndent: '2em' }}>
                        • Si l’on confère à la balle une vitesse initiale sur le
                        sol, elle ne conservera pas son mouvement éternellement,
                        car des forces agissent dessus comme les frottements du
                        sol. De plus, si le sol n’est pas parfaitement plat, des
                        forces de réaction et de gravité affecteront la nature
                        du mouvement.
                      </li>
                      <li style={{ textIndent: '2em' }}>
                        • Si nous donnons maintenant une nouvelle impulsion à la
                        balle, mais cette fois dans l’espace, à grande distance
                        de tout astre massif. La balle ne subit alors aucune
                        force (pas de frottements liés à l’air et pas de
                        gravité). La balle dérivera dans l’espace en ligne
                        droite toujours avec la même vitesse jusqu’à rencontrer
                        un obstacle ou se rapprocher suffisamment d’un astre
                        pour que son mouvement soit dénaturisé.
                      </li>
                    </ul>
                  </p>
                  <p className="text-slate-300 mb-4">
                    On note <LaTeX>{'S'}</LaTeX> le système étudié (la balle
                    dans l’exemple précédent),{' '}
                    <LaTeX>{'\\overrightarrow{F_{ext\\to S}}'}</LaTeX> les
                    forces extérieures agissant sur le système (la gravité par
                    exemple) et <LaTeX>{'\\overrightarrow{v_G}'}</LaTeX> la
                    vitesse du centre de gravité <LaTeX>{'G'}</LaTeX> de{' '}
                    <LaTeX>{'S'}</LaTeX>.
                  </p>
                  <FormulaBox title="Vecteur quantité de mouvement :">
                    <LaTeX>
                      {
                        '\\sum_{}^{}{\\overrightarrow{F_{ext\\to S}}}=\\overrightarrow{0}\\Leftrightarrow\\overrightarrow{v_G}=constante'
                      }
                    </LaTeX>
                  </FormulaBox>
                </div>

                <div id="dynamique-1" className="scroll-mt-24">
                  <h3 className="text-xl font-semibold text-slate-200 mb-4">
                    Deuxième loi de Newton : Principe Fondamentale de la
                    Dynamique (PFD)
                  </h3>
                  <p className="text-slate-300 mb-4">
                    Enoncé :{' '}
                    <em>
                      Dans un référentiel galiléen, la somme des forces
                      appliquées à un corps est égale à la dérivée de sa
                      quantité de mouvement par rapport au temps.
                    </em>
                  </p>
                  <FormulaBox title="Vecteur quantité de mouvement :">
                    <LaTeX>
                      {
                        '\\sum_{}^{}{\\overrightarrow{F_{ext\\to S}}}=\\frac{d\\overrightarrow{p}}{dt}'
                      }
                    </LaTeX>
                    , avec{' '}
                    <LaTeX>
                      {'\\overrightarrow{p}=m\\overrightarrow{v_G}'}
                    </LaTeX>{' '}
                    et <LaTeX>{'m'}</LaTeX> la masse
                  </FormulaBox>
                  <p className="text-slate-300 mb-4">
                    Il faut interpréter une force comme la cause du mouvement.
                    Si les forces ne sont pas compensées, alors cela affecte le
                    mouvement. On suppose la masse constante et non nulle.
                  </p>
                  <FormulaBox title="Vecteur quantité de mouvement :">
                    <LaTeX>
                      {
                        '\\sum_{}^{}{\\overrightarrow{F_{ext\\to S}}}=\\frac{d\\left(m\\overrightarrow{v_G}\\right)}{dt}=m\\frac{d\\overrightarrow{v_G}}{dt}=m\\overrightarrow{a_G}'
                      }
                    </LaTeX>
                  </FormulaBox>
                  <p className="text-slate-300 mb-4">
                    Nous connaissons généralement le PFD sous cette dernière
                    égalité. La somme des forces qui s’appliquent au système est
                    proportionnelle à la masse. Lorsque la masse augmente,
                    l’accélération du point <LaTeX>{'G'}</LaTeX> diminue, on
                    interprète donc la masse comme la difficulté à mettre un
                    objet en translation. On remarque également que la direction
                    de <LaTeX>{'\\overrightarrow{a_G}'}</LaTeX> est celle de la
                    force résultante.
                  </p>
                  <p className="text-slate-300 mb-4">
                    Le PFD implique le principe d’inertie. La masse est supposée
                    non nulle, ce qui implique que lorsque les forces se
                    compensent (
                    <LaTeX>
                      {
                        '\\sum_{}^{}{\\overrightarrow{F_{ext\\to S}}}=\\overrightarrow{0}'
                      }
                    </LaTeX>
                    ), l’accélération est nulle. Le mouvement est rectiligne
                    uniforme. La réciproque est vraie. On appelle le Principe
                    Fondamentale de la Statique (PFS) le cas où les forces se
                    compensent. On a{' '}
                    <LaTeX>
                      {'\\frac{d\\overrightarrow{p}}{dt}=\\overrightarrow{0}'}
                    </LaTeX>
                    , la quantité de mouvement est conservée.
                  </p>
                </div>

                <div id="dynamique-2" className="scroll-mt-24">
                  <h3 className="text-xl font-semibold text-slate-200 mb-4">
                    Troisième loi de Newton : Principe des actions réciproques
                  </h3>
                  <p className="text-slate-300 mb-4">
                    Enoncé :{' '}
                    <em>
                      Si un corps A exerce une force{' '}
                      <LaTeX>{'\\overrightarrow{F_{A\\to B}}'}</LaTeX> sur un
                      corps <LaTeX>{'B'}</LaTeX>, alors <LaTeX>{'B'}</LaTeX>{' '}
                      exerce simultanément sur <LaTeX>{'A'}</LaTeX> une force{' '}
                      <LaTeX>
                        {
                          '\\overrightarrow{F_{B\\to A}}=-\\overrightarrow{F_{A\\to B}}'
                        }
                      </LaTeX>
                      .
                    </em>
                  </p>
                  <p className="text-slate-300 mb-4">
                    On note <LaTeX>{'m_A'}</LaTeX> et <LaTeX>{'m_B'}</LaTeX>{' '}
                    respectivement les masses des corps <LaTeX>{'A'}</LaTeX> et{' '}
                    <LaTeX>{'B'}</LaTeX> et <LaTeX>{'v_A'}</LaTeX> et{' '}
                    <LaTeX>{'v_B'}</LaTeX> respectivement leur vitesse. L’on
                    considère le système <LaTeX>{'A+B'}</LaTeX>. D’après le PFS,
                    si aucune force extérieure n’agit sur <LaTeX>{'A+B'}</LaTeX>
                    , alors la quantité de mouvement est conservée.
                  </p>
                  <FormulaBox title="Vecteur quantité de mouvement :">
                    <LaTeX>
                      {
                        '\\overrightarrow{p_{total}}=constante=\\overrightarrow{p_A}+\\overrightarrow{p_B}=m_A\\overrightarrow{v_A}+m_B\\overrightarrow{v_B}'
                      }
                    </LaTeX>
                  </FormulaBox>
                  <p className="text-slate-300 mb-4">
                    Prenons par exemple une personne <LaTeX>{'A'}</LaTeX> et une
                    personne <LaTeX>{'B'}</LaTeX> dans l’espace. Initialement,
                    ces deux personnes se trouvent au point <LaTeX>{'O'}</LaTeX>{' '}
                    et possèdent une vitesse nulle. La quantité totale de
                    mouvement est donc nulle :{' '}
                    <LaTeX>
                      {'\\overrightarrow{p_{total}}=\\overrightarrow{0}'}
                    </LaTeX>
                    . On considère désormais la situation ou une des personnes
                    exerce une force sur l’autre. On déduit de l’égalité
                    précédente :
                  </p>
                  <FormulaBox title="">
                    <LaTeX>
                      {'m_A\\overrightarrow{v_A}=-m_B\\overrightarrow{v_B}'}
                    </LaTeX>
                  </FormulaBox>
                  <p className="text-slate-300 mb-4">
                    Les deux personnes s’éloigneront en sens opposé et leur
                    vitesse respective dépend de leur masse.
                  </p>
                  <p className="text-slate-300 mb-4">
                    C’est le même principe qu’au moment du décollage d’une
                    fusée. À l’allumage la fusée expulse une masse de gaz à une
                    certaine vitesse orientée vers le bas. D’après le prince des
                    actions réciproques la force fournie par la fusée sur le gaz
                    et la même que celle exercée par le gaz sur la fusée, mais
                    en sens opposé, c’est-à-dire vers le haut. Si cette force
                    est supérieure à celle du poids de la fusée, alors celle-ci
                    décollera.
                  </p>
                </div>

                <div id="dynamique-3" className="scroll-mt-24">
                  <h3 className="text-xl font-semibold text-slate-200 mb-4">
                    Forces usuelles
                  </h3>
                  <p className="text-slate-300 mb-4">
                    Voici une liste de forces fréquemment rencontrées en
                    mécanique classique.
                  </p>
                  <FormulaBox title="Force de gravitation newtonienne :">
                    <p className="mb-2 text-left">
                      La force de gravitation ou force d’interaction
                      gravitationnelle est la force exercée par une masse{' '}
                      <LaTeX>{'M'}</LaTeX> sur une masse <LaTeX>{'m'}</LaTeX>{' '}
                      séparée d’une distance <LaTeX>{'r'}</LaTeX>. Cette force
                      s’exprime :
                    </p>
                    <LaTeX>
                      {
                        '\\overrightarrow{F_{M\\to m}}=-G\\frac{Mm}{r^2}\\overrightarrow{u_r}'
                      }
                    </LaTeX>
                    <p className="mb-2 text-left">
                      Le vecteur <LaTeX>{'\\overrightarrow{u_r}'}</LaTeX> est un
                      vecteur unitaire dont la direction est celle de la droite
                      passant par les centres de gravité de chacune des masses
                      et G la constante gravitationnelle :{' '}
                      <LaTeX>
                        {
                          'G\\approx6.67\\ast{10}^{-11}\\space m^3.{kg}^{-1}.s^{-2}'
                        }
                      </LaTeX>
                      . Le signe négatif montre que cette force tend à diminuer
                      la distance entre les masses. Dans l’étude d’un système
                      mécanique, on représente la force de gravitation par le
                      poids <LaTeX>{'\\overrightarrow{P}'}</LaTeX>.
                    </p>
                    <LaTeX>{'\\overrightarrow{P}=m\\overrightarrow{g}'}</LaTeX>{' '}
                    et{' '}
                    <LaTeX>{'\\|\\overrightarrow{g}\\|=\\frac{GM}{r^2}'}</LaTeX>
                    <p className="mb-2 text-left">
                      Avec <LaTeX>{'\\overrightarrow{g}'}</LaTeX> l’accélération
                      de la pesanteur homogène à une accélération et dirigé vers
                      le centre de l’astre massif. Pour la Terre, on donne{' '}
                      <LaTeX>{'g\\approx9.81\\space m.s^{-2}'}</LaTeX>. Cette
                      valeur est calculée pour <LaTeX>{'r'}</LaTeX> le rayon
                      moyen de la Terre.
                    </p>
                  </FormulaBox>
                  <FormulaBox title="Force de réaction et force de frottement solide :">
                    <p className="mb-2 text-left">
                      D’après la troisième loi de Newton, la force de réaction
                      est la force exercée par une surface sur un corps. Cette
                      force s’oppose au poids. Si la surface est horizontale et
                      que le corps est au repos, alors la force de réaction est
                      verticale et dirigée dans le sens opposé au poids.
                    </p>
                  </FormulaBox>
                  <FormulaBox title="Force de rappel d’un ressort :"></FormulaBox>
                  <FormulaBox title="Force de tension d’un fil :"></FormulaBox>
                  <FormulaBox title="Force aérodynamique :"></FormulaBox>
                  <FormulaBox title="Force de Lorentz :"></FormulaBox>
                </div>

                <div id="dynamique-4" className="scroll-mt-24">
                  <h3 className="text-xl font-semibold text-slate-200 mb-4">
                    Solide en rotation
                  </h3>
                  <p className="text-slate-300 mb-4">
                    Nous avons vu, que lorsque la direction d’une force{' '}
                    <LaTeX>{'\\overrightarrow{F}'}</LaTeX> appliquée au point{' '}
                    <LaTeX>{'P'}</LaTeX> ne passe pas par un point{' '}
                    <LaTeX>{'A'}</LaTeX>, elle créée un moment en{' '}
                    <LaTeX>{'A'}</LaTeX>. À la différence d’une force, un moment
                    est une action qui tend à mettre un corps en mouvement de
                    rotation. La distance <LaTeX>{'AP'}</LaTeX> agit comme un
                    bras de levier pour la force{' '}
                    <LaTeX>{'\\overrightarrow{F}'}</LaTeX>.
                  </p>
                  <FormulaBox title="Moment d'une force :">
                    <LaTeX>
                      {
                        '\\overrightarrow{M_A\\overrightarrow{F}}=\\overrightarrow{AP}\\wedge \\overrightarrow{F}'
                      }
                    </LaTeX>
                  </FormulaBox>
                  <p className="text-slate-300 mb-4">
                    Un bras de levier important crée un moment important. De
                    plus, un angle de <LaTeX>{'90°'}</LaTeX> entre le bras de
                    levier et la force maximise le moment. Un exemple courant
                    est celui d’une porte. On considère le moment au point de
                    fixation des charnières. Pour ouvrir ou fermer la porte, on
                    applique une force au niveau de la poignée. Le bras de
                    levier est la distance entre la poignet et l’axe de rotation
                    décrit par les charnières. On remarque que sur une porte, la
                    poignée est toujours du côté de la porte opposé à cet axe,
                    afin de maximiser le moment et faciliter le mouvement. Il
                    est beaucoup plus difficile de pousser la porte en appuyant
                    proche des charnières. Il également plus aisé d’effectuer ce
                    mouvement lorsque l’on applique une force
                    perpendiculairement à la surface de la porte.
                  </p>
                  <FormulaBox title="D'après la seconde loi de Newton :">
                    <LaTeX>
                      {
                        '\\sum_{}^{}{\\overrightarrow{M_A\\overrightarrow{F_{ext\\to S}}}}=\\frac{d\\overrightarrow{L}}{dt}=m\\sum_{i}^{}{{\\|\\overrightarrow{AP_i}\\|}^2\\frac{d\\overrightarrow{\\omega}}{dt}-\\left(\\overrightarrow{AP_i}.\\frac{d\\overrightarrow{\\omega}}{dt}\\right)\\overrightarrow{AP_i}}'
                      }
                    </LaTeX>
                    , avec{' '}
                    <LaTeX>
                      {
                        '\\overrightarrow{L}=\\sum_{i}{}{\\overrightarrow{AP_i}\\wedge\\overrightarrow{p_i}}'
                      }
                    </LaTeX>
                  </FormulaBox>
                  <Demonstration title="">
                    <div className="text-center">
                      <LaTeX>
                        {
                          '\\sum_{}^{}{\\overrightarrow{M_A\\overrightarrow{F_{ext\\to S}}}}=\\sum_{i}^{}{\\overrightarrow{AP_i}\\wedge\\overrightarrow{F_{i,\\space ext\\to S}}}'
                        }
                      </LaTeX>
                    </div>
                    <br />
                    <p className="mb-3">
                      La quantité de mouvement est{' '}
                      <LaTeX>
                        {'\\overrightarrow{p}=m\\overrightarrow{v}'}
                      </LaTeX>
                      , or pour un solide en rotation, la vitesse au point{' '}
                      <LaTeX>{'P'}</LaTeX> varie en fonction de la distance :{' '}
                      <LaTeX>
                        {
                          '\\overrightarrow{v}=\\overrightarrow{\\omega}\\wedge\\overrightarrow{AP}\\Rightarrow\\frac{d\\overrightarrow{p}}{dt}=m\\frac{d\\overrightarrow{\\omega}}{dt}\\wedge\\overrightarrow{AP}'
                        }
                      </LaTeX>
                      . On a alors :
                    </p>
                    <div className="text-center">
                      <LaTeX>
                        {
                          '\\sum_{}^{}{\\overrightarrow{M_A\\overrightarrow{F_{ext\\to S}}}}=m\\sum_{i}^{}{\\overrightarrow{AP_i}\\wedge\\left(\\frac{d\\overrightarrow{\\omega}}{dt}\\wedge\\overrightarrow{AP_i}\\right)}=m\\sum_{i}^{}{\\left(\\overrightarrow{AP_i}\\wedge\\overrightarrow{AP_i}\\right)\\frac{d\\overrightarrow{\\omega}}{dt}-\\left(\\overrightarrow{AP_i}.\\frac{d\\overrightarrow{\\omega}}{dt}\\right)\\overrightarrow{AP_i}}'
                        }
                      </LaTeX>
                    </div>
                    <br />
                    <p className="mb-3">
                      Avec{' '}
                      <LaTeX>
                        {
                          '\\overrightarrow{AP_i}\\wedge\\overrightarrow{AP_i}={\\|\\overrightarrow{AP_i}\\|}^2'
                        }
                      </LaTeX>{' '}
                      :
                    </p>
                    <div className="text-center">
                      <LaTeX>
                        {
                          '\\sum_{}^{}{\\overrightarrow{M_A\\overrightarrow{F_{ext\\to S}}}}=m\\sum_{i}^{}{{\\|\\overrightarrow{AP_i}\\|}^2\\frac{d\\overrightarrow{\\omega}}{dt}-\\left(\\overrightarrow{AP_i}.\\frac{d\\overrightarrow{\\omega}}{dt}\\right)\\overrightarrow{AP_i}}'
                        }
                      </LaTeX>
                    </div>
                  </Demonstration>
                  <p className="text-slate-300 mb-4">
                    Attention à ne surtout pas confondre le moment cinétique{' '}
                    <LaTeX>{'\\overrightarrow{L}'}</LaTeX> avec le moment
                    d’inertie <LaTeX>{'J'}</LaTeX>. Le moment cinétique est un
                    vecteur et le moment d’inertie un tenseur. L’écriture la
                    plus commune du moment résultant est donnée à partir du
                    moment d’inertie et de l’accélération angulaire{' '}
                    <LaTeX>{'\\overrightarrow{\\alpha}'}</LaTeX>.
                  </p>
                  <FormulaBox title="D'après la seconde loi de Newton :">
                    <LaTeX>
                      {
                        '\\sum_{}^{}{\\overrightarrow{M_A\\overrightarrow{F_{ext\\to S}}}}=J\\overrightarrow{\\alpha}'
                      }
                    </LaTeX>
                    , avec{' '}
                    <LaTeX>
                      {
                        'J=m\\begin{pmatrix}\\sum_{i}^{}{{y_i}^2+{z_i}^2} & -\\sum_{i}^{}{x_iy_i} & -\\sum_{i}^{}{x_iz_i}\\\\-\\sum_{i}^{}{x_iy_i} & \\sum_{i}^{}{{x_i}^2+{z_i}^2} & -\\sum_{i}^{}{y_iz_i}\\\\-\\sum_{i}^{}{x_iz_i} & -\\sum_{i}^{}{y_iz_i} & \\sum_{i}^{}{{x_i}^2+{y_i}^2}\\end{pmatrix}'
                      }
                    </LaTeX>
                  </FormulaBox>
                  <Demonstration title="">
                    <p className="mb-3">
                      On pose{' '}
                      <LaTeX>
                        {
                          '\\overrightarrow{AP_i}=\\left(x_i,\\space y_i,\\space z_i\\right)'
                        }
                      </LaTeX>{' '}
                      et{' '}
                      <LaTeX>
                        {
                          '\\omega=\\left({\\omega}_x,\\space {\\omega}_y,\\space {\\omega}_z\\right)'
                        }
                      </LaTeX>
                      .
                    </p>
                    <div className="text-center">
                      <LaTeX block>
                        {
                          '\\sum_{}^{}{\\overrightarrow{M_A\\overrightarrow{F_{ext\\to S}}}}=m\\sum_{i}^{}{\\left({x_i}^2+{y_i}^2+{z_i}^2\\right)\\frac{d}{dt}\\begin{pmatrix}{\\omega}_x\\\\{\\omega}_y\\\\{\\omega}_z\\end{pmatrix}-\\left(\\begin{pmatrix}x_i\\\\y_i\\\\z_i\\end{pmatrix}.\\begin{pmatrix}{\\omega}_x\\\\{\\omega}_y\\\\{\\omega}_z\\end{pmatrix}\\right)\\begin{pmatrix}x_i\\\\y_i\\\\z_i\\end{pmatrix}}'
                        }
                      </LaTeX>
                      <br />
                      <LaTeX block>
                        {
                          '=m\\begin{pmatrix}\\sum_{i}^{}{\\left({y_i}^2+{z_i}^2\\right)\\frac{d{\\omega}_x}{dt}-x_iy_i\\frac{d{\\omega}_y}{dt}-x_iz_i\\frac{d{\\omega}_z}{dt}}\\\\\\sum_{i}^{}{-x_iy_i\\frac{d{\\omega}_x}{dt}+\\left({x_i}^2+{z_i}^2\\right)\\frac{d{\\omega}_y}{dt}-y_iz_i\\frac{d{\\omega}_z}{dt}}\\\\\\sum_{i}^{}{-x_iz_i\\frac{d{\\omega}_x}{dt}-y_iz_i\\frac{d{\\omega}_y}{dt}}+\\left({x_i}^2+{y_i}^2\\right)\\frac{d{\\omega}_z}{dt}\\end{pmatrix}'
                        }
                      </LaTeX>
                      <br />
                      <LaTeX block>
                        {
                          '=m\\begin{pmatrix}\\sum_{i}^{}{{y_i}^2+{z_i}^2} & -\\sum_{i}^{}{x_iy_i} & -\\sum_{i}^{}{x_iz_i}\\\\-\\sum_{i}^{}{x_iy_i} & \\sum_{i}^{}{{x_i}^2+{z_i}^2} & -\\sum_{i}^{}{y_iz_i}\\\\-\\sum_{i}^{}{x_iz_i} & -\\sum_{i}^{}{y_iz_i} & \\sum_{i}^{}{{x_i}^2+{y_i}^2}\\end{pmatrix}\\frac{d\\overrightarrow{\\omega}}{dt}'
                        }
                      </LaTeX>
                      <br />
                      <LaTeX block>{'=J\\overrightarrow{\\alpha}'}</LaTeX>
                    </div>
                  </Demonstration>
                  <p className="text-slate-300 mb-4">
                    Le moment d’inertie est à un mouvement de rotation ce qu’est
                    la masse à un mouvement de translation. On l’interprète
                    comme la difficulté à mettre un corps en rotation. Il
                    s’exprime en <LaTeX>{'kg.m^2'}</LaTeX>.
                  </p>
                  <p className="text-slate-300 mb-4">
                    Soit <LaTeX>{'\\Delta'}</LaTeX> un axe et{' '}
                    <LaTeX>{'\\Sigma'}</LaTeX> un ensemble matériel continu
                    homogène. Le moment d’inertie du solide autour de l’axe{' '}
                    <LaTeX>{'\\Delta'}</LaTeX> s’exprime :
                  </p>
                  <FormulaBox title="Moment d'inertie autour d'un axe :">
                    <LaTeX>{'J_{\\Delta}=\\int_{\\Sigma}^{}{r^2dm}'}</LaTeX>
                    <br />
                    <p className="mb-2 text-left">
                      Avec <LaTeX>{'r'}</LaTeX> la distance entre chaque point
                      matériel de <LaTeX>{'\\Sigma'}</LaTeX> et leur projection
                      sur l’axe <LaTeX>{'\\Delta'}</LaTeX>.
                    </p>
                  </FormulaBox>
                  <p className="text-slate-300 mb-4">
                    Cas d’un volume :{' '}
                    <LaTeX>
                      {'J_{\\Delta}=\\rho\\iiint_{\\Sigma}^{ }{r^2dV}'}
                    </LaTeX>
                    , avec <LaTeX>{'\\rho'}</LaTeX> la masse volumique{' '}
                    <LaTeX>{'(kg.m^{-3}'}</LaTeX>).
                  </p>
                  <p className="text-slate-300 mb-4">
                    Cas d'une surface :{' '}
                    <LaTeX>
                      {'J_{\\Delta}=\\sigma\\iint_{\\Sigma}^{ }{r^2dS}'}
                    </LaTeX>
                    , avec <LaTeX>{'\\sigma'}</LaTeX> la masse volumique{' '}
                    <LaTeX>{'(kg.m^{-2}'}</LaTeX>).
                  </p>
                  <p className="text-slate-300 mb-4">
                    Cas d’une tige :{' '}
                    <LaTeX>
                      {'J_{\\Delta}=\\lambda\\int_{\\Sigma}^{ }{r^2dl}'}
                    </LaTeX>
                    , avec <LaTeX>{'\\lambda'}</LaTeX> la masse volumique{' '}
                    <LaTeX>{'(kg.m^{-1}'}</LaTeX>).
                  </p>
                  <FormulaBox title="Le tenseur est symétrique, il est de la forme :">
                    <LaTeX>
                      {
                        'J=\\begin{pmatrix}A & -D & -E\\\\-D & B & -F\\\\-E & -F & C\\end{pmatrix}'
                      }
                    </LaTeX>
                  </FormulaBox>
                  <p className="text-slate-300 mb-4">
                    Les termes <LaTeX>{'A'}</LaTeX>, <LaTeX>{'B'}</LaTeX> et{' '}
                    <LaTeX>{'C'}</LaTeX> sont respectivement les moments
                    d’inertie autour des axes <LaTeX>{'x'}</LaTeX>,{' '}
                    <LaTeX>{'y'}</LaTeX> et <LaTeX>{'z'}</LaTeX> notés{' '}
                    <LaTeX>{'J_{xx}'}</LaTeX>, <LaTeX>{'J_{yy}'}</LaTeX> et{' '}
                    <LaTeX>{'J_{zz}'}</LaTeX>. Les termes <LaTeX>{'-D'}</LaTeX>,{' '}
                    <LaTeX>{'-E'}</LaTeX> et <LaTeX>{'-F'}</LaTeX> sont les
                    produits d’inertie notés <LaTeX>{'J_{xy}'}</LaTeX>,{' '}
                    <LaTeX>{'J_{xz}'}</LaTeX> et <LaTeX>{'J_{yz}'}</LaTeX>, avec{' '}
                    <LaTeX>{'J_{ij}=J_{ji}'}</LaTeX>. Les produits d’inertie
                    mesurent la distribution de la masse hors des axes{' '}
                    <LaTeX>{'x'}</LaTeX>, <LaTeX>{'y'}</LaTeX> et{' '}
                    <LaTeX>{'z'}</LaTeX>. Ils décrivent la résistance à la
                    rotation pour l’association de deux axes différents. Soit un
                    repère{' '}
                    <LaTeX>
                      {'\\left(O,\\space x,\\space y,\\space z\\right)'}
                    </LaTeX>{' '}
                    et un solide continu homogène centré sur{' '}
                    <LaTeX>{'O'}</LaTeX>. On suppose le plan{' '}
                    <LaTeX>{'yz'}</LaTeX> un plan de symétrie. Tout élément de
                    masse tel que <LaTeX>{'x>0'}</LaTeX>, il existe un élément
                    situé en <LaTeX>{'x<0'}</LaTeX>. La distribution de la masse
                    est donc symétrique par rapport à ce plan :{' '}
                    <LaTeX>
                      {
                        '\\rho\\left(\\space x,\\space y,\\space z\\right)=\\rho\\left(-\\space x,\\space y,\\space z\\right)'
                      }
                    </LaTeX>
                    . On a alors <LaTeX>{'J_{xy}=J_{xz}=0'}</LaTeX>.
                  </p>
                  <Demonstration title="">
                    <p className="mb-3">
                      Le produit d'inertie <LaTeX>{'J_{xy}'}</LaTeX> s'exprime :{' '}
                      <LaTeX>
                        {
                          'J_{xy}=-\\iiint_{V}^{}{\\rho\\left(\\space x,\\space y,\\space z\\right)xydV}'
                        }
                      </LaTeX>
                    </p>
                    <div className="text-center">
                      <LaTeX block>
                        {
                          'J_{xy}=-\\iiint_{x<0}^{}{\\rho\\left(-\\space x,\\space y,\\space z\\right)\\left(-x\\right)ydV}-\\iiint_{x>0}^{}{\\rho\\left(\\space x,\\space y,\\space z\\right)xydV}'
                        }
                      </LaTeX>
                    </div>
                    <p className="mb-3">
                      On considère le plan <LaTeX>{'yz'}</LaTeX> comme plan de
                      symétrie :
                    </p>
                    <div className="text-center">
                      <LaTeX block>
                        {
                          'J_{xy}=\\iiint_{x<0}^{}{\\rho\\left(\\space x,\\space y,\\space z\\right)xydV}-\\iiint_{x>0}^{}{\\rho\\left(\\space x,\\space y,\\space z\\right)xydV}'
                        }
                      </LaTeX>
                      <br />
                      <LaTeX block>
                        {
                          '=\\iiint_{V}^{}{\\rho\\left(\\space x,\\space y,\\space z\\right)xy-\\rho\\left(\\space x,\\space y,\\space z\\right)xydV}'
                        }
                      </LaTeX>
                      <br />
                      <LaTeX block>{'=0'}</LaTeX>
                    </div>
                    <p className="mb-3">
                      De même pour <LaTeX>{'J_{xz}'}</LaTeX>.
                    </p>
                  </Demonstration>
                  <p className="text-slate-300 mb-4">
                    On effectue la même démarche pour les plans orthogonaux :
                  </p>
                  <FormulaBox title="">
                    <p className="mb-2 text-left">
                      <ul>
                        <li>
                          • Si <LaTeX>{'yz'}</LaTeX> est un plan de symétrie,
                          alors <LaTeX>{'J_{xy}=J_{xz}=0'}</LaTeX>
                        </li>
                        <li>
                          • Si <LaTeX>{'xz'}</LaTeX> est un plan de symétrie,
                          alors <LaTeX>{'J_{xy}=J_{yz}=0'}</LaTeX>
                        </li>
                        <li>
                          • Si <LaTeX>{'xy'}</LaTeX> est un plan de symétrie,
                          alors <LaTeX>{'J_{xz}=J_{yz}=0'}</LaTeX>
                        </li>
                      </ul>
                    </p>
                  </FormulaBox>
                  <p className="text-slate-300 mb-4">
                    Cela a pour conséquence que si le solide possède au moins
                    deux plans de symétries orthogonaux, alors tous les produits
                    d’inertie sont nuls.
                  </p>
                  <p className="text-slate-300 mb-4">
                    Si le solide admet un axe de symétrie (axe de révolution),
                    alors il possède au moins deux plans de symétrie. De plus,
                    si le solide admet un axe de symétrie, alors la masse est
                    répartie de manière identique dans toutes les directions du
                    plan perpendiculaire à cet axe : les moments d’inertie selon
                    les axes orthogonaux sont égaux.
                  </p>
                  <FormulaBox title="">
                    <p className="mb-2 text-left">
                      <ul>
                        <li>
                          • Si symétrie de révolution autour de{' '}
                          <LaTeX>{'Oz'}</LaTeX>, alors les plans{' '}
                          <LaTeX>{'xz'}</LaTeX> et <LaTeX>{'yz'}</LaTeX> sont
                          des plans de symétrie et{' '}
                          <LaTeX>{'J_{xx}=J_{yy}'}</LaTeX>
                        </li>
                        <li>
                          • Si symétrie de révolution autour de{' '}
                          <LaTeX>{'Oy'}</LaTeX>, alors les plans{' '}
                          <LaTeX>{'xy'}</LaTeX> et <LaTeX>{'yz'}</LaTeX> sont
                          des plans de symétrie et{' '}
                          <LaTeX>{'J_{xx}=J_{zz}'}</LaTeX>
                        </li>
                        <li>
                          • Si symétrie de révolution autour de{' '}
                          <LaTeX>{'Ox'}</LaTeX>, alors les plans{' '}
                          <LaTeX>{'xz'}</LaTeX> et <LaTeX>{'xz'}</LaTeX> sont
                          des plans de symétrie et{' '}
                          <LaTeX>{'J_{yy}=J_{zz}'}</LaTeX>
                        </li>
                      </ul>
                    </p>
                  </FormulaBox>
                  <p className="text-slate-300 mb-4">
                    Un repère principal est un repère dans lequel tous les
                    produits d’inertie sont nuls. Trouver un repère principal
                    revient à diagonaliser le tenseur d'inertie.
                  </p>
                </div>

                <div id="dynamique-5" className="scroll-mt-24">
                  <h3 className="text-xl font-semibold text-slate-200 mb-4">
                    Torseur dynamique
                  </h3>
                  <p className="text-slate-300 mb-4">
                    Le torseur dynamique permet de décrire le champ de vecteur
                    quantité d’accélération{' '}
                    <LaTeX>{'\\overrightarrow{\\mathcal{A}}'}</LaTeX> (
                    <LaTeX>{'kg.m.s^{-2}'}</LaTeX> ou <LaTeX>{'N'}</LaTeX>) et
                    le moment dynamique{' '}
                    <LaTeX>{'\\overrightarrow{\\delta}'}</LaTeX> (
                    <LaTeX>{'kg.m^2.s^{-2}'}</LaTeX> ou <LaTeX>{'N.m'}</LaTeX>)
                    d’un ensemble <LaTeX>{'1'}</LaTeX> par rapport à un ensemble{' '}
                    <LaTeX>{'0'}</LaTeX>. On note{' '}
                    <LaTeX>
                      {
                        '\\overrightarrow{\\Gamma}=\\frac{d\\overrightarrow{p}}{dt}'
                      }
                    </LaTeX>{' '}
                    le vecteur accélération et <LaTeX>{'M'}</LaTeX> un point de
                    l’ensemble <LaTeX>{'1'}</LaTeX>. Le vecteur{' '}
                    <LaTeX>{'\\overrightarrow{\\mathcal{A}}'}</LaTeX> est donné
                    par :
                  </p>
                  <FormulaBox title="Vecteur quantité d'accélération :">
                    <LaTeX>
                      {
                        '\\overrightarrow{{\\mathcal{A}}_{1\\to 0}}=\\int_{M\\in 1}^{}{\\overrightarrow{{\\Gamma}_{1\\to 0}}dm}'
                      }
                    </LaTeX>
                  </FormulaBox>
                  <p className="text-slate-300 mb-4">
                    Le vecteur moment dynamique correspond au moment créé par la
                    résultante <LaTeX>{'\\overrightarrow{\\mathcal{A}}'}</LaTeX>{' '}
                    par rapport à un point <LaTeX>{'A'}</LaTeX>. On a alors :
                  </p>
                  <FormulaBox title="Torseur dynamique :" important>
                    <LaTeX>
                      {
                        '{\\left\\{{\\mathcal{D}}_{1\\to 0}\\right\\}}_{A,\\space \\mathfrak{R}}={\\left\\{\\begin{array}{cl}\\overrightarrow{{\\mathcal{A}}_{1\\to 0}}\\\\\\overrightarrow{{\\delta}_{A,\\space 1\\to 0}}\\end{array}\\right\\}}_{A,\\space \\mathfrak{R}}'
                      }
                    </LaTeX>{' '}
                    et{' '}
                    <LaTeX>
                      {
                        '\\overrightarrow{{\\delta}_{A,\\space 1\\to 0}}=\\int_{M\\in 1}^{}{\\overrightarrow{AM}\\wedge\\overrightarrow{{\\Gamma}_{1\\to 0}}dm}'
                      }
                    </LaTeX>
                  </FormulaBox>
                  <p className="text-slate-300 mb-4">
                    On applique la formule de Varignon pour transporter le
                    vecteur moment dynamique du point <LaTeX>{'A'}</LaTeX> au
                    point <LaTeX>{'B'}</LaTeX> :
                  </p>
                  <FormulaBox title="Formule de Varignon :">
                    <LaTeX>
                      {
                        '\\overrightarrow{{\\delta}_{B,\\space 1\\to 0}}=\\overrightarrow{{\\delta}_{A,\\space 1\\to 0}}+\\overrightarrow{BA}\\wedge \\overrightarrow{{\\mathcal{A}}_{1\\to 0}}'
                      }
                    </LaTeX>
                  </FormulaBox>
                  <p className="text-slate-300 mb-4">
                    La deuxième loi de Newton met en évidence une égalité entre
                    le torseur des actions mécaniques et le torseur dynamique.
                  </p>
                  <FormulaBox
                    title="Principe fondamentale de la dynamique généralisé :"
                    important
                  >
                    <LaTeX>
                      {
                        '{\\left\\{{\\mathcal{T}}_{1\\to 0}\\right\\}}_{A,\\space \\mathfrak{R}}={\\left\\{{\\mathcal{D}}_{1\\to 0}\\right\\}}_{A,\\space \\mathfrak{R}}'
                      }
                    </LaTeX>
                  </FormulaBox>
                </div>
              </div>
            </section>

            {/* Section 5: Énergie */}
            <section id="énergie" className="scroll-mt-24 glass-card p-8 mb-8">
              <h2 className="text-2xl font-bold text-slate-50 mb-6">
                5. Énergie
              </h2>

              {/* Image pour les systèmes */}
              <div className="mb-6">
                <img
                  src="https://images.pexels.com/photos/73873/solar-panel-array-power-sun-electricity-73873.jpeg?auto=compress&cs=tinysrgb&w=800"
                  alt="Système complexe de particules en interaction"
                  className="w-full h-48 object-cover rounded-lg"
                />
                <p className="text-sm text-slate-400 mt-2 text-center italic">
                  Les systèmes complexes nécessitent une approche globale
                </p>
              </div>

              <div className="space-y-6">
                <p className="text-slate-300 mb-4">
                  L’énergie est une quantité scalaire correspondant à la
                  capacité d’un système à produire un changement d’état pour
                  lui-même ou pour un autre système. Elle peut se présenter sous
                  différentes formes : cinétique, potentielle, thermique, ….
                </p>
                <div id="énergie-0" className="scroll-mt-24">
                  <h3 className="text-xl font-semibold text-slate-200 mb-4">
                    Énergie cinétique
                  </h3>
                  <p className="text-slate-300 mb-4">
                    L’énergie cinétique est l’énergie que possède un corps en
                    mouvement. Elle peut être à la fois de translation et de
                    rotation. Nous avons vu dans la partie cinétique que
                    l’énergie cinétique correspond à la puissance cinétique
                    délivrée pendant un certain temps. Elle s’exprime par la
                    relation suivante :
                  </p>
                  <FormulaBox title="Énergie cinétique :" important>
                    <LaTeX>
                      {
                        'E_c=\\frac{1}{2}\\left(m{\\overrightarrow{V}}^2+J{\\overrightarrow{\\Omega}}^2\\right)'
                      }
                    </LaTeX>
                  </FormulaBox>
                  <Demonstration title="">
                    <div className="text-center">
                      <LaTeX>
                        {
                          'E_c=\\int_{}^{}{Pdt}=\\int_{}^{}{\\overrightarrow{R}.\\overrightarrow{V}+\\overrightarrow{M}.\\overrightarrow{\\Omega}dt}'
                        }
                      </LaTeX>
                    </div>
                    <br />
                    <p className="mb-3">
                      D’après la deuxième loi de Newton :{' '}
                      <LaTeX>
                        {
                          '\\overrightarrow{R}=m\\frac{d\\overrightarrow{V}}{dt}'
                        }
                      </LaTeX>{' '}
                      et{' '}
                      <LaTeX>
                        {
                          '\\overrightarrow{M}=J\\frac{d\\overrightarrow{\\Omega}}{dt}'
                        }
                      </LaTeX>
                      .
                    </p>
                    <div className="text-center">
                      <LaTeX>
                        {
                          'E_c=m\\int_{}^{}{\\overrightarrow{V}\\frac{d\\overrightarrow{V}}{dt}dt}+J\\int_{}^{}{\\overrightarrow{\\Omega}\\frac{d\\overrightarrow{\\Omega}}{dt}dt}'
                        }
                      </LaTeX>
                      <br />
                      <LaTeX>
                        {
                          '=\\frac{1}{2}\\left(m{\\overrightarrow{V}}^2+J{\\overrightarrow{\\Omega}}^2\\right)'
                        }
                      </LaTeX>
                    </div>
                    <p className="mb-3">
                      On démontre également que l’énergie cinétique s’exprime
                      comme la moitié du comoment du torseur cinétique et du
                      torseur cinématique :
                    </p>
                    <div className="text-center">
                      <LaTeX>
                        {
                          'E_c=\\frac{1}{2}\\left\\{\\mathcal{C}\\right\\}\\odot \\left\\{\\mathcal{V}\\right\\}'
                        }
                      </LaTeX>
                    </div>
                  </Demonstration>
                </div>

                <div id="énergie-1" className="scroll-mt-24">
                  <h3 className="text-xl font-semibold text-slate-200 mb-4">
                    Travail d’une force et Théorème de l’énergie cinétique
                  </h3>
                  <p className="text-slate-300 mb-4">
                    Le travail d’une force est l’énergie fournie par une force{' '}
                    <LaTeX>{'\\overrightarrow{F}'}</LaTeX> sur un système sur
                    une distance <LaTeX>{'\\overrightarrow{AB}'}</LaTeX>. Il est
                    négatif lorsque cette énergie est perdue par le système et
                    positif dans le cas contraire. Le travail s’exprime comme le
                    produit scalaire de la force et du déplacement.
                  </p>
                  <FormulaBox title="Travail d'une force :" important>
                    <LaTeX>
                      {
                        'W_{A\\to B}\\overrightarrow{F}=\\overrightarrow{F}.\\overrightarrow{AB}=\\|\\overrightarrow{F}\\|.\\|\\overrightarrow{AB}\\|\\cos{\\left(\\widehat{\\overrightarrow{F},\\space \\overrightarrow{AB}}\\right)}'
                      }
                    </LaTeX>
                  </FormulaBox>
                  <p className="text-slate-300 mb-4">
                    On remarque que le travail est maximal lorsque la force
                    appliquée est tangente au déplacement et nul lorsque la
                    force est perpendiculaire au déplacement. Prenons par
                    exemple un objet immobile sur une surface plane. Nous
                    souhaitons mettre cet objet en mouvement horizontal en le
                    tirant à l’aide d’une corde. Pour cela, nous attachons une
                    extrémité de la corde sur l’objet et exerçons une force de
                    l’autre. En tirant, on fournit de l’énergie au système, ce
                    qui a pour conséquence de le mettre en mouvement (sa vitesse
                    augmente). De plus, il est plus facile de le mettre en
                    mouvement lorsque la force appliquée est parallèle au sol
                    (parallèle au déplacement). Si l’on tire vers le haut ou
                    vers le bas, l’objet n’aura aucun mouvement horizontal.
                  </p>
                  <p className="text-slate-300 mb-4">
                    Le théorème de l’énergie cinétique affirme que sur un
                    parcours d’un point <LaTeX>{'A'}</LaTeX> à un point{' '}
                    <LaTeX>{'B'}</LaTeX> la variation de l’énergie cinétique est
                    égale à la somme du travail des forces extérieures.
                  </p>
                  <FormulaBox
                    title="Théorème de l'énergie cinétique :"
                    important
                  >
                    <LaTeX>
                      {
                        '{{\\Delta E}_c}_{A\\to B}=\\sum_{}^{}{W_{A\\to B}\\overrightarrow{F_{ext\\to S}}}'
                      }
                    </LaTeX>
                  </FormulaBox>
                  <p className="text-slate-300 mb-4">
                    Une force est dite non conservatrice lorsque le travail
                    qu’elle fournit dépend du parcours. Elle ne conserve pas
                    l’énergie totale du système. On peut citer par exemple les
                    forces de frottements. Dans l’exemple de l’objet tiré avec
                    une corde, il est évident qu’il faudra fournir moins
                    d’énergie pour le déplacer d’un point <LaTeX>{'A'}</LaTeX> à
                    un point <LaTeX>{'B'}</LaTeX> en ligne droite qu’en lui
                    faisant faire des détours.
                  </p>
                  <p className="text-slate-300 mb-4">
                    Une force conservatrice dérive toujours d’un potentiel,
                    comme la force de gravité, la force élastique d’un ressort
                    idéal ou la force électrostatique. Le travail d’une telle
                    force est nul sur un contour fermé, il ne dépend pas du
                    parcours, mais seulement du point de départ et du point
                    d’arrivée.
                  </p>
                  <FormulaBox title="Théorème de l'énergie cinétique :">
                    <LaTeX>
                      {
                        '\\oint_{}^{}{\\overrightarrow{F}.\\overrightarrow{dl}}=0'
                      }
                    </LaTeX>
                  </FormulaBox>
                </div>

                <div id="énergie-2" className="scroll-mt-24">
                  <h3 className="text-xl font-semibold text-slate-200 mb-4">
                    Énergies usuelles
                  </h3>
                  <p className="text-slate-300 mb-4">
                    Voici une liste d’énergies fréquemment utilisés lors de
                    problèmes mécaniques.
                  </p>
                  <p className="text-slate-300 mb-4">
                    L’énergie ne se perd ni se crée, mais elle change de forme,
                    d’où la célèbre phrase d’Antoine Lavoisier : « Rien ne se
                    perd, rien ne se crée, tout se transforme ». Lorsqu’un objet
                    est en chute libre, son altitude diminue mais sa vitesse
                    augmente, son énergie potentielle de pesanteur est convertie
                    en énergie cinétique. Pour la résolution de certains
                    problèmes de mécanique, le formalisme énergétique permet
                    d’éviter une résolution dynamique complète.
                  </p>

                  <Remark type="tip">
                    Le centre de masse se comporte comme si toute la masse du
                    système y était concentrée et soumise aux forces
                    extérieures.
                  </Remark>

                  <Remark type="warning">
                    En l'absence de forces extérieures, la quantité de mouvement
                    totale se conserve.
                  </Remark>
                </div>
              </div>
            </section>

            {/* Conclusion */}
            <section className="glass-card p-8 mb-8">
              <h2 className="text-2xl font-bold text-slate-50 mb-6">
                Conclusion
              </h2>
              <div className="prose prose-invert max-w-none">
                <p className="text-slate-300 leading-relaxed mb-4">
                  La mécanique classique fournit un cadre théorique robuste pour
                  comprendre et prédire le mouvement des objets macroscopiques.
                  Les concepts développés dans ce cours constituent la base de
                  nombreux domaines de la physique et de l'ingénierie.
                </p>
                <p className="text-slate-300 leading-relaxed">
                  Les limites de la mécanique classique apparaissent aux très
                  hautes vitesses (relativité) et aux échelles atomiques
                  (mécanique quantique), mais elle reste d'une précision
                  remarquable dans son domaine d'application.
                </p>
              </div>
            </section>

            {/* Fiches synthèses
            <section className="glass-card p-8">
              <h2 className="text-2xl font-bold text-slate-50 mb-6 flex items-center">
                <FileText size={24} className="mr-3 text-green-400" />
                Fiches synthèses et formulaires
              </h2>

              <p className="text-slate-300 mb-6">
                Téléchargez les fiches synthèses et formulaires pour réviser et
                approfondir vos connaissances en mécanique classique. Ces
                documents sont conçus pour être des références pratiques et
                concises.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {fiches.map((fiche, index) => (
                  <div
                    key={index}
                    className="bg-slate-700/30 border border-slate-600/50 rounded-lg p-4 hover:bg-slate-700/50 transition-colors"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-semibold text-slate-200">
                        {fiche.title}
                      </h3>
                      <span
                        className={`px-2 py-1 text-xs rounded-full ${
                          fiche.type === 'Formulaire'
                            ? 'bg-blue-500/20 text-blue-400'
                            : 'bg-green-500/20 text-green-400'
                        }`}
                      >
                        {fiche.type}
                      </span>
                    </div>
                    <p className="text-sm text-slate-400 mb-3">{fiche.size}</p>
                    <button className="w-full bg-gradient-to-r from-green-500 to-emerald-500 text-white py-2 px-4 rounded-lg hover:opacity-90 transition-opacity flex items-center justify-center space-x-2">
                      <Download size={16} />
                      <span>Télécharger</span>
                    </button>
                  </div>
                ))}
              </div>
            </section> */}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MechanicsClassique;
