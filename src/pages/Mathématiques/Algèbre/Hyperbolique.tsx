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
  Remark,
  FormulaBox,
  Details,
  ExerciseHelper,
} from '../../../components/CourseSection';

const EquaDiffOrdre1Exercices1: React.FC = () => {
  const [activeSection, setActiveSection] = useState<string>('');

  const sections = [
    {
      id: 'exercice1',
      title:
        '* Exercice 1 : À coefficients constants avec second membre simple',
    },
    {
      id: 'exercice2',
      title: '** Exercice 2 : À coefficients constants',
    },
    {
      id: 'exercice3',
      title: '* Exercice 3 : Méthode de la variation de la constante',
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
              Exercice guidé : Construction des nombres hyperboliques
            </h1>
            <p className="text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed"></p>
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
              <div className="space-y-6">
                <div id="introduction-0">
                  <h3 className="text-xl font-semibold text-slate-200 mb-4">
                    Pourquoi étendre les nombres réels ?
                  </h3>
                  <p className="text-slate-300 leading-relaxed mb-4">
                    Les nombres réels forment un corps riche, dans lequel on
                    peut effectuer les opérations de bases et résoudre des
                    équations. Cependant, certaines équations algébriques n'y
                    admettent pas de solution. C'est le cas de :
                  </p>
                  <p className="text-slate-300 mb-4 text-center">
                    <LaTeX>{'x^2+1=0'}</LaTeX>
                  </p>
                  <p className="text-slate-300 leading-relaxed mb-4">
                    Cela a conduit à la construction des nombres complexes.
                  </p>
                  <p className="text-slate-300 leading-relaxed mb-4">
                    Dans cette construction, on introduit une unité imaginaire{' '}
                    <LaTeX>{'i'}</LaTeX> vérifiant <LaTeX>{'i^2=-1'}</LaTeX>.
                    Mais cette relation n'est pas la seule possible. On peut se
                    demander ce qu'il se passe lorsque l'on impose une relation
                    différente. Par exemple :
                  </p>
                  <p className="text-slate-300 mb-4 text-center">
                    <LaTeX>{'h^2=1'}</LaTeX>,{' '}
                    <LaTeX>{'h\\notin\\left\\{-1,1\\right\\}'}</LaTeX>
                  </p>
                  <p className="text-slate-300 leading-relaxed mb-4">
                    À partir de cette nouvelle relation, nous ne construirons
                    pas un ensemble équivalent aux nombres complexes, mais
                    voyons si nous pouvons lui trouver quelques propriétés
                    intéressantes.
                  </p>
                </div>
              </div>
            </section>

            {/* Section 1: Partie 1 */}
            <section
              id="structure"
              className="scroll-mt-24 glass-card p-8 mb-8"
            >
              <h2 className="text-2xl font-bold text-slate-50 mb-6">
                I) Construction d'une structure algébrique sur{' '}
                <LaTeX>{'\\mathbb{R}^2'}</LaTeX>
              </h2>

              <div className="space-y-6">
                <div>
                  <p className="text-slate-300 leading-relaxed mb-4">
                    Plutôt que d’introduire directement un nouvel objet{' '}
                    <LaTeX>{'h'}</LaTeX>, nous allons adopter une approche plus
                    rigoureuse et purement algébrique : construire une nouvelle
                    structure algébrique à partir de l’ensemble{' '}
                    <LaTeX>{'\\mathbb{R}^2'}</LaTeX>, en le munissant des lois
                    de composition adaptées.
                  </p>
                  <p className="text-slate-300 leading-relaxed mb-4">
                    On considère l'ensemble :
                  </p>
                  <p className="text-slate-300 mb-4 text-center">
                    <LaTeX>
                      {
                        '\\mathbb{R}^2=\\left\\{\\left(a,b\\right)\\space |\\space a,b\\in\\mathbb{R}\\right\\}'
                      }
                    </LaTeX>
                  </p>
                  <p className="text-slate-300 leading-relaxed mb-4">
                    On munit <LaTeX>{'\\mathbb{R}^2'}</LaTeX> de deux lois
                    notées <LaTeX>{'\\ast'}</LaTeX> et <LaTeX>{'\\circ'}</LaTeX>{' '}
                    :
                    <ul>
                      <li style={{ textIndent: '2em' }}>
                        • La loi additive <LaTeX>{'\\ast'}</LaTeX> :{' '}
                        <LaTeX>
                          {
                            '\\forall\\left(a,b\\right),\\left(c,d\\right)\\in\\mathbb{R}^2,\\space\\left(a,b\\right)\\ast\\left(c,d\\right)=\\left(a+c,b+d\\right)'
                          }
                        </LaTeX>
                      </li>
                      <li style={{ textIndent: '2em' }}>
                        • La loi multiplicative <LaTeX>{'\\circ'}</LaTeX> :{' '}
                        <LaTeX>
                          {
                            '\\forall\\left(a,b\\right),\\left(c,d\\right)\\in\\mathbb{R}^2,\\space\\left(a,b\\right)\\circ\\left(c,d\\right)=\\left(ac+bd,ad+bc\\right)'
                          }
                        </LaTeX>
                      </li>
                    </ul>
                  </p>
                  <h3 className="text-xl font-semibold text-slate-200 mb-4">
                    1) Loi additive :
                  </h3>
                  <p className="text-slate-300 leading-relaxed mb-4">
                    <ul>
                      <li style={{ textIndent: '2em' }}>
                        • a) Montrer que la loi <LaTeX>{'\\ast'}</LaTeX> est une
                        loi de composition interne sur{' '}
                        <LaTeX>{'\\mathbb{R}^2'}</LaTeX>.
                      </li>
                      <li style={{ textIndent: '2em' }}>
                        • b) Montrer que la loi <LaTeX>{'\\ast'}</LaTeX> est
                        associative et commutative.
                      </li>
                      <li style={{ textIndent: '2em' }}>
                        • c) Montrer que la loi <LaTeX>{'\\ast'}</LaTeX> possède
                        un élément neutre, que l'on précisera.
                      </li>
                      <li style={{ textIndent: '2em' }}>
                        • d) Montrer que tout élément{' '}
                        <LaTeX>{'\\left(a,b\\right)\\in\\mathbb{R}^2'}</LaTeX>{' '}
                        admet un inverse pour la loi <LaTeX>{'\\ast'}</LaTeX>,
                        que l'on précisera.
                      </li>
                      <li style={{ textIndent: '2em' }}>
                        • e) Conclure sur la nature algébrique de la structure{' '}
                        <LaTeX>{'\\left(\\mathbb{R}^2,\\ast\\right)'}</LaTeX>.
                      </li>
                    </ul>
                  </p>
                  <h3 className="text-xl font-semibold text-slate-200 mb-4">
                    2) Loi multiplicative :
                  </h3>
                  <p className="text-slate-300 leading-relaxed mb-4">
                    <ul>
                      <li style={{ textIndent: '2em' }}>
                        • a) Montrer que la loi <LaTeX>{'\\circ'}</LaTeX> est
                        une loi de composition interne sur{' '}
                        <LaTeX>{'\\mathbb{R}^2'}</LaTeX>.
                      </li>
                      <li style={{ textIndent: '2em' }}>
                        • b) Montrer que la loi <LaTeX>{'\\circ'}</LaTeX> est
                        associative et commutative.
                      </li>
                      <li style={{ textIndent: '2em' }}>
                        • c) Montrer que la loi <LaTeX>{'\\circ'}</LaTeX>{' '}
                        possède un élément neutre, que l'on précisera.
                      </li>
                    </ul>
                  </p>
                  <h3 className="text-xl font-semibold text-slate-200 mb-4">
                    3) Compatibilité des lois :
                  </h3>
                  <p className="text-slate-300 leading-relaxed mb-4">
                    <ul>
                      <li style={{ textIndent: '2em' }}>
                        • a) Montrer que la loi <LaTeX>{'\\circ'}</LaTeX> est
                        distributive à gauche et à droite sur la loi{' '}
                        <LaTeX>{'\\ast'}</LaTeX>.
                      </li>
                      <li style={{ textIndent: '2em' }}>
                        • b) Conclure sur la nature algébrique de la structure{' '}
                        <LaTeX>
                          {'\\left(\\mathbb{R}^2,\\ast,\\circ\\right)'}
                        </LaTeX>
                        .
                      </li>
                    </ul>
                  </p>
                  <h3 className="text-xl font-semibold text-slate-200 mb-4">
                    4) Premières interprétations :
                  </h3>
                  <p className="text-slate-300 leading-relaxed mb-4">
                    On a montré que les lois <LaTeX>{'\\ast'}</LaTeX> et{' '}
                    <LaTeX>{'\\circ'}</LaTeX> se comportent respectivement comme
                    l'addition et la multiplication.
                  </p>
                  <p className="text-slate-300 leading-relaxed mb-4">
                    On pose :
                  </p>
                  <p className="text-slate-300 mb-4 text-center">
                    <LaTeX>{'h=\\left(0,1\\right)'}</LaTeX>
                  </p>
                  <p className="text-slate-300 leading-relaxed mb-4">
                    <ul>
                      <li style={{ textIndent: '2em' }}>
                        • a) Calculer <LaTeX>{'h\\circ h'}</LaTeX>. En déduire
                        une relation algébrique vérifiée par{' '}
                        <LaTeX>{'h'}</LaTeX>.
                      </li>
                      <li style={{ textIndent: '2em' }}>
                        • b) Montrer que tout élément{' '}
                        <LaTeX>{'\\left(a,b\\right)\\in\\mathbb{R}^2'}</LaTeX>{' '}
                        peut s'écrir sous la forme :{' '}
                        <p className="text-center">
                          <LaTeX>
                            {
                              '\\left(a,b\\right)=a\\left(1,0\\right)+b\\left(0,1\\right)=a+bh'
                            }
                          </LaTeX>
                          ,
                        </p>{' '}
                        où l’addition et la multiplication sont celles définies
                        précédemment.
                      </li>
                    </ul>
                  </p>
                  <p className="text-slate-300 leading-relaxed mb-4">
                    La structure construite sur <LaTeX>{'\\mathbb{R}^2'}</LaTeX>{' '}
                    peut être interprétée comme un ensemble de nombres de la
                    forme <LaTeX>{'a+hb'}</LaTeX>, avec <LaTeX>{'h^2=1'}</LaTeX>{' '}
                    et <LaTeX>{'h\\notin\\left\\{-1,1\\right\\}'}</LaTeX>.
                  </p>
                  <p className="text-slate-300 leading-relaxed mb-4">
                    On appel cet ensemble, l'ensemble des nombres hyperboliques
                    de dimension <LaTeX>{'2'}</LaTeX>, noté :
                  </p>
                  <p className="text-slate-300 mb-4 text-center">
                    <LaTeX>
                      {
                        '\\mathbb{H}_2=\\left\\{a+hb,\\space a,b\\in\\mathbb{R}\\space |\\space h^2=1,\\space h\\neq\\pm 1\\right\\}'
                      }
                    </LaTeX>
                  </p>
                  <p className="text-slate-300 leading-relaxed mb-4">
                    À ne pas confondre avec <LaTeX>{'\\mathbb{H}'}</LaTeX>{' '}
                    l'ensemble des quaternions.
                  </p>
                  <ExerciseHelper
                    title="Aide"
                    hint={
                      <p>
                        <ul className="space-y-4">
                          <li style={{ textIndent: '2em' }}>
                            • f) Attention à l'exposant du second membre.
                          </li>
                          <li style={{ textIndent: '2em' }}>
                            • g) Utiliser le principe de superposition.
                          </li>
                        </ul>
                      </p>
                    }
                    solution={
                      <p>
                        <ul className="space-y-4">
                          <li style={{ textIndent: '2em' }}>
                            • a) Solution homogène :{' '}
                            <LaTeX>{'y_h\\left(x\\right)=Ke^{-3x}'}</LaTeX>.
                            <br />
                            Solution particulière de la forme d'un polynôme de
                            degré <LaTeX>{'0'}</LaTeX> (constante) :{' '}
                            <LaTeX>{'y_p\\left(x\\right)=2'}</LaTeX>.
                            <br />
                            <LaTeX>
                              {'\\Rightarrow y\\left(x\\right)=Ke^{-3x}+2'}
                            </LaTeX>
                          </li>
                          <li style={{ textIndent: '2em' }}>
                            • b) Solution homogène :{' '}
                            <LaTeX>{'y_h\\left(x\\right)=Ke^{2x}'}</LaTeX>.
                            <br />
                            Solution particulière de la forme d'une
                            exponentielle :{' '}
                            <LaTeX>{'y_p\\left(x\\right)=-e^x'}</LaTeX>.
                            <br />
                            <LaTeX>
                              {'\\Rightarrow y\\left(x\\right)=Ke^{2x}-e^x'}
                            </LaTeX>
                          </li>
                          <li style={{ textIndent: '2em' }}>
                            • c) Solution homogène :{' '}
                            <LaTeX>{'y_h\\left(x\\right)=Ke^{4x}'}</LaTeX>.
                            <br />
                            Solution particulière de la forme d'une fonction
                            trigonométrique :{' '}
                            <LaTeX>
                              {
                                'y_p\\left(x\\right)=\\frac{4}{17}\\cos{\\left(x\\right)}-\\frac{1}{17}\\sin{\\left(x\\right)}'
                              }
                            </LaTeX>
                            .
                            <br />
                            <LaTeX>
                              {
                                '\\Rightarrow y\\left(x\\right)=Ke^{4x}+\\frac{4}{17}\\cos{\\left(x\\right)}-\\frac{1}{17}\\sin{\\left(x\\right)}'
                              }
                            </LaTeX>
                          </li>
                          <li style={{ textIndent: '2em' }}>
                            • d) Solution homogène :{' '}
                            <LaTeX>{'y_h\\left(x\\right)=Ke^{21x}'}</LaTeX>.
                            <br />
                            Solution particulière de la forme d'une fonction
                            trigonométrique :{' '}
                            <LaTeX>
                              {
                                'y_p\\left(x\\right)=-\\frac{1}{50}\\cos{\\left(3x\\right)}-\\frac{7}{50}\\sin{\\left(3x\\right)}'
                              }
                            </LaTeX>
                            .
                            <br />
                            <LaTeX>
                              {
                                '\\Rightarrow y\\left(x\\right)=Ke^{21x}-\\frac{1}{50}\\cos{\\left(3x\\right)}-\\frac{7}{50}\\sin{\\left(3x\\right)}'
                              }
                            </LaTeX>
                          </li>
                          <li style={{ textIndent: '2em' }}>
                            • e) Solution homogène :{' '}
                            <LaTeX>
                              {'y_h\\left(x\\right)=Ke^{\\frac{5}{2}x}'}
                            </LaTeX>
                            .
                            <br />
                            Solution particulière de la forme d'un polynôme de
                            degré <LaTeX>{'2'}</LaTeX> :{' '}
                            <LaTeX>{'P\\left(x\\right)=ax^2+bx+c'}</LaTeX>.
                            <br />
                            <LaTeX>{'P\\left(x\\right)'}</LaTeX> est solution,
                            ssi{' '}
                            <LaTeX>
                              {
                                '2P^\\prime \\left(x\\right)-5P\\left(x\\right)=2x^2-3x-6 \\Rightarrow -5ax^2+\\left(4a-5b\\right)x+2b-5c=2x^2-3x-6'
                              }
                            </LaTeX>
                            .<br />
                            Par identification, on trouve :{' '}
                            <LaTeX>{'a=-\\frac{2}{5}'}</LaTeX>,{' '}
                            <LaTeX>{'b=\\frac{7}{25}'}</LaTeX> et{' '}
                            <LaTeX>{'c=\\frac{164}{125}'}</LaTeX>.
                            <br />
                            <LaTeX>
                              {
                                '\\Rightarrow y\\left(x\\right)=Ke^{\\frac{5}{2}x}-\\frac{2}{5}x^2+\\frac{7}{25}x+\\frac{164}{125}'
                              }
                            </LaTeX>
                          </li>
                          <li style={{ textIndent: '2em' }}>
                            • f) Solution homogène :{' '}
                            <LaTeX>{'y_h\\left(x\\right)=Ke^{2x}'}</LaTeX>.
                            <br />
                            La solution particulière est de la forme d'une
                            exponentielle. Cependant, on remarque que le second
                            membre est solution de l'équation homogène. On a
                            donc :{' '}
                            <LaTeX>{'y_p\\left(x\\right)=Cxe^{2x}'}</LaTeX>.
                            <br />
                            On trouve <LaTeX>{'C=1'}</LaTeX>.
                            <br />
                            <LaTeX>
                              {'\\Rightarrow y\\left(x\\right)=Ke^{2x}+xe^{2x}'}
                            </LaTeX>
                          </li>
                          <li style={{ textIndent: '2em' }}>
                            • g) Solution homogène :{' '}
                            <LaTeX>{'y_h\\left(x\\right)=Ke^{-x}'}</LaTeX>.
                            <br />
                            Le second membre est de la forme de la somme d'une
                            exponentielle et d'un polynôme de degré{' '}
                            <LaTeX>{'2'}</LaTeX>. D'après le principe de
                            superposition, une solution particulière peut être
                            obtenue par la somme des solutions particulières
                            partielles. On résout séparément.
                            <br />
                            <LaTeX>
                              {
                                'E_1:6\\left(y^\\prime+y\\right)=-e^{\\frac{1}{3}x}'
                              }
                            </LaTeX>
                            . Une solution particulière est :{' '}
                            <LaTeX>
                              {
                                '{y_p}_1\\left(x\\right)=-\\frac{1}{8}e^{\\frac{1}{3}x}'
                              }
                            </LaTeX>
                            .<br />
                            <LaTeX>
                              {'E_2:6\\left(y^\\prime+y\\right)=x^2+1'}
                            </LaTeX>
                            . Une solution particulière est :{' '}
                            <LaTeX>
                              {
                                '{y_p}_2\\left(x\\right)=\\frac{1}{6}x^2-\\frac{1}{3}x+\\frac{1}{2}'
                              }
                            </LaTeX>
                            .<br />
                            <br />
                            <LaTeX>
                              {
                                '\\Rightarrow y\\left(x\\right)=Ke^{-x}-\\frac{1}{8}e^{\\frac{1}{3}x}+\\frac{1}{6}x^2-\\frac{1}{3}x+\\frac{1}{2}'
                              }
                            </LaTeX>
                          </li>
                          <li style={{ textIndent: '2em' }}>
                            • h) Solution homogène :{' '}
                            <LaTeX>{'y_h\\left(x\\right)=Ke^{-x}'}</LaTeX>.
                            <br />
                            On remarque que :{' '}
                            <LaTeX>
                              {
                                '\\sin{\\left(2x+\\frac{\\pi}{2}\\right)}=\\cos{\\left(2x\\right)}'
                              }
                            </LaTeX>
                            .<br />
                            La solution particulière est de la forme d'une
                            fonction trigonométrique :{' '}
                            <LaTeX>
                              {
                                'y_p\\left(x\\right)=\\frac{1}{5}\\cos{\\left(2x\\right)}-\\frac{3}{5}\\sin{\\left(2x\\right)}'
                              }
                            </LaTeX>
                            <br />
                            <LaTeX>
                              {
                                '\\Rightarrow y\\left(x\\right)=Ke^{-x}+\\frac{1}{5}\\cos{\\left(2x\\right)}-\\frac{3}{5}\\sin{\\left(2x\\right)}'
                              }
                            </LaTeX>
                          </li>
                        </ul>
                      </p>
                    }
                  />
                </div>
              </div>
            </section>

            {/* Section 2: Partie 2 */}
            <section
              id="structure"
              className="scroll-mt-24 glass-card p-8 mb-8"
            >
              <h2 className="text-2xl font-bold text-slate-50 mb-6">
                II) Conjugué, norme et inversibilité
              </h2>

              <div className="space-y-6">
                <div>
                  <p className="text-slate-300 leading-relaxed mb-4">
                    Soit <LaTeX>{'\\kappa\\in\\mathbb{H}_2'}</LaTeX>, tel que :{' '}
                    <LaTeX>{'\\kappa =a+hb'}</LaTeX>.
                  </p>
                  <p className="text-slate-300 leading-relaxed mb-4">
                    On définit :
                    <ul>
                      <li style={{ textIndent: '2em' }}>
                        • La partie réelle de <LaTeX>{'\\kappa'}</LaTeX> :{' '}
                        <LaTeX>{'Re\\left(\\kappa\\right)=a'}</LaTeX>.
                      </li>
                      <li style={{ textIndent: '2em' }}>
                        • La partie hyperbolique de <LaTeX>{'\\kappa'}</LaTeX> :{' '}
                        <LaTeX>{'Hy\\left(\\kappa\\right)=b'}</LaTeX>.
                      </li>
                    </ul>
                  </p>
                  <h3 className="text-xl font-semibold text-slate-200 mb-4">
                    1) Conjugué hyperbolique :
                  </h3>
                  <p className="text-slate-300 leading-relaxed mb-4">
                    On définit l'application :
                  </p>
                  <p className="text-slate-300 mb-4 text-center">
                    <LaTeX>
                      {
                        '\\overline{{}^{\\ \\ \\ }}:\\begin{matrix}\\mathbb{R}^2\\longrightarrow\\mathbb{R}^2\\\\\\overline{\\left(a,b\\right)}=\\left(a,-b\\right)\\end{matrix}'
                      }
                    </LaTeX>
                  </p>
                  <p className="text-slate-300 leading-relaxed mb-4">
                    On définit appelle alors{' '}
                    <LaTeX>{'\\overline{\\kappa}'}</LaTeX>, le conjugué de{' '}
                    <LaTeX>{'\\kappa'}</LaTeX>.
                  </p>
                  <p className="text-slate-300 leading-relaxed mb-4">
                    <ul>
                      <li style={{ textIndent: '2em' }}>
                        • a) Montrer que pour tout{' '}
                        <LaTeX>{'\\kappa\\in\\mathbb{H}_2'}</LaTeX>,{' '}
                        <LaTeX>
                          {'\\overline{\\overline{\\kappa}}=\\kappa'}
                        </LaTeX>
                        .
                      </li>
                      <li style={{ textIndent: '2em' }}>
                        • b) Montrer que pour tout{' '}
                        <LaTeX>{'\\kappa_1\\kappa_2\\in\\mathbb{H}_2'}</LaTeX>,{' '}
                        <LaTeX>
                          {
                            '\\overline{\\kappa_1\\ast\\kappa_2}=\\overline{\\kappa_1}\\ast\\overline{\\kappa_2}'
                          }
                        </LaTeX>
                        .
                      </li>
                      <li style={{ textIndent: '2em' }}>
                        • c) Montrer que pour tout{' '}
                        <LaTeX>{'\\kappa_1\\kappa_2\\in\\mathbb{H}_2'}</LaTeX>,{' '}
                        <LaTeX>
                          {
                            '\\overline{\\kappa_1\\circ\\kappa_2}=\\overline{\\kappa_1}\\circ\\overline{\\kappa_2}'
                          }
                        </LaTeX>
                        .
                      </li>
                      <li style={{ textIndent: '2em' }}>
                        • d) En déduire que l'application{' '}
                        <LaTeX>
                          {'\\kappa\\longrightarrow\\overline{\\kappa}'}
                        </LaTeX>{' '}
                        est un automorphisme de l'anneau{' '}
                        <LaTeX>
                          {'\\left(\\mathbb{R}^2,\\ast,\\circ\\right)'}
                        </LaTeX>
                        .
                      </li>
                    </ul>
                  </p>
                  <h3 className="text-xl font-semibold text-slate-200 mb-4">
                    2) Norme hyperbolique :
                  </h3>
                  <p className="text-slate-300 leading-relaxed mb-4">
                    <ul>
                      <li style={{ textIndent: '2em' }}>
                        • a) Montrer que la loi <LaTeX>{'\\circ'}</LaTeX> est
                        une loi de composition interne sur{' '}
                        <LaTeX>{'\\mathbb{R}^2'}</LaTeX>.
                      </li>
                      <li style={{ textIndent: '2em' }}>
                        • b) Montrer que la loi <LaTeX>{'\\circ'}</LaTeX> est
                        associative et commutative.
                      </li>
                      <li style={{ textIndent: '2em' }}>
                        • c) Montrer que la loi <LaTeX>{'\\circ'}</LaTeX>{' '}
                        possède un élément neutre, que l'on précisera.
                      </li>
                    </ul>
                  </p>
                  <h3 className="text-xl font-semibold text-slate-200 mb-4">
                    3) Compatibilité des lois :
                  </h3>
                  <p className="text-slate-300 leading-relaxed mb-4">
                    <ul>
                      <li style={{ textIndent: '2em' }}>
                        • a) Montrer que la loi <LaTeX>{'\\circ'}</LaTeX> est
                        distributive à gauche et à droite sur la loi{' '}
                        <LaTeX>{'\\ast'}</LaTeX>.
                      </li>
                      <li style={{ textIndent: '2em' }}>
                        • b) Conclure sur la nature algébrique de la structure{' '}
                        <LaTeX>
                          {'\\left(\\mathbb{R}^2,\\ast,\\circ\\right)'}
                        </LaTeX>
                        .
                      </li>
                    </ul>
                  </p>
                  <h3 className="text-xl font-semibold text-slate-200 mb-4">
                    4) Premières interprétations :
                  </h3>
                  <p className="text-slate-300 leading-relaxed mb-4">
                    On a montré que les lois <LaTeX>{'\\ast'}</LaTeX> et{' '}
                    <LaTeX>{'\\circ'}</LaTeX> se comportent respectivement comme
                    l'addition et la multiplication.
                  </p>
                  <p className="text-slate-300 leading-relaxed mb-4">
                    On pose :
                  </p>
                  <p className="text-slate-300 mb-4 text-center">
                    <LaTeX>{'h=\\left(0,1\\right)'}</LaTeX>
                  </p>
                  <p className="text-slate-300 leading-relaxed mb-4">
                    <ul>
                      <li style={{ textIndent: '2em' }}>
                        • a) Calculer <LaTeX>{'h\\circ h'}</LaTeX>. En déduire
                        une relation algébrique vérifiée par{' '}
                        <LaTeX>{'h'}</LaTeX>.
                      </li>
                      <li style={{ textIndent: '2em' }}>
                        • b) Montrer que tout élément{' '}
                        <LaTeX>{'\\left(a,b\\right)\\in\\mathbb{R}^2'}</LaTeX>{' '}
                        peut s'écrir sous la forme :{' '}
                        <p className="text-center">
                          <LaTeX>
                            {
                              '\\left(a,b\\right)=a\\left(1,0\\right)+b\\left(0,1\\right)=a+bh'
                            }
                          </LaTeX>
                          ,
                        </p>{' '}
                        où l’addition et la multiplication sont celles définies
                        précédemment.
                      </li>
                    </ul>
                  </p>
                  <p className="text-slate-300 leading-relaxed mb-4">
                    La structure construite sur <LaTeX>{'\\mathbb{R}^2'}</LaTeX>{' '}
                    peut être interprétée comme un ensemble de nombres de la
                    forme <LaTeX>{'a+hb'}</LaTeX>, avec <LaTeX>{'h^2=1'}</LaTeX>{' '}
                    et <LaTeX>{'h\\notin\\left\\{-1,1\\right\\}'}</LaTeX>.
                  </p>
                  <p className="text-slate-300 leading-relaxed mb-4">
                    On appel cet ensemble, l'ensemble des nombres hyperboliques
                    de dimension <LaTeX>{'2'}</LaTeX>, noté :
                  </p>
                  <p className="text-slate-300 mb-4 text-center">
                    <LaTeX>
                      {
                        '\\mathbb{H}_2=\\left\\{a+hb,\\space a,b\\in\\mathbb{R}\\space |\\space h^2=1,\\space h\\neq\\pm 1\\right\\}'
                      }
                    </LaTeX>
                  </p>
                  <p className="text-slate-300 leading-relaxed mb-4">
                    À ne pas confondre avec <LaTeX>{'\\mathbb{H}'}</LaTeX>{' '}
                    l'ensemble des quaternions.
                  </p>
                  <ExerciseHelper
                    title="Aide"
                    hint={
                      <p>
                        <ul className="space-y-4">
                          <li style={{ textIndent: '2em' }}>
                            • f) Attention à l'exposant du second membre.
                          </li>
                          <li style={{ textIndent: '2em' }}>
                            • g) Utiliser le principe de superposition.
                          </li>
                        </ul>
                      </p>
                    }
                    solution={
                      <p>
                        <ul className="space-y-4">
                          <li style={{ textIndent: '2em' }}>
                            • a) Solution homogène :{' '}
                            <LaTeX>{'y_h\\left(x\\right)=Ke^{-3x}'}</LaTeX>.
                            <br />
                            Solution particulière de la forme d'un polynôme de
                            degré <LaTeX>{'0'}</LaTeX> (constante) :{' '}
                            <LaTeX>{'y_p\\left(x\\right)=2'}</LaTeX>.
                            <br />
                            <LaTeX>
                              {'\\Rightarrow y\\left(x\\right)=Ke^{-3x}+2'}
                            </LaTeX>
                          </li>
                          <li style={{ textIndent: '2em' }}>
                            • b) Solution homogène :{' '}
                            <LaTeX>{'y_h\\left(x\\right)=Ke^{2x}'}</LaTeX>.
                            <br />
                            Solution particulière de la forme d'une
                            exponentielle :{' '}
                            <LaTeX>{'y_p\\left(x\\right)=-e^x'}</LaTeX>.
                            <br />
                            <LaTeX>
                              {'\\Rightarrow y\\left(x\\right)=Ke^{2x}-e^x'}
                            </LaTeX>
                          </li>
                          <li style={{ textIndent: '2em' }}>
                            • c) Solution homogène :{' '}
                            <LaTeX>{'y_h\\left(x\\right)=Ke^{4x}'}</LaTeX>.
                            <br />
                            Solution particulière de la forme d'une fonction
                            trigonométrique :{' '}
                            <LaTeX>
                              {
                                'y_p\\left(x\\right)=\\frac{4}{17}\\cos{\\left(x\\right)}-\\frac{1}{17}\\sin{\\left(x\\right)}'
                              }
                            </LaTeX>
                            .
                            <br />
                            <LaTeX>
                              {
                                '\\Rightarrow y\\left(x\\right)=Ke^{4x}+\\frac{4}{17}\\cos{\\left(x\\right)}-\\frac{1}{17}\\sin{\\left(x\\right)}'
                              }
                            </LaTeX>
                          </li>
                          <li style={{ textIndent: '2em' }}>
                            • d) Solution homogène :{' '}
                            <LaTeX>{'y_h\\left(x\\right)=Ke^{21x}'}</LaTeX>.
                            <br />
                            Solution particulière de la forme d'une fonction
                            trigonométrique :{' '}
                            <LaTeX>
                              {
                                'y_p\\left(x\\right)=-\\frac{1}{50}\\cos{\\left(3x\\right)}-\\frac{7}{50}\\sin{\\left(3x\\right)}'
                              }
                            </LaTeX>
                            .
                            <br />
                            <LaTeX>
                              {
                                '\\Rightarrow y\\left(x\\right)=Ke^{21x}-\\frac{1}{50}\\cos{\\left(3x\\right)}-\\frac{7}{50}\\sin{\\left(3x\\right)}'
                              }
                            </LaTeX>
                          </li>
                          <li style={{ textIndent: '2em' }}>
                            • e) Solution homogène :{' '}
                            <LaTeX>
                              {'y_h\\left(x\\right)=Ke^{\\frac{5}{2}x}'}
                            </LaTeX>
                            .
                            <br />
                            Solution particulière de la forme d'un polynôme de
                            degré <LaTeX>{'2'}</LaTeX> :{' '}
                            <LaTeX>{'P\\left(x\\right)=ax^2+bx+c'}</LaTeX>.
                            <br />
                            <LaTeX>{'P\\left(x\\right)'}</LaTeX> est solution,
                            ssi{' '}
                            <LaTeX>
                              {
                                '2P^\\prime \\left(x\\right)-5P\\left(x\\right)=2x^2-3x-6 \\Rightarrow -5ax^2+\\left(4a-5b\\right)x+2b-5c=2x^2-3x-6'
                              }
                            </LaTeX>
                            .<br />
                            Par identification, on trouve :{' '}
                            <LaTeX>{'a=-\\frac{2}{5}'}</LaTeX>,{' '}
                            <LaTeX>{'b=\\frac{7}{25}'}</LaTeX> et{' '}
                            <LaTeX>{'c=\\frac{164}{125}'}</LaTeX>.
                            <br />
                            <LaTeX>
                              {
                                '\\Rightarrow y\\left(x\\right)=Ke^{\\frac{5}{2}x}-\\frac{2}{5}x^2+\\frac{7}{25}x+\\frac{164}{125}'
                              }
                            </LaTeX>
                          </li>
                          <li style={{ textIndent: '2em' }}>
                            • f) Solution homogène :{' '}
                            <LaTeX>{'y_h\\left(x\\right)=Ke^{2x}'}</LaTeX>.
                            <br />
                            La solution particulière est de la forme d'une
                            exponentielle. Cependant, on remarque que le second
                            membre est solution de l'équation homogène. On a
                            donc :{' '}
                            <LaTeX>{'y_p\\left(x\\right)=Cxe^{2x}'}</LaTeX>.
                            <br />
                            On trouve <LaTeX>{'C=1'}</LaTeX>.
                            <br />
                            <LaTeX>
                              {'\\Rightarrow y\\left(x\\right)=Ke^{2x}+xe^{2x}'}
                            </LaTeX>
                          </li>
                          <li style={{ textIndent: '2em' }}>
                            • g) Solution homogène :{' '}
                            <LaTeX>{'y_h\\left(x\\right)=Ke^{-x}'}</LaTeX>.
                            <br />
                            Le second membre est de la forme de la somme d'une
                            exponentielle et d'un polynôme de degré{' '}
                            <LaTeX>{'2'}</LaTeX>. D'après le principe de
                            superposition, une solution particulière peut être
                            obtenue par la somme des solutions particulières
                            partielles. On résout séparément.
                            <br />
                            <LaTeX>
                              {
                                'E_1:6\\left(y^\\prime+y\\right)=-e^{\\frac{1}{3}x}'
                              }
                            </LaTeX>
                            . Une solution particulière est :{' '}
                            <LaTeX>
                              {
                                '{y_p}_1\\left(x\\right)=-\\frac{1}{8}e^{\\frac{1}{3}x}'
                              }
                            </LaTeX>
                            .<br />
                            <LaTeX>
                              {'E_2:6\\left(y^\\prime+y\\right)=x^2+1'}
                            </LaTeX>
                            . Une solution particulière est :{' '}
                            <LaTeX>
                              {
                                '{y_p}_2\\left(x\\right)=\\frac{1}{6}x^2-\\frac{1}{3}x+\\frac{1}{2}'
                              }
                            </LaTeX>
                            .<br />
                            <br />
                            <LaTeX>
                              {
                                '\\Rightarrow y\\left(x\\right)=Ke^{-x}-\\frac{1}{8}e^{\\frac{1}{3}x}+\\frac{1}{6}x^2-\\frac{1}{3}x+\\frac{1}{2}'
                              }
                            </LaTeX>
                          </li>
                          <li style={{ textIndent: '2em' }}>
                            • h) Solution homogène :{' '}
                            <LaTeX>{'y_h\\left(x\\right)=Ke^{-x}'}</LaTeX>.
                            <br />
                            On remarque que :{' '}
                            <LaTeX>
                              {
                                '\\sin{\\left(2x+\\frac{\\pi}{2}\\right)}=\\cos{\\left(2x\\right)}'
                              }
                            </LaTeX>
                            .<br />
                            La solution particulière est de la forme d'une
                            fonction trigonométrique :{' '}
                            <LaTeX>
                              {
                                'y_p\\left(x\\right)=\\frac{1}{5}\\cos{\\left(2x\\right)}-\\frac{3}{5}\\sin{\\left(2x\\right)}'
                              }
                            </LaTeX>
                            <br />
                            <LaTeX>
                              {
                                '\\Rightarrow y\\left(x\\right)=Ke^{-x}+\\frac{1}{5}\\cos{\\left(2x\\right)}-\\frac{3}{5}\\sin{\\left(2x\\right)}'
                              }
                            </LaTeX>
                          </li>
                        </ul>
                      </p>
                    }
                  />
                </div>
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

export default EquaDiffOrdre1Exercices1;
