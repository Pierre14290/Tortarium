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
      id: 'définitions',
      title: '1. Définitions',
    },
    {
      id: 'homogène',
      title: '2. Solution homogène',
      subsections: [
        'À coefficients constants',
        'À coefficients non constants',
        'Que représente la solution homogène ?',
      ],
    },
    {
      id: 'particulière',
      title: '3. Solution particulière',
      subsections: [
        'À coefficients constants',
        'À coefficients non constants',
        'Principe de superposition',
      ],
    },
    {
      id: 'général',
      title: '4. Cas général',
      subsections: [
        'Solution générale',
        'Méthode de la variation de la constante',
        'Pourquoi cette méthode fonctionne ?',
        'Facteur intégrant',
        'Changement de variable',
      ],
    },
    {
      id: 'conditions',
      title: '5. Conditions initiales',
      subsections: ['Condition initiale', 'Problème de Cauchy'],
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
            to="/domaine/analyse"
            className="inline-flex items-center text-green-400 hover:text-green-300 transition-colors mb-6"
          >
            <ArrowLeft size={20} className="mr-2" />
            Retour "Analyse"
          </Link>

          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-slate-50 mb-4">
              Équations différentielles linéaires du premier ordre
            </h1>
            <p className="text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed">
              Étude des lois qui régissent l’évolution des grandeurs variables à
              travers les relations entre fonctions et leurs dérivées.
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
                  Les équations différentielles sont au coeur de la modélisation
                  scientifique. Elles permettent de décrire l'évolution d'une
                  grandeur en fonction d'une autre (le temps le plus souvent) à
                  partir d'une relation entre une grandeur et sa vitesse de
                  variation, voir des variations de variations. Une équation
                  classique <LaTeX>{'y=f(x)'}</LaTeX> donne directement la
                  valeur de la grandeur <LaTeX>{'y'}</LaTeX> en fonction de la
                  grandeur <LaTeX>{'x'}</LaTeX>. Une équation différentielle ne
                  donne pas directement la forme explicite d'un fonction, mais
                  une règle d'évolution : elle indique comment une fonction
                  change.
                </p>
                <p className="text-slate-300 leading-relaxed">
                  Dans ce cours, nous étudirons la famille la plus simple
                  d'équations différentielles : les équations différentielles
                  linéaires du premier ordre. Une équation différentielle du
                  premier ordre ne fait intervenir que la grandeur et sa vitesse
                  de variation, mais elle permet déjà de modéliser de nombreuses
                  situations :
                  <ul>
                    <li style={{ textIndent: '2em' }}>
                      • Le refroidissement de Newton : la vitesse de
                      refroidissement est proportionnelle à la différence de
                      température avec l’environnement.
                    </li>
                    <li style={{ textIndent: '2em' }}>
                      • Croissance d'une population : une population grandit à
                      une vitesse proportionnelle à sa taille.
                    </li>
                    <li style={{ textIndent: '2em' }}>
                      • Circuit RC : la variation de la tension dépend de la
                      différence entre la tension appliquée et celle aux bornes
                      du condensateur.
                    </li>
                  </ul>
                  Dans l'exemple de la croissance d'une population, la vitesse
                  d'évolution de la population à chaque instant dépend de sa
                  taille actuelle. Plus il y a d'individu, plus vite le nombre
                  d'individu augmente. Une telle équation peut s'écrire{' '}
                  <LaTeX>
                    {'y^\\prime\\left(x\\right)=\\alpha y\\left(x\\right)'}
                  </LaTeX>
                  , avec <LaTeX>{'\\alpha'}</LaTeX> facteur d'évolution. Nous
                  reprendrons cet exemple plus tard.
                </p>
                <p className="text-slate-300 leading-relaxed">
                  Historiquement, les équations différentielles apparaissent au{' '}
                  <LaTeX>{'{XVII}^{ème}'}</LaTeX> siècle à plusieurs endroits à
                  la même époque avec la naissance du calcul infinitésimal. Il y
                  a eu de nombreux débats pour savoir à qui attribuer la
                  paternité de ce domaine. On doit notamment le développement du
                  calcul différentiel et du calcul intégral à Isaac Newton et
                  Gottfried Wilhelm Leibniz. Ils furent parmi les premiers à les
                  utiliser pour décrire des phénomènes physiques comme le
                  mouvement des planètes ou la chute des corps.
                </p>
                <p className="text-slate-300 leading-relaxed">
                  Les équations différentielles sont très vite devenues un outil
                  indispensable pour formaliser mathématiquement les lois de la
                  nature. Elles sont aujourd'hui omniprésentes : en physique,
                  biologie, économie, ingénierie, ...
                </p>
              </div>
            </section>

            {/* Section 1: Définitions */}
            <section
              id="définitions"
              className="scroll-mt-24 glass-card p-8 mb-8"
            >
              <h2 className="text-2xl font-bold text-slate-50 mb-6">
                1. Définitions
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
                <div>
                  <h3 className="text-xl font-semibold text-slate-200 mb-4">
                    Une équation différentielle linéaire à coefficients
                    constants / non constants ?
                  </h3>
                  <p className="text-slate-300 mb-4">
                    Ça fait beaucoup de mots. Avant de commencer la résolution
                    de ces équations, définissons chacun de ces termes.
                  </p>
                  <p className="text-slate-300 mb-4">
                    <ul>
                      <li style={{ textIndent: '2em' }}>
                        • Une <strong>équation différentielle</strong> est une
                        équation faisant intervenir une fonction ainsi qu’une ou
                        plusieurs de ses dérivées. Exemple :{' '}
                        <LaTeX>{'2y^{\\prime\\prime}-y^\\prime+4y=1'}</LaTeX>,
                        où <LaTeX>{'y^{\\prime\\prime}'}</LaTeX> et{' '}
                        <LaTeX>{'y^\\prime'}</LaTeX> sont respectivement les
                        dérivées seconde et première de la fonction{' '}
                        <LaTeX>{'y'}</LaTeX>.
                        <Remark>
                          Contrairement à une équation classique, l'inconnue
                          n'est pas un nombre, mais une fonction.
                        </Remark>
                      </li>
                      <br />
                      <li style={{ textIndent: '2em' }}>
                        • Une équation différentielle d'
                        <strong>
                          ordre <LaTeX>{'n'}</LaTeX>
                        </strong>{' '}
                        fait intervinir au plus la dérivée{' '}
                        <LaTeX>{'n-ième'}</LaTeX> de la fonction inconue. Ce
                        cours concerne les équations différentielles d'ordre 1,
                        elles mettent en relation une fonction ainsi que sa
                        dérivée première.
                        <Example>
                          <ul>
                            <li style={{ textIndent: '2em' }}>
                              <LaTeX>{'-y^\\prime+2y=0'}</LaTeX>, est d'ordre{' '}
                              <LaTeX>{'1'}</LaTeX>
                            </li>
                            <li style={{ textIndent: '2em' }}>
                              <LaTeX>
                                {'2y^{\\prime\\prime}-y^\\prime+4y=1'}
                              </LaTeX>
                              , est d'ordre <LaTeX>{'2'}</LaTeX>
                            </li>
                            <li style={{ textIndent: '2em' }}>
                              <LaTeX>
                                {
                                  '\\frac{1}{2}y^{\\prime\\prime}+y^{\\left(5\\right)}=x'
                                }
                              </LaTeX>
                              , est d'ordre <LaTeX>{'5'}</LaTeX>
                            </li>
                            <li style={{ textIndent: '2em' }}>
                              <LaTeX>
                                {
                                  'y^{\\left(k\\right)}+2y=\\ln{\\left(1+x\\right)}'
                                }
                              </LaTeX>
                              , est d'ordre <LaTeX>{'k'}</LaTeX>
                            </li>
                          </ul>
                        </Example>
                      </li>
                      <br />
                      <li style={{ textIndent: '2em' }}>
                        • Les <strong>coefficients</strong> de chaque terme
                        d'une équation différentielle peuvent être constants ou
                        être une fonction de <LaTeX>{'x'}</LaTeX>. La méthode de
                        résolution est différente si l'équation différentielle
                        est à coefficients constants ou non constants.
                        <Example>
                          <ul>
                            <li style={{ textIndent: '2em' }}>
                              <LaTeX>
                                {'2y^{\\prime\\prime}-y^\\prime+4y=1'}
                              </LaTeX>
                              , est à coefficients constants
                            </li>
                            <li style={{ textIndent: '2em' }}>
                              <LaTeX>
                                {
                                  '-y^{\\prime\\prime}+\\cos{\\left(x\\right)}y=0'
                                }
                              </LaTeX>
                              , est à coefficients non constants
                            </li>
                          </ul>
                        </Example>
                      </li>
                      <br />
                      <li style={{ textIndent: '2em' }}>
                        • Le <strong>second membre</strong> d'une équation
                        différentielle regroupe les termes qui ne sont pas
                        facteurs d'une dérivée de la fonction inconnue. On le
                        place le plus souvent à droite de l'égalité. Il peut
                        être nul, constant ou fonction de <LaTeX>{'x'}</LaTeX>.
                        <Example>
                          <ul>
                            <li style={{ textIndent: '2em' }}>
                              <LaTeX>
                                {
                                  'y^{\\prime\\prime}+y=\\frac{1}{2}\\ln{\\left(1+x\\right)}+1'
                                }
                              </LaTeX>
                              , le second membre est{' '}
                              <LaTeX>
                                {'\\frac{1}{2}\\ln{\\left(1+x\\right)}+1'}
                              </LaTeX>
                              .
                            </li>
                            <li style={{ textIndent: '2em' }}>
                              <LaTeX>{'2y^\\prime-y+5=0'}</LaTeX>, le second
                              membre est <LaTeX>{'-5'}</LaTeX>.
                            </li>
                            <li style={{ textIndent: '2em' }}>
                              <LaTeX>{'y^\\prime=-\\frac{1}{3}y'}</LaTeX>, le
                              second membre est <LaTeX>{'0'}</LaTeX>.
                            </li>
                          </ul>
                        </Example>
                      </li>
                      <br />
                      <li style={{ textIndent: '2em' }}>
                        • Les <strong>conditions initiales</strong> donnent des
                        informations sur la valeur de la fonction inconnue et/ou
                        d’une ou plusieurs de ses dérivées en un certain point.
                      </li>
                      <br />
                      <li style={{ textIndent: '2em' }}>
                        • Un <strong>problème de Cauchy</strong> est une
                        équation différentielle pour laquelle sont renseignées
                        des conditions initiales. Une équation différentielle
                        renseigne sur la façon dont évolue une fonction, or deux
                        systèmes peuvent évoluer de la même manière tout en
                        prenant des valeurs différentes. Cela peut s'interpréter
                        comme une jauge de base. Un problème de Cauchy admet une
                        solution unique.
                        <Example>
                          <ul>
                            <li style={{ textIndent: '2em' }}>
                              <LaTeX>
                                {
                                  '\\left\\{\\begin{array}{cl}y^\\prime=-\\frac{1}{x^2+1}y+2x\\\\y\\left(0\\right)=1\\end{array}\\right.'
                                }
                              </LaTeX>
                            </li>
                          </ul>
                        </Example>
                      </li>
                      <br />
                      <li style={{ textIndent: '2em' }}>
                        • Une éqaution différentielle est dite{' '}
                        <strong>linéaire</strong> si elle agit comme un
                        opérateur linéaire sur la fonction inconnue{' '}
                        <LaTeX>{'y'}</LaTeX>. Il s'agit sans doute du terme le
                        plus important. Une application <LaTeX>{'L'}</LaTeX> est
                        linéaire si elle respecte deux conditions :
                        <FormulaBox title="Propriétés d'une application linéaire :">
                          <p className="text-slate-300 mb-2 text-left">
                            Soient deux vecteurs{' '}
                            <LaTeX>{'\\overrightarrow{u}'}</LaTeX> et{' '}
                            <LaTeX>{'\\overrightarrow{v}'}</LaTeX> et{' '}
                            <LaTeX>{'\\lambda'}</LaTeX> une constante.
                          </p>
                          <ul className="text-left">
                            <li style={{ textIndent: '4em' }}>
                              •{' '}
                              <LaTeX>
                                {
                                  'L\\left(\\overrightarrow{u}+\\overrightarrow{v}\\right)=L\\left(\\overrightarrow{u}\\right)+L\\left(\\overrightarrow{v}\\right)'
                                }
                              </LaTeX>
                            </li>
                            <li style={{ textIndent: '4em' }}>
                              •{' '}
                              <LaTeX>
                                {
                                  'L\\left(\\lambda\\overrightarrow{u}\\right)=\\lambda L\\left(\\overrightarrow{u}\\right)'
                                }
                              </LaTeX>
                            </li>
                          </ul>
                        </FormulaBox>
                        Une équation n'est pas linéaire si la fonction inconnue
                        ou ses dérivées n'apparaissent pas linéairement. Par
                        exemple : <LaTeX>{'y^2'}</LaTeX>,{' '}
                        <LaTeX>{'{y^\\prime}^3'}</LaTeX>,{' '}
                        <LaTeX>{'y^\\prime y^{\\prime\\prime}'}</LaTeX>,{' '}
                        <LaTeX>{'\\sin{\\left(y\\right)}'}</LaTeX>, ...
                        <br />
                        Une équation différentielle linéaire est toujours de la
                        forme :{' '}
                        <LaTeX>
                          {
                            'a_ny^{\\left(n\\right)}+\\cdots+a_1y^\\prime+a_0y=f'
                          }
                        </LaTeX>
                        .
                        <Example title="Rôle du second membre">
                          <p className="mb-2">
                            On considère l'opérateur{' '}
                            <LaTeX>
                              {
                                'L\\left[y\\right]=y^{\\prime\\prime}+3y^\\prime-2y'
                              }
                            </LaTeX>
                            . Soient deux fonctions <LaTeX>{'y_1'}</LaTeX> et{' '}
                            <LaTeX>{'y_2'}</LaTeX>.
                          </p>
                          <ul className="text-left">
                            <li style={{ textIndent: '4em' }}>
                              •{' '}
                              <LaTeX>
                                {
                                  'L\\left[y_1+y_2\\right]={\\left(y_1+y_2\\right)}^{\\prime\\prime}+3{\\left(y_1+y_2\\right)}^\\prime-2\\left(y_1+y_2\\right)'
                                }
                              </LaTeX>
                              <br />
                              <LaTeX>
                                {
                                  '={y_1}^{\\prime\\prime}+{y_2}^{\\prime\\prime}+3{y_1}^\\prime+3{y_2}^\\prime-2y_1-2y_2'
                                }
                              </LaTeX>
                              <br />
                              <LaTeX>
                                {'=L\\left[y_1\\right]+L\\left[y_2\\right]'}
                              </LaTeX>
                            </li>
                            <li style={{ textIndent: '4em' }}>
                              •{' '}
                              <LaTeX>
                                {
                                  'L\\left[\\lambda y\\right]=\\left(\\lambda y\\right)^{\\prime\\prime}+3\\left(\\lambda y\\right)^\\prime-2\\lambda y'
                                }
                              </LaTeX>
                              <br />
                              <LaTeX>
                                {
                                  '=\\lambda\\left(y^{\\prime\\prime}+3y^\\prime-2y\\right)'
                                }
                              </LaTeX>
                              <br />
                              <LaTeX>{'=\\lambda L\\left[y\\right]'}</LaTeX>
                            </li>
                          </ul>
                          <p className="mb-2">
                            L'opérateur <LaTeX>{'L'}</LaTeX> est donc un
                            opérateur linéaire. L'équation différentielle{' '}
                            <LaTeX>
                              {'y^{\\prime\\prime}+3y^\\prime-2y=f'}
                            </LaTeX>{' '}
                            est linéaire.
                          </p>
                        </Example>
                      </li>
                    </ul>
                  </p>
                </div>
              </div>
            </section>

            {/* Section 2: Solution homogène */}
            <section id="homogène" className="scroll-mt-24 glass-card p-8 mb-8">
              <h2 className="text-2xl font-bold text-slate-50 mb-6">
                2. Solution homogène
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
                <div id="homogène-0">
                  <p className="text-slate-300 mb-4">
                    La méthode traditionnelle pour résoudre une équation
                    différentielle, est de rechercher la solution homogène et
                    une solution particulière. La solution homogène est la
                    solution de l'équation différentielle lorsque le second
                    membre est nul.
                  </p>
                  <h3 className="text-xl font-semibold text-slate-200 mb-4">
                    À coefficients constants
                  </h3>
                  <p className="text-slate-300 mb-4">
                    Une équation différentielle linéaire à coefficients
                    constants est de la forme{' '}
                    <LaTeX>{'ay^\\prime+by=f\\left(x\\right)'}</LaTeX>, avec{' '}
                    <LaTeX>{'a'}</LaTeX> et <LaTeX>{'b'}</LaTeX> deux constantes
                    et <LaTeX>{'a'}</LaTeX> non nulle. L'équation homogène est
                    celle tel que <LaTeX>{'f\\left(x\\right)=0'}</LaTeX>.
                  </p>
                  <FormulaBox title="Équation homogène :">
                    <LaTeX block>{'E_h : ay^\\prime+by=0'}</LaTeX>
                  </FormulaBox>
                  <p className="text-slate-300 mb-4">
                    On note <LaTeX>{'y_h'}</LaTeX> la forme de la solution
                    homogène. On remarque que la fonction inconnue est égale à
                    sa dérivée à un facteur <LaTeX>{'-\\frac{b}{a}'}</LaTeX>{' '}
                    près. Une fonction respecte possède cette propriété : la
                    fonction exponentielle. En effet, la dérivée d'une
                    exponentielle est une exponentielle de même argument.
                    L'ensemble des solutions de l'équation homogène sont de la
                    forme d'une exponentielle.
                  </p>
                  <FormulaBox
                    title="Solutions de l'équation homogène :"
                    important
                  >
                    <LaTeX block>
                      {'y_h\\left(x\\right)=Ke^{-\\frac{b}{a}x}'}
                    </LaTeX>
                  </FormulaBox>
                  <p className="text-slate-300 mb-4">
                    Avec <LaTeX>{'K'}</LaTeX> une constante dépendante des
                    conditions initiales.
                  </p>
                  <Demonstration title="Forme des solutions de l'équation homogène du premier ordre à coefficients constants :">
                    <p className="mb-3">
                      On considère l'équation homogène :{' '}
                      <LaTeX>
                        {
                          'a{y_h}^\\prime\\left(x\\right)+by_h\\left(x\\right)=0'
                        }
                      </LaTeX>
                    </p>
                    <div className="text-center">
                      <LaTeX>
                        {
                          '\\Rightarrow\\frac{{y_h}^\\prime\\left(x\\right)}{y_h\\left(x\\right)}=-\\frac{b}{a}'
                        }
                      </LaTeX>
                    </div>
                    <br />
                    <p className="mb-3">Par propriété de l'intégrale :</p>
                    <div className="text-center">
                      <LaTeX>
                        {
                          '\\int_{}{}{\\frac{{y_h}^\\prime\\left(x\\right)}{y_h\\left(x\\right)}dx}=\\int_{}{}{-\\frac{b}{a}dx}'
                        }
                      </LaTeX>
                      <br />
                      <LaTeX>
                        {
                          '\\Rightarrow\\ln{\\left(y_h\\left(x\\right)\\right)}=-\\frac{b}{a}x+C'
                        }
                      </LaTeX>
                      , avec <LaTeX>{'C'}</LaTeX> une constante.
                      <br />
                      <LaTeX>
                        {'\\Rightarrow y_h\\left(x\\right)=Ke^{-\\frac{b}{a}x}'}
                      </LaTeX>
                      , avec <LaTeX>{'K=e^C'}</LaTeX>.
                    </div>
                    <p className="mb-3">Vérification :</p>
                    <div className="text-center">
                      <LaTeX>{'y_h\\left(x\\right)=Ke^{-\\frac{b}{a}x}'}</LaTeX>{' '}
                      et{' '}
                      <LaTeX>
                        {
                          '{y_h}^\\prime\\left(x\\right)=-\\frac{b}{a}Ke^{-\\frac{b}{a}x}'
                        }
                      </LaTeX>
                    </div>
                    <p className="mb-3">
                      On injecte les expressions de <LaTeX>{'y_h'}</LaTeX> et{' '}
                      <LaTeX>{'{y_h}^\\prime'}</LaTeX> dans{' '}
                      <LaTeX>{'E_h'}</LaTeX> :
                    </p>
                    <div className="text-center">
                      <LaTeX>
                        {
                          '-a\\frac{b}{a}Ke^{-\\frac{b}{a}x}+bKe^{-\\frac{b}{a}x}=-bKe^{-\\frac{b}{a}x}+bKe^{-\\frac{b}{a}x}=0'
                        }
                      </LaTeX>
                    </div>
                    <p className="mb-3">
                      La fonction <LaTeX>{'Ke^{-\\frac{b}{a}x}'}</LaTeX> est
                      bien solution de l'équation homogène.
                    </p>
                  </Demonstration>
                </div>

                <div id="homogène-1" className="scroll-mt-24">
                  <h3 className="text-xl font-semibold text-slate-200 mb-4">
                    À coefficients non constants
                  </h3>
                  <p className="text-slate-300 mb-4">
                    Une équation différentielle linéaire à coefficients non
                    constants est de la forme{' '}
                    <LaTeX>
                      {
                        'a\\left(x\\right){y_h}^\\prime\\left(x\\right)+b\\left(x\\right)y_h\\left(x\\right)=f\\left(x\\right)'
                      }
                    </LaTeX>
                    . Avec <LaTeX>{'a'}</LaTeX> et <LaTeX>{'b'}</LaTeX> deux
                    fonctions continues et dérivables sur l’ensemble de
                    définition du problème et <LaTeX>{'a'}</LaTeX> ne s’annulant
                    pas sur cet intervalle.
                  </p>
                  <p className="text-slate-300 mb-4">
                    Dans cette situation, la forme des solutions de l'équation
                    homogène est la même que dans le cas de coefficients
                    constants : celle d'une exponentielle. La méthode de
                    résolution est également similaire. Cependant, la recherche
                    d'une primitive de <LaTeX>{'-\\frac{b}{a}'}</LaTeX> peut
                    être une tâche compliquée.
                  </p>
                  <FormulaBox
                    title="Solutions de l'équation homogène :"
                    important
                  >
                    <LaTeX block>
                      {'y_h\\left(x\\right)=\\lambda e^{G\\left(x\\right)}'}
                    </LaTeX>
                  </FormulaBox>
                  <p className="text-slate-300 mb-4">
                    Avec <LaTeX>{'\\lambda'}</LaTeX> une constante dépendante
                    des conditions initiales et{' '}
                    <LaTeX>{'G\\left(x\\right)'}</LaTeX> une primitive de{' '}
                    <LaTeX>
                      {'-\\frac{b\\left(x\\right)}{a\\left(x\\right)}'}
                    </LaTeX>
                    .
                  </p>
                  <Demonstration title="Forme des solutions de l'équation homogène du premier ordre à coefficients non constants :">
                    <p className="mb-3">
                      On considère l'équation homogène :{' '}
                      <LaTeX>
                        {
                          'a\\left(x\\right){y_h}^\\prime\\left(x\\right)+b\\left(x\\right)y_h\\left(x\\right)=0'
                        }
                      </LaTeX>
                    </p>
                    <div className="text-center">
                      <LaTeX>
                        {
                          '\\Rightarrow\\frac{{y_h}^\\prime\\left(x\\right)}{y_h\\left(x\\right)}=-\\frac{b\\left(x\\right)}{a\\left(x\\right)}'
                        }
                      </LaTeX>
                    </div>
                    <br />
                    <p className="mb-3">Par propriété de l'intégrale :</p>
                    <div className="text-center">
                      <LaTeX>
                        {
                          '\\int_{}{}{\\frac{{y_h}^\\prime\\left(x\\right)}{y_h\\left(x\\right)}dx}=\\int_{}{}{-\\frac{b\\left(x\\right)}{a\\left(x\\right)}dx}'
                        }
                      </LaTeX>
                      <br />
                      <LaTeX>
                        {
                          '\\Rightarrow\\ln{\\left(y_h\\left(x\\right)\\right)}=G\\left(x\\right)+C'
                        }
                      </LaTeX>
                      , avec <LaTeX>{'C'}</LaTeX> une constante.
                      <br />
                      <LaTeX>
                        {
                          '\\Rightarrow y_h\\left(x\\right)=\\lambda e^{G\\left(x\\right)}'
                        }
                      </LaTeX>
                      , avec <LaTeX>{'\\lambda =e^C'}</LaTeX>.
                    </div>
                    <p className="mb-3">Vérification :</p>
                    <div className="text-center">
                      <LaTeX>
                        {'y_h\\left(x\\right)=\\lambda e^{G\\left(x\\right)}'}
                      </LaTeX>{' '}
                      et{' '}
                      <LaTeX>
                        {
                          '{y_h}^\\prime\\left(x\\right)=-\\frac{b\\left(x\\right)}{a\\left(x\\right)}\\lambda e^{G\\left(x\\right)}'
                        }
                      </LaTeX>
                    </div>
                    <p className="mb-3">
                      On injecte les expressions de <LaTeX>{'y_h'}</LaTeX> et{' '}
                      <LaTeX>{'{y_h}^\\prime'}</LaTeX> dans{' '}
                      <LaTeX>{'E_h'}</LaTeX> :
                    </p>
                    <div className="text-center">
                      <LaTeX>
                        {
                          '-a\\left(x\\right)\\frac{b\\left(x\\right)}{a\\left(x\\right)}\\lambda e^{G\\left(x\\right)}+b\\left(x\\right)\\lambda e^{G\\left(x\\right)}=-b\\left(x\\right)\\lambda e^{G\\left(x\\right)}+b\\left(x\\right)\\lambda e^{G\\left(x\\right)}=0'
                        }
                      </LaTeX>
                    </div>
                    <p className="mb-3">
                      La fonction{' '}
                      <LaTeX>{'\\lambda e^{G\\left(x\\right)}'}</LaTeX> est bien
                      solution de l'équation homogène.
                    </p>
                  </Demonstration>
                  <Example title="Solutions de l'équation homogène">
                    <h4 className="text-l font-semibold text-slate-200 mb-4">
                      1. À coefficients constants
                    </h4>
                    <p className="mb-2">
                      Soit l'équation <LaTeX>{'E:2y^\\prime-5y=4'}</LaTeX>
                      <br />
                      L'équation homogène associée est :{' '}
                      <LaTeX>{'E_h:2y^\\prime-5y=0'}</LaTeX>.
                    </p>
                    <p className="mb-2">
                      Les solutions de <LaTeX>{'E_h'}</LaTeX> sont de la forme{' '}
                      <LaTeX>{'Ke^{-\\frac{b}{a}x}'}</LaTeX>, avec{' '}
                      <LaTeX>{'a=2'}</LaTeX> et <LaTeX>{'b=-5'}</LaTeX>.
                    </p>
                    <div className="text-center">
                      <LaTeX>{'y_h\\left(x\\right)=Ke^{\\frac{5}{2}x}'}</LaTeX>
                    </div>
                    <p className="mb-2">Vérification :</p>
                    <div className="text-center">
                      <LaTeX>{'y_h\\left(x\\right)=Ke^{\\frac{5}{2}x}'}</LaTeX>{' '}
                      et{' '}
                      <LaTeX>
                        {
                          '{y_h}^\\prime\\left(x\\right)=\\frac{5}{2}Ke^{\\frac{5}{2}x}'
                        }
                      </LaTeX>
                    </div>
                    <p className="mb-2">
                      <LaTeX>
                        {
                          '2*\\frac{5}{2}Ke^{\\frac{5}{2}x}-5Ke^{\\frac{5}{2}x}=5Ke^{\\frac{5}{2}x}-5Ke^{\\frac{5}{2}x}=0'
                        }
                      </LaTeX>
                    </p>
                    <br />
                    <h4 className="text-l font-semibold text-slate-200 mb-4">
                      2. À coefficients non constants
                    </h4>
                    <p className="mb-2">
                      Soit l'équation{' '}
                      <LaTeX>{'E:\\left(x^2+1\\right)y^\\prime-xy=x'}</LaTeX>
                      <br />
                      L'équation homogène associée est :{' '}
                      <LaTeX>{'E_h:\\left(x^2+1\\right)y^\\prime-xy=0'}</LaTeX>.
                    </p>
                    <p className="mb-2">
                      Les solutions de <LaTeX>{'E_h'}</LaTeX> sont de la forme{' '}
                      <LaTeX>{'\\lambda e^{G\\left(x\\right)}'}</LaTeX>, avec{' '}
                      <LaTeX>
                        {
                          'G\\left(x\\right)=\\int_{}^{}{\\frac{b\\left(x\\right)}{a\\left(x\\right)}dx}'
                        }
                      </LaTeX>
                      ,{' '}
                      <LaTeX>{'a\\left(x\\right)=\\left(x^2+1\\right)'}</LaTeX>{' '}
                      et <LaTeX>{'b\\left(x\\right)=-x'}</LaTeX>.
                    </p>
                    <div className="text-center">
                      <LaTeX>
                        {
                          'y_h\\left(x\\right)=\\lambda e^{\\int_{}^{}{\\frac{x}{\\left(x^2+1\\right)}dx}}=\\lambda e^{\\frac{1}{2}\\ln{\\left(x^2+1\\right)}}=\\lambda\\sqrt{x^2+1}'
                        }
                      </LaTeX>
                    </div>
                    <p className="mb-2">Vérification :</p>
                    <div className="text-center">
                      <LaTeX>
                        {'y_h\\left(x\\right)=\\lambda\\sqrt{x^2+1}'}
                      </LaTeX>{' '}
                      et{' '}
                      <LaTeX>
                        {
                          '{y_h}^\\prime\\left(x\\right)=\\lambda\\frac{x}{\\sqrt{x^2+1}}'
                        }
                      </LaTeX>
                    </div>
                    <p className="mb-2">
                      <LaTeX>
                        {
                          '\\lambda\\left(x^2+1\\right)\\frac{x}{\\sqrt{x^2+1}}-\\lambda x\\sqrt{x^2+1}=\\lambda x\\sqrt{x^2+1}-\\lambda x\\sqrt{x^2+1}=0'
                        }
                      </LaTeX>
                    </p>
                  </Example>
                </div>

                <div id="homogène-2" className="scroll-mt-24">
                  <h3 className="text-xl font-semibold text-slate-200 mb-4">
                    Que représente la solution homogène ?
                  </h3>
                  <p className="text-slate-300 mb-4">
                    Une équation homogène décrit le comportement naturel du
                    système : lorsqu'il ne subit ni contrainte, ni exitation
                    extérieure. Le second membre représente ces perturbations
                    extérieure : c'est la forçage du système.
                  </p>
                  <p className="text-slate-300 mb-4">
                    En traitement du signal, c'est le principe de superposition
                    des signaux. Si un système est amorti dans le temps, alors
                    sur le graphique représentant la réponse d'un système, on
                    distingue deux phases majeurs : la régime transitoire et le
                    régime permanent. Sans forçage du système, le régime
                    transitoire s'éteint au cours du temps, le système tend à
                    revenir à son état de repos. Le régime permanent lui existe
                    tant que l'exitation est là, comme une consigne d'entrée. Au
                    changement de consigne, le système converge vers sa nouvelle
                    valeur, avec plus ou moins de rapidité et plus ou moins de
                    précision en fonction de sa réponse libre.
                  </p>
                  <Example title="Rôle du second membre">
                    <h4 className="text-l font-semibold text-slate-200 mb-4">
                      1. Système masse-ressort-amortisseur
                    </h4>
                    <p className="mb-2">
                      L'équation générale d'un tel système est :{' '}
                      <LaTeX>
                        {'m\\ddot{x}+\\mu\\dot{x}+kx=F\\left(t\\right)'}
                      </LaTeX>
                      , avec <LaTeX>{'m'}</LaTeX> la masse,{' '}
                      <LaTeX>{'\\mu'}</LaTeX> un facteur d'amortissement et{' '}
                      <LaTeX>{'k'}</LaTeX> la constante de raideur du ressort.
                      <br />
                      L'équation homogène est :{' '}
                      <LaTeX>{'m\\ddot{x}+\\mu\\dot{x}+kx=0'}</LaTeX>. Elle
                      décrit les oscillations du système lorsqu'il évolue
                      "seul", ses oscillations naturelles. Si le facteur
                      d'amortissement est strictement supérieur à{' '}
                      <LaTeX>{'0'}</LaTeX>, l'amplitude des oscillations diminue
                      au cours du temps jusqu'à ce que le système soit au repos.
                    </p>
                    <p className="mb-2">
                      Le second membre peut par exemple être de la forme{' '}
                      <LaTeX>{'F_0\\cos{\\left(\\omega t\\right)}'}</LaTeX> et
                      représenter la vibration d'un moteur. Lorsque le moteur
                      vibre, il vient influencer les oscillations naturelles du
                      système masse-ressort-amortisseur : les deux signaux se
                      superposent. Une fois au repos, le système vibrera comme
                      le moteur.
                    </p>
                    <br />
                    <h4 className="text-l font-semibold text-slate-200 mb-4">
                      2. Refroidissement de Newton
                    </h4>
                    <p className="mb-2">
                      L'équation du refroidissement de Newton décrit le
                      refroidissement naturel d'un système, sans apport
                      extérieur.
                    </p>
                    <div className="text-center">
                      <LaTeX>{'\\frac{dT}{dt}+\\alpha T=0'}</LaTeX>, avec{' '}
                      <LaTeX>{'\\alpha'}</LaTeX> un facteur de refroidissement.
                    </div>
                    <p className="mb-2">
                      Injecter une puissance au système revient mathématiquement
                      à ajouter un second membre{' '}
                      <LaTeX>{'P\\left(t\\right)'}</LaTeX>. Par exemple, un
                      chauffage constant avec une résitance électrique qui
                      apporte une puissance <LaTeX>{'P_0'}</LaTeX>. L'équation
                      devient : <LaTeX>{'\\frac{dT}{dt}+\\alpha T=P_0'}</LaTeX>.
                    </p>
                  </Example>
                  <p className="text-slate-300 mb-4">
                    Le terme "homogène" vient de l'algèbre linéaire. En algèbre
                    linéaire, l'ensemble des solutions homogènes de
                    l'application linéaire <LaTeX>{'L'}</LaTeX> forme le noyau.
                    C'est-à-dire, l'ensemble de tous les vecteurs qui donnent le
                    vecteur nul par transformation. Pour résoudre l'équation
                    complète, avec le second, il faut translater l'ensemble des
                    solutions homogènes. C'est pourquoi on a également besoin
                    d'une solution particulière.
                  </p>
                </div>
              </div>
            </section>

            {/* Section 3: Solution particulière */}
            <section
              id="particulière"
              className="scroll-mt-24 glass-card p-8 mb-8"
            >
              <h2 className="text-2xl font-bold text-slate-50 mb-6">
                3. Solution particulière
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
                <div id="particulière-0">
                  <p className="text-slate-300 mb-4">
                    La solution particulière est une solution de l'équation
                    différentielle de la forme du second membre. Ainsi, la
                    recherche d’une solution particulière est propre à chaque
                    situation : il n'existe pas de forme générale. On note la
                    solution particulière <LaTeX>{'y_p'}</LaTeX>.
                  </p>
                  <h3 className="text-xl font-semibold text-slate-200 mb-4">
                    À coefficients constants
                  </h3>
                  <h4 className="text-l font-semibold text-slate-200 mb-4">
                    Cas où le second membre est de la forme d'un polynôme :
                  </h4>
                  <p className="text-slate-300 mb-4">
                    Si le second membre est de la forme d'un polynôme de degré{' '}
                    <LaTeX>{'n'}</LaTeX>, alors la solution particulière est de
                    la forme d'un polynôme de degré équivalent. Le second membre
                    est de la forme :{' '}
                    <LaTeX>{'f\\left(x\\right)=\\sum_{k=0}^{n}{a_kx^k}'}</LaTeX>
                    .
                  </p>
                  <FormulaBox title="Solution particulière de la forme d'un polynôme :">
                    <LaTeX block>
                      {'y_p\\left(x\\right)=\\sum_{k=0}^{n}{b_kx^k}'}
                    </LaTeX>
                  </FormulaBox>
                  <p className="text-slate-300 mb-4">
                    Trouver les <LaTeX>{'b_k'}</LaTeX> revient à résoudre un
                    système linéaire de <LaTeX>{'n+1'}</LaTeX> équations à{' '}
                    <LaTeX>{'n+1'}</LaTeX> inconnues.
                  </p>
                  <Demonstration>
                    <p className="mb-3">
                      On pose :{' '}
                      <LaTeX>
                        {'y_p\\left(x\\right)=\\sum_{k=0}^{n}{b_kx^k}'}
                      </LaTeX>{' '}
                      et{' '}
                      <LaTeX>
                        {
                          '{y_p}^\\prime\\left(x\\right)=\\sum_{k=1}^{n}{b_kkx^{k-1}}'
                        }
                      </LaTeX>
                    </p>
                    <p className="mb-3">
                      On injecte les expressions de <LaTeX>{'y_p'}</LaTeX> et{' '}
                      <LaTeX>{'{y_p}^\\prime'}</LaTeX> dans l'équation
                      différentielle :
                    </p>
                    <div className="text-center">
                      <LaTeX>
                        {
                          'a\\sum_{k=1}^{n}{b_kkx^{k-1}}+b\\sum_{k=0}^{n}{b_kx^k}=\\sum_{k=0}^{n}{a_kx^k}'
                        }
                      </LaTeX>
                      <br />
                      <LaTeX>
                        {
                          '\\Rightarrow -ab_{n+1}\\left(n+1\\right)x^n\\sum_{k=0}^{n}{\\left(ab_{k+1}\\left(k+1\\right)+bb_k\\right)x^k}=\\sum_{k=0}^{n}{a_kx^k}'
                        }
                      </LaTeX>
                    </div>
                    <p className="mb-3">Par identification :</p>
                    <div className="text-center">
                      <LaTeX>
                        {
                          '\\left\\{\\begin{array}{cl}ab_1+bb_0=a_0\\\\\\vdots\\\\ab_nn+bb_{n-1}=a_{n-1}\\\\bb_n=a_n\\end{array}\\right.'
                        }
                      </LaTeX>
                    </div>
                  </Demonstration>
                  <Remark>
                    On remarque que l'équation de rang <LaTeX>{'n'}</LaTeX> peut
                    être résolue directement et que chaque équation de rang{' '}
                    <LaTeX>{'k\\lt n'}</LaTeX> font intervenir les coefficients
                    de <LaTeX>{'k'}</LaTeX> et <LaTeX>{'k+1'}</LaTeX>. En
                    résumé, il est possible de résoudre ce système de proche en
                    proche en commençant par la dernière équation.
                  </Remark>
                  <Example title="Second membre de la forme d'un polynôme">
                    <p className="mb-2">
                      Soit l'équation{' '}
                      <LaTeX>{'-y^\\prime-2y=-3x^2+4x+1'}</LaTeX>
                      <br />
                      Le second membre est de la forme d'un polynôme de degré{' '}
                      <LaTeX>{'2'}</LaTeX>.
                      <br />
                      On cherche une solution particulière de la forme du second
                      membre : un polynôme de degré <LaTeX>{'2'}</LaTeX>.
                    </p>
                    <div className="text-center">
                      <LaTeX>{'y_p\\left(x\\right)=b_2x^2+b_1x+b_0'}</LaTeX> et{' '}
                      <LaTeX>{'{y_p}^\\prime\\left(x\\right)=2b_2x+b_1'}</LaTeX>
                    </div>
                    <p className="mb-3">
                      On injecte les expressions de <LaTeX>{'y_p'}</LaTeX> et{' '}
                      <LaTeX>{'{y_p}^\\prime'}</LaTeX> dans l'équation
                      différentielle :
                    </p>
                    <div className="text-center">
                      <LaTeX>
                        {
                          '-\\left(2b_2x+b_1\\right)-2\\left(b_2x^2+b_1x+b_0\\right)=-3x^2+4x+1'
                        }
                      </LaTeX>
                      <br />
                      <LaTeX>
                        {
                          '-2b_2x^2-2\\left(b_2+b_1\\right)x-\\left(b_1+2b_0\\right)=-3x^2+4x+1'
                        }
                      </LaTeX>
                    </div>
                    <p className="mb-3">
                      Par identification, on établit le système suivant que l'on
                      résout de proche en proche :
                    </p>
                    <div className="text-center">
                      <LaTeX>
                        {
                          '\\left\\{\\begin{array}{cl}-2b_2=-3\\\\-2\\left(b_2+b_1\\right)=4\\\\-\\left(b_1+2b_0\\right)=1\\end{array}\\right.\\Rightarrow\\left\\{\\begin{array}{cl}b_2=\\frac{3}{2}\\\\b_1=-\\frac{7}{2}\\\\b_0=\\frac{5}{4}\\end{array}\\right.'
                        }
                      </LaTeX>
                    </div>
                    <p className="mb-2">Vérification :</p>
                    <div className="text-center">
                      <LaTeX>
                        {
                          'y_p\\left(x\\right)=\\frac{3}{2}x^2-\\frac{7}{2}x+\\frac{5}{4}'
                        }
                      </LaTeX>{' '}
                      et{' '}
                      <LaTeX>
                        {'{y_p}^\\prime\\left(x\\right)=3x-\\frac{7}{2}'}
                      </LaTeX>
                    </div>
                    <p className="mb-2">
                      <LaTeX>
                        {
                          '-\\left(3x-\\frac{7}{2}\\right)-2\\left(\\frac{3}{2}x^2-\\frac{7}{2}x+\\frac{5}{4}\\right)=-3x+\\frac{7}{2}-3x^2+7x-\\frac{5}{2}=-3x^2+4x+1'
                        }
                      </LaTeX>
                    </p>
                    <p className="mb-2">
                      On retrouve le second membre. Le polynôme{' '}
                      <LaTeX>
                        {'\\frac{3}{2}x^2-\\frac{7}{2}x+\\frac{5}{4}'}
                      </LaTeX>{' '}
                      est solution de l'équation différentielle.
                    </p>
                  </Example>
                  <h4 className="text-l font-semibold text-slate-200 mb-4">
                    Cas où le second membre est de la forme d'une exponentielle
                    :
                  </h4>
                  <p className="text-slate-300 mb-4">
                    Si le second membre est de la forme d'une exponentielle
                    d'argument <LaTeX>{'\\alpha x'}</LaTeX>, alors la solution
                    particulière est de la forme d'une exponentielle de même
                    argument. Le second membre est de la forme :{' '}
                    <LaTeX>{'f\\left(x\\right)=Ae^{\\alpha x}'}</LaTeX>.
                  </p>
                  <FormulaBox title="Solution particulière de la forme d'une exponentielle :">
                    <LaTeX block>
                      {
                        'y_p\\left(x\\right)=\\left\\{\\begin{array}{cl}Ce^{\\alpha x},\\space avec\\space C=\\frac{A}{a\\alpha +b},\\space si\\space\\alpha\\neq -\\frac{b}{a}\\\\Cxe^{\\alpha x},\\space avec\\space C=\\frac{A}{a},\\space si\\space\\alpha=-\\frac{b}{a}\\end{array}\\right.'
                      }
                    </LaTeX>
                  </FormulaBox>
                  <Demonstration>
                    <p className="mb-3">
                      Cas <LaTeX>{'\\alpha\\neq -\\frac{b}{a}'}</LaTeX> :{' '}
                      <LaTeX>{'y_p\\left(x\\right)=Ce^{\\alpha x}'}</LaTeX> et{' '}
                      <LaTeX>
                        {'{y_p}^\\prime\\left(x\\right)=\\alpha Ce^{\\alpha x}'}
                      </LaTeX>
                    </p>
                    <p className="mb-3">
                      On injecte les expressions de <LaTeX>{'y_p'}</LaTeX> et{' '}
                      <LaTeX>{'{y_p}^\\prime'}</LaTeX> dans l'équation
                      différentielle :
                    </p>
                    <div className="text-center">
                      <LaTeX>
                        {
                          'a\\alpha Ce^{\\alpha x}+bCe^{\\alpha x}=Ae^{\\alpha x}'
                        }
                      </LaTeX>
                      <br />
                      <LaTeX>
                        {
                          '\\Rightarrow \\left(a\\alpha +b\\right)Ce^{\\alpha x}=Ae^{\\alpha x}'
                        }
                      </LaTeX>
                      <br />
                      <LaTeX>{'\\Rightarrow C=\\frac{A}{a\\alpha +b}'}</LaTeX>
                    </div>
                    <br />
                    <p className="mb-3">
                      Cas <LaTeX>{'\\alpha=-\\frac{b}{a}'}</LaTeX> :{' '}
                      <LaTeX>{'y_p\\left(x\\right)=Cxe^{\\alpha x}'}</LaTeX> et{' '}
                      <LaTeX>
                        {
                          '{y_p}^\\prime\\left(x\\right)=\\left(\\alpha x+1\\right) Ce^{\\alpha x}'
                        }
                      </LaTeX>
                    </p>
                    <p className="mb-3">
                      On injecte les expressions de <LaTeX>{'y_p'}</LaTeX> et{' '}
                      <LaTeX>{'{y_p}^\\prime'}</LaTeX> dans l'équation
                      différentielle :
                    </p>
                    <div className="text-center">
                      <LaTeX>
                        {
                          'a\\left(\\alpha x+1\\right) Ce^{\\alpha x}+bCxe^{\\alpha x}=Ae^{\\alpha x}'
                        }
                      </LaTeX>
                      <br />
                      <LaTeX>
                        {
                          '\\Rightarrow \\left(a\\alpha x+a+bx\\right)Ce^{\\alpha x}=Ae^{\\alpha x}'
                        }
                      </LaTeX>
                      <br />
                      <LaTeX>
                        {'\\Rightarrow aCe^{\\alpha x}=Ae^{\\alpha x}'}
                      </LaTeX>
                      <br />
                      <LaTeX>{'\\Rightarrow C=\\frac{A}{a}'}</LaTeX>
                    </div>
                  </Demonstration>
                  <Remark>
                    D'où vient l'ajout d'un facteur <LaTeX>{'x'}</LaTeX> ?
                    Lorsque <LaTeX>{'\\alpha=-\\frac{b}{a}'}</LaTeX>, le second
                    membre appartient à l'ensemble des solutions homogènes : le
                    forçage est similaire au fonctionnement naturel du système.
                    C'est ce que l'on appelle la résonnance. L'ajout d'un
                    facteur <LaTeX>{'x'}</LaTeX> permet à la solution
                    particulière d'être linéairement indépendante de l'ensemble
                    des solutions homogènes.
                  </Remark>
                  <Example title="Second membre de la forme d'une exponentielle">
                    <h4 className="text-l font-semibold text-slate-200 mb-4">
                      1. Cas <LaTeX>{'\\alpha\\neq -\\frac{b}{a}'}</LaTeX>
                    </h4>
                    <p className="mb-2">
                      Soit l'équation{' '}
                      <LaTeX>{'4y^\\prime+y=e^{\\frac{1}{2}x}'}</LaTeX>
                      <br />
                      Le second membre est de la forme d'une exponentielle de
                      paramètres <LaTeX>{'A=1'}</LaTeX> et{' '}
                      <LaTeX>{'\\alpha =\\frac{1}{2}'}</LaTeX>.
                    </p>
                    <div className="text-center">
                      <LaTeX>
                        {
                          'y_p\\left(x\\right)=\\frac{A}{a\\alpha +b}e^{\\alpha x}=\\frac{1}{3}e^{\\frac{1}{2}x}'
                        }
                      </LaTeX>
                    </div>
                    <p className="mb-2">Vérification :</p>
                    <div className="text-center">
                      <LaTeX>
                        {'y_p\\left(x\\right)=\\frac{1}{3}e^{\\frac{1}{2}x}'}
                      </LaTeX>{' '}
                      et{' '}
                      <LaTeX>
                        {
                          '{y_p}^\\prime\\left(x\\right)=\\frac{1}{6}e^{\\frac{1}{2}x}'
                        }
                      </LaTeX>
                    </div>
                    <p className="mb-2">
                      <LaTeX>
                        {
                          '4*\\frac{1}{6}e^{\\frac{1}{2}x}+\\frac{1}{3}e^{\\frac{1}{2}x}=\\left(\\frac{2}{3}+\\frac{1}{3}\\right)e^{\\frac{1}{2}x}=e^{\\frac{1}{2}x}'
                        }
                      </LaTeX>
                    </p>
                    <p className="mb-2">
                      On retrouve le second membre. La fonction{' '}
                      <LaTeX>{'\\frac{1}{3}e^{\\frac{1}{2}x}'}</LaTeX> est
                      solution de l'équation différentielle.
                    </p>
                    <br />
                    <h4 className="text-l font-semibold text-slate-200 mb-4">
                      2. Cas <LaTeX>{'\\alpha=-\\frac{b}{a}'}</LaTeX>
                    </h4>
                    <p className="mb-2">
                      Soit l'équation{' '}
                      <LaTeX>{'4y^\\prime+y=-2e^{-\\frac{1}{4}x}'}</LaTeX>
                      <br />
                      Le second membre est de la forme d'une exponentielle de
                      paramètres <LaTeX>{'A=-2'}</LaTeX> et{' '}
                      <LaTeX>{'\\alpha =-\\frac{1}{4}=-\\frac{b}{a}'}</LaTeX>.
                    </p>
                    <div className="text-center">
                      <LaTeX>
                        {
                          'y_p\\left(x\\right)=\\frac{A}{a}xe^{\\alpha x}=-\\frac{1}{2}xe^{-\\frac{1}{4}x}'
                        }
                      </LaTeX>
                    </div>
                    <p className="mb-2">Vérification :</p>
                    <div className="text-center">
                      <LaTeX>
                        {'y_p\\left(x\\right)=-\\frac{1}{2}xe^{-\\frac{1}{4}x}'}
                      </LaTeX>{' '}
                      et{' '}
                      <LaTeX>
                        {
                          '{y_p}^\\prime\\left(x\\right)=\\frac{1}{2}\\left(\\frac{1}{4}x-1\\right)e^{-\\frac{1}{4}x}'
                        }
                      </LaTeX>
                    </div>
                    <p className="mb-2">
                      <LaTeX>
                        {
                          '4*\\frac{1}{2}\\left(\\frac{1}{4}x-1\\right)e^{-\\frac{1}{4}x}-\\frac{1}{2}xe^{-\\frac{1}{4}x}=\\left(\\frac{1}{2}x-2-\\frac{1}{2}x\\right)e^{-\\frac{1}{4}x}=-2e^{-\\frac{1}{4}x}'
                        }
                      </LaTeX>
                    </p>
                    <p className="mb-2">
                      On retrouve le second membre. La fonction{' '}
                      <LaTeX>{'-\\frac{1}{2}xe^{-\\frac{1}{4}x}'}</LaTeX> est
                      solution de l'équation différentielle.
                    </p>
                  </Example>
                  <h4 className="text-l font-semibold text-slate-200 mb-4">
                    Cas où le second membre est de la forme d'une fonction
                    trigonométrique :
                  </h4>
                  <p className="text-slate-300 mb-4">
                    Si le second membre est de la forme d'une fonction
                    trigonométrique de pulsation <LaTeX>{'\\omega'}</LaTeX> et
                    de phase <LaTeX>{'\\phi'}</LaTeX>, alors la solution
                    particulière est de la forme de la somme d'un cosinus et
                    d'un sinus de même pulsation et de même phase. Le second
                    membre est de la forme :{' '}
                    <LaTeX>
                      {
                        'f\\left(x\\right)=A\\cos{\\left(\\omega x+\\phi\\right)}+B\\sin{\\left(\\omega x+\\phi\\right)}'
                      }
                    </LaTeX>
                    .
                  </p>
                  <FormulaBox title="Solution particulière de la forme d'une fonction trigonométrique :">
                    <LaTeX block>
                      {
                        'y_p\\left(x\\right)=C_1\\cos{\\left(\\omega x+\\phi\\right)}+C_2\\sin{\\left(\\omega x+\\phi\\right)}'
                      }
                    </LaTeX>
                    , avec{' '}
                    <LaTeX>
                      {
                        '\\left\\{\\begin{array}{cl}C_1=\\frac{b}{\\delta}A-\\frac{a\\omega}{\\delta}B\\\\C_2=\\frac{a\\omega}{\\delta}A+\\frac{b}{\\delta}B\\end{array}\\right.'
                      }
                    </LaTeX>{' '}
                    et{' '}
                    <LaTeX>{'\\delta=b^2+{\\left(a\\omega\\right)}^2'}</LaTeX>
                  </FormulaBox>
                  <Demonstration>
                    <p className="mb-3">
                      On pose :{' '}
                      <LaTeX>
                        {
                          'y_p\\left(x\\right)=C_1\\cos{\\left(\\omega x+\\phi\\right)}+C_2\\omega\\sin{\\left(\\omega x+\\phi\\right)}'
                        }
                      </LaTeX>{' '}
                      et{' '}
                      <LaTeX>
                        {
                          '{y_p}^\\prime\\left(x\\right)=-C_1\\omega\\sin{\\left(\\omega x+\\phi\\right)}+C_2\\cos{\\left(\\omega x+\\phi\\right)}'
                        }
                      </LaTeX>
                    </p>
                    <p className="mb-3">
                      On injecte les expressions de <LaTeX>{'y_p'}</LaTeX> et{' '}
                      <LaTeX>{'{y_p}^\\prime'}</LaTeX> dans l'équation
                      différentielle :
                    </p>
                    <div className="text-center">
                      <LaTeX>
                        {
                          '-aC_1\\omega\\sin{\\left(\\omega x+\\phi\\right)}+aC_2\\cos{\\left(\\omega x+\\phi\\right)}+bC_1\\cos{\\left(\\omega x+\\phi\\right)}+bC_2\\omega\\sin{\\left(\\omega x+\\phi\\right)}=A\\cos{\\left(\\omega x+\\phi\\right)}+B\\sin{\\left(\\omega x+\\phi\\right)}'
                        }
                      </LaTeX>
                      <br />
                      <LaTeX>
                        {
                          '\\Rightarrow \\left(bC_1+aC_2\\omega\\right)\\cos{\\left(\\omega x+\\phi\\right)}+\\left(-aC_1\\omega +bC_2\\right)\\sin{\\left(\\omega x+\\phi\\right)}=A\\cos{\\left(\\omega x+\\phi\\right)}+B\\sin{\\left(\\omega x+\\phi\\right)}'
                        }
                      </LaTeX>
                    </div>
                    <br />
                    <p className="mb-3">
                      Une méthode pour trouver <LaTeX>{'C_1'}</LaTeX> et{' '}
                      <LaTeX>{'C_2'}</LaTeX> est de passer par la représentation
                      matricielle du système linéaire :
                    </p>
                    <div className="text-center">
                      <LaTeX>
                        {
                          '\\begin{pmatrix}A\\\\B\\end{pmatrix}=\\begin{pmatrix}b & a\\omega\\\\-a\\omega & b\\end{pmatrix}\\begin{pmatrix}C_1\\\\C_2\\end{pmatrix}'
                        }
                      </LaTeX>
                      <br />
                      <LaTeX>
                        {
                          '\\Rightarrow \\begin{pmatrix}C_1\\\\C_2\\end{pmatrix}=\\frac{1}{b^2+{\\left(a\\omega\\right)}^2}\\begin{pmatrix}b & -a\\omega\\\\a\\omega & b\\end{pmatrix}\\begin{pmatrix}A\\\\B\\end{pmatrix}'
                        }
                      </LaTeX>
                      <br />
                      <LaTeX block>
                        {
                          '\\Rightarrow \\left\\{\\begin{array}{cl}C_1=\\frac{b}{b^2+{\\left(a\\omega\\right)}^2}A-\\frac{a\\omega}{b^2+{\\left(a\\omega\\right)}^2}B\\\\C_2=\\frac{a\\omega}{b^2+{\\left(a\\omega\\right)}^2}A+\\frac{b}{b^2+{\\left(a\\omega\\right)}^2}B\\end{array}\\right.'
                        }
                      </LaTeX>
                    </div>
                  </Demonstration>
                  <Example title="Second membre de la forme d'une fonction trigonométrique">
                    <p className="mb-2">
                      Soit l'équation{' '}
                      <LaTeX>{'y^\\prime-3y=-2\\cos{\\left(2x\\right)}'}</LaTeX>
                      <br />
                      Le second membre est de la forme d'une fonction
                      trigonométrique de pulsation <LaTeX>{'\\omega =2'}</LaTeX>
                      . On remarque que le second membre est seulement un
                      cosinus, donc <LaTeX>{'B=0'}</LaTeX>.
                      <br />
                      On cherche une solution particulière de la forme{' '}
                      <LaTeX>
                        {
                          'C_1\\cos{\\left(\\omega x\\right)}+C_2\\sin{\\left(\\omega x\\right)}'
                        }
                      </LaTeX>
                      , avec <LaTeX>{'C_1=\\frac{b}{\\delta}A'}</LaTeX> et{' '}
                      <LaTeX>{'C_2=\\frac{a\\omega}{\\delta}'}</LaTeX>.
                    </p>
                    <div className="text-center">
                      <LaTeX>
                        {
                          'y_p\\left(x\\right)=\\frac{6}{13}\\cos{\\left(2x\\right)}-\\frac{4}{13}\\sin{\\left(2x\\right)}'
                        }
                      </LaTeX>
                    </div>
                    <p className="mb-2">Vérification :</p>
                    <div className="text-center">
                      <LaTeX>
                        {
                          'y_p\\left(x\\right)=\\frac{6}{13}\\cos{\\left(2x\\right)}-\\frac{4}{13}\\sin{\\left(2x\\right)}'
                        }
                      </LaTeX>{' '}
                      et{' '}
                      <LaTeX>
                        {
                          '{y_p}^\\prime\\left(x\\right)=-\\frac{12}{13}\\sin{\\left(2x\\right)}-\\frac{8}{13}\\cos{\\left(2x\\right)}'
                        }
                      </LaTeX>
                    </div>
                    <br />
                    <p className="mb-2">
                      <LaTeX>
                        {
                          '{y_p}^\\prime-3y_p=-\\frac{12}{13}\\sin{\\left(2x\\right)}-\\frac{8}{13}\\cos{\\left(2x\\right)}-3\\left(\\frac{6}{13}\\cos{\\left(2x\\right)}-\\frac{4}{13}\\sin{\\left(2x\\right)}\\right)'
                        }
                      </LaTeX>
                      <br />
                      <LaTeX>
                        {
                          '=\\left(-\\frac{8}{13}-\\frac{18}{13}\\right)\\cos{\\left(2x\\right)}+\\left(-\\frac{12}{13}+\\frac{12}{13}\\right)\\sin{\\left(2x\\right)}'
                        }
                      </LaTeX>
                      <br />
                      <LaTeX>{'=-2\\cos{\\left(2x\\right)}'}</LaTeX>
                    </p>
                    <p className="mb-2">
                      On retrouve le second membre. La fonction{' '}
                      <LaTeX>
                        {
                          '\\frac{6}{13}\\cos{\\left(2x\\right)}-\\frac{4}{13}\\sin{\\left(2x\\right)}'
                        }
                      </LaTeX>{' '}
                      est solution de l'équation différentielle.
                    </p>
                  </Example>
                  <Remark>
                    Il n'est pas essentiel de retenir l'expression de la
                    constante <LaTeX>{'C'}</LaTeX> pour la forme exponentielle
                    et des constantes <LaTeX>{'C_1'}</LaTeX> et{' '}
                    <LaTeX>{'C_2'}</LaTeX> pour le forme trigonométrique. Il est
                    tout à fait possible d'injecter les expressions de{' '}
                    <LaTeX>{'y_p'}</LaTeX> et <LaTeX>{'{y_p}^\\prime'}</LaTeX>{' '}
                    dans l'équation différentielle, factoriser et déterminer les
                    constantes par identification. C'est la méthode utilisée
                    pour la forme polynomiale.
                  </Remark>
                  <h4 className="text-l font-semibold text-slate-200 mb-4">
                    Cas où le second membre est de la forme du produit d'une
                    fonction et d'une exponentielle :
                  </h4>
                  <p className="text-slate-300 mb-4">
                    Le second membre est de la forme du produit d'une fonction
                    et d'une exponentielle <LaTeX>{'fe^{\\alpha x}'}</LaTeX>,
                    alors la solution particulière est de la même forme.
                  </p>
                  <FormulaBox title="Solution particulière de la forme du produit d'une fonction et d'une exponentielle :">
                    <p className="text-left">
                      Soit l'EDL <LaTeX>{'y^\\prime+ay=fe^{\\alpha x}'}</LaTeX>
                    </p>
                    <LaTeX block>
                      {'y_p\\left(x\\right)=g\\left(x\\right)e^{\\alpha x}'}
                    </LaTeX>
                    , avec <LaTeX>{'g'}</LaTeX> une solution particulière de{' '}
                    <LaTeX>{'y^\\prime+\\left(\\alpha +a\\right)y=f'}</LaTeX>
                  </FormulaBox>
                  <p className="text-slate-300 mb-4">
                    Cette méthode a l'avantage de transformer la résolution de
                    l'équation différentielle en la résolution d'une équation
                    plus simple.
                  </p>
                  <Remark>
                    Contrairement au cas où le second membre est uniquement de
                    la forme d'un exponentielle, il n'y a pas de résonnance.
                    Cette formule fonctionne, même si{' '}
                    <LaTeX>{'\\alpha =-a'}</LaTeX>. Cela vient du fait que le
                    facteur devant l'exponentielle évolue, le forçage ne suit
                    donc pas le mode de fonctionnement naturel du système.
                  </Remark>
                  <p className="text-slate-300 mb-4">
                    Il s'agit des cas les plus simples. En réalité, il est
                    possible de décrire d'autres cas encore, comme le produit
                    d'un polynôme, d'une exponentielle et d'un cosinus par
                    exemple, mais cela serait long et peu utile. De façon
                    générale, cette méthode de recherche d'une solution
                    particulière s'appelle la méthode des coefficients
                    indéterminés.
                  </p>
                </div>

                <div id="particulière-1" className="scroll-mt-24">
                  <h3 className="text-xl font-semibold text-slate-200 mb-4">
                    Méthode des coefficients indéterminés
                  </h3>
                  <p className="text-slate-300 mb-4">
                    Pourquoi chercher une solution particulière de la forme du
                    second membre fonctionne ? Et pourquoi se limiter aux
                    polynômes, exponentielles, cosinus et sinus ? Pour répondre
                    à ces questions, il faut d’abord se demander pourquoi cela
                    fonctionne pour ces fonctions ?
                  </p>
                  <p className="text-slate-300 mb-4">
                    Une EDL fait intervenir une fonction et une ou plusieurs de
                    ses dérivées. Si l’on veut qu’une combinaison de ces
                    dérivées conserve une forme similaire au second membre, il
                    ne faut donc pas seulement que la fonction de départ soit de
                    la forme du second membre, mais également ses dérivées
                    successives.
                  </p>
                  <p className="text-slate-300 mb-4">
                    Pour les polynômes, exponentielles, cosinus et sinus, il est
                    simple de le vérifier :
                    <ul>
                      <li style={{ textIndent: '2em' }}>
                        • Polynôme : ses dérivées successives sont des polynômes
                        de degré inférieur.
                      </li>
                      <li style={{ textIndent: '2em' }}>
                        • Exponentielle <LaTeX>{'e^{\\alpha x}'}</LaTeX> : ses
                        dérivées successives sont toujours des multiples de{' '}
                        <LaTeX>{'e^{\\alpha x}'}</LaTeX>.
                      </li>
                      <li style={{ textIndent: '2em' }}>
                        • <LaTeX>{'\\cos{\\left(\\alpha x\\right)}'}</LaTeX> et{' '}
                        <LaTeX>{'\\sin{\\left(\\alpha x\\right)}'}</LaTeX> :
                        leurs dérivées successives sont toujours des
                        combinaisons linéaires de{' '}
                        <LaTeX>{'\\cos{\\left(\\alpha x\\right)}'}</LaTeX> et{' '}
                        <LaTeX>{'\\sin{\\left(\\alpha x\\right)}'}</LaTeX>.
                      </li>
                    </ul>
                  </p>
                  <p className="text-slate-300 mb-4">
                    On dit que l’espace vectoriel engendré par ces fonctions est
                    stable par dérivation. Autrement dit, si l’on dérive, autant
                    de fois que l’on souhaite, n’importe quelle combinaison
                    linéaire de ces fonctions, on obtient encore une combinaison
                    linéaire d’entre elles. L’espace des fonctions{' '}
                    <LaTeX>{'V'}</LaTeX> engendré par ces fonctions est de
                    dimension finie <LaTeX>{'n'}</LaTeX> :{' '}
                    <LaTeX>{'\\dim{\\left(V\\right)}=n'}</LaTeX>.
                  </p>
                  <p className="text-slate-300 mb-4">
                    C’est sur cela que repose la méthode des coefficients
                    indéterminés. Lorsque le second membre engendre un espace de
                    dimension finie par dérivation, alors une solution est une
                    combinaison linéaire des fonctions de cet espace. Les
                    coefficients peuvent ensuite être déterminés par
                    identification.
                  </p>
                  <p className="text-slate-300 mb-4">
                    Maintenant que l’on sait pourquoi cela fonctionne pour les
                    fonctions <LaTeX>{'x^n'}</LaTeX>,{' '}
                    <LaTeX>{'e^{\\alpha x}'}</LaTeX>,{' '}
                    <LaTeX>{'\\cos{\\left(\\alpha x\\right)}'}</LaTeX> et{' '}
                    <LaTeX>{'\\sin{\\left(\\alpha x\\right)}'}</LaTeX>, on peut
                    se demander si d’autres fonctions engendrent des espaces
                    fini-dimensionnels par dérivation ?
                  </p>
                  <p className="text-slate-300 mb-4">
                    On montre facilement que ce n’est pas le cas des logarithmes
                    ou des racines. La question se pose en revanche pour les
                    cosinus et sinus hyperboliques. En effet, ces fonctions sont
                    chacune la dérivée de l’autre : l’espace est donc stable par
                    dérivation. En réalité, ces fonctions s’expriment comme la
                    somme de deux exponentielles, l’espace engendré est donc
                    similaire à celui engendré par ces deux exponentielles, qui
                    on le sait est fini-dimensionnel. Dans ce cas, il est
                    préférable de travailler en base exponentielle afin de ne
                    pas passer à côté des cas de résonance.
                  </p>
                  <p className="text-slate-300 mb-4">
                    Seules les fonctions <LaTeX>{'x^n'}</LaTeX>,{' '}
                    <LaTeX>{'e^{\\alpha x}'}</LaTeX>,{' '}
                    <LaTeX>{'\\cos{\\left(\\alpha x\\right)}'}</LaTeX> et{' '}
                    <LaTeX>{'\\sin{\\left(\\alpha x\\right)}'}</LaTeX> sont
                    applicables à cette méthode, ainsi que leur produit. En
                    effet, les fonctions de la forme{' '}
                    <LaTeX>{'x^ne^{ax}\\cos{\\left(bx\\right)}'}</LaTeX> ou{' '}
                    <LaTeX>{'x^ne^{ax}\\sin{\\left(bx\\right)}'}</LaTeX> sont
                    également stable par dérivation.
                  </p>
                  <Example title="Méthode des coefficients indéterminés">
                    <h4 className="text-l font-semibold text-slate-200 mb-4">
                      1. Soit l'EDL <LaTeX>{'2y^\\prime -y=e^x-x^2'}</LaTeX>
                    </h4>
                    <p className="mb-2">
                      L'espace des solutions est engendré par les fonctions{' '}
                      <LaTeX>{'e^x'}</LaTeX>, <LaTeX>{'1'}</LaTeX>,{' '}
                      <LaTeX>{'x'}</LaTeX> et <LaTeX>{'x^2'}</LaTeX>. Une
                      solution particulière appartient à cet espace, elle
                      s'écrit donc sous la forme d'une combinaison linéaire de
                      ces fonctions.
                    </p>
                    <div className="text-center">
                      <LaTeX>
                        {
                          'V=\\mathrm{Vect}{\\left(e^x,\\space 1,\\space x,\\space x^2\\right)}'
                        }
                      </LaTeX>{' '}
                      et <LaTeX>{'\\dim{\\left(V\\right)}=4'}</LaTeX>, il y a
                      donc <LaTeX>{'4'}</LaTeX> coefficients à déterminer
                    </div>
                    <div className="text-center">
                      <LaTeX>{'y_p\\left(x\\right)=a+bx+cx^2+de^x'}</LaTeX>
                    </div>
                    <p className="mb-2">
                      On injecte <LaTeX>{'y_p'}</LaTeX> dans l'EDL, puis on
                      détermine les coefficients par identification :
                    </p>
                    <div className="text-center">
                      <LaTeX>
                        {
                          '2\\left(b+cx+de^x\\right)-\\left(a+bx+cx^2+de^x\\right)=e^x-x^2'
                        }
                      </LaTeX>
                      <br />
                      <LaTeX>
                        {
                          '\\Rightarrow -a+2b+\\left(-b+2c\\right)x-cx^2+de^x=e^x-x^2'
                        }
                      </LaTeX>
                    </div>
                    <p className="mb-2">On trouve :</p>
                    <div className="text-center">
                      <LaTeX>{'a=4'}</LaTeX>, <LaTeX>{'b=2'}</LaTeX>,{' '}
                      <LaTeX>{'c=1'}</LaTeX> et <LaTeX>{'d=1'}</LaTeX>
                      <br />
                      <LaTeX>
                        {'\\Rightarrow y_p\\left(x\\right)=x^2+2x+4+e^x'}
                      </LaTeX>
                    </div>
                    <br />
                    <h4 className="text-l font-semibold text-slate-200 mb-4">
                      2. Soit l'EDL{' '}
                      <LaTeX>
                        {
                          '-3y^\\prime +y=\\left(2x-1\\right)\\cos{\\left(\\frac{1}{3}x\\right)}'
                        }
                      </LaTeX>
                    </h4>
                    <p className="mb-2">
                      L'espace des solutions est engendré par les fonctions{' '}
                      <LaTeX>{'\\cos{\\left(\\frac{1}{3}x\\right)}'}</LaTeX>,{' '}
                      <LaTeX>{'x\\cos{\\left(\\frac{1}{3}x\\right)}'}</LaTeX>,{' '}
                      <LaTeX>{'\\sin{\\left(\\frac{1}{3}x\\right)}'}</LaTeX> et{' '}
                      <LaTeX>{'x\\sin{\\left(\\frac{1}{3}x\\right)}'}</LaTeX>.
                      Une solution particulière appartient à cet espace, elle
                      s'écrit donc sous la forme d'une combinaison linéaire de
                      ces fonctions.
                    </p>
                    <div className="text-center">
                      <LaTeX>
                        {
                          'y_p\\left(x\\right)=a\\cos{\\left(\\frac{1}{3}x\\right)}+bx\\cos{\\left(\\frac{1}{3}x\\right)}+c\\sin{\\left(\\frac{1}{3}x\\right)}+dx\\sin{\\left(\\frac{1}{3}x\\right)}'
                        }
                      </LaTeX>
                    </div>
                    <p className="mb-2">
                      On injecte <LaTeX>{'y_p'}</LaTeX> dans l'EDL, puis on
                      détermine les coefficients par identification :
                    </p>
                    <div className="text-center">
                      <LaTeX>
                        {
                          '\\left(\\left(b-d\\right)x+a-c-3b\\right)\\cos{\\left(\\frac{1}{3}x\\right)}+\\left(\\left(b+d\\right)x+a+c-3d\\right)\\sin{\\left(\\frac{1}{3}x\\right)}=\\left(2x-1\\right)\\cos{\\left(\\frac{1}{3}x\\right)}'
                        }
                      </LaTeX>
                    </div>
                    <p className="mb-2">On trouve :</p>
                    <div className="text-center">
                      <LaTeX>{'a=-\\frac{1}{2}'}</LaTeX>, <LaTeX>{'b=1'}</LaTeX>
                      , <LaTeX>{'c=-\\frac{5}{2}'}</LaTeX> et{' '}
                      <LaTeX>{'d=-1'}</LaTeX>
                      <br />
                      <LaTeX>
                        {
                          '\\Rightarrow y_p\\left(x\\right)=\\left(x-\\frac{1}{2}\\right)\\cos{\\left(\\frac{1}{3}x\\right)}-\\left(x+\\frac{5}{2}\\right)\\sin{\\left(\\frac{1}{3}x\\right)}'
                        }
                      </LaTeX>
                    </div>
                  </Example>
                  <p className="text-slate-300 mb-4">
                    Cette technique ne marche pas pour une composée de ces
                    fonctions <LaTeX>{'f\\circ g'}</LaTeX>, car{' '}
                    <LaTeX>
                      {
                        '{\\left(f\\circ g\\right)}^\\prime=g^\\prime\\left(f^\\prime\\circ g\\right)'
                      }
                    </LaTeX>
                    , or <LaTeX>{'g^\\prime'}</LaTeX> n'est pas forcément une
                    constante : il modifie la forme.
                  </p>
                  <p className="text-slate-300 mb-4">
                    Par exemple : la fonction <LaTeX>{'e^{x^2}'}</LaTeX>. En
                    dérivant une fois, on obtient un multiple de{' '}
                    <LaTeX>{'xe^{x^2}'}</LaTeX>. La dérivée seconde fera
                    apparaître <LaTeX>{'x^2e^{x^2}'}</LaTeX> et ainsi de suite.
                    On voit très bien que la base vectorielle engendrée par
                    dérivation n'est pas de dimension finie.
                  </p>
                  <Remark>
                    Lorsque le second membre est composé d'un certain nombre de
                    fonction, il possible de calculer à l'avance la dimension de
                    la base vectorielle, donc le nombre de constantes à trouver.
                    Cela permet de ne pas oublier de terme. Commençons par les
                    fonctions de base :
                    <ul>
                      <li style={{ textIndent: '2em' }}>
                        • <LaTeX>{'x^n'}</LaTeX> engendre{' '}
                        <LaTeX>
                          {
                            'V=\\mathrm{Vect}{\\left(x^n,\\space x^{n-1},\\cdots,1\\right)}'
                          }
                        </LaTeX>
                        , on a <LaTeX>{'\\dim{\\left(V\\right)}=n+1'}</LaTeX>.
                      </li>
                      <li style={{ textIndent: '2em' }}>
                        • <LaTeX>{'e^{\\alpha x}'}</LaTeX> engendre{' '}
                        <LaTeX>
                          {'V=\\mathrm{Vect}{\\left(e^{\\alpha x}\\right)}'}
                        </LaTeX>
                        , on a <LaTeX>{'\\dim{\\left(V\\right)}=1'}</LaTeX>.
                      </li>
                      <li style={{ textIndent: '2em' }}>
                        • <LaTeX>{'\\cos{\\left(\\alpha x\\right)}'}</LaTeX> ou{' '}
                        <LaTeX>{'\\sin{\\left(\\alpha x\\right)}'}</LaTeX>{' '}
                        engendre{' '}
                        <LaTeX>
                          {
                            'V=\\mathrm{Vect}{\\left(\\cos{\\left(\\alpha x\\right)},\\space \\sin{\\left(\\alpha x\\right)}\\right)}'
                          }
                        </LaTeX>
                        , on a <LaTeX>{'\\dim{\\left(V\\right)}=2'}</LaTeX>.
                      </li>
                    </ul>
                    Lors de la combinaison de sommes et de produits de ces
                    fonctions, le calcul de la dimension de la base vectorielle
                    suit la même combinaison.
                    <br />
                    Prenons la fonction{' '}
                    <LaTeX>
                      {
                        '\\left(x^5-2x+1\\right)e^{-x}+e^{2x}\\cos{\\left(3x+1\\right)}'
                      }
                    </LaTeX>
                    . Cette fonction est composée du produit d'un polynôme de
                    degré <LaTeX>{'5'}</LaTeX> et d'une exponentielle, auquel on
                    ajoute le produit d'une exponentielle et d'un cosinus. Alors{' '}
                    <LaTeX>{'\\dim{\\left(V\\right)}=6*1+1*2=8'}</LaTeX>. Avec
                    un tel second membre, il y aurait <LaTeX>{'8'}</LaTeX>{' '}
                    coefficients à déterminer.
                  </Remark>
                </div>

                <div id="particulière-2" className="scroll-mt-24">
                  <h3 className="text-xl font-semibold text-slate-200 mb-4">
                    À coefficients non constants
                  </h3>
                  <p className="text-slate-300 mb-4">
                    Pour une équation différentielle à coefficient non constant,
                    il est beaucoup plus difficile de trouver une solution
                    particulière de la forme du second membre, car les
                    coefficients peuvent modifier la forme de la solution
                    particulière ains que celle de ses dérivées. Il faut
                    analyser le problème au cas par cas.
                  </p>
                  <p className="text-slate-300 mb-4">
                    Dans ces cas-là, il est préférable d'utiliser la méthode de
                    la variation de la constante.
                  </p>
                </div>

                <div id="particulière-3" className="scroll-mt-24">
                  <h3 className="text-xl font-semibold text-slate-200 mb-4">
                    Principe de superposition
                  </h3>
                  <p className="text-slate-300 mb-4">
                    La solution générale d’une équation différentielle est la
                    somme de la solution de l’équation homogène associée et de
                    la ou les solutions particulières partielles. En effet, dans
                    le cas ou le second membre est une somme de fonction, que
                    l’on appellera les fonctions partielles du second membre, la
                    solution particulière générale est la somme des solutions
                    particulières pour chaque fonction partielle.
                  </p>
                  <p className="text-slate-300 mb-4">
                    Soit l'équation différentielle{' '}
                    <LaTeX>
                      {
                        'a\\left(x\\right)y^\\prime+b\\left(x\\right)y=f\\left(x\\right)'
                      }
                    </LaTeX>
                    , où <LaTeX>{'f'}</LaTeX> est une somme de fonctions :{' '}
                    <LaTeX>{'f=\\sum_{i\\ge 0}^{}{f_i}'}</LaTeX>. On note{' '}
                    <LaTeX>{'{y_p}_i'}</LaTeX> la solution particulière de{' '}
                    <LaTeX>
                      {
                        'a\\left(x\\right)y^\\prime+b\\left(x\\right)y=f_i\\left(x\\right)'
                      }
                    </LaTeX>
                    . La solution particulière générale <LaTeX>{'y_p'}</LaTeX>{' '}
                    est la somme des solutions particulières partielles :{' '}
                    <LaTeX>{'y_p=\\sum_{i\\ge 0}^{}{{y_p}_i}'}</LaTeX>.
                  </p>
                  <Demonstration>
                    <p className="mb-3">
                      On injecte les expressions de <LaTeX>{'y_p'}</LaTeX> et{' '}
                      <LaTeX>{'{y_p}^\\prime'}</LaTeX> dans l'équation
                      différentielle :
                    </p>
                    <div className="text-center">
                      <LaTeX>
                        {
                          'a\\left(x\\right){{y_p}_i}^\\prime+b\\left(x\\right){y_p}_i=f_i\\left(x\\right)'
                        }
                      </LaTeX>
                      <br />
                      <LaTeX>
                        {
                          '\\Rightarrow \\sum_{i\\ge 0}^{}{\\left(a\\left(x\\right){{y_p}_i}^\\prime+b\\left(x\\right){y_p}_i\\right)}=\\sum_{i\\ge 0}^{}{f_i\\left(x\\right)}'
                        }
                      </LaTeX>
                      <br />
                      <LaTeX>
                        {
                          '\\Rightarrow a\\left(x\\right)\\sum_{i\\ge 0}^{}{{y_p}_i}^\\prime+b\\left(x\\right)\\sum_{i\\ge 0}^{}{{y_p}_i}=f\\left(x\\right)'
                        }
                      </LaTeX>
                    </div>
                    <p className="mb-3">
                      On retrouve bien que la somme des solutions particulières
                      partielles est solution de l’équation différentielle
                      totale, car la dérivée de la somme des solutions
                      partielles est égale à la somme des dérivées des solutions
                      partielles : propriété de la dérivée.
                    </p>
                  </Demonstration>
                </div>
              </div>
            </section>

            {/* Section 4: Cas général */}
            <section id="général" className="scroll-mt-24 glass-card p-8 mb-8">
              <h2 className="text-2xl font-bold text-slate-50 mb-6">
                4. Cas général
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
                <div id="général-0" className="scroll-mt-24">
                  <h3 className="text-xl font-semibold text-slate-200 mb-4">
                    Solution générale
                  </h3>
                  <p className="text-slate-300 mb-4">
                    Une fois que vous avez trouver l'ensemble des solutions
                    homogènes et une solution particulière, l'ensemble des
                    solutions de l'équation différentielle est de la forme de la
                    somme des deux.
                  </p>
                  <FormulaBox title="Solution générale d'une équation différentielle linéaire :">
                    <LaTeX block>{'y=y_h+y_p'}</LaTeX>
                  </FormulaBox>
                  <p className="text-slate-300 mb-4">
                    Ce résultat est une conséquence directe de la linéarité de
                    l'équation différentielle. Pour rappel, l'ensemble des
                    solutions homogènes représente le noyau de l'opérateur
                    différentiel associé à l'équation. C'est-à-dire que
                    l'opérateur associe à chaque fonction de cet ensemble, la
                    fonction nulle. Dans le cas où le second membre est non nul,
                    il faut déplacer les solutions de l'élément nul vers le
                    second membre : on effectue une translation des solutions.
                  </p>
                  <p className="text-slate-300 mb-4">
                    Pour cela, il ne suffit pas d'ajouter le second membre la
                    solution homogène, car il sera transformer par l'opérateur.
                    Il faut ajouter une fonction qui après transformation donne
                    le second membre : c'est la solution particulière.
                  </p>
                  <Demonstration>
                    <p className="mb-3">
                      L'image d'une solution homogène donne la fonction nulle :{' '}
                      <LaTeX>
                        {'L\\left[y_h\\right]=\\ker{\\left(L\\right)}=0'}
                      </LaTeX>
                    </p>
                    <p className="mb-3">
                      L'image d'une solution particulière est le second membre :{' '}
                      <LaTeX>{'L\\left[y_p\\right]=f'}</LaTeX>
                    </p>
                    <p className="mb-3">
                      Par propriété des applications linéaires :
                    </p>
                    <div className="text-center">
                      <LaTeX>
                        {
                          'L\\left[y_h+y_p\\right]=L\\left[y_h\\right]+L\\left[y_p\\right]=f'
                        }
                      </LaTeX>
                    </div>
                    <p className="mb-3">
                      La fonction <LaTeX>{'y_h+y_p'}</LaTeX> est solution de
                      l'équation différentielle{' '}
                      <LaTeX>{'L\\left[y\\right]=f'}</LaTeX>.
                    </p>
                  </Demonstration>
                  <Remark>
                    Il ne faut pas oublier que <LaTeX>{'y_h'}</LaTeX> contient
                    une constante, c'est la forme des solutions homogènes. Il
                    serait plus rigoureux de dire que la solution générale est
                    la somme d'une solution particulière et du noyau de
                    l'opérateur différentielle associé.{' '}
                    <LaTeX>{'y=y_p+\\ker{\\left(L\\right)}'}</LaTeX>, avec{' '}
                    <LaTeX>
                      {
                        '\\ker{\\left(L\\right)}=\\left\\{y_h\\space |\\space L\\left(y_h\\right)=0\\right\\}'
                      }
                    </LaTeX>
                    .
                  </Remark>
                  <p className="text-slate-300 mb-4">
                    On souhaite maintenant montrer que toutes les solutions de
                    l'équation différentielle sont de cette forme. Pour cela, on
                    montrer que la différence de deux solutions particulières
                    diffèrent d'un élément du noyau.
                  </p>
                  <Demonstration>
                    <p className="mb-3">
                      Soit <LaTeX>{'{y_p}^\\prime'}</LaTeX> une solution de{' '}
                      <LaTeX>{'L\\left[y\\right]=f'}</LaTeX>.
                    </p>
                    <div className="text-center">
                      <LaTeX>
                        {
                          'L\\left[{y_p}^\\prime -y_p\\right]=L\\left[{y_p}^\\prime\\right]-L\\left[y_p\\right]=f-f=0'
                        }
                      </LaTeX>
                    </div>
                    <p className="mb-3">
                      On a{' '}
                      <LaTeX>
                        {
                          'L\\left[{y_p}^\\prime\\right]\\in \\ker{\\left(L\\right)}'
                        }
                      </LaTeX>
                      .
                    </p>
                  </Demonstration>
                </div>

                <div id="général-1" className="scroll-mt-24">
                  <h3 className="text-xl font-semibold text-slate-200 mb-4">
                    Méthode de la variation de la constante
                  </h3>
                  <p className="text-slate-300 mb-4">
                    La difficulté de résolution d'une équation différentielle
                    repose en grande partie sur la forme du second membre. S'il
                    est d'une forme "simple", qu'il correspond à une des formes
                    vues précédemment, alors la méthode est décrite. Et encore,
                    c'est dans le cas où les coefficients sont constants.
                    Comment faire dans le cas d'une composée de ces formes par
                    exemple ?
                  </p>
                  <p className="text-slate-300 mb-4">
                    La méthode de la variation de la constante fonctionne dans
                    le cas général, même si les coefficients sont non constants.
                    L'astuce est de considérer la constante de la solution
                    homogène comme une fonction, lui permettant ainsi d'absorber
                    le second membre. L'expression de cette nouvelle fonction
                    s'obtient à partir de sa dérivée.
                  </p>
                  <FormulaBox
                    title="Solution générale d'une équation différentielle linéaire du premier ordre :"
                    important
                  >
                    <LaTeX block>
                      {
                        'y\\left(x\\right)=\\lambda\\left(x\\right)e^{G\\left(x\\right)}'
                      }
                    </LaTeX>
                    , avec{' '}
                    <LaTeX>
                      {
                        '\\lambda^\\prime\\left(x\\right)=\\frac{f\\left(x\\right)}{a\\left(x\\right)}e^{-G\\left(x\\right)}'
                      }
                    </LaTeX>
                  </FormulaBox>
                  <Demonstration>
                    <p className="mb-3">
                      On pose :{' '}
                      <LaTeX>
                        {
                          'y\\left(x\\right)=\\lambda\\left(x\\right)e^{G\\left(x\\right)}'
                        }
                      </LaTeX>{' '}
                      et{' '}
                      <LaTeX>
                        {
                          'y^\\prime\\left(x\\right)=-\\frac{b\\left(x\\right)}{a\\left(x\\right)}\\lambda\\left(x\\right)e^{G\\left(x\\right)}+\\lambda^\\prime\\left(x\\right)e^{G\\left(x\\right)}'
                        }
                      </LaTeX>
                    </p>
                    <p className="mb-3">
                      On injecte les expressions de <LaTeX>{'y'}</LaTeX> et{' '}
                      <LaTeX>{'y^\\prime'}</LaTeX> dans l'équation
                      différentielle :
                    </p>
                    <div className="text-center">
                      <LaTeX>
                        {
                          'a\\left(x\\right)\\left(-\\frac{b\\left(x\\right)}{a\\left(x\\right)}\\lambda\\left(x\\right)e^{G\\left(x\\right)}+\\lambda^\\prime\\left(x\\right)e^{G\\left(x\\right)}\\right)+b\\left(x\\right)\\lambda\\left(x\\right)e^{G\\left(x\\right)}=f\\left(x\\right)'
                        }
                      </LaTeX>
                      <br />
                      <LaTeX>
                        {
                          '\\Rightarrow a\\left(x\\right)\\lambda^\\prime\\left(x\\right)e^{G\\left(x\\right)}=f\\left(x\\right)'
                        }
                      </LaTeX>
                      <br />
                      <LaTeX>
                        {
                          '\\Rightarrow \\lambda^\\prime\\left(x\\right)=\\frac{f\\left(x\\right)}{a\\left(x\\right)}e^{-G\\left(x\\right)}'
                        }
                      </LaTeX>
                    </div>
                  </Demonstration>
                </div>

                <div id="général-2" className="scroll-mt-24">
                  <h3 className="text-xl font-semibold text-slate-200 mb-4">
                    Pourquoi cette méthode fonctionne ?
                  </h3>
                  <p className="text-slate-300 mb-4">
                    Présentée de cette façon, la méthode de la variation de la
                    constante semble être une solution miracle trouvée par
                    hasard. Bien sûr, ce n'est pas le cas. Cette méthode est une
                    conséquence directe de la linéarité de l'équation
                    différentielle.
                  </p>
                  <p className="text-slate-300 mb-4">
                    On a vu que l'équation homogène représente l'espace
                    vectoriel des solutions. On cherche une solution dans le
                    même "espace fonctionnel" que les solutions homogènes, mais
                    en autorisant une dépendance qui compense exactement le
                    second membre : la constante s'adapte ainsi en temps réel
                    pour suivre le forçage.
                  </p>
                </div>

                <div id="général-3" className="scroll-mt-24">
                  <h3 className="text-xl font-semibold text-slate-200 mb-4">
                    Facteur intégrant
                  </h3>
                  <p className="text-slate-300 mb-4">
                    La méthode du facteur intégrant consiste à transformer la
                    partie gauche de l'EDL en une forme que l'on connait bien :
                    la dérivée d'un produit. Le facteur intégrant est une
                    fonction <LaTeX>{'\\mu\\left(x\\right)'}</LaTeX> que l'on
                    multiplie à l'EDL pour obtenir cette forme. Cette méthode
                    permet comme la méthode de la variation de la constante de
                    déterminer directement la solution générale.
                  </p>
                  <FormulaBox title="Solution générale par la méthode du facteur intégrant :">
                    <p className="mb-3 text-left">
                      Soit l'EDL du premier ordre{' '}
                      <LaTeX>
                        {'y^\\prime+a\\left(x\\right)y=f\\left(x\\right)'}
                      </LaTeX>
                      .
                    </p>
                    <LaTeX block>
                      {
                        'y\\left(x\\right)=\\frac{1}{\\mu\\left(x\\right)}\\left(\\int_{}^{}{\\mu\\left(x\\right)f\\left(x\\right)dx}+C\\right)'
                      }
                    </LaTeX>
                    , avec{' '}
                    <LaTeX>
                      {
                        '\\mu\\left(x\\right)=e^{\\int_{}^{}{a\\left(x\\right)dx}}'
                      }
                    </LaTeX>
                  </FormulaBox>
                  <Demonstration>
                    <p className="mb-3">
                      On multiplie l'EDL par le facteur intégrant{' '}
                      <LaTeX>{'\\mu\\left(x\\right)'}</LaTeX>.
                    </p>
                    <div className="text-center">
                      <LaTeX>
                        {
                          '\\mu\\left(x\\right)y^\\prime+\\mu\\left(x\\right)a\\left(x\\right)y=\\mu\\left(x\\right)f\\left(x\\right)'
                        }
                      </LaTeX>
                    </div>
                    <p className="mb-3">
                      On souhaite que la partie gauche de l'équation soit de la
                      forme de la dérivée d'un produit.
                    </p>
                    <div className="text-center">
                      <LaTeX>
                        {
                          '\\frac{d}{dx}\\left(\\mu\\left(x\\right)y\\right)=\\mu\\left(x\\right)y^\\prime+\\mu^\\prime\\left(x\\right)y'
                        }
                      </LaTeX>
                    </div>
                    <p className="mb-3">
                      On déduit que <LaTeX>{'\\mu\\left(x\\right)'}</LaTeX> est
                      solution de l'équation différentielle :{' '}
                      <LaTeX>
                        {
                          '\\mu^\\prime\\left(x\\right)=\\mu\\left(x\\right)a\\left(x\\right)'
                        }
                      </LaTeX>
                      .
                    </p>
                    <div className="text-center">
                      <LaTeX>
                        {
                          '\\mu\\left(x\\right)=e^{\\int_{}^{}{a\\left(x\\right)dx}}'
                        }
                      </LaTeX>
                    </div>
                    <p className="mb-3">Résolution :</p>
                    <div className="text-center">
                      <LaTeX>
                        {
                          '\\frac{d}{dx}\\left(\\mu\\left(x\\right)y\\right)=\\mu\\left(x\\right)f\\left(x\\right)'
                        }
                      </LaTeX>
                      <br />
                      <LaTeX>
                        {
                          '\\Rightarrow \\mu\\left(x\\right)y=\\int_{}^{}{\\mu\\left(x\\right)f\\left(x\\right)dx}+C'
                        }
                      </LaTeX>
                      <br />
                      <LaTeX>
                        {
                          '\\Rightarrow y=\\frac{1}{\\mu\\left(x\\right)}\\left(\\int_{}^{}{\\mu\\left(x\\right)f\\left(x\\right)dx}+C\\right)'
                        }
                      </LaTeX>
                    </div>
                  </Demonstration>
                  <Example title="Facteur intégrant">
                    <p className="mb-2">
                      Soit l'équation{' '}
                      <LaTeX>{'y^\\prime+y=\\cosh{\\left(x\\right)}'}</LaTeX>.
                      <br />
                      Pour rappel :{' '}
                      <LaTeX>
                        {
                          '\\cosh{\\left(x\\right)}=\\frac{1}{2}\\left(e^x+e^{-x}\\right)'
                        }
                      </LaTeX>
                      .
                    </p>
                    <p className="mb-2">Calcul du facteur intégrant :</p>
                    <div className="text-center">
                      <LaTeX>
                        {'\\mu\\left(x\\right)=e^{\\int_{}^{}{1dx}}=e^x'}
                      </LaTeX>
                    </div>
                    <p className="mb-2">Calcul de la solution :</p>
                    <div className="text-center">
                      <LaTeX>
                        {
                          'y\\left(x\\right)=e^{-x}\\left(\\int_{}^{}{e^x\\times\\frac{1}{2}\\left(e^x+e^{-x}\\right)dx}+C\\right)'
                        }
                      </LaTeX>
                      <br />
                      <LaTeX>
                        {
                          '\\Rightarrow y\\left(x\\right)=\\frac{1}{2}e^{-x}\\left(\\frac{1}{2}e^{2x}+x+C\\right)'
                        }
                      </LaTeX>
                      <br />
                      <LaTeX>
                        {
                          '\\Rightarrow y\\left(x\\right)=\\frac{1}{4}e^x+e^{-x}\\left(\\frac{1}{2}x+K\\right)'
                        }
                      </LaTeX>
                    </div>
                  </Example>
                  <p className="text-slate-300 mb-4">
                    Cette méthode est propre aux équations différentielle du
                    premier ordre. Elle est souvent plus rapide que la méthode
                    de la variation de la constante, bien que moins élégante,
                    car elle ne reflète pas le caractère linéaire de l'équation.
                  </p>
                </div>
              </div>
            </section>

            {/* Section 5: Conditions initiales */}
            <section
              id="conditions"
              className="scroll-mt-24 glass-card p-8 mb-8"
            >
              <h2 className="text-2xl font-bold text-slate-50 mb-6">
                5. Conditions initiales
              </h2>

              <div className="space-y-6">
                <div id="conditions-0" className="scroll-mt-24">
                  <h3 className="text-xl font-semibold text-slate-200 mb-4">
                    Condition initiale
                  </h3>
                  <p className="text-slate-300 mb-4">
                    Une équation différentielle décrit un ensemble de fonctions
                    qui évoluent selon la même règle. À chaque point du plan,
                    elle indique comment la valeur doit varier. Comme le système
                    est déterministe, une fois qu’on connaît un point de départ,
                    il n’existe qu’une seule trajectoire possible passant par ce
                    point : il y a unicité de la solution. Cela revient à
                    imposer une condition initiale.
                  </p>
                  <p className="text-slate-300 mb-4">
                    Exemple : l’évolution d’une population. On modélise
                    l’évolution d’une population en fonction de son effectif.
                    Ainsi, même si l’on connaît la règle d’évolution, il faut
                    bien connaître la taille d’une population, pour la connaître{' '}
                    <LaTeX>{'10'}</LaTeX> ans plus tard par exemple : on
                    n’obtient pas le même résultat en partant de{' '}
                    <LaTeX>{'10'}</LaTeX>, de <LaTeX>{'1000'}</LaTeX> ou{' '}
                    <LaTeX>{'1000000'}</LaTeX> d’individus.
                  </p>
                  <p className="text-slate-300 mb-4">
                    Pour les EDL du premier ordre, l’espace vectoriel des
                    solutions est de dimension 1, une seule condition initiale
                    est alors nécessaire pour que la solution soit unique.
                  </p>
                  <Example>
                    <p className="mb-2">
                      De façon simplifié, on décrit la croissance d'une
                      population en fonction du temps comme proportionnelle à
                      l'effectif <LaTeX>{'P\\left(t\\right)'}</LaTeX>.
                      C'est-à-dire que plus l'effectif d'une population est
                      important, plus celle-ci croît rapidement, avec{' '}
                      <LaTeX>{'\\alpha'}</LaTeX> un facteur d'évolution.
                    </p>
                    <div className="text-center">
                      <LaTeX>
                        {
                          '\\frac{dP\\left(t\\right)}{dt}=\\alpha P\\left(t\\right)'
                        }
                      </LaTeX>
                    </div>
                    <p className="mb-2">
                      La taille de la population en fonction du temps est alors
                      donnée par la fonction :{' '}
                      <LaTeX>{'P\\left(t\\right)=P_0e^{\\alpha t}'}</LaTeX>.
                      Avec <LaTeX>{'P_0'}</LaTeX> une constante.
                    </p>
                    <p className="mb-2">
                      Si initialement (à <LaTeX>{'t=0'}</LaTeX>) la population
                      est de <LaTeX>{'10'}</LaTeX> individus, alors{' '}
                      <LaTeX>{'P_0=10'}</LaTeX>. Si en revanche elle est de{' '}
                      <LaTeX>{'1000'}</LaTeX> individus, alors{' '}
                      <LaTeX>{'P_0=1000'}</LaTeX>. On peut aussi imaginer que la
                      population est nulle initialement, on a alors{' '}
                      <LaTeX>{'P_0=0'}</LaTeX>, ce qui donne la fonction nulle.
                    </p>
                  </Example>
                </div>

                <div id="conditions-1" className="scroll-mt-24">
                  <h3 className="text-xl font-semibold text-slate-200 mb-4">
                    Problème de Cauchy
                  </h3>
                  <p className="text-slate-300 mb-4">
                    Un problème de Cauchy n'est rien d'autre qu'une équation
                    différentielle accompagnée de conditions initiales. Il
                    n'existe qu'une seule solution à un problème de Cauchy.
                  </p>
                  <Example>
                    <p className="mb-2">Soit le problème de Cauchy :</p>
                    <div className="text-center">
                      <LaTeX>
                        {
                          'E:\\left\\{\\begin{array}{cl}2y^\\prime -y=x^2-1\\\\y\\left(-2\\right)=1\\end{array}\\right.'
                        }
                      </LaTeX>
                    </div>
                    <p className="mb-2">
                      Les solutions de l'EDL sont les fonctions de la forme :{' '}
                      <LaTeX>
                        {'y\\left(x\\right)=Ke^{\\frac{1}{2}x}-x^2-4x-7'}
                      </LaTeX>
                      .
                    </p>
                    <p className="mb-2">
                      On sait que <LaTeX>{'y\\left(-2\\right)=1'}</LaTeX>.{' '}
                      <LaTeX>{'y\\left(-2\\right)=Ke^{-1}-3'}</LaTeX>.
                    </p>
                    <p className="mb-2">
                      On cherche pour quelle valuer de <LaTeX>{'K'}</LaTeX> on a{' '}
                      <LaTeX>{'Ke^{-1}-3=1'}</LaTeX>. On trouve{' '}
                      <LaTeX>{'K=4e'}</LaTeX>.
                    </p>
                    <p className="mb-2">
                      L'unique solution de <LaTeX>{'E'}</LaTeX> est :
                    </p>
                    <div className="text-center">
                      <LaTeX>
                        {'y\\left(x\\right)=4e^{\\frac{1}{2}x+1}-x^2-4x-7'}
                      </LaTeX>
                    </div>
                  </Example>
                  <p className="text-slate-300 mb-4">
                    Le théorème de Cauchy-Lipschitz garantit qu'un problème de
                    Cauchy admet exactement une solution.
                  </p>
                </div>
              </div>
            </section>

            {/* Section 6: Représentation graphique */}
            <section
              id="représentation"
              className="scroll-mt-24 glass-card p-8 mb-8"
            >
              <h2 className="text-2xl font-bold text-slate-50 mb-6">
                6. Représentation graphique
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
                <div id="représentation-0" className="scroll-mt-24">
                  <h3 className="text-xl font-semibold text-slate-200 mb-4">
                    Champ de vecteurs
                  </h3>
                  <p className="text-slate-300 mb-4">
                    Une fonction classique{' '}
                    <LaTeX>{'y=f\\left(x\\right)'}</LaTeX> peut être représenté
                    par une courbe dans le plan <LaTeX>{'xy'}</LaTeX>. Une
                    équation différentielle décrit les variations d'un ensemble
                    de fonctions solutions : elle donne la direction que suivent
                    ces fonctions. On peut représenter cela par un champ de
                    vecteur.
                  </p>
                  <FormulaBox title="Champ de vecteurs associé à une équation différentielle linéaire du premier ordre :">
                    <LaTeX block>
                      {
                        'X\\left(x,\\space y\\right)=\\left(1,\\space f\\left(x,\\space y\\right)\\right)'
                      }
                    </LaTeX>
                    , avec{' '}
                    <LaTeX>{'f\\left(x,\\space y\\right)=y^\\prime'}</LaTeX>
                  </FormulaBox>
                  <p className="text-slate-300 mb-4">
                    Chaque vecteur indique la direction suivie par la solution
                    en ce point : il traduit la variation de{' '}
                    <LaTeX>{'y'}</LaTeX> lorsque <LaTeX>{'x'}</LaTeX> augmente
                    d’une unité, c’est-à-dire la valeur donnée par la dérivée.
                  </p>
                  <Example title="Champ de vecteurs associé à une équation différentielle du premier ordre">
                    <p className="mb-2">
                      Ce champ de vecteur est obtenu à partir de l'équation
                      différentielle{' '}
                      <LaTeX>
                        {
                          'y^\\prime=\\sin{\\left(y\\right)}\\sin{\\left(x\\right)}-0.1'
                        }
                      </LaTeX>
                      . La fonction ChampVecteurs de GeoGebra ne tracent pas de
                      flèches pour les vecteurs, mais ce qui importe, c'est la
                      direction.
                    </p>
                    <img
                      src="https://res.cloudinary.com/dgsvjcdfk/image/upload/v1756370550/Champ_De_Vecteurs_q7tg0p.png"
                      alt="Champ de vecteurs"
                      className="w-[70%] h-auto object-cover rounded-lg mx-auto"
                    />
                    <p className="text-sm text-slate-400 mt-2 text-center italic">
                      Champ de vecteurs associé à l'équation{' '}
                      <LaTeX>
                        {
                          'y^\\prime=\\sin{\\left(y\\right)}\\sin{\\left(x\\right)}-0.1'
                        }
                      </LaTeX>
                    </p>
                    <p className="mb-2">
                      La courbe bleue représente une solution de cette équation
                      et le point <LaTeX>{'M'}</LaTeX>, un point de cette
                      solution. La droite <LaTeX>{'T'}</LaTeX> portée par le
                      vecteur <LaTeX>{'X'}</LaTeX> est tangent à la courbe au
                      point <LaTeX>{'M'}</LaTeX>.
                    </p>
                    <div className="text-center">
                      <LaTeX>
                        {
                          'X\\left(x,\\space y\\right)=\\left(1,\\space y^\\prime\\right)=\\left(1,\\space \\sin{\\left(y\\right)}\\sin{\\left(x\\right)}-0.1\\right)'
                        }
                      </LaTeX>
                    </div>
                    <p className="mb-2">
                      Le point <LaTeX>{'M'}</LaTeX> a pour coordonnées{' '}
                      <LaTeX>{'\\left(1.94,\\space 2.48\\right)'}</LaTeX> :{' '}
                      <LaTeX>{'X=\\left(1,\\space 0.47\\right)'}</LaTeX>. On
                      sait dans quel direction évolue une particule placée au
                      point <LaTeX>{'M'}</LaTeX> dans ce champ de vecteurs.
                    </p>
                  </Example>
                  <Remark>
                    Dans cette exemple, l'équation différentielle n'est pas
                    linéaire, mais cela n'a pas posé de problème. Pour
                    représenter le champ de vecteur associé, il n'y a pas besoin
                    de résoudre l'équation, seulement de pouvoir exprimer{' '}
                    <LaTeX>{'y^\\prime'}</LaTeX> en fonction de{' '}
                    <LaTeX>{'x'}</LaTeX> et <LaTeX>{'y'}</LaTeX>.
                  </Remark>
                </div>

                <div id="représentation-1" className="scroll-mt-24">
                  <h3 className="text-xl font-semibold text-slate-200 mb-4">
                    Trajectoires
                  </h3>
                  <p className="text-slate-300 mb-4">
                    Une solution de l'équation différentielle représente une
                    trajectoire. Pour le comprendre, on peu assimiler le champ
                    de vecteurs à un bassin d'eau dont les courants sont
                    représentés par les vecteurs. On place maintenant une
                    particule dans ce champ, un bâton jeté à l'eau par exemple.
                    À chaque instant, la particule est soumise aux courants du
                    bassin. Le chemin tracé par la particule au cours de son
                    mouvement est une solution de l'équation différentielle.
                  </p>
                  <p className="text-slate-300 mb-4">
                    Cette trajectoire représente une solution, car en
                    choisissant une position de départ pour la particule, on
                    fixe des conditions initiales : un point appartenant à la
                    trajectoire. Ainsi, en choisissant plusieurs conditions
                    initiales, il est possible de visualiser différents
                    scénarios possibles d'évolutions.
                  </p>
                  <Example title="Trajectoires dans un champ de vecteurs associé à une équation différentielle du premier ordre">
                    <p className="mb-2">
                      Ce champ de vecteur est obtenu à partir de l'équation
                      différentielle{' '}
                      <LaTeX>
                        {
                          'y^\\prime=\\sin{\\left(y\\right)}\\sin{\\left(x\\right)}-0.1'
                        }
                      </LaTeX>
                      .
                    </p>
                    <img
                      src="https://res.cloudinary.com/dgsvjcdfk/image/upload/v1756373740/Trajectoires_euc6og.png"
                      alt="Trajectoires"
                      className="w-[70%] h-auto object-cover rounded-lg mx-auto"
                    />
                    <p className="text-sm text-slate-400 mt-2 text-center italic">
                      Trajectoires possibles dans le champ de vecteurs associé à
                      l'équation{' '}
                      <LaTeX>
                        {
                          'y^\\prime=\\sin{\\left(y\\right)}\\sin{\\left(x\\right)}-0.1'
                        }
                      </LaTeX>
                    </p>
                    <p className="mb-2">
                      Ces courbes sont obtenues en faisant varier les
                      coordonnées du point <LaTeX>{'A'}</LaTeX>. Sa coordonnée
                      sur l'axe <LaTeX>{'y'}</LaTeX> varie entre{' '}
                      <LaTeX>{'0'}</LaTeX> et <LaTeX>{'5'}</LaTeX> par pas de{' '}
                      <LaTeX>{'0.5'}</LaTeX>. Le point <LaTeX>{'A'}</LaTeX>{' '}
                      représente une condition initiale.
                    </p>
                    <p className="mb-2">
                      On remarque par exemple que certaines trajectoires restes
                      proches les unes des autres, alors que d'autres
                      s'éloignent. C'est notamment le cas à l'abscisse{' '}
                      <LaTeX>{'3'}</LaTeX>. Il y a plusieur façon de
                      l'interpréter en fonction du système que modélise cette
                      équation différentielle.
                    </p>
                    <p className="mb-2">
                      En gardant l'exemple du bassin d'eau, cela peut traduire
                      la présence d'un obstacle, d'un changement de relief, le
                      passage d'un bateau, ...
                    </p>
                  </Example>
                  <p className="text-slate-300 mb-4">
                    Cette façon de représenter les équations différentielles
                    permet sans même les résoudre la représentation graphique
                    des solutions. Ainsi, il est possible de choisir
                    convenablement des paramètres, de prévoir une évolution en
                    fonction des conditions initiales et de repérer des
                    caractéristiques ou des points particuliers, comme des
                    oscillations, des attracteurs ou des convergences.
                  </p>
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
                  Les équations différentielles linéaires du premier ordre
                  constituent la première étape dans l’étude des équations
                  différentielles. Elles montrent déjà l’idée fondamentale : une
                  équation différentielle ne donne pas directement une fonction,
                  mais une règle d’évolution.
                </p>
                <p className="text-slate-300 leading-relaxed mb-4">
                  Nous avons vu que leur résolution repose toujours sur la même
                  structure reflétant la nature des applications linéaires :
                  <ul>
                    <li style={{ textIndent: '2em' }}>
                      • Une solution homogène, décrivant le comportement naturel
                      du système.
                    </li>
                    <li style={{ textIndent: '2em' }}>
                      • Une solution particulière, traduisant l’influence d’un
                      terme extérieur.
                    </li>
                  </ul>
                </p>
                <p className="text-slate-300 leading-relaxed mb-4">
                  Il est important de retenir qu'une équation différentielle
                  définit un champ de direction et chaque solution est une
                  trajectoire qui suit ces directions. Cette vision relie le
                  calcul différentiel à la dynamique des phénomènes réels :
                  refroidissement, croissance, circuits électriques, ...
                </p>
                <p className="text-slate-300 leading-relaxed mb-4">
                  Ces outils sont essentiels pour aborder les équations
                  différentielles d’ordres supérieurs, où apparaissent de
                  nouveaux comportements comme les oscillations, l’amortissement
                  ou la résonance.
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
