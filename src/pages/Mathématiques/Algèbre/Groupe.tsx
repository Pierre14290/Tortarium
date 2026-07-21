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
  Details,
  PdfViewer,
} from '../../../components/CourseSection';

const EquaDiffOrdre1: React.FC = () => {
  const [activeSection, setActiveSection] = useState<string>('');

  const sections = [
    {
      id: 'introduction',
      title: 'Introduction',
    },
    {
      id: 'structure',
      title: '1. Structure algébrique',
      subsections: [
        "Qu'est-ce qu'une structure algébrique ?",
        'Ensemble',
        'Loi de composition interne',
        'Axiomes',
      ],
    },
    {
      id: 'magma',
      title: '2. Magma et Monoïde',
      subsections: ['Magma', 'Monoïde'],
    },
    {
      id: 'groupe',
      title: '3. Groupe',
      subsections: ['Groupe', 'Groupe abélien / commutatif'],
    },
    {
      id: 'anneau',
      title: '4. Anneau',
      subsections: ['Anneau', 'Anneau intègre'],
    },
    {
      id: 'corps',
      title: '5. Corps',
      subsections: ['Corps', 'Corps premier'],
    },
    {
      id: 'sous_structure',
      title: '6. Sous-structure algébrique',
      subsections: [
        'Sous-structure',
        'Hérédité',
        'Sous-groupe',
        'Sous-anneau',
        'Sous-corps',
      ],
    },
    {
      id: 'conclusion',
      title: 'Conclusion',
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
            to="/domaine/algebre"
            className="inline-flex items-center text-green-400 hover:text-green-300 transition-colors mb-6"
          >
            <ArrowLeft size={20} className="mr-2" />
            Retour "Algèbre"
          </Link>

          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-slate-50 mb-4">
              Structures algébriques 1 : Groupes, Anneaux et Corps
            </h1>
            <p className="text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed">
              Introduction aux structures algébriques fondamentales - groupes,
              anneaux et corps.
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
            {/* Introduction */}
            <section
              id="introduction"
              className="scroll-mt-24 glass-card p-8 mb-8"
            >
              <h2 className="text-2xl font-bold text-slate-50 mb-6">
                Introduction
              </h2>

              {/* Image d'illustration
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
              </div> */}

              <div className="prose prose-invert max-w-none">
                <p className="text-slate-300 leading-relaxed mb-4">
                  Dans l'univers des mathématiques, il existe de nombreux objets
                  : nombres, vecteurs, polynômes, matrices, fonctions,
                  transformations géométriques, ... Ainsi que des opérations :
                  addition, multiplication, composition, ... Plutôt que
                  d'étudier ces éléments séparément, on cherche à comprendre les
                  règles qui les gouvernent.
                </p>
                <p className="text-slate-300 leading-relaxed">
                  Dans ce cours, nous nous intéresserons aux structures
                  algébriques les plus simples : les groupes, les anneaux et les
                  corps. Ces structures élémentaires permettent déjà d'organiser
                  une grande partie des objets mathématiques communs, de
                  comprendre les propriétés des opérations sur ces objets et de
                  comprendre pourquoi nous avons eu besoin un jour de créer de
                  nouveaux nombres.
                </p>
                <p className="text-slate-300 leading-relaxed">
                  Aujourd'hui, ces notions jouent un rôle central dans une
                  grande partie des mathématiques : la résolution d'équations,
                  la théorie des nombres, l'arithmétique, ...
                </p>
              </div>
            </section>

            {/* Section 1: Structure algébrique */}
            <section
              id="structure"
              className="scroll-mt-24 glass-card p-8 mb-8"
            >
              <h2 className="text-2xl font-bold text-slate-50 mb-6">
                1. Structure algébrique
              </h2>

              {/* Image pour la cinématique
              <div className="mb-6">
                <img
                  src="https://images.pexels.com/photos/2280549/pexels-photo-2280549.jpeg?auto=compress&cs=tinysrgb&w=800"
                  alt="Trajectoire d'une particule dans l'espace"
                  className="w-full h-48 object-cover rounded-lg"
                />
                <p className="text-sm text-slate-400 mt-2 text-center italic">
                  Visualisation de trajectoires complexes dans l'espace
                </p>
              </div> */}

              <div className="space-y-6">
                <div id="structure-0" className="scroll-mt-24">
                  <h3 className="text-xl font-semibold text-slate-200 mb-4">
                    Qu'est-ce qu'une structure algébrique ?
                  </h3>
                  <p className="text-slate-300 mb-4">
                    Avant de commencer à construire la plus simple des
                    structures algébriques, il est important de savoir de quoi
                    est-elle constituée. Une structure algébrique est un
                    ensemble d'objets dans lequel on peut faire des opérations
                    qui suivent certaines règles. Elle est donc constituée :
                    <ul>
                      <li style={{ textIndent: '2em' }}>
                        • D'un <strong>ensemble</strong>. C'est la collection
                        d'objets manipulés.
                      </li>
                      <li style={{ textIndent: '2em' }}>
                        • D'une ou plusieurs{' '}
                        <strong>lois de composition interne</strong>, qui
                        permettent de combiner ces objets.
                      </li>
                      <li style={{ textIndent: '2em' }}>
                        • D' <strong>axiomes</strong>, qui sont des règles que
                        les opérations doivent suivre.
                      </li>
                    </ul>
                  </p>
                  <p className="text-slate-300 mb-4">
                    Ces trois éléments suffisent à construire la majeure partie
                    des structures utilisées en algèbre.
                  </p>
                </div>

                <div id="structure-1" className="scroll-mt-24">
                  <h3 className="text-xl font-semibold text-slate-200 mb-4">
                    Ensemble
                  </h3>
                  <p className="text-slate-300 mb-4">
                    La construction d'une structure algébrique commence par un
                    ensemble, souvent noté <LaTeX>{'E'}</LaTeX>.
                  </p>
                  <p className="text-slate-300 mb-4">
                    Cet ensemble peut contenir des objets très divers : des
                    nombres, des vecteurs, des matrices, des fonctions ou même
                    des mots, des symboles abstraits, ... Il est important de
                    comprendre que ce qui est important, ce n'est pas la nature
                    des objets, mais la façon dont ils se combinent.
                  </p>
                  <Example title="Ensemble">
                    <h4 className="text-l font-semibold text-slate-200 mb-4">
                      L'ensemble des entiers naturels{' '}
                      <LaTeX>{'\\mathbb{N}'}</LaTeX>. C'est-à-dire, l'ensemble
                      qui contient tous les nombres entiers positifs, y compris{' '}
                      <LaTeX>{'0'}</LaTeX> :
                    </h4>
                    <div className="text-center">
                      <LaTeX block>
                        {'\\mathbb{N}=\\left\\{0,1,2,3,\\cdots\\right\\}'}
                      </LaTeX>
                    </div>
                    <h4 className="text-l font-semibold text-slate-200 mb-4">
                      L'ensemble des matrices carrées d'ordre{' '}
                      <LaTeX>{'3'}</LaTeX> à coefficients réels{' '}
                      <LaTeX>
                        {'{\\mathcal{M}}_3\\left(\\mathbb{R}\\right)'}
                      </LaTeX>{' '}
                      :
                    </h4>
                    <div className="text-center">
                      <LaTeX block>
                        {
                          '{\\mathcal{M}}_3\\left(\\mathbb{R}\\right)=\\left\\{A\\in {\\mathbb{R}}^{3\\times 3}\\right\\}'
                        }
                      </LaTeX>
                    </div>
                    <h4 className="text-l font-semibold text-slate-200 mb-4">
                      L'ensemble des fonctions affines{' '}
                      <LaTeX>{'\\mathcal{A}\\left(\\mathbb{R}\\right)'}</LaTeX>{' '}
                      :
                    </h4>
                    <div className="text-center">
                      <LaTeX block>
                        {
                          '\\mathcal{A}\\left(\\mathbb{R}\\right)=\\left\\{f:\\mathbb{R}\\longrightarrow\\mathbb{R}\\mid f\\left(x\\right)=ax+b,\\space a,b \\in \\mathbb{R}\\right\\}'
                        }
                      </LaTeX>
                    </div>
                    <h4 className="text-l font-semibold text-slate-200 mb-4">
                      L'ensemble des rotations du plan{' '}
                      <LaTeX>{'{\\mathbb{R}}^2'}</LaTeX> autour de l'origine{' '}
                      <LaTeX>{'SO\\left(2\\right)'}</LaTeX> :
                    </h4>
                    <div className="text-center">
                      <LaTeX block>
                        {
                          'SO\\left(2\\right)=\\left\\{R_\\theta=\\begin{pmatrix}\\cos\\left(\\theta\\right) & -\\sin\\left(\\theta\\right)\\\\\\sin\\left(\\theta\\right) & \\cos\\left(\\theta\\right)\\end{pmatrix}\\mid\\theta\\in\\mathbb{R}\\right\\}'
                        }
                      </LaTeX>
                    </div>
                    <h4 className="text-l font-semibold text-slate-200 mb-4">
                      L'ensemble des mots finis{' '}
                      <LaTeX>{'\\sum_{}^{\\ast}{}'}</LaTeX> sur un alphabet{' '}
                      <LaTeX>{'\\sum_{}^{}{}'}</LaTeX> :
                    </h4>
                    <div className="text-center">
                      <LaTeX block>
                        {
                          '\\sum_{}^{\\ast}{}=\\left\\{\\sum_{}^{n}{},n\\ge 0\\mid\\sum_{}^{n}{}=\\prod_{k=1}^{n}{\\sum_{}^{}{}}\\right\\}'
                        }
                      </LaTeX>
                    </div>
                    <h4 className="text-l font-semibold text-slate-200 mb-4">
                      L'ensemble des polynômes à coefficients réels{' '}
                      <LaTeX>{'\\mathbb{R}\\left[X\\right]'}</LaTeX> :
                    </h4>
                    <div className="text-center">
                      <LaTeX block>
                        {
                          '\\mathbb{R}\\left[X\\right]=\\left\\{\\sum_{i=0}^{n}{a_iX^i}\\mid a_i\\in \\mathbb{R}\\right\\}'
                        }
                      </LaTeX>
                    </div>
                    <h4 className="text-l font-semibold text-slate-200 mb-4">
                      Un ensemble symbolique :{' '}
                      <LaTeX>{'\\left\\{a,b,c,d\\right\\}'}</LaTeX>, où les
                      objects sont de nature indéfinie.
                    </h4>
                  </Example>
                  <p className="text-slate-300 mb-4">
                    Le dernier exemple montre bien que pour faire de l'algèbre,
                    on n'a pas besoin de savoir ce que sont réellement les
                    objets, on a juste besoin de savoir comment ils se
                    combinent.
                  </p>
                </div>

                <div id="structure-2" className="scroll-mt-24">
                  <h3 className="text-xl font-semibold text-slate-200 mb-4">
                    Loi de composition interne
                  </h3>
                  <p className="text-slate-300 mb-4">
                    Une loi de composition est une règle qui associe à deux
                    objets un nouvel objet. Le terme "interne", signifie qu'en
                    combinant deux éléments d'un ensemble on obtient un nouvel
                    élément du même ensemble.
                  </p>
                  <FormulaBox title="Loi de composition interne :">
                    <p className="text-left">
                      Soit <LaTeX>{'\\ast'}</LaTeX> une loi de composition et{' '}
                      <LaTeX>{'E'}</LaTeX> un ensemble. La loi{' '}
                      <LaTeX>{'\\ast'}</LaTeX> est une loi de composition
                      interne de <LaTeX>{'E'}</LaTeX>, alors :
                    </p>
                    <LaTeX block>{'\\ast:E\\times E\\longrightarrow E'}</LaTeX>
                  </FormulaBox>
                  <Example title="Loi de composition interne">
                    <h4 className="text-l font-semibold text-slate-200 mb-4">
                      L'addition <LaTeX>{'+'}</LaTeX> dans l'ensemble des
                      entiers naturels <LaTeX>{'\\mathbb{N}'}</LaTeX> :
                    </h4>
                    <p className="mb-2">
                      La somme de deux entiers positifs donne toujours un entier
                      positif. L'addition dans <LaTeX>{'\\mathbb{N}'}</LaTeX>{' '}
                      est bien une loi de composition interne :
                    </p>
                    <div className="text-center">
                      <LaTeX block>
                        {
                          '+:\\mathbb{N}\\times \\mathbb{N}\\longrightarrow \\mathbb{N}'
                        }
                      </LaTeX>
                    </div>
                    <h4 className="text-l font-semibold text-slate-200 mb-4">
                      La multiplication <LaTeX>{'\\times'}</LaTeX> dans
                      l'ensemble des matrices carrées d'ordre{' '}
                      <LaTeX>{'2'}</LaTeX>{' '}
                      <LaTeX>
                        {'{\\mathcal{M}}_2\\left(\\mathbb{R}\\right)'}
                      </LaTeX>{' '}
                      :
                    </h4>
                    <p className="mb-2">
                      Soit{' '}
                      <LaTeX>
                        {'A,B\\in{\\mathcal{M}}_2\\left(\\mathbb{R}\\right)'}
                      </LaTeX>{' '}
                      respectivement de coefficients <LaTeX>{'a_{i,j}'}</LaTeX>{' '}
                      et <LaTeX>{'b_{i,j}'}</LaTeX>. Le produit{' '}
                      <LaTeX>{'A\\times B'}</LaTeX> est défini par :
                    </p>
                    <div className="text-center">
                      <LaTeX block>
                        {
                          'A\\times B=\\begin{pmatrix}a_{1,1}b_{1,1}+a_{1,2}b_{2,1} & a_{1,1}b_{1,2}+a_{1,2}b_{2,2}\\\\a_{2,1}b_{1,1}+a_{2,2}b_{2,1} & a_{2,1}b_{1,2}+a_{2,2}b_{2,2}\\end{pmatrix}'
                        }
                      </LaTeX>
                    </div>
                    <p className="mb-2">
                      Le résultat est une matrice carrée d'ordre{' '}
                      <LaTeX>{'2'}</LaTeX>. La multiplication est une loi de
                      composition interne de{' '}
                      <LaTeX>
                        {'{\\mathcal{M}}_2\\left(\\mathbb{R}\\right)'}
                      </LaTeX>{' '}
                      :
                    </p>
                    <div className="text-center">
                      <LaTeX block>
                        {
                          '\\times:{\\mathcal{M}}_2\\left(\\mathbb{R}\\right)\\times {\\mathcal{M}}_2\\left(\\mathbb{R}\\right)\\longrightarrow {\\mathcal{M}}_2\\left(\\mathbb{R}\\right)'
                        }
                      </LaTeX>
                    </div>
                    <h4 className="text-l font-semibold text-slate-200 mb-4">
                      Le produit vectoriel <LaTeX>{'\\wedge'}</LaTeX> dans
                      l'ensemble des vecteurs d'ordre <LaTeX>{'3'}</LaTeX>{' '}
                      <LaTeX>{'{\\mathbb{R}^3}'}</LaTeX> :
                    </h4>
                    <p className="mb-2">
                      Soit <LaTeX>{'u,v\\in{\\mathbb{R}^3}'}</LaTeX>. Le produit
                      vectoriel <LaTeX>{'u\\wedge v'}</LaTeX> est défini par :
                    </p>
                    <div className="text-center">
                      <LaTeX block>
                        {
                          'u\\wedge v=\\begin{pmatrix}u_2v_3-u_3v_2\\\\u_3v_1-u_1v_3\\\\u_1v_2-u_2v_1\\end{pmatrix}'
                        }
                      </LaTeX>
                    </div>
                    <p className="mb-2">
                      Le résultat est un vecteur d'ordre <LaTeX>{'3'}</LaTeX>.
                      Le produit vectoriel est une loi de composition interne de{' '}
                      <LaTeX>{'{\\mathbb{R}^3}'}</LaTeX> :
                    </p>
                    <div className="text-center">
                      <LaTeX block>
                        {
                          '\\wedge:{\\mathbb{R}^3}\\times {\\mathbb{R}^3}\\longrightarrow {\\mathbb{R}^3}'
                        }
                      </LaTeX>
                    </div>
                  </Example>
                  <Example title="Loi de composition non interne">
                    <h4 className="text-l font-semibold text-slate-200 mb-4">
                      La division <LaTeX>{'\\div'}</LaTeX> dans l'ensemble des
                      entiers relatifs <LaTeX>{'\\mathbb{Z}'}</LaTeX> n'est pas
                      une loi de compisition interne :
                    </h4>
                    <p className="mb-2">
                      L'ensemble <LaTeX>{'\\mathbb{Z}'}</LaTeX> est l'ensemble
                      qui contient tous les entiers. Prenons deux entiers{' '}
                      <LaTeX>{'a'}</LaTeX> et <LaTeX>{'b'}</LaTeX>, avec{' '}
                      <LaTeX>{'a\\neq 0'}</LaTeX>. Le rapport de{' '}
                      <LaTeX>{'b\\div a'}</LaTeX>, n'est un entier qui si{' '}
                      <LaTeX>{'a'}</LaTeX> divise <LaTeX>{'b'}</LaTeX> : par
                      exemple <LaTeX>{'8\\div 4=2'}</LaTeX>, c'est bien un
                      entier. Si <LaTeX>{'a'}</LaTeX> ne divise pas{' '}
                      <LaTeX>{'b'}</LaTeX>, alors le résultat n'est pas dans{' '}
                      <LaTeX>{'\\mathbb{Z}'}</LaTeX> : par exemple{' '}
                      <LaTeX>{'1\\div 2'}</LaTeX> n'est pas un résultat entier.
                      La division n'est pas une loi de composition interne de{' '}
                      <LaTeX>{'\\mathbb{Z}'}</LaTeX>, car en combinant certains
                      éléments, on sort de cet ensemble.
                    </p>
                  </Example>
                </div>

                <div id="structure-3" className="scroll-mt-24">
                  <h3 className="text-xl font-semibold text-slate-200 mb-4">
                    Axiomes
                  </h3>
                  <p className="text-slate-300 mb-4">
                    Un axiome est une règle que suit une ou plusieurs lois. Les
                    axiomes décrivent des comportements communs à de nombreux
                    contextes et permettent de classer les structures
                    algébriques.
                  </p>
                  <p className="text-slate-300 mb-4">
                    Soient deux lois de composition interne{' '}
                    <LaTeX>{'\\ast'}</LaTeX> et <LaTeX>{'\\circ'}</LaTeX> d'un
                    ensemble <LaTeX>{'E'}</LaTeX>. Les axiomes les plus courants
                    sont :
                    <ul>
                      <li style={{ textIndent: '2em' }}>
                        • L'associativité :
                        <FormulaBox title="Associativité :">
                          <LaTeX block>
                            {
                              '\\forall x,y,z\\in E,\\left(x\\ast y\\right)\\ast z=x\\ast\\left(y\\ast z\\right)'
                            }
                          </LaTeX>
                        </FormulaBox>
                      </li>
                      <li style={{ textIndent: '2em' }}>
                        • La commutativité :
                        <FormulaBox title="Commutativité :">
                          <LaTeX block>
                            {'\\forall x,y\\in E,x\\ast y=y\\ast x'}
                          </LaTeX>
                        </FormulaBox>
                      </li>
                      <li style={{ textIndent: '2em' }}>
                        • L'existence d'un élément neutre :
                        <FormulaBox title="Existence d'un élément neutre :">
                          <LaTeX block>
                            {
                              '\\exists e\\in E,\\forall x\\in E,x\\ast e=e\\ast x=x'
                            }
                          </LaTeX>
                        </FormulaBox>
                      </li>
                      <li style={{ textIndent: '2em' }}>
                        • L'inversibilité :
                        <FormulaBox title="Inversibilité :">
                          <LaTeX block>
                            {
                              '\\forall x\\in E,\\exists y\\in E,x\\ast y=y\\ast x=e'
                            }
                          </LaTeX>
                        </FormulaBox>
                      </li>
                      <li style={{ textIndent: '2em' }}>
                        • L'existence d'un élément absorbant / nul :
                        <FormulaBox title="Existence d'un élément absorbant / nul :">
                          <LaTeX block>
                            {
                              '\\exists a\\in E,\\forall x\\in E,x\\ast a=a\\ast x=a'
                            }
                          </LaTeX>
                        </FormulaBox>
                      </li>
                      <li style={{ textIndent: '2em' }}>
                        • La distributivité :
                        <FormulaBox title="Distributivité :">
                          <p className="text-left">À gauche :</p>
                          <LaTeX block>
                            {
                              '\\forall x,y,z\\in E,x\\circ\\left(y\\ast z\\right)=\\left(x\\circ y\\right)\\ast\\left(x\\circ z\\right)'
                            }
                          </LaTeX>
                          <p className="text-left">À droite :</p>
                          <LaTeX block>
                            {
                              '\\forall x,y,z\\in E,\\left(x\\ast y\\right)\\circ z=\\left(x\\circ z\\right)\\ast\\left(y\\circ z\\right)'
                            }
                          </LaTeX>
                        </FormulaBox>
                      </li>
                    </ul>
                  </p>
                </div>
              </div>
            </section>

            {/* Section 2: Magma et Monoïde */}
            <section id="magma" className="scroll-mt-24 glass-card p-8 mb-8">
              <h2 className="text-2xl font-bold text-slate-50 mb-6">
                2. Magma et Monoïde
              </h2>

              {/* Image pour la cinématique
              <div className="mb-6">
                <img
                  src="https://images.pexels.com/photos/2280549/pexels-photo-2280549.jpeg?auto=compress&cs=tinysrgb&w=800"
                  alt="Trajectoire d'une particule dans l'espace"
                  className="w-full h-48 object-cover rounded-lg"
                />
                <p className="text-sm text-slate-400 mt-2 text-center italic">
                  Visualisation de trajectoires complexes dans l'espace
                </p>
              </div> */}

              <div className="space-y-6">
                <div id="magma-0" className="scroll-mt-24">
                  <h3 className="text-xl font-semibold text-slate-200 mb-4">
                    Magma
                  </h3>
                  <p className="text-slate-300 mb-4">
                    Un magma est la structure algébrique la plus simple. Il est
                    composé uniquement d'un ensemble <LaTeX>{'E'}</LaTeX> et
                    d'une loi de composition interne <LaTeX>{'\\ast'}</LaTeX> :
                    aucune autre propriété n'est exigée. On le note :{' '}
                    <LaTeX>{'\\left(E,\\ast\\right)'}</LaTeX>.
                  </p>
                  <p className="text-slate-300 mb-4">
                    Un magma, c'est juste un ensemble où l'on sait combiner deux
                    éléments pour en produire un troisième.
                  </p>
                  <Example title="Magma">
                    <h4 className="text-l font-semibold text-slate-200 mb-4">
                      L'ensemble <LaTeX>{'E=\\left\\{a,b,c\\right\\}'}</LaTeX>{' '}
                      muni de la loi de composition <LaTeX>{'\\ast'}</LaTeX>{' '}
                      décrite par la table ci-dessous :
                    </h4>
                    <div className="text-center">
                      <LaTeX block>
                        {
                          '\\begin{matrix}\\ast & \\underline{\\begin{matrix}a & b & c\\end{matrix}}\\\\\\left.\\begin{matrix}a\\\\b\\\\c\\end{matrix}\\space\\right| & \\begin{matrix}b & c & a\\\\c & a & b\\\\a & b & c\\end{matrix}\\end{matrix}'
                        }
                      </LaTeX>
                    </div>
                    <p className="mb-2">
                      Toutes les combinaisons de <LaTeX>{'a'}</LaTeX>,{' '}
                      <LaTeX>{'b'}</LaTeX> et <LaTeX>{'c'}</LaTeX> par la
                      relation <LaTeX>{'\\ast'}</LaTeX> donnent{' '}
                      <LaTeX>{'a'}</LaTeX>, <LaTeX>{'b'}</LaTeX> ou{' '}
                      <LaTeX>{'c'}</LaTeX>, donc <LaTeX>{'\\ast'}</LaTeX> est
                      une loi de composition interne de <LaTeX>{'E'}</LaTeX>.
                    </p>
                    <p className="mb-2">
                      Cela suffit pour que{' '}
                      <LaTeX>{'\\left(E,\\ast\\right)'}</LaTeX> soit un magma.
                    </p>
                    <h4 className="text-l font-semibold text-slate-200 mb-4">
                      L'ensemble des matrices carrées d'ordre{' '}
                      <LaTeX>{'n'}</LaTeX>{' '}
                      <LaTeX>
                        {'{\\mathcal{M}}_n\\left(\\mathbb{R}\\right)'}
                      </LaTeX>{' '}
                      , muni de la loi :
                    </h4>
                    <div className="text-center">
                      <LaTeX block>
                        {
                          'A\\ast B=2A+B,\\space A,B\\in{\\mathcal{M}}_n\\left(\\mathbb{R}\\right)'
                        }
                      </LaTeX>
                    </div>
                    <p className="mb-2">
                      Quelques soient les matrices <LaTeX>{'A'}</LaTeX> et{' '}
                      <LaTeX>{'B'}</LaTeX>, la relation <LaTeX>{'2A+B'}</LaTeX>{' '}
                      donne une matrice carrée de même ordre :{' '}
                      <LaTeX>
                        {
                          '\\left({\\mathcal{M}}_n\\left(\\mathbb{R}\\right),\\ast\\right)'
                        }
                      </LaTeX>{' '}
                      est un magma.
                    </p>
                  </Example>
                  <Remark>
                    Si la loi n'est pas associative, alors on ne peut pas écrire
                    simplement <LaTeX>{'x\\ast y\\ast z'}</LaTeX>. Il faut
                    préciser <LaTeX>{'\\left(x\\ast y\\right)\\ast z'}</LaTeX>{' '}
                    ou <LaTeX>{'x\\ast\\left(y\\ast z\\right)'}</LaTeX>.
                  </Remark>
                </div>

                <div id="magma-1" className="scroll-mt-24">
                  <h3 className="text-xl font-semibold text-slate-200 mb-4">
                    Monoïde
                  </h3>
                  <p className="text-slate-300 mb-4">
                    Un monoïde est la première structure algébrique "utile".
                    C'est un magma qui respecte l'associativité et qui possède
                    un élément neutre.
                  </p>
                  <Example title="Monoïde">
                    <h4 className="text-l font-semibold text-slate-200 mb-4">
                      Reprenons l'ensemble{' '}
                      <LaTeX>{'E=\\left\\{a,b,c\\right\\}'}</LaTeX> muni de la
                      loi de composition <LaTeX>{'\\ast'}</LaTeX> décrite par la
                      table ci-dessous :
                    </h4>
                    <div className="text-center">
                      <LaTeX block>
                        {
                          '\\begin{matrix}\\ast & \\underline{\\begin{matrix}a & b & c\\end{matrix}}\\\\\\left.\\begin{matrix}a\\\\b\\\\c\\end{matrix}\\space\\right| & \\begin{matrix}b & c & a\\\\c & a & b\\\\a & b & c\\end{matrix}\\end{matrix}'
                        }
                      </LaTeX>
                    </div>
                    <p className="mb-2">
                      On a déjà montré que <LaTeX>{'\\ast'}</LaTeX> est une loi
                      de composition interne sur <LaTeX>{'E'}</LaTeX>. Pour
                      montrer l'associativité, il faudrait tester tous les
                      triplets, soit pour un ensemble de cardinal{' '}
                      <LaTeX>{'n'}</LaTeX> : <LaTeX>{'n^3'}</LaTeX> combinaisons
                      possibles. Dans notre exemple, cela représente{' '}
                      <LaTeX>{'3^3=27'}</LaTeX> combinaisons.
                    </p>
                    <p className="mb-2">
                      Je vous épargne le test des <LaTeX>{'27'}</LaTeX>{' '}
                      combinaisons : la loi est bien associative. Voici la
                      vérification pour le triplet{' '}
                      <LaTeX>{'\\left(b,a,c\\right)'}</LaTeX> :
                    </p>
                    <div className="text-center">
                      <LaTeX block>
                        {
                          '\\begin{matrix}\\left(b\\ast a\\right)\\ast c=c\\ast c=c\\\\b\\ast\\left(a\\ast c\\right)=b\\ast a=c\\end{matrix}'
                        }
                      </LaTeX>
                    </div>
                    <p className="mb-2">
                      On obtient le même résultat, la loi{' '}
                      <LaTeX>{'\\ast'}</LaTeX> est associative pour le triplet{' '}
                      <LaTeX>{'\\left(b,a,c\\right)'}</LaTeX>.
                    </p>
                    <p className="mb-2">
                      Ne reste plus qu'à montrer s'il existe un élément neutre.
                      On remarque la ligne et la colonne de <LaTeX>{'c'}</LaTeX>{' '}
                      reste inchangées. On vérifie :
                    </p>
                    <div className="text-center">
                      <LaTeX block>
                        {
                          'a\\ast c=c\\ast a=a,\\space b\\ast c=c\\ast b=b,\\space c\\ast c=c'
                        }
                      </LaTeX>
                    </div>
                    <p className="mb-2">
                      La composition pas <LaTeX>{'c'}</LaTeX> ne change pas le
                      résultat, donc <LaTeX>{'c'}</LaTeX> est l'élément neutre
                      de <LaTeX>{'\\left(E,\\ast\\right)'}</LaTeX>.
                    </p>
                    <p className="mb-2">
                      Le magma <LaTeX>{'\\left(E,\\ast\\right)'}</LaTeX> est
                      associatif et possède un élément neutre, il s'agit donc
                      d'un monoïde.
                    </p>
                    <h4 className="text-l font-semibold text-slate-200 mb-4">
                      L'ensemble <LaTeX>{'\\mathbb{N}'}</LaTeX>, muni de
                      l'addition <LaTeX>{'+'}</LaTeX> :
                    </h4>
                    <p className="mb-2">
                      On a déjà montré que <LaTeX>{'+'}</LaTeX> est une loi de
                      composition interne de <LaTeX>{'\\mathbb{N}'}</LaTeX>.
                    </p>
                    <p className="mb-2">
                      L'associativité est évidente :{' '}
                      <LaTeX>
                        {
                          '\\forall x,y,z\\in \\mathbb{N},\\left(x+y\\right)+z=x+y+z=x+\\left(y+z\\right)'
                        }
                      </LaTeX>
                      .
                    </p>
                    <p className="mb-2">
                      L'élément neutre est <LaTeX>{'0'}</LaTeX> :{' '}
                      <LaTeX>{'\\forall x\\in \\mathbb{N},x+0=0+x=x'}</LaTeX>.
                    </p>
                    <p className="mb-2">
                      On a montré que{' '}
                      <LaTeX>{'\\left(\\mathbb{N},+\\right)'}</LaTeX> est un
                      monoïde.
                    </p>
                  </Example>
                </div>
              </div>
            </section>

            {/* Section 3: Groupe */}
            <section id="groupe" className="scroll-mt-24 glass-card p-8 mb-8">
              <h2 className="text-2xl font-bold text-slate-50 mb-6">
                3. Groupe
              </h2>

              {/* Image pour la cinématique
              <div className="mb-6">
                <img
                  src="https://images.pexels.com/photos/2280549/pexels-photo-2280549.jpeg?auto=compress&cs=tinysrgb&w=800"
                  alt="Trajectoire d'une particule dans l'espace"
                  className="w-full h-48 object-cover rounded-lg"
                />
                <p className="text-sm text-slate-400 mt-2 text-center italic">
                  Visualisation de trajectoires complexes dans l'espace
                </p>
              </div> */}

              <div className="space-y-6">
                <div id="groupe-0">
                  <p className="text-slate-300 mb-4">
                    La notion de groupe est l'une des plus importantes en
                    algèbre. Elle formalise l'idée qu'une opération peut être
                    répétée, inversée et enchaînée sans ambiguïté. Des
                    propriétés que l'on retrouve dans de nombreuses situations
                    mathématiques, comme les rotations du plan autour d'un
                    point.
                  </p>
                  <h3 className="text-xl font-semibold text-slate-200 mb-4">
                    Groupe
                  </h3>
                  <p className="text-slate-300 mb-4">
                    Un groupe est un ensemble <LaTeX>{'E'}</LaTeX> muni d'une
                    loi de composition interne <LaTeX>{'\\ast'}</LaTeX> et
                    vérifiant les axiomes suivant :
                    <ul>
                      <li style={{ textIndent: '2em' }}>• Associativité.</li>
                      <li style={{ textIndent: '2em' }}>
                        • Existence d'un élément neutre.
                      </li>
                      <li style={{ textIndent: '2em' }}>• Inversibilité.</li>
                    </ul>
                  </p>
                  <p className="text-slate-300 mb-4">
                    Un groupe est donc un monoïde dans lequel chaque élément
                    possède un inverse.
                  </p>
                  <h4 className="text-l font-semibold text-slate-200 mb-4">
                    Pourquoi les groupes sont intéressants ?
                  </h4>
                  <p className="text-slate-300 mb-4">
                    Si tous les éléments de l'ensemble admettent un inverse,
                    cela signifie que l'on peut étendre les opérations que l'on
                    peut effectuer sur l'ensemble.
                  </p>
                  <Example title="Groupe">
                    <h4 className="text-l font-semibold text-slate-200 mb-4">
                      L'ensemble <LaTeX>{'\\mathbb{Z}'}</LaTeX>, muni de
                      l'addition <LaTeX>{'+'}</LaTeX> :
                    </h4>
                    <p className="mb-2">
                      On a montré que{' '}
                      <LaTeX>{'\\left(\\mathbb{N},+\\right)'}</LaTeX> est un
                      monoïde : il est associatif et possède un élément neutre.
                      Mais ce n'est pas un groupe. En effet, l'inverse d'un
                      entier par l'addition est ce même entier avec le signe
                      opposé : l'inverse de <LaTeX>{'a'}</LaTeX> est{' '}
                      <LaTeX>{'-a'}</LaTeX>, car{' '}
                      <LaTeX>
                        {'a+\\left(-a\\right)=\\left(-a\\right)+a=0'}
                      </LaTeX>
                      , l'élément neutre.
                    </p>
                    <p className="mb-2">
                      Il n'est donc pas possible de généraliser la soustraction
                      dans <LaTeX>{'\\mathbb{N}'}</LaTeX>, parfois ça donne un
                      résultat négatif, qui n'est donc pas dans{' '}
                      <LaTeX>{'\\mathbb{N}'}</LaTeX>.
                    </p>
                    <p className="mb-2">
                      En revanche, l'ensemble des entiers relatifs{' '}
                      <LaTeX>{'\\mathbb{Z}'}</LaTeX> contient tous les entiers
                      positifs et négatifs. Dans cet ensemble, tous les éléments
                      admettent un inverse par l'addition : la soustraction est
                      donc bien définie. On a{' '}
                      <LaTeX>{'\\left(\\mathbb{Z},+\\right)'}</LaTeX>, un groupe
                      additif.
                    </p>
                    <h4 className="text-l font-semibold text-slate-200 mb-4">
                      L'ensemble <LaTeX>{'\\mathbb{R}'}</LaTeX>, muni de la
                      multiplication <LaTeX>{'\\times'}</LaTeX> :
                    </h4>
                    <p className="mb-2">
                      L'ensemble des réels <LaTeX>{'\\mathbb{R}'}</LaTeX> est
                      associatif :
                    </p>
                    <div className="text-center">
                      <LaTeX block>
                        {
                          '\\forall x,y,z\\in\\mathbb{R},\\left(x\\times y\\right)\\times z=x\\times y\\times z=x\\times\\left(y\\times z\\right)'
                        }
                      </LaTeX>
                    </div>
                    <p className="mb-2">
                      Il possède l'élément neutre <LaTeX>{'1'}</LaTeX> :
                    </p>
                    <div className="text-center">
                      <LaTeX block>
                        {'\\forall x\\in\\mathbb{R},x\\times 1=1\\times x=x'}
                      </LaTeX>
                    </div>
                    <p className="mb-2">
                      Vérifions maintenant l'inversibilité. On cherche{' '}
                      <LaTeX>{'y'}</LaTeX>, tel que :
                    </p>
                    <div className="text-center">
                      <LaTeX block>
                        {
                          '\\forall x\\in\\mathbb{R},x\\times y=y\\times x=1\\Rightarrow y=\\frac{1}{x},x\\neq 0'
                        }
                      </LaTeX>
                    </div>
                    <p className="mb-2">
                      L'inversion dans <LaTeX>{'\\mathbb{R}'}</LaTeX> correspond
                      à la division et elle n'est autorisée que pour les réels
                      non nuls. On a alors{' '}
                      <LaTeX>
                        {'\\left(\\mathbb{R}^{\\ast},\\times\\right)'}
                      </LaTeX>
                      , un groupe multiplicatif.
                    </p>
                    <h4 className="text-l font-semibold text-slate-200 mb-4">
                      L'ensemble <LaTeX>{'SO\\left(2\\right)'}</LaTeX>, muni de
                      la multiplication <LaTeX>{'\\times'}</LaTeX> :
                    </h4>
                    <p className="mb-2">
                      L'ensemble <LaTeX>{'SO\\left(2\\right)'}</LaTeX> est
                      l'ensemble des rotations du plan autour de l'origine. À
                      priori, ces rotations respectent les axiomes d'un groupe :
                      <ul>
                        <li style={{ textIndent: '2em' }}>
                          • On peut grouper les rotations : rotation de{' '}
                          <LaTeX>{'20°'}</LaTeX>
                        </li>
                        , suivi d'une de <LaTeX>{'30°'}</LaTeX> est équivalent à
                        une rotation de <LaTeX>{'50°'}</LaTeX>.
                        <li style={{ textIndent: '2em' }}>
                          • Il existe une rotation neutre, la rotation de{' '}
                          <LaTeX>{'0°'}</LaTeX>.
                        </li>
                        <li style={{ textIndent: '2em' }}>
                          • Les rotations sont inversibles : une rotation de{' '}
                          <LaTeX>{'20°'}</LaTeX> suivie d'une de{' '}
                          <LaTeX>{'-20°'}</LaTeX> est équivalent à une rotation
                          de <LaTeX>{'0°'}</LaTeX>.
                        </li>
                      </ul>
                    </p>
                    <p className="mb-2">
                      Si ces propriétés sont vraies, alors il doit exister un
                      groupe des rotations du plan autour de l'origine. Prenons
                      le candidat{' '}
                      <LaTeX>
                        {'\\left(SO\\left(2\\right),\\times\\right)'}
                      </LaTeX>
                      . On commence d'abord par vérifier qu'effectuer une
                      rotation est bien semblable à multiplier par un élément de{' '}
                      <LaTeX>{'SO\\left(2\\right)'}</LaTeX>.
                    </p>
                    <p className="mb-2">
                      Soient <LaTeX>{'R_{\\theta_1}'}</LaTeX> et{' '}
                      <LaTeX>{'R_{\\theta_2}'}</LaTeX> deux éléments de{' '}
                      <LaTeX>{'SO\\left(2\\right)'}</LaTeX> :
                    </p>
                    <div className="text-center">
                      <LaTeX block>
                        {
                          'R_{\\theta_1}\\times R_{\\theta_2}=\\begin{pmatrix}\\cos{\\left(\\theta_1\\right)} & -\\sin{\\left(\\theta_1\\right)}\\\\\\sin{\\left(\\theta_1\\right)} & \\cos{\\left(\\theta_1\\right)}\\end{pmatrix}\\times\\begin{pmatrix}\\cos{\\left(\\theta_2\\right)} & -\\sin{\\left(\\theta_2\\right)}\\\\\\sin{\\left(\\theta_2\\right)} & \\cos{\\left(\\theta_2\\right)}\\end{pmatrix}'
                        }
                      </LaTeX>
                      <LaTeX block>
                        {
                          '\\Rightarrow\\begin{pmatrix}\\cos{\\left(\\theta_1\\right)}\\cos{\\left(\\theta_2\\right)}-\\sin{\\left(\\theta_1\\right)}\\sin{\\left(\\theta_2\\right)} & -\\cos{\\left(\\theta_1\\right)}\\sin{\\left(\\theta_2\\right)}-\\sin{\\left(\\theta_1\\right)}\\cos{\\left(\\theta_2\\right)}\\\\\\sin{\\left(\\theta_1\\right)}\\cos{\\left(\\theta_2\\right)}+\\cos{\\left(\\theta_1\\right)}\\sin{\\left(\\theta_2\\right)} & \\cos{\\left(\\theta_1\\right)}\\cos{\\left(\\theta_2\\right)}-\\sin{\\left(\\theta_1\\right)}\\sin{\\left(\\theta_2\\right)}\\end{pmatrix}'
                        }
                      </LaTeX>
                      <LaTeX block>
                        {
                          '\\Rightarrow\\begin{pmatrix}\\cos{\\left(\\theta_1+\\theta_2\\right)} & -\\sin{\\left(\\theta_1+\\theta_2\\right)}\\\\\\sin{\\left(\\theta_1+\\theta_2\\right)} & \\cos{\\left(\\theta_1+\\theta_2\\right)}\\end{pmatrix}=R_{\\theta_1+\\theta_2}'
                        }
                      </LaTeX>
                    </div>
                    <p className="mb-2">
                      Vérifions maintenant les axiomes. Soient{' '}
                      <LaTeX>{'R_{\\theta_1}'}</LaTeX>,{' '}
                      <LaTeX>{'R_{\\theta_2}'}</LaTeX> et{' '}
                      <LaTeX>{'R_{\\theta_3}'}</LaTeX> trois éléments de{' '}
                      <LaTeX>{'SO\\left(2\\right)'}</LaTeX>. Pour aléger les
                      calculs, on note{' '}
                      <LaTeX>
                        {'R_{\\theta_i}+R_{\\theta_j}=R_{\\theta_i+\\theta_j}'}
                      </LaTeX>{' '}
                      Associativité :
                    </p>
                    <div className="text-center">
                      <LaTeX block>
                        {
                          '\\left(R_{\\theta_1}\\times R_{\\theta_2}\\right)\\times R_{\\theta_3}=R_{\\theta_1+\\theta_2}\\times R_{\\theta_3}=R_{\\theta_1+\\theta_2+\\theta_3}'
                        }
                      </LaTeX>
                      <LaTeX block>
                        {
                          'R_{\\theta_1}\\times\\left(R_{\\theta_2}\\times R_{\\theta_3}\\right)=R_{\\theta_1}\\times R_{\\theta_2+\\theta_3}=R_{\\theta_1+\\theta_2+\\theta_3}'
                        }
                      </LaTeX>
                    </div>
                    <p className="mb-2">
                      Existence d'un élément neutre. On cherche{' '}
                      <LaTeX>{'R_{\\theta_e}\\in SO\\left(2\\right)'}</LaTeX>,
                      tel que :
                    </p>
                    <div className="text-center">
                      <LaTeX block>
                        {
                          '\\forall R_{\\theta}\\in SO\\left(2\\right),R_{\\theta}\\times R_{\\theta_e}=R_{\\theta_e}\\times R_{\\theta}=R_{\\theta}'
                        }
                      </LaTeX>
                      <LaTeX block>
                        {
                          '\\Leftrightarrow\\theta +\\theta_e=\\theta_e +\\theta=\\theta'
                        }
                      </LaTeX>
                    </div>
                    <p className="mb-2">
                      La seule solution est <LaTeX>{'\\theta_e=0'}</LaTeX> : la
                      rotation de <LaTeX>{'0°'}</LaTeX>. Cette solution
                      appartient bien à <LaTeX>{'SO\\left(2\\right)'}</LaTeX>,
                      car <LaTeX>{'0\\in \\mathbb{R}'}</LaTeX>. Il aurait été
                      possible de trouver ce résultat autrement. L'élément
                      neutre dans l'ensemble des matrices carrées d'ordre{' '}
                      <LaTeX>{'2'}</LaTeX> est la matrice identité{' '}
                      <LaTeX>
                        {'I_2=\\begin{pmatrix}1 & 0\\\\0 & 1\\end{pmatrix}'}
                      </LaTeX>
                      . En effet :
                    </p>
                    <div className="text-center">
                      <LaTeX block>
                        {
                          'R_{\\theta_e}=\\begin{pmatrix}\\cos{\\left(0\\right)} & -\\sin{\\left(0\\right)}\\\\\\sin{\\left(0\\right)} & \\cos{\\left(0\\right)}\\end{pmatrix}=\\begin{pmatrix}1 & 0\\\\0 & 1\\end{pmatrix}'
                        }
                      </LaTeX>
                    </div>
                    <p className="mb-2">
                      Inversibilité. On note{' '}
                      <LaTeX>{'{R_{\\theta}}^{-1}'}</LaTeX> l'inverse de{' '}
                      <LaTeX>{'R_{\\theta}'}</LaTeX>.
                    </p>
                    <div className="text-center">
                      <LaTeX block>
                        {
                          '{R_{\\theta}}^{-1}={\\begin{pmatrix}\\cos{\\left(\\theta\\right)} & -\\sin{\\left(\\theta\\right)}\\\\\\sin{\\left(\\theta\\right)} & \\cos{\\left(\\theta\\right)}\\end{pmatrix}}^{-1}=\\frac{1}{\\cos^2{\\left(\\theta\\right)}+\\sin^2{\\left(\\theta\\right)}}\\begin{pmatrix}\\cos{\\left(\\theta\\right)} & \\sin{\\left(\\theta\\right)}\\\\-\\sin{\\left(\\theta\\right)} & \\cos{\\left(\\theta\\right)}\\end{pmatrix}'
                        }
                      </LaTeX>
                      <LaTeX block>
                        {
                          '=\\begin{pmatrix}\\cos{\\left(-\\theta\\right)} & -\\sin{\\left(-\\theta\\right)}\\\\\\sin{\\left(-\\theta\\right)} & \\cos{\\left(-\\theta\\right)}\\end{pmatrix}=R_{-\\theta}'
                        }
                      </LaTeX>
                    </div>
                    <p className="mb-2">
                      L'inverse de <LaTeX>{'R_{\\theta}'}</LaTeX> est{' '}
                      <LaTeX>{'R_{-\\theta}'}</LaTeX>. Donc l'inverse d'une
                      rotation est bien une rotation de même angle, mais en sens
                      inverse.
                    </p>
                    <p className="mb-2">
                      On a montré que{' '}
                      <LaTeX>
                        {'\\left(SO\\left(2\\right),\\times\\right)'}
                      </LaTeX>{' '}
                      est un groupe. Cela permet de pouvoir effectuer des
                      rotations du plan autour de l'origine, de les combiner et
                      de les inverser sans ambiguïté.
                    </p>
                  </Example>
                </div>

                <div id="groupe-1" className="scroll-mt-24">
                  <h3 className="text-xl font-semibold text-slate-200 mb-4">
                    Groupe abélien / commutatif
                  </h3>
                  <p className="text-slate-300 mb-4">
                    Un groupe abélien ou groupe commutatif est un groupe qui
                    respecte également la commutativité. La commutativité
                    signifie que l'ordre des opérations n'a pas d'importance, le
                    résultat reste le même.
                  </p>
                  <Example title="Groupe abélien">
                    <h4 className="text-l font-semibold text-slate-200 mb-4">
                      Les trois exemples précédents :
                    </h4>
                    <p className="mb-2">
                      On peut montrer que les groupes{' '}
                      <LaTeX>{'\\left(\\mathbb{Z},+\\right)'}</LaTeX>,{' '}
                      <LaTeX>
                        {'\\left(\\mathbb{R}^{\\ast},\\times\\right)'}
                      </LaTeX>{' '}
                      et{' '}
                      <LaTeX>
                        {'\\left(SO\\left(2\\right),\\times\\right)'}
                      </LaTeX>{' '}
                      sont des groupes abéliens :
                      <ul>
                        <li style={{ textIndent: '2em' }}>
                          •{' '}
                          <LaTeX>{'x+y=y+x,\\forall x,y\\in\\mathbb{Z}'}</LaTeX>
                          .
                        </li>
                        <li style={{ textIndent: '2em' }}>
                          •{' '}
                          <LaTeX>
                            {
                              'x\\times y=y\\times x,\\forall x,y\\in\\mathbb{R}^{\\ast}'
                            }
                          </LaTeX>
                          .
                        </li>
                        <li style={{ textIndent: '2em' }}>
                          •{' '}
                          <LaTeX>
                            {
                              'R_{\\theta_1}+R_{\\theta_2}=R_{\\theta_2}+R_{\\theta_1},\\forall \\theta_1,\\theta_2\\in SO\\left(2\\right)'
                            }
                          </LaTeX>{' '}
                          : faire une rotation de <LaTeX>{'20°'}</LaTeX>, puis
                          une de <LaTeX>{'30°'}</LaTeX> est équivalent à faire
                          une rotation de <LaTeX>{'30°'}</LaTeX>, puis une de{' '}
                          <LaTeX>{'20°'}</LaTeX>.
                        </li>
                      </ul>
                    </p>
                    <h4 className="text-l font-semibold text-slate-200 mb-4">
                      Reprenons l'ensemble{' '}
                      <LaTeX>{'E=\\left\\{a,b,c\\right\\}'}</LaTeX> muni de la
                      loi de composition <LaTeX>{'\\ast'}</LaTeX> décrite par la
                      table :
                    </h4>
                    <div className="text-center">
                      <LaTeX block>
                        {
                          '\\begin{matrix}\\ast & \\underline{\\begin{matrix}a & b & c\\end{matrix}}\\\\\\left.\\begin{matrix}a\\\\b\\\\c\\end{matrix}\\space\\right| & \\begin{matrix}b & c & a\\\\c & a & b\\\\a & b & c\\end{matrix}\\end{matrix}'
                        }
                      </LaTeX>
                    </div>
                    <p className="mb-2">
                      On a déjà montré que{' '}
                      <LaTeX>{'\\left(E,\\ast\\right)'}</LaTeX> est un monoïde,
                      dont l'élément neutre est <LaTeX>{'c'}</LaTeX>. Il est
                      facile de montré que tous les éléments sont inversibles :{' '}
                      <LaTeX>{'c'}</LaTeX> est son propre inverse et{' '}
                      <LaTeX>{'a'}</LaTeX> et <LaTeX>{'b'}</LaTeX> sont les
                      inverses l'un de l'autre, car{' '}
                      <LaTeX>{'a\\ast b=b\\ast a=c'}</LaTeX>.
                    </p>
                    <p className="mb-2">
                      Pour montrer la commutativité, on peut tester les{' '}
                      <LaTeX>{'3^2=9'}</LaTeX> combinaisons. Mais dans cet
                      exemple, la commutativité se voit directement, car la
                      table décrivant la loi <LaTeX>{'\\ast'}</LaTeX> est
                      symétrique par rapport à sa diagonale : la table est la
                      même si on échange les lignes et les colonnes.
                    </p>
                  </Example>
                  <h4 className="text-l font-semibold text-slate-200 mb-4">
                    Comment interpréter des groupes non commutatifs ?
                  </h4>
                  <p className="text-slate-300 mb-4">
                    Lorsqu'un groupe n'est pas commutatif, l'ordre des
                    opérations à une importance. Par exemple, dans l'ensemble{' '}
                    <LaTeX>
                      {'{\\mathcal{M}}_n\\left(\\mathbb{R}\\right)'}
                    </LaTeX>
                    , la plupart des matrices ne sont pas commutatives :{' '}
                    <LaTeX>{'A\\times B\\neq B\\times A'}</LaTeX>. L'ensemble{' '}
                    <LaTeX>{'SO\\left(2\\right)'}</LaTeX> est un cas particulier
                    où toutes les matrices d'ordre <LaTeX>{'2'}</LaTeX> qu'il
                    contient sont commutatives. En revanche, ce n'est plus le
                    cas en dehors du plan.
                  </p>
                  <p className="text-slate-300 mb-4">
                    On note <LaTeX>{'SO\\left(3\\right)'}</LaTeX> l'ensemble des
                    rotations de l'espace autour de l'origine. Dans le plan,
                    nous n'avions qu'une seule rotation possible, mais dans
                    l'espace, un objet peut tourner autour de trois axes. Les
                    éléments de <LaTeX>{'SO\\left(3\\right)'}</LaTeX> sont des
                    matrices carrées d'ordre <LaTeX>{'3'}</LaTeX> qui ne sont
                    pas toujours commutatives. Ça veut dire que l'ordre dans le
                    lequel on fait tourner un objet dans l'espace a une
                    importance sur sa position finale.
                  </p>
                  <p className="text-slate-300 mb-4">
                    Un exemple qui l'illustre bien est le Rubik's cube. Prenez
                    un Rubik's cube résolu et notez la couleur de la face vers
                    vous. Effectuez ensuite une rotation selon chaque axe :
                    trois rotations au total. Notez la couleur face à vous.
                    Revenez en position initiale et effectuez les trois mêmes
                    rotations, mais dans un ordre différent. Vous remarquez que
                    la couleur face à vous n'est pas la même qu'au premier test.
                  </p>
                </div>
              </div>
            </section>

            {/* Section 4: Anneau */}
            <section id="anneau" className="scroll-mt-24 glass-card p-8 mb-8">
              <h2 className="text-2xl font-bold text-slate-50 mb-6">
                4. Anneau
              </h2>

              {/* Image pour la cinématique
              <div className="mb-6">
                <img
                  src="https://images.pexels.com/photos/2280549/pexels-photo-2280549.jpeg?auto=compress&cs=tinysrgb&w=800"
                  alt="Trajectoire d'une particule dans l'espace"
                  className="w-full h-48 object-cover rounded-lg"
                />
                <p className="text-sm text-slate-400 mt-2 text-center italic">
                  Visualisation de trajectoires complexes dans l'espace
                </p>
              </div> */}

              <div className="space-y-6">
                <div id="anneau-0" className="scroll-mt-24">
                  <p className="text-slate-300 mb-4">
                    Jusqu'ici, nous avons étudié des ensembles munis d'une loi
                    de composition interne et d'axiomes. Mais, il existe des
                    structures algébriques plus riches munies de plusieurs lois
                    de composition interne.
                  </p>
                  <h3 className="text-xl font-semibold text-slate-200 mb-4">
                    Anneau
                  </h3>
                  <p className="text-slate-300 mb-4">
                    Un anneau est un ensemble <LaTeX>{'E'}</LaTeX> muni de deux
                    lois de composition interne <LaTeX>{'\\ast'}</LaTeX> et{' '}
                    <LaTeX>{'\\circ'}</LaTeX>, où :
                    <ul>
                      <li style={{ textIndent: '2em' }}>
                        • <LaTeX>{'\\left(E,\\ast\\right)'}</LaTeX> est un
                        groupe abélien.
                      </li>
                      <li style={{ textIndent: '2em' }}>
                        • <LaTeX>{'\\left(E,\\circ\\right)'}</LaTeX> est un
                        magma.
                      </li>
                      <li style={{ textIndent: '2em' }}>
                        • La loi <LaTeX>{'\\circ'}</LaTeX> est distributive sur{' '}
                        <LaTeX>{'\\ast'}</LaTeX> à gauche et à droite.
                      </li>
                    </ul>
                  </p>
                  <h4 className="text-l font-semibold text-slate-200 mb-4">
                    Anneau unitaire ou unifère
                  </h4>
                  <p className="text-slate-300 mb-4">
                    Un anneau unitaire est un anneau{' '}
                    <LaTeX>{'\\left(E,\\ast,\\circ\\right)'}</LaTeX>, où{' '}
                    <LaTeX>{'\\left(E,\\circ\\right)'}</LaTeX> possède un
                    élément neutre.
                  </p>
                  <h4 className="text-l font-semibold text-slate-200 mb-4">
                    Anneau commutatif
                  </h4>
                  <p className="text-slate-300 mb-4">
                    Un anneau commutatif est un anneau{' '}
                    <LaTeX>{'\\left(E,\\ast,\\circ\\right)'}</LaTeX>, où{' '}
                    <LaTeX>{'\\left(E,\\circ\\right)'}</LaTeX> est commutatif.
                  </p>
                  <Example title="Anneau">
                    <h4 className="text-l font-semibold text-slate-200 mb-4">
                      L'ensemble <LaTeX>{'\\mathbb{Z}'}</LaTeX>, muni de
                      l'addition <LaTeX>{'+'}</LaTeX> et de la multiplication{' '}
                      <LaTeX>{'\\times'}</LaTeX> :
                    </h4>
                    <p className="mb-2">
                      On a montré que{' '}
                      <LaTeX>{'\\left(\\mathbb{Z},+\\right)'}</LaTeX> est un
                      groupe abélien. On muni maintenant{' '}
                      <LaTeX>{'\\mathbb{Z}'}</LaTeX> de la multiplication{' '}
                      <LaTeX>{'\\times'}</LaTeX>.
                    </p>
                    <p className="mb-2">
                      Le produit de deux entiers est un entier.
                    </p>
                    <div className="text-center">
                      <LaTeX block>
                        {
                          '\\forall x,y\\in\\mathbb{Z},x\\times y\\in\\mathbb{Z}'
                        }
                      </LaTeX>
                    </div>
                    <p className="mb-2">
                      Ainsi, l'ensemble <LaTeX>{'\\mathbb{Z}'}</LaTeX> est
                      stable par multiplication.{' '}
                      <LaTeX>{'\\left(\\mathbb{Z},\\times\\right)'}</LaTeX> est
                      un magma. De plus, la distributivité à gauche et la
                      distributivité à droite de la multiplication sur
                      l'addition sont toutes deux respectées avec des entiers.{' '}
                      <LaTeX>{'\\left(\\mathbb{Z},+,\\times\\right)'}</LaTeX>{' '}
                      est un anneau.
                    </p>
                    <p className="mb-2">
                      <LaTeX>{'\\left(\\mathbb{Z},+,\\times\\right)'}</LaTeX>{' '}
                      est même un anneau commutatif unitaire, car la
                      multiplication est commutative pour les entiers et elle
                      possède un neutre, l'entier <LaTeX>{'1'}</LaTeX>.
                    </p>
                  </Example>
                </div>

                <div id="anneau-1" className="scroll-mt-24">
                  <h3 className="text-xl font-semibold text-slate-200 mb-4">
                    Anneau intègre
                  </h3>
                  <p className="text-slate-300 mb-4">
                    Un anneau intègre est un anneau commutatif unitaire{' '}
                    <LaTeX>{'\\left(E,\\ast,\\circ\\right)'}</LaTeX>, qui ne
                    possède aucun diviseur de <LaTeX>{'0'}</LaTeX> :
                  </p>
                  <p className="text-slate-300 mb-4 text-center">
                    <LaTeX>
                      {
                        '\\forall x,y\\in E,\\space x\\circ y=0\\Rightarrow x=0\\text{ ou }y=0'
                      }
                    </LaTeX>
                  </p>
                  <p className="text-slate-300 mb-4">
                    Où <LaTeX>{'0'}</LaTeX> représente l'élément nul de{' '}
                    <LaTeX>{'\\left(E,\\ast\\right)'}</LaTeX> et l'élément
                    absorbant pour <LaTeX>{'\\circ'}</LaTeX>.
                  </p>
                  <p className="text-slate-300 mb-4">
                    On connait plus généralement cette propriété comme "la règle
                    du produit nul". En effet, si l'on cherche à résoudre{' '}
                    <LaTeX>{'2x\\left(x-1\\right)'}</LaTeX> dans{' '}
                    <LaTeX>{'\\mathbb{R}'}</LaTeX>, on cherche{' '}
                    <LaTeX>{'2x=0'}</LaTeX> ou <LaTeX>{'x-1=0'}</LaTeX>, car si
                    au moins un des facteurs vaut <LaTeX>{'0'}</LaTeX>, alors le
                    produit vaut <LaTeX>{'0'}</LaTeX>. C'est vrai, parce que{' '}
                    <LaTeX>{'\\left(\\mathbb{R},+,\\times\\right)'}</LaTeX> est
                    un anneau intègre. On trouve alors les deux solutions{' '}
                    <LaTeX>{'x=0'}</LaTeX> ou <LaTeX>{'x=1'}</LaTeX>.
                  </p>
                  <p className="text-slate-300 mb-4">
                    Cette propriété garantit que la loi{' '}
                    <LaTeX>{'\\circ'}</LaTeX> se comporte comme une
                    multiplication, permettant alors de simplifier certains
                    calculs. Par exemple : dans un anneau intègre{' '}
                    <LaTeX>{'\\left(E,\\ast,\\circ\\right)'}</LaTeX>,{' '}
                    <LaTeX>
                      {
                        'x\\circ y=x\\circ z\\Rightarrow y=z,\\space x,y,z\\in E'
                      }
                    </LaTeX>
                    .
                  </p>
                  <Example title="Diviseur de 0">
                    <h4 className="text-l font-semibold text-slate-200 mb-4">
                      Dans{' '}
                      <LaTeX>
                        {
                          '\\left(\\mathcal{M}_2\\left(\\mathbb{R}\\right),+,\\times\\right)'
                        }
                      </LaTeX>{' '}
                      :
                    </h4>
                    <p className="mb-2">
                      Cette structure ne peut déjà pas être un anneau intègre,
                      car ce n'est pas un anneau commutatif, mais c'est un bon
                      exemple d'ensemble contenant des diviseurs de{' '}
                      <LaTeX>{'0'}</LaTeX>.
                    </p>
                    <p className="mb-2">
                      L'élément neutre de{' '}
                      <LaTeX>
                        {
                          '\\left(\\mathcal{M}_2\\left(\\mathbb{R}\\right),+\\right)'
                        }
                      </LaTeX>{' '}
                      est la matrice nulle. Prenons{' '}
                      <LaTeX>
                        {'A=\\begin{pmatrix}0 & 1\\\\0 & 0\\end{pmatrix}'}
                      </LaTeX>{' '}
                      et{' '}
                      <LaTeX>
                        {'B=\\begin{pmatrix}1 & 0\\\\0 & 0\\end{pmatrix}'}
                      </LaTeX>
                      . On vérifie facilement :
                    </p>
                    <div className="text-center">
                      <LaTeX block>
                        {
                          'A\\times B=\\begin{pmatrix}0 & 0\\\\0 & 0\\end{pmatrix}'
                        }
                      </LaTeX>
                    </div>
                    <p className="mb-2">
                      Dans cet exemple, on a bien deux éléments non nuls, dont
                      leur produit vaut <LaTeX>{'0'}</LaTeX> :{' '}
                      <LaTeX>{'A'}</LaTeX> et <LaTeX>{'B'}</LaTeX> sont des
                      diviseurs de la matrice nulle.
                    </p>
                    <h4 className="text-l font-semibold text-slate-200 mb-4">
                      Dans{' '}
                      <LaTeX>
                        {'\\left(\\mathbb{Z}/6\\mathbb{Z},+,\\times\\right)'}
                      </LaTeX>{' '}
                      :
                    </h4>
                    <p className="mb-2">
                      On peut montrer que{' '}
                      <LaTeX>
                        {'\\left(\\mathbb{Z}/6\\mathbb{Z},+,\\times\\right)'}
                      </LaTeX>{' '}
                      est un anneau commutatif unitaire, dont l'élément neutre
                      de{' '}
                      <LaTeX>
                        {'\\left(\\mathbb{Z}/6\\mathbb{Z},+\\right)'}
                      </LaTeX>{' '}
                      est la classe <LaTeX>{'\\overline{0}'}</LaTeX>.
                    </p>
                    <p className="mb-2">
                      Un élément de la classe <LaTeX>{'\\overline{k}'}</LaTeX>{' '}
                      est un entier <LaTeX>{'a'}</LaTeX>, tel que{' '}
                      <LaTeX>{'a\\equiv k\\left[6\\right]'}</LaTeX>.
                    </p>
                    <p className="mb-2">
                      Prenons un élément quelconque de la classe{' '}
                      <LaTeX>{'\\overline{2}'}</LaTeX> et un de la classe{' '}
                      <LaTeX>{'\\overline{3}'}</LaTeX> :{' '}
                      <LaTeX>{'a\\equiv 2\\left[6\\right]'}</LaTeX> et{' '}
                      <LaTeX>{'b\\equiv 3\\left[6\\right]'}</LaTeX>.
                    </p>
                    <div className="text-center">
                      <LaTeX block>
                        {
                          'a\\times b\\equiv 2\\times 3\\left[6\\right]\\equiv 0\\left[6\\right]\\Rightarrow\\overline{2}\\times\\overline{3}=\\overline{0}'
                        }
                      </LaTeX>
                    </div>
                    <p className="mb-2">
                      Là encore, un produit de deux éléments non nuls est nul.{' '}
                      <LaTeX>
                        {'\\left(\\mathbb{Z}/6\\mathbb{Z},+,\\times\\right)'}
                      </LaTeX>{' '}
                      n'est pas un anneau intègre.
                    </p>
                  </Example>
                  <Remark>
                    Une structure de la forme{' '}
                    <LaTeX>
                      {'\\left(\\mathbb{Z}/n\\mathbb{Z},+,\\times\\right)'}
                    </LaTeX>{' '}
                    est un anneau intègre, ssi <LaTeX>{'n=p'}</LaTeX>, un nombre
                    premier. En effet, <LaTeX>{'p'}</LaTeX> est premier, ssi il
                    admet exactement <LaTeX>{'2'}</LaTeX> diviseurs :{' '}
                    <LaTeX>{'1'}</LaTeX> et <LaTeX>{'p'}</LaTeX>. Les couples{' '}
                    <LaTeX>{'\\left(1,p\\right)'}</LaTeX> et{' '}
                    <LaTeX>{'\\left(p,1\\right)'}</LaTeX> sont alors les seuls
                    qui vérifient :{' '}
                    <LaTeX>
                      {'\\overline{a}\\times \\overline{b}=\\overline{0}'}
                    </LaTeX>
                    . Or, <LaTeX>{'\\overline{p}=\\overline{0}'}</LaTeX>. On
                    retrouve la règle du produit nul.
                  </Remark>
                </div>
              </div>
            </section>

            {/* Section 5: Corps */}
            <section id="corps" className="scroll-mt-24 glass-card p-8 mb-8">
              <h2 className="text-2xl font-bold text-slate-50 mb-6">
                5. Corps
              </h2>

              <div className="space-y-6">
                <div id="corps-0" className="scroll-mt-24">
                  <h3 className="text-xl font-semibold text-slate-200 mb-4">
                    Corps
                  </h3>
                  <p className="text-slate-300 mb-4">
                    Un corps est une structure dans laquelle on peut effectuer
                    toutes les opérations usuelles. C'est donc un anneau dans
                    lequel la seconde loi est également inversible, sauf pour
                    l'élément nul.
                  </p>
                  <p className="text-slate-300 mb-4">
                    Un corps est un ensemble <LaTeX>{'E'}</LaTeX> muni de deux
                    lois de composition interne <LaTeX>{'\\ast'}</LaTeX> et{' '}
                    <LaTeX>{'\\circ'}</LaTeX>, où :
                    <ul>
                      <li style={{ textIndent: '2em' }}>
                        • <LaTeX>{'\\left(E,\\ast\\right)'}</LaTeX> est un
                        groupe abélien, dont le neutre est noté{' '}
                        <LaTeX>{'0'}</LaTeX>.
                      </li>
                      <li style={{ textIndent: '2em' }}>
                        •{' '}
                        <LaTeX>
                          {
                            '\\left(E\\setminus\\left\\{0\\right\\},\\circ\\right)'
                          }
                        </LaTeX>{' '}
                        est un groupe abélien, dont le neutre est noté{' '}
                        <LaTeX>{'1'}</LaTeX>.
                      </li>
                      <li style={{ textIndent: '2em' }}>
                        • La loi <LaTeX>{'\\circ'}</LaTeX> est distributive sur{' '}
                        <LaTeX>{'\\ast'}</LaTeX> à gauche et à droite.
                      </li>
                    </ul>
                  </p>
                  <Example title="Corps">
                    <h4 className="text-l font-semibold text-slate-200 mb-4">
                      L'ensemble <LaTeX>{'\\mathbb{Q}'}</LaTeX>, muni de
                      l'addition <LaTeX>{'+'}</LaTeX> et de la multiplication{' '}
                      <LaTeX>{'\\times'}</LaTeX> :
                    </h4>
                    <p className="mb-2">
                      On a montré que{' '}
                      <LaTeX>{'\\left(\\mathbb{Z},+,\\times\\right)'}</LaTeX>{' '}
                      est un anneau. Plus, c'est un anneau intègre. Mais ce
                      n'est pas un corps. En effet, la multiplication n'est pas
                      réversible pour tous les entiers différents de{' '}
                      <LaTeX>{'0'}</LaTeX>. Elle ne l'est même que pour{' '}
                      <LaTeX>{'-1'}</LaTeX> et <LaTeX>{'1'}</LaTeX> qui sont
                      leur propre inverse. Pour <LaTeX>{'2'}</LaTeX>, par
                      exemple, son inverse multiplicatif est{' '}
                      <LaTeX>{'\\frac{1}{2}'}</LaTeX>, qui n'appartient pas à{' '}
                      <LaTeX>{'\\mathbb{z}'}</LaTeX>. De façon générale,
                      l'inverse multiplicatif d'un entier <LaTeX>{'k'}</LaTeX>{' '}
                      est <LaTeX>{'\\frac{1}{k}'}</LaTeX> :
                    </p>
                    <div className="text-center">
                      <LaTeX block>
                        {
                          '\\forall k\\in\\mathbb{Z},k\\times\\frac{1}{k}=\\frac{1}{k}\\times k=1'
                        }
                      </LaTeX>
                    </div>
                    <p className="mb-2">
                      Or, <LaTeX>{'\\frac{1}{k}\\notin\\mathbb{Z}'}</LaTeX>. En
                      revanche, <LaTeX>{'\\frac{1}{k}'}</LaTeX> appartient à{' '}
                      <LaTeX>{'\\mathbb{Q}'}</LaTeX>, l'ensemble des nombres
                      rationnels. En faisant évoluer la structure de{' '}
                      <LaTeX>{'\\mathbb{Z}'}</LaTeX> à{' '}
                      <LaTeX>{'\\mathbb{Q}'}</LaTeX>, la division est désormais
                      possible.
                    </p>
                    <h4 className="text-l font-semibold text-slate-200 mb-4">
                      L'ensemble <LaTeX>{'\\mathbb{Z}/p\\mathbb{Z}'}</LaTeX>,
                      muni de l'addition <LaTeX>{'+'}</LaTeX> et de la
                      multiplication <LaTeX>{'\\times'}</LaTeX>, avec{' '}
                      <LaTeX>{'p'}</LaTeX> premier :
                    </h4>
                    <p className="mb-2">
                      On a vu que{' '}
                      <LaTeX>
                        {'\\left(\\mathbb{Z}/p\\mathbb{Z},+,\\times\\right)'}
                      </LaTeX>{' '}
                      est un anneau intègre. Pour montrer qu'il s'agit d'un
                      corps, on montre que :
                    </p>
                    <div className="text-center">
                      <LaTeX block>
                        {
                          '\\forall\\overline{k}\\in\\mathbb{Z}/p\\mathbb{Z},\\exists\\overline{k^\\prime}\\in\\mathbb{Z}/p\\mathbb{Z}\\space|\\space\\overline{k}\\times\\overline{k^\\prime}=\\overline{k^\\prime}\\times\\overline{k}=\\overline{1}'
                        }
                      </LaTeX>
                      <LaTeX block>
                        {
                          '\\Leftrightarrow k\\times k^\\prime\\equiv 1\\left[p\\right]'
                        }
                      </LaTeX>
                      <LaTeX block>{'\\Leftrightarrow kk^\\prime-np=1'}</LaTeX>
                    </div>
                    <p className="mb-2">
                      D'après le théorème de Bézout : <LaTeX>{'k'}</LaTeX> et{' '}
                      <LaTeX>{'p'}</LaTeX> sont premiers entre eux. Or,{' '}
                      <LaTeX>{'k'}</LaTeX> peut prendre toutes les valeurs
                      strictement inférieures à <LaTeX>{'p'}</LaTeX>, donc tous
                      les diviseurs de <LaTeX>{'p'}</LaTeX> sont des valeurs
                      possibles de <LaTeX>{'k'}</LaTeX>. On en déduit que{' '}
                      <LaTeX>{'k'}</LaTeX> et <LaTeX>{'p'}</LaTeX> sont premiers
                      entre eux, ssi <LaTeX>{'p'}</LaTeX> est premier, ce qui
                      est bien notre cas.
                    </p>
                    <p className="mb-2">
                      On dit que{' '}
                      <LaTeX>
                        {'\\left(\\mathbb{Z}/p\\mathbb{Z},+,\\times\\right)'}
                      </LaTeX>{' '}
                      est un corps fini, car il contient un nombre fini
                      d'élément. Plus précisément, il contient{' '}
                      <LaTeX>{'p'}</LaTeX> éléments. Il joue un rôle important
                      dans plusieurs domaines tels que la cryptographie ou la
                      théorie des cordes.
                    </p>
                  </Example>
                  <p className="text-slate-300 mb-4">
                    Tout corps est un anneau intègre. Ce qui veut dire, que dans
                    tout corps, il n'y a pas de diviseur de 0. Un anneau qui
                    n'est pas intègre, ne peut donc pas être un corps, comme
                    l'ensemble des matrices carrées par exemple.
                  </p>
                  <Demonstration>
                    <p className="mb-3">
                      Soit <LaTeX>{'\\left(E,\\ast,\\circ\\right)'}</LaTeX> un
                      corps. Alors, tout élément <LaTeX>{'a\\in E'}</LaTeX>{' '}
                      possède un inverse multiplicatif appartenant à{' '}
                      <LaTeX>{'E'}</LaTeX> noté <LaTeX>{'a^{-1}'}</LaTeX>.
                    </p>
                    <p className="mb-3">
                      Soit <LaTeX>{'a'}</LaTeX> et <LaTeX>{'b'}</LaTeX> deux
                      éléments de <LaTeX>{'E'}</LaTeX> et{' '}
                      <LaTeX>{'a\\neq 0'}</LaTeX>, donc <LaTeX>{'a'}</LaTeX> est
                      inversible. On pose :
                    </p>
                    <div className="text-center">
                      <LaTeX>{'a\\circ b=0'}</LaTeX>
                      <br />
                      <LaTeX>
                        {
                          '\\Leftrightarrow a\\circ b\\circ a^{-1}=0\\circ a^{-1}'
                        }
                      </LaTeX>
                      <br />
                      <LaTeX>{'\\Leftrightarrow b=0'}</LaTeX>
                    </div>
                    <p className="mb-3">
                      Dans un corps, <LaTeX>{'a\\circ b=0'}</LaTeX> implique{' '}
                      <LaTeX>{'a=0'}</LaTeX> ou <LaTeX>{'b=0'}</LaTeX>.
                    </p>
                  </Demonstration>
                  <Remark>
                    Un anneau intègre n'est pas forcément un corps.{' '}
                    <LaTeX>{'\\left(\\mathbb{Z},+,\\times\\right)'}</LaTeX> en
                    est un exemple.
                  </Remark>
                </div>

                <div id="corps-1" className="scroll-mt-24">
                  <h3 className="text-xl font-semibold text-slate-200 mb-4">
                    Corps premier
                  </h3>
                </div>
              </div>
            </section>

            {/* Section 6: Sous-structure algébrique */}
            <section
              id="sous_structure"
              className="scroll-mt-24 glass-card p-8 mb-8"
            >
              <h2 className="text-2xl font-bold text-slate-50 mb-6">
                6. Sous-structure algébrique
              </h2>

              {/* Image pour la cinématique
              <div className="mb-6">
                <img
                  src="https://res.cloudinary.com/dgsvjcdfk/image/upload/v1756370550/Champ_De_Vecteurs_q7tg0p.png"
                  alt="Champ de vecteurs"
                  className="w-full h-48 object-cover rounded-lg"
                />
                <p className="text-sm text-slate-400 mt-2 text-center italic">
                  Champ de vecteurs associé à l'équation{' '}
                  <LaTeX>
                    {
                      'y^\\prime=\\sin{\\left(y\\right)}\\sin{\\left(x\\right)}-0.1'
                    }
                  </LaTeX>
                </p>
              </div> */}

              <div className="space-y-6">
                <div id="sous_structure-0" className="scroll-mt-24">
                  <h3 className="text-xl font-semibold text-slate-200 mb-4">
                    Sous-structure
                  </h3>
                  <p className="text-slate-300 mb-4">
                    Une sous-structure algébrique est un sous-ensemble stable
                    pour les lois de composition interne d'une structure
                    initiale.
                  </p>
                  <p className="text-slate-300 mb-4">
                    Soit <LaTeX>{'\\left(E,\\ast,\\circ\\right)'}</LaTeX> une
                    structure algébrique.{' '}
                    <LaTeX>{'\\left(F,\\ast,\\circ\\right)'}</LaTeX> est une
                    sous-structure de{' '}
                    <LaTeX>{'\\left(E,\\ast,\\circ\\right)'}</LaTeX>, si :
                    <ul>
                      <li style={{ textIndent: '2em' }}>
                        • <LaTeX>{'F\\subset E'}</LaTeX> et{' '}
                        <LaTeX>{'F\\neq\\emptyset'}</LaTeX>.
                      </li>
                      <li style={{ textIndent: '2em' }}>
                        • <LaTeX>{'F'}</LaTeX> est stable par la loi{' '}
                        <LaTeX>{'\\ast'}</LaTeX> :{' '}
                        <LaTeX>{'\\forall x,y\\in F,x\\ast y\\in F'}</LaTeX>.
                      </li>
                      <li style={{ textIndent: '2em' }}>
                        • <LaTeX>{'F'}</LaTeX> est stable par la loi{' '}
                        <LaTeX>{'\\circ'}</LaTeX> :{' '}
                        <LaTeX>{'\\forall x,y\\in F,x\\circ y\\in F'}</LaTeX>.
                      </li>
                    </ul>
                  </p>
                </div>

                <div id="sous_structure-1" className="scroll-mt-24">
                  <h3 className="text-xl font-semibold text-slate-200 mb-4">
                    Hérédité
                  </h3>
                  <p className="text-slate-300 mb-4">
                    Lorsqu'une structure{' '}
                    <LaTeX>{'\\left(E,\\cdots\\right)'}</LaTeX> satisfait des
                    axiomes, alors tout sous-ensemble stable pour les lois qui
                    la compose hérite de certains axiomes.
                  </p>
                  <p className="text-slate-300 mb-4">
                    Par exemple, l'associativité est héréditaire. On considère
                    un ensemble <LaTeX>{'E'}</LaTeX> stable par la loi{' '}
                    <LaTeX>{'\\ast'}</LaTeX> qui est associatif et{' '}
                    <LaTeX>{'F'}</LaTeX> un sous-ensemble non vide de{' '}
                    <LaTeX>{'E'}</LaTeX>. On a pas besoin de démontrer que
                    l'associativité est respectée dans{' '}
                    <LaTeX>{'\\left(F,\\ast\\right)'}</LaTeX>, car elle l'est
                    dans <LaTeX>{'\\left(E,\\ast\\right)'}</LaTeX>.
                  </p>
                  <p className="text-slate-300 mb-4">
                    Pour s'en rendre compte, on peut raisonner dans l'autre
                    sens. Tous les éléments de <LaTeX>{'F'}</LaTeX> sont dans{' '}
                    <LaTeX>{'E'}</LaTeX>, donc si l'associativité n'était pas
                    vraie pour tous les éléments de <LaTeX>{'F'}</LaTeX>, alors
                    elle ne le serait pas pour tous les éléments de{' '}
                    <LaTeX>{'E'}</LaTeX>.
                  </p>
                  <p className="text-slate-300 mb-4">
                    De manière équivalente, la commutativité et la
                    distributivité sont également des propriétés héréditaires.
                  </p>
                  <Remark>
                    Une sous-structure ne peut pas satisfaire un axiome que la
                    structure initiale ne respecte pas.
                  </Remark>
                </div>

                <div id="sous_structure-2" className="scroll-mt-24">
                  <h3 className="text-xl font-semibold text-slate-200 mb-4">
                    Sous-groupe
                  </h3>
                  <p className="text-slate-300 mb-4">
                    Soit <LaTeX>{'\\left(E,\\ast\\right)'}</LaTeX> un groupe et{' '}
                    <LaTeX>{'F\\subset E'}</LaTeX>. Pour que{' '}
                    <LaTeX>{'\\left(F,\\ast\\right)'}</LaTeX> soit un
                    sous-groupe de <LaTeX>{'\\left(E,\\ast\\right)'}</LaTeX>, il
                    faut qu'il respecte les propriété d'un groupe :
                    <ul>
                      <li style={{ textIndent: '2em' }}>• Associativité</li>
                      <li style={{ textIndent: '2em' }}>
                        • Existence d'un neutre
                      </li>
                      <li style={{ textIndent: '2em' }}>
                        • Existence d'inverses
                      </li>
                    </ul>
                  </p>
                  <p className="text-slate-300 mb-4">
                    Or, on sait déjà qu'il est associatif, car c'est une
                    propriété qu'il hérite de{' '}
                    <LaTeX>{'\\left(E,\\ast\\right)'}</LaTeX>. On peut réduire
                    le nombre de propriétés à démontrer.
                  </p>
                  <FormulaBox title="Sous-groupe :">
                    <p className="text-left">
                      Soit <LaTeX>{'\\left(E,\\ast\\right)'}</LaTeX> un groupe
                      et <LaTeX>{'F\\subset E'}</LaTeX>.{' '}
                      <LaTeX>{'\\left(F,\\ast\\right)'}</LaTeX> est un
                      sous-groupe de <LaTeX>{'\\left(E,\\ast\\right)'}</LaTeX> :
                    </p>
                    <LaTeX block>
                      {
                        '\\begin{matrix}F\\neq\\emptyset\\\\\\forall x,y\\in F,x\\ast y^{-1}\\in F\\end{matrix}'
                      }
                    </LaTeX>
                    <p className="text-left">
                      Avec <LaTeX>{'y^{-1}'}</LaTeX> l'inverse de{' '}
                      <LaTeX>{'y'}</LaTeX>.
                    </p>
                  </FormulaBox>
                  <Demonstration>
                    <p className="mb-3">
                      D'après le premier critère, <LaTeX>{'F'}</LaTeX> est non
                      vide : il contient au moins un élément{' '}
                      <LaTeX>{'x'}</LaTeX>. On appliquant le second critère avec{' '}
                      <LaTeX>{'y=x'}</LaTeX> :
                    </p>
                    <div className="text-center">
                      <LaTeX>{'x\\ast x^{-1}\\in F'}</LaTeX>
                    </div>
                    <p className="mb-3">Or, par définition :</p>
                    <div className="text-center">
                      <LaTeX>{'x\\ast x^{-1}=e'}</LaTeX>, l'élément neutre de{' '}
                      <LaTeX>{'\\left(E,\\ast\\right)'}</LaTeX>
                    </div>
                    <p className="mb-3">
                      On a montré que le neutre est dans <LaTeX>{'F'}</LaTeX> :
                      existence d'un neutre.
                    </p>
                    <p className="mb-3">
                      On applique à nouveau le second critère avec{' '}
                      <LaTeX>{'x=e'}</LaTeX> et <LaTeX>{'y=x'}</LaTeX> :
                    </p>
                    <div className="text-center">
                      <LaTeX>{'e\\ast x^{-1}\\in F'}</LaTeX>
                    </div>
                    <p className="mb-3">Or, par définition :</p>
                    <div className="text-center">
                      <LaTeX>{'e\\ast x^{-1}=x^{-1}'}</LaTeX>
                    </div>
                    <p className="mb-3">
                      On a montré que pour un élément quelconque{' '}
                      <LaTeX>{'x'}</LaTeX> de <LaTeX>{'F'}</LaTeX>, son inverse
                      est dans <LaTeX>{'F'}</LaTeX>.
                    </p>
                  </Demonstration>
                </div>

                <div id="sous_structure-3" className="scroll-mt-24">
                  <h3 className="text-xl font-semibold text-slate-200 mb-4">
                    Sous-anneau
                  </h3>
                  <p className="text-slate-300 mb-4">
                    Soit <LaTeX>{'\\left(E,\\ast,\\circ\\right)'}</LaTeX> un
                    anneau et <LaTeX>{'F\\subset E'}</LaTeX>. Un anneau exige :
                    <ul>
                      <li style={{ textIndent: '2em' }}>
                        • <LaTeX>{'\\left(E,\\ast\\right)'}</LaTeX> est un
                        groupe abélien.
                      </li>
                      <li style={{ textIndent: '2em' }}>
                        • <LaTeX>{'\\left(E,\\circ\\right)'}</LaTeX> est un
                        magma.
                      </li>
                      <li style={{ textIndent: '2em' }}>
                        • La loi <LaTeX>{'\\circ'}</LaTeX> est distributive sur{' '}
                        <LaTeX>{'\\ast'}</LaTeX> à gauche et à droite.
                      </li>
                    </ul>
                  </p>
                  <p className="text-slate-300 mb-4">
                    L'associativité et la commutativité de{' '}
                    <LaTeX>{'\\left(F,\\ast\\right)'}</LaTeX> sont héritées de{' '}
                    <LaTeX>{'\\left(E,\\ast\\right)'}</LaTeX>. La distributivité
                    de <LaTeX>{'\\circ'}</LaTeX> sur <LaTeX>{'\\ast'}</LaTeX>{' '}
                    est héritée de la structure d'anneau.
                  </p>
                  <p className="text-slate-300 mb-4">
                    Pour que <LaTeX>{'\\left(F,\\ast,\\circ\\right)'}</LaTeX>{' '}
                    soit un sous-anneau de{' '}
                    <LaTeX>{'\\left(E,\\ast,\\circ\\right)'}</LaTeX>, il reste à
                    vérifier que :
                    <ul>
                      <li style={{ textIndent: '2em' }}>
                        • <LaTeX>{'\\left(F,\\ast\\right)'}</LaTeX> est un
                        magma.
                      </li>
                      <li style={{ textIndent: '2em' }}>
                        • tout élément de <LaTeX>{'F'}</LaTeX> est inversible
                        dans <LaTeX>{'\\left(F,\\ast\\right)'}</LaTeX>.
                      </li>
                      <li style={{ textIndent: '2em' }}>
                        • <LaTeX>{'\\left(E,\\circ\\right)'}</LaTeX> est un
                        magma.
                      </li>
                    </ul>
                  </p>
                  <FormulaBox title="Sous-anneau :">
                    <p className="text-left">
                      Soit <LaTeX>{'\\left(E,\\ast,\\circ\\right)'}</LaTeX> un
                      anneau et <LaTeX>{'F\\subset E'}</LaTeX>.{' '}
                      <LaTeX>{'\\left(F,\\ast,\\circ\\right)'}</LaTeX> est un
                      sous-anneau de{' '}
                      <LaTeX>{'\\left(E,\\ast,\\circ\\right)'}</LaTeX> :
                    </p>
                    <LaTeX block>
                      {
                        '\\begin{matrix}F\\neq\\emptyset\\\\\\forall x,y\\in F,x\\ast\\left(-y\\right)\\in F\\\\\\forall x,y\\in F,x\\circ y\\in F\\end{matrix}'
                      }
                    </LaTeX>
                    <p className="text-left">
                      Avec <LaTeX>{'-y'}</LaTeX> l'inverse de{' '}
                      <LaTeX>{'y'}</LaTeX> par la loi <LaTeX>{'\\ast'}</LaTeX>.
                    </p>
                  </FormulaBox>
                </div>

                <div id="sous_structure-4" className="scroll-mt-24">
                  <h3 className="text-xl font-semibold text-slate-200 mb-4">
                    Sous-corps
                  </h3>
                  <p className="text-slate-300 mb-4">
                    Soit <LaTeX>{'\\left(E,\\ast,\\circ\\right)'}</LaTeX> un
                    corps et <LaTeX>{'F\\subset E'}</LaTeX>. Un corps exige :
                    <ul>
                      <li style={{ textIndent: '2em' }}>
                        • <LaTeX>{'\\left(E,\\ast\\right)'}</LaTeX> est un
                        groupe abélien, dont le neutre est <LaTeX>{'0'}</LaTeX>.
                      </li>
                      <li style={{ textIndent: '2em' }}>
                        •{' '}
                        <LaTeX>
                          {
                            '\\left(E\\setminus\\left\\{0\\right\\},\\circ\\right)'
                          }
                        </LaTeX>{' '}
                        est un groupe abélien, dont le neutre est{' '}
                        <LaTeX>{'1'}</LaTeX>.
                      </li>
                      <li style={{ textIndent: '2em' }}>
                        • La loi <LaTeX>{'\\circ'}</LaTeX> est distributive sur{' '}
                        <LaTeX>{'\\ast'}</LaTeX> à gauche et à droite.
                      </li>
                    </ul>
                  </p>
                  <p className="text-slate-300 mb-4">
                    L'associativité et la commutativité de{' '}
                    <LaTeX>{'\\left(F,\\ast\\right)'}</LaTeX> sont héritées de{' '}
                    <LaTeX>{'\\left(E,\\ast\\right)'}</LaTeX>. L'associativité
                    et la commutativité de{' '}
                    <LaTeX>{'\\left(F,\\circ\\right)'}</LaTeX> sont héritées de{' '}
                    <LaTeX>{'\\left(E,\\circ\\right)'}</LaTeX>. La
                    distributivité de <LaTeX>{'\\circ'}</LaTeX> sur{' '}
                    <LaTeX>{'\\ast'}</LaTeX> est héritée de la structure de
                    corps.
                  </p>
                  <p className="text-slate-300 mb-4">
                    Pour que <LaTeX>{'\\left(F,\\ast,\\circ\\right)'}</LaTeX>{' '}
                    soit un sous-anneau de{' '}
                    <LaTeX>{'\\left(E,\\ast,\\circ\\right)'}</LaTeX>, il reste à
                    vérifier que :
                    <ul>
                      <li style={{ textIndent: '2em' }}>
                        • <LaTeX>{'\\left(F,\\ast\\right)'}</LaTeX> est un
                        magma.
                      </li>
                      <li style={{ textIndent: '2em' }}>
                        • tout élément de <LaTeX>{'F'}</LaTeX> est inversible
                        dans <LaTeX>{'\\left(F,\\ast\\right)'}</LaTeX>.
                      </li>
                      <li style={{ textIndent: '2em' }}>
                        • <LaTeX>{'\\left(E,\\circ\\right)'}</LaTeX> est un
                        magma.
                      </li>
                      <li style={{ textIndent: '2em' }}>
                        • tout élément de <LaTeX>{'F'}</LaTeX> est inversible
                        dans <LaTeX>{'\\left(F,\\circ\\right)'}</LaTeX>.
                      </li>
                    </ul>
                  </p>
                  <FormulaBox title="Sous-corps :">
                    <p className="text-left">
                      Soit <LaTeX>{'\\left(E,\\ast,\\circ\\right)'}</LaTeX> un
                      corps et <LaTeX>{'F\\subset E'}</LaTeX>.{' '}
                      <LaTeX>{'\\left(F,\\ast,\\circ\\right)'}</LaTeX> est un
                      sous-corps de{' '}
                      <LaTeX>{'\\left(E,\\ast,\\circ\\right)'}</LaTeX> :
                    </p>
                    <LaTeX block>
                      {
                        '\\begin{matrix}F\\neq\\emptyset\\\\\\forall x,y\\in F,x\\ast\\left(-y\\right)\\in F\\\\\\forall x,y\\in F,y\\neq 0,x\\circ y^{-1}\\in F\\end{matrix}'
                      }
                    </LaTeX>
                    <p className="text-left">
                      Avec <LaTeX>{'-y'}</LaTeX> l'inverse de{' '}
                      <LaTeX>{'y'}</LaTeX> par la loi <LaTeX>{'\\ast'}</LaTeX>{' '}
                      et <LaTeX>{'y^{-1}'}</LaTeX> l'inverse de{' '}
                      <LaTeX>{'y'}</LaTeX> par la loi <LaTeX>{'\\circ'}</LaTeX>.
                    </p>
                  </FormulaBox>
                  <Remark>
                    Pour chaque loi, l'élément neutre est le même dans la
                    sous-structure que dans la structure initiale.
                  </Remark>
                </div>
              </div>
            </section>

            {/* Conclusion */}
            <section
              id="conclusion"
              className="scroll-mt-24 glass-card p-8 mb-8"
            >
              <h2 className="text-2xl font-bold text-slate-50 mb-6">
                Conclusion
              </h2>
              <div className="prose prose-invert max-w-none">
                <p className="text-slate-300 leading-relaxed mb-4">
                  Dans ce premier cours, nous avons construit progressivement
                  les structures algébriques fondamentales : magma, monoïde,
                  groupe, anneau et corps. Chaque nouvelle structure est un
                  enrichissement de la précédente, en y ajoutant des lois et des
                  axiomes rendant les lois plus stables, réversibles et plus
                  riches en propriétés.
                </p>
                <p className="text-slate-300 leading-relaxed mb-4">
                  Cela met en évidence l'idée centrale de l'algèbre moderne : ce
                  ne sont pas les objets eux-mêmes qui importent, mais les
                  règles de leurs interactions. Des ensembles avec des objets de
                  nature très différente, peuvent se comporter selon les mêmes
                  lois. Ils partages alors une même structure algébrique et
                  obéissent aux mêmes théorèmes, ce qui permet parfois de
                  transposer un problème, pouvant être plus simple, plus
                  intuitif, .... Par exemple : exprimer les transformations du
                  plan complexe avec des matrices carrées d'ordre{' '}
                  <LaTeX>{'2'}</LaTeX>.
                </p>
                <p className="text-slate-300 leading-relaxed mb-4">
                  Les constructions successives des entiers naturels aux nombres
                  rationnels, montrent que l'algèbre est une réponse à un besoin
                  de résoudre des problèmes concrets : résoudre des équations,
                  représenter des transformations, des symétries, .... En
                  passant de <LaTeX>{'\\mathbb{N}'}</LaTeX> à{' '}
                  <LaTeX>{'\\mathbb{Z}'}</LaTeX>, on peut résoudre toutes les
                  équations de la forme <LaTeX>{'y=x+a'}</LaTeX>. En passant de{' '}
                  <LaTeX>{'\\mathbb{Z}'}</LaTeX> à{' '}
                  <LaTeX>{'\\mathbb{Q}'}</LaTeX>, on peut résoudre toutes les
                  équations de la forme <LaTeX>{'y=ax+b'}</LaTeX>. Mais,
                  certaines équations n'admettent toujours pas de solution,
                  comme <LaTeX>{'x^2=2'}</LaTeX>. En passant de{' '}
                  <LaTeX>{'\\mathbb{Q}'}</LaTeX> à{' '}
                  <LaTeX>{'\\mathbb{R}'}</LaTeX>, on ajoute les nombres
                  irrationnels tels que <LaTeX>{'\\sqrt{2}'}</LaTeX>, qui est
                  une solution de l'équation précédente. Dans{' '}
                  <LaTeX>{'\\mathbb{R}'}</LaTeX>, nous pouvons maintenant
                  calculer des racines, des limites, .... De même, l'ensemble
                  des complexes permet de résoudre toutes les équations
                  algébriques, comme par exemple <LaTeX>{'x^2+1=0'}</LaTeX>, qui
                  n'admettait pas de solution dans{' '}
                  <LaTeX>{'\\mathbb{R}'}</LaTeX>. On dit que{' '}
                  <LaTeX>{'\\mathbb{C}'}</LaTeX> est algébriquement clos.
                </p>
                <p className="text-slate-300 leading-relaxed mb-4">
                  Le cours suivant concerne l'étude des relations entre les
                  structures.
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

export default EquaDiffOrdre1;
