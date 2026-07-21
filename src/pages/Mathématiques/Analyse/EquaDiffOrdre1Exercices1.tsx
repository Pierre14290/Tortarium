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
            to="/domaine/analyse"
            className="inline-flex items-center text-green-400 hover:text-green-300 transition-colors mb-6"
          >
            <ArrowLeft size={20} className="mr-2" />
            Retour "Analyse"
          </Link>

          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-slate-50 mb-4">
              Exercices : Équations différentielles linéaires du premier ordre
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
            {/* Section 1: Exercice 1 */}
            <section
              id="exercice1"
              className="scroll-mt-24 glass-card p-8 mb-8"
            >
              <h2 className="text-2xl font-bold text-slate-50 mb-6">
                * Exercice 1 : À coefficients constants avec second membre
                simple
              </h2>

              <div className="space-y-6">
                <div id="exercice1-0">
                  <h3 className="text-xl font-semibold text-slate-200 mb-4">
                    Résoudre les équations différentielles suivantes :
                  </h3>
                  <p className="text-slate-300 mb-4">
                    <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-2">
                      <div>
                        <li style={{ textIndent: '2em' }}>
                          • a) <LaTeX>{'y^\\prime+3y=6'}</LaTeX>
                        </li>
                        <li style={{ textIndent: '2em' }}>
                          • b) <LaTeX>{'y^\\prime-2y=e^x'}</LaTeX>
                        </li>
                        <li style={{ textIndent: '2em' }}>
                          • c){' '}
                          <LaTeX>
                            {'-y^\\prime+4y=\\cos{\\left(x\\right)}'}
                          </LaTeX>
                        </li>
                        <li style={{ textIndent: '2em' }}>
                          • d){' '}
                          <LaTeX>
                            {
                              '\\frac{1}{3}y^\\prime-7y=\\sin{\\left(3x\\right)}'
                            }
                          </LaTeX>
                        </li>
                      </div>
                      <div>
                        <li style={{ textIndent: '2em' }}>
                          • e) <LaTeX>{'2y^\\prime-5y=2x^2-3x-6'}</LaTeX>
                        </li>
                        <li style={{ textIndent: '2em' }}>
                          • f) <LaTeX>{'y^\\prime-2y=e^{2x}'}</LaTeX>
                        </li>
                        <li style={{ textIndent: '2em' }}>
                          • g){' '}
                          <LaTeX>
                            {'6\\left(y^\\prime+y\\right)=-e^2x+x^2+1'}
                          </LaTeX>
                        </li>
                        <li style={{ textIndent: '2em' }}>
                          • h){' '}
                          <LaTeX>
                            {
                              'y^\\prime+y=-\\sin{\\left(2x\\right)}-\\sin{\\left(2x+\\frac{\\pi}{2}\\right)}'
                            }
                          </LaTeX>
                        </li>
                      </div>
                    </ul>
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

            {/* Section 2: Exercice 2 */}
            <section
              id="exercice2"
              className="scroll-mt-24 glass-card p-8 mb-8"
            >
              <h2 className="text-2xl font-bold text-slate-50 mb-6">
                ** Exercice 2 : À coefficients constants
              </h2>

              <div className="space-y-6">
                <div id="exercice2-0">
                  <h3 className="text-xl font-semibold text-slate-200 mb-4">
                    Résoudre les équations différentielles suivantes :
                  </h3>
                  <p className="text-slate-300 mb-4">
                    <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-2">
                      <div>
                        <li style={{ textIndent: '2em' }}>
                          • a){' '}
                          <LaTeX>
                            {'y^\\prime+2y=\\sin{\\left(x\\right)}e^{-x}'}
                          </LaTeX>
                        </li>
                        <li style={{ textIndent: '2em' }}>
                          • b) <LaTeX>{'2y^\\prime-3y=xe^{2x}'}</LaTeX>
                        </li>
                        <li style={{ textIndent: '2em' }}>
                          • c){' '}
                          <LaTeX>
                            {
                              '-y^\\prime+y=\\left(2x+1\\right)\\cos^2{\\left(x\\right)}'
                            }
                          </LaTeX>
                        </li>
                      </div>
                      <div>
                        <li style={{ textIndent: '2em' }}>
                          • d){' '}
                          <LaTeX>
                            {
                              'y^\\prime-\\frac{1}{3}y=\\left(x^3-2x\\right)e^{-\\frac{2}{3}x}'
                            }
                          </LaTeX>
                        </li>
                        <li style={{ textIndent: '2em' }}>
                          • e) <LaTeX>{'3y^\\prime-y=1+2^x'}</LaTeX>
                        </li>
                        <li style={{ textIndent: '2em' }}>
                          • f){' '}
                          <LaTeX>
                            {'y^\\prime+y=x^2\\cosh{\\left(x\\right)}'}
                          </LaTeX>
                        </li>
                      </div>
                    </ul>
                  </p>
                  <ExerciseHelper
                    title="Aide"
                    hint={
                      <p>
                        <ul className="space-y-4">
                          <li style={{ textIndent: '2em' }}>
                            • c) Linéariser{' '}
                            <LaTeX>{'\\cos^2{\\left(x\\right)}'}</LaTeX>.
                          </li>
                          <li style={{ textIndent: '2em' }}>
                            • e) Mettre <LaTeX>{'2^x'}</LaTeX> sous la forme
                            d'une exponentielle.
                          </li>
                        </ul>
                      </p>
                    }
                    steps={<p>En rédaction</p>}
                    solution={
                      <p>
                        <ul className="space-y-4">
                          <li style={{ textIndent: '2em' }}>
                            • a) Solution homogène :{' '}
                            <LaTeX>{'y_h\\left(x\\right)=Ke^{-2x}'}</LaTeX>.
                            <br />
                            La solution particulière est de la forme:{' '}
                            <LaTeX>
                              {
                                'y_p\\left(x\\right)=a\\cos{\\left(x\\right)}e^{-x}+b\\sin{\\left(x\\right)}e^{-x}'
                              }
                            </LaTeX>
                            .
                            <br />
                            <LaTeX>
                              {
                                '\\Rightarrow -a\\sin{\\left(x\\right)}e^{-x}-a\\cos{\\left(x\\right)}e^{-x}+b\\cos{\\left(x\\right)}e^{-x}-b\\sin{\\left(x\\right)}e^{-x}+2\\left(a\\cos{\\left(x\\right)}e^{-x}+b\\sin{\\left(x\\right)}e^{-x}\\right)=\\sin{\\left(x\\right)}e^{-x}'
                              }
                            </LaTeX>
                            <br />
                            <LaTeX>
                              {
                                '\\Rightarrow \\left(a+b\\right)\\cos{\\left(x\\right)}e^{-x}+\\left(-a+b\\right)\\sin{\\left(x\\right)}e^{-x}=\\sin{\\left(x\\right)}e^{-x}'
                              }
                            </LaTeX>
                            <br />
                            Par identification :<br />
                            <LaTeX block>
                              {
                                '\\left\\{\\begin{array}{cl}a+b=0\\\\-a+b=1\\end{array}\\right.\\Rightarrow \\left\\{\\begin{array}{cl}a=-\\frac{1}{2}\\\\b=\\frac{1}{2}\\end{array}\\right.'
                              }
                            </LaTeX>
                            <br />
                            L'ensemble des solutions sont les fonctions de la
                            forme :<br />
                            <div className="text-center">
                              <LaTeX block>
                                {
                                  'y\\left(x\\right)=Ke^{-2x}-\\frac{1}{2}\\cos{\\left(x\\right)}e^{-x}+\\frac{1}{2}\\sin{\\left(x\\right)}e^{-x}'
                                }
                              </LaTeX>
                            </div>
                          </li>
                          <li style={{ textIndent: '2em' }}>
                            • b) Solution homogène :{' '}
                            <LaTeX>
                              {'y_h\\left(x\\right)=Ke^{\\frac{3}{2}x}'}
                            </LaTeX>
                            .
                            <br />
                            La solution particulière est de la forme:{' '}
                            <LaTeX>
                              {'y_p\\left(x\\right)=axe^{2x}+be^{2x}'}
                            </LaTeX>
                            .
                            <br />
                            <LaTeX>
                              {
                                '\\Rightarrow 2\\left(ae^{2x}+2axe^{2x}+2be^{2x}\\right)-3\\left(axe^{2x}+be^{2x}\\right)=xe^{2x}'
                              }
                            </LaTeX>
                            <br />
                            <LaTeX>
                              {
                                '\\Rightarrow axe^{2x}+\\left(2a+b\\right)e^{2x}=xe^{2x}'
                              }
                            </LaTeX>
                            <br />
                            Par identification :<br />
                            <LaTeX block>
                              {
                                '\\left\\{\\begin{array}{cl}a=1\\\\2a+b=0\\end{array}\\right.\\Rightarrow \\left\\{\\begin{array}{cl}a=1\\\\b=-2\\end{array}\\right.'
                              }
                            </LaTeX>
                            <br />
                            L'ensemble des solutions sont les fonctions de la
                            forme :<br />
                            <div className="text-center">
                              <LaTeX block>
                                {
                                  'y\\left(x\\right)=Ke^{\\frac{3}{2}x}+\\left(x-2\\right)e^{2x}'
                                }
                              </LaTeX>
                            </div>
                          </li>
                          <li style={{ textIndent: '2em' }}>
                            • c) Solution homogène :{' '}
                            <LaTeX>{'y_h\\left(x\\right)=Ke^x'}</LaTeX>
                            .
                            <br />
                            Attention, la fonction{' '}
                            <LaTeX>{'\\cos^2{\\left(x\\right)}'}</LaTeX> n'est
                            pas stable par dérivation, enfin, pas sous cette
                            forme. Il faut d'abord la linéariser :{' '}
                            <LaTeX>
                              {
                                '\\cos^2{\\left(x\\right)}=\\frac{1}{2}+\\frac{1}{2}\\cos{\\left(2x\\right)}'
                              }
                            </LaTeX>
                            .<br />
                            Le second membre s'écrit alors :{' '}
                            <LaTeX>
                              {
                                '\\left(2x+1\\right)\\left(\\frac{1}{2}+\\frac{1}{2}\\cos{\\left(2x\\right)}\\right)'
                              }
                            </LaTeX>
                            <br />
                            La solution particulière est de la forme:{' '}
                            <LaTeX>
                              {
                                'y_p\\left(x\\right)=ax+b+cx\\cos{\\left(2x\\right)}+d\\cos{\\left(2x\\right)}+ex\\sin{\\left(2x\\right)}+f\\sin{\\left(2x\\right)}'
                              }
                            </LaTeX>
                            .
                            <br />
                            <LaTeX>
                              {
                                '\\Rightarrow -\\left(a+c\\cos{\\left(2x\\right)}-2cx\\sin{\\left(2x\\right)}-2d\\sin{\\left(2x\\right)}+e\\sin{\\left(2x\\right)}+2ex\\cos{\\left(2x\\right)}+2f\\cos{\\left(2x\\right)}\\right)+ax+b+cx\\cos{\\left(2x\\right)}+d\\cos{\\left(2x\\right)}+ex\\sin{\\left(2x\\right)}+f\\sin{\\left(2x\\right)}=\\left(2x+1\\right)\\left(\\frac{1}{2}+\\frac{1}{2}\\cos{\\left(2x\\right)}\\right)'
                              }
                            </LaTeX>
                            <br />
                            <LaTeX>
                              {
                                '\\Rightarrow ax-a+b+\\left(-2e+c\\right)x\\cos{\\left(2x\\right)}+\\left(-c-2f+d\\right)\\cos{\\left(2x\\right)}+\\left(2c+e\\right)x\\sin{\\left(2x\\right)}+\\left(2d-e+f\\right)\\sin{\\left(2x\\right)}=x+\\frac{1}{2}+x\\cos{\\left(2x\\right)}+\\frac{1}{2}\\cos{\\left(2x\\right)}'
                              }
                            </LaTeX>
                            <br />
                            Par identification :<br />
                            <LaTeX block>
                              {
                                '\\left\\{\\begin{array}{cl}a=1\\\\-a+b=\\frac{1}{2}\\\\-2e+c=1\\\\-c-2f+d=\\frac{1}{2}\\\\2c+e=0\\\\2d-e+f=0\\end{array}\\right.\\Rightarrow \\left\\{\\begin{array}{cl}a=1\\\\b=\\frac{3}{2}\\\\c=\\frac{1}{5}\\\\d=-\\frac{1}{50}\\\\e=-\\frac{2}{5}\\\\f=-\\frac{9}{25}\\end{array}\\right.'
                              }
                            </LaTeX>
                            <br />
                            L'ensemble des solutions sont les fonctions de la
                            forme :<br />
                            <div className="text-center">
                              <LaTeX block>
                                {
                                  'y\\left(x\\right)=Ke^x+x+\\frac{3}{2}+\\frac{1}{5}\\left(x-\\frac{1}{10}\\right)\\cos{\\left(2x\\right)}-\\frac{1}{5}\\left(2x+\\frac{9}{5}\\right)\\sin{\\left(2x\\right)}'
                                }
                              </LaTeX>
                            </div>
                          </li>
                          <li style={{ textIndent: '2em' }}>
                            • d) Solution homogène :{' '}
                            <LaTeX>
                              {'y_h\\left(x\\right)=Ke^{\\frac{1}{3}x}'}
                            </LaTeX>
                            .
                            <br />
                            La solution particulière est de la forme:{' '}
                            <LaTeX>
                              {
                                'y_p\\left(x\\right)=ax^3e^{-\\frac{2}{3}x}+bx^2e^{-\\frac{2}{3}x}+cxe^{-\\frac{2}{3}x}+de^{-\\frac{2}{3}x}'
                              }
                            </LaTeX>
                            .
                            <br />
                            <LaTeX>
                              {
                                '\\Rightarrow 3ax^2e^{-\\frac{2}{3}x}-\\frac{2}{3}ax^3e^{-\\frac{2}{3}x}+2bxe^{-\\frac{2}{3}x}-\\frac{2}{3}bx^2e^{-\\frac{2}{3}x}+ce^{-\\frac{2}{3}x}-\\frac{2}{3}cxe^{-\\frac{2}{3}x}-\\frac{1}{3}\\left(ax^3e^{-\\frac{2}{3}x}+bx^2e^{-\\frac{2}{3}x}+cxe^{-\\frac{2}{3}x}+de^{-\\frac{2}{3}x}\\right)=\\left(x^3-2x\\right)e^{-\\frac{2}{3}x}'
                              }
                            </LaTeX>
                            <br />
                            <LaTeX>
                              {
                                '\\Rightarrow -ax^3e^{-\\frac{2}{3}x}+\\left(3a-b\\right)x^2e^{-\\frac{2}{3}x}+\\left(2b-c\\right)xe^{-\\frac{2}{3}x}+\\left(c-\\frac{1}{3}d\\right)e^{-\\frac{2}{3}x}=\\left(x^3-2x\\right)e^{-\\frac{2}{3}x}'
                              }
                            </LaTeX>
                            <br />
                            Par identification :<br />
                            <LaTeX block>
                              {
                                '\\left\\{\\begin{array}{cl}-a=1\\\\3a-b=0\\\\2b-c=-2\\\\c-\\frac{1}{3}d=0\\end{array}\\right.\\Rightarrow \\left\\{\\begin{array}{cl}a=-1\\\\b=-3\\\\c=-4\\\\d=-12\\end{array}\\right.'
                              }
                            </LaTeX>
                            <br />
                            L'ensemble des solutions sont les fonctions de la
                            forme :<br />
                            <div className="text-center">
                              <LaTeX block>
                                {
                                  'y\\left(x\\right)=Ke^{\\frac{1}{3}x}-\\left(x^3+3x^2+4x+12\\right)e^{-\\frac{2}{3}x}'
                                }
                              </LaTeX>
                            </div>
                          </li>
                          <li style={{ textIndent: '2em' }}>
                            • e) Solution homogène :{' '}
                            <LaTeX>
                              {'y_h\\left(x\\right)=Ke^{\\frac{1}{3}x}'}
                            </LaTeX>
                            .
                            <br />
                            On remarque que <LaTeX>{'2^x'}</LaTeX> peut s'écrire
                            sous la forme d'une exponentielle :{' '}
                            <LaTeX>{'e^{x\\ln{\\left(2\\right)}}'}</LaTeX>.
                            <br />
                            La solution particulière est de la forme:{' '}
                            <LaTeX>
                              {
                                'y_p\\left(x\\right)=ae^{x\\ln{\\left(2\\right)}}+b'
                              }
                            </LaTeX>
                            .
                            <br />
                            <LaTeX>
                              {
                                '\\Rightarrow 3a\\ln{\\left(2\\right)}e^{x\\ln{\\left(2\\right)}}-ae^{x\\ln{\\left(2\\right)}}-b=e^{x\\ln{\\left(2\\right)}}+1'
                              }
                            </LaTeX>
                            <br />
                            <LaTeX>
                              {
                                '\\Rightarrow a\\left(3\\ln{\\left(2\\right)}-1\\right)e^{x\\ln{\\left(2\\right)}}-b=e^{x\\ln{\\left(2\\right)}}+1'
                              }
                            </LaTeX>
                            <br />
                            Par identification :<br />
                            <LaTeX block>
                              {
                                '\\left\\{\\begin{array}{cl}a\\left(3\\ln{\\left(2\\right)}-1\\right)=1\\\\-b=1\\end{array}\\right.\\Rightarrow \\left\\{\\begin{array}{cl}a=\\frac{1}{3\\ln{\\left(2\\right)}-1}\\\\b=-1\\end{array}\\right.'
                              }
                            </LaTeX>
                            <br />
                            L'ensemble des solutions sont les fonctions de la
                            forme :<br />
                            <div className="text-center">
                              <LaTeX block>
                                {
                                  'y\\left(x\\right)=Ke^{\\frac{1}{3}x}+\\frac{2^x}{3\\ln{\\left(2\\right)}-1}-1'
                                }
                              </LaTeX>
                            </div>
                          </li>
                          <li style={{ textIndent: '2em' }}>
                            • f) Solution homogène :{' '}
                            <LaTeX>{'y_h\\left(x\\right)=Ke^{-x}'}</LaTeX>
                            .
                            <br />
                            Pour rappel, la fonction{' '}
                            <LaTeX>{'\\cosh{\\left(x\\right)}'}</LaTeX> peut
                            s'écrire{' '}
                            <LaTeX>
                              {'\\frac{1}{2}\\left(e^x+e^{-x}\\right)'}
                            </LaTeX>
                            .<br />
                            On remarque alors qu'il y a résonance pour le terme
                            en <LaTeX>{'e^{-x}'}</LaTeX>. Il faut multiplier par{' '}
                            <LaTeX>{'x'}</LaTeX>.
                            <br />
                            La solution particulière est de la forme:{' '}
                            <LaTeX>
                              {
                                'y_p\\left(x\\right)=\\left(ax^2+bx+c\\right)e^x+x\\left(dx^2+ex+f\\right)e^{-x}'
                              }
                            </LaTeX>
                            .
                            <br />
                            <LaTeX>
                              {
                                '\\Rightarrow 2axe^x+ax^2e^x+be^x+bxe^x+ce^x+3dx^2e^{-x}-dx^3e^{-x}+2exe^{-x}-ex^2e^{-x}+fe^{-x}-fxe^{-x}+ax^2e^x+bxe^x+ce^x+dx^3e^{-x}+ex^2e^{-x}+fxe^{-x}=\\frac{1}{2}x^2e^x+\\frac{1}{2}x^2e^{-x}'
                              }
                            </LaTeX>
                            <br />
                            <LaTeX>
                              {
                                '\\Rightarrow 2ax^2e^x+2\\left(a+b\\right)xe^x+\\left(b+2c\\right)e^x+3dx^2e^{-x}+2exe^{-x}+fe^{-x}=\\frac{1}{2}x^2e^x+\\frac{1}{2}x^2e^{-x}'
                              }
                            </LaTeX>
                            <br />
                            Par identification :<br />
                            <LaTeX block>
                              {
                                '\\left\\{\\begin{array}{cl}2a=\\frac{1}{2}\\\\2a+2b=0\\\\b+2c=0\\\\3d=\\frac{1}{2}\\\\2e=0\\\\f=0\\end{array}\\right.\\Rightarrow \\left\\{\\begin{array}{cl}a=\\frac{1}{4}\\\\b=-\\frac{1}{4}\\\\c=\\frac{1}{8}\\\\d=\\frac{1}{6}\\\\e=0\\\\f=0\\end{array}\\right.'
                              }
                            </LaTeX>
                            <br />
                            L'ensemble des solutions sont les fonctions de la
                            forme :<br />
                            <div className="text-center">
                              <LaTeX block>
                                {
                                  'y\\left(x\\right)=Ke^{-x}+\\frac{1}{4}\\left(x^2-x+\\frac{1}{2}\\right)e^x+\\frac{1}{6}x^3e^{-x}'
                                }
                              </LaTeX>
                            </div>
                          </li>
                        </ul>
                      </p>
                    }
                  />
                </div>
              </div>
            </section>

            {/* Section 3: Exercice 3 */}
            <section
              id="exercice3"
              className="scroll-mt-24 glass-card p-8 mb-8"
            >
              <h2 className="text-2xl font-bold text-slate-50 mb-6">
                * Exercice 3 : Méthode de la variation de la constante
              </h2>

              <div className="space-y-6">
                <div id="exercice1-0">
                  <h3 className="text-xl font-semibold text-slate-200 mb-4">
                    Résoudre les équations différentielles suivantes avec la
                    méthode de la variation de la constante :
                  </h3>
                  <p className="text-slate-300 mb-4">
                    <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-2">
                      <div>
                        <li style={{ textIndent: '2em' }}>
                          • a) <LaTeX>{'xy^\\prime +y=x^2'}</LaTeX>
                        </li>
                        <li style={{ textIndent: '2em' }}>
                          • b){' '}
                          <LaTeX>
                            {'\\left(x^2+1\\right)y^\\prime +2xy=3x^2+1'}
                          </LaTeX>
                        </li>
                        <li style={{ textIndent: '2em' }}>
                          • c){' '}
                          <LaTeX>
                            {
                              '\\sin{\\left(x\\right)}y^\\prime -\\cos{\\left(x\\right)}y=-1'
                            }
                          </LaTeX>
                        </li>
                      </div>
                      <div>
                        <li style={{ textIndent: '2em' }}>
                          • d){' '}
                          <LaTeX>
                            {
                              'y\\prime +\\left(1+\\frac{2}{x+1}\\right)y=e^{-x}'
                            }
                          </LaTeX>
                        </li>
                        <li style={{ textIndent: '2em' }}>
                          • e){' '}
                          <LaTeX>
                            {
                              '\\left(1+\\tan^2{\\left(x\\right)}\\right)y^\\prime +2\\sin^2{\\left(x\\right)}y=-\\sin{\\left(x\\right)}+2'
                            }
                          </LaTeX>
                        </li>
                      </div>
                    </ul>
                  </p>
                  <ExerciseHelper
                    title="Aide"
                    hint={<p></p>}
                    solution={
                      <p>
                        <ul className="space-y-4">
                          <li style={{ textIndent: '2em' }}>
                            • a) Solution homogène :{' '}
                            <LaTeX>
                              {'y_h\\left(x\\right)=\\frac{\\lambda}{x}'}
                            </LaTeX>
                            .
                            <br />
                            On fait varier la constante. On pose :{' '}
                            <LaTeX>
                              {
                                'y\\left(x\\right)=\\frac{\\lambda\\left(x\\right)}{x}'
                              }
                            </LaTeX>
                            <br />
                            <LaTeX>
                              {
                                '\\Rightarrow x\\left(\\frac{\\lambda^\\prime\\left(x\\right)}{x}-\\frac{\\lambda\\left(x\\right)}{x^2}\\right)+\\frac{\\lambda\\left(x\\right)}{x}=\\lambda^\\prime\\left(x\\right)=x^2'
                              }
                            </LaTeX>
                            <br />
                            On intègre :<br />
                            <LaTeX>
                              {
                                '\\lambda\\left(x\\right)=\\int_{}^{}{x^2dx}=\\frac{1}{3}x^3+C'
                              }
                            </LaTeX>
                            <br />
                            <LaTeX>
                              {
                                '\\Rightarrow y\\left(x\\right)=\\frac{1}{3}x^2+\\frac{C}{x}'
                              }
                            </LaTeX>
                          </li>
                          <li style={{ textIndent: '2em' }}>
                            • b) Solution homogène :{' '}
                            <LaTeX>
                              {'y_h\\left(x\\right)=\\frac{\\lambda}{x^2+1}'}
                            </LaTeX>
                            .
                            <br />
                            On pose :{' '}
                            <LaTeX>
                              {
                                'y\\left(x\\right)=\\frac{\\lambda\\left(x\\right)}{x^2+1}'
                              }
                            </LaTeX>
                            <br />
                            <LaTeX>
                              {
                                '\\Rightarrow \\left(x^2+1\\right)\\frac{\\lambda^\\prime\\left(x\\right)\\left(x^2+1\\right)-2x\\lambda\\left(x\\right)}{{\\left(x^2+1\\right)}^2}+2x\\frac{\\lambda\\left(x\\right)}{x^2+1}=\\lambda^\\prime\\left(x\\right)=3x^2+1'
                              }
                            </LaTeX>
                            <br />
                            On intègre :<br />
                            <LaTeX>
                              {
                                '\\lambda\\left(x\\right)=\\int_{}^{}{\\left(3x^2+1\\right)dx}=x^3+x+C'
                              }
                            </LaTeX>
                            <br />
                            <LaTeX>
                              {
                                '\\Rightarrow y\\left(x\\right)=x+\\frac{C}{x^2+1}'
                              }
                            </LaTeX>
                          </li>
                          <li style={{ textIndent: '2em' }}>
                            • c) Solution homogène :{' '}
                            <LaTeX>
                              {
                                'y_h\\left(x\\right)=\\lambda\\sin{\\left(x\\right)}'
                              }
                            </LaTeX>
                            .
                            <br />
                            On pose :{' '}
                            <LaTeX>
                              {
                                'y\\left(x\\right)=\\lambda\\left(x\\right)\\sin{\\left(x\\right)}'
                              }
                            </LaTeX>
                            <br />
                            <LaTeX>
                              {
                                '\\Rightarrow \\sin{\\left(x\\right)}\\left(\\lambda^\\prime\\left(x\\right)\\sin{\\left(x\\right)}+\\lambda\\left(x\\right)\\cos{\\left(x\\right)}\\right)-\\cos{\\left(x\\right)}\\lambda\\left(x\\right)\\sin{\\left(x\\right)}=\\lambda^\\prime\\left(x\\right)\\sin^2{\\left(x\\right)}=-1'
                              }
                            </LaTeX>
                            <br />
                            On intègre :<br />
                            <LaTeX>
                              {
                                '\\lambda\\left(x\\right)=\\int_{}^{}{-\\frac{1}{\\sin^2{\\left(x\\right)}}dx}=\\cot{\\left(x\\right)}+C'
                              }
                            </LaTeX>
                            <br />
                            <LaTeX>
                              {
                                '\\Rightarrow y\\left(x\\right)=\\cos{\\left(x\\right)}+C\\sin{\\left(x\\right)}'
                              }
                            </LaTeX>
                          </li>
                          <li style={{ textIndent: '2em' }}>
                            • d) Solution homogène :{' '}
                            <LaTeX>
                              {
                                'y_h\\left(x\\right)=\\frac{\\lambda e^{-x}}{{\\left(x+1\\right)}^2}'
                              }
                            </LaTeX>
                            .
                            <br />
                            On pose :{' '}
                            <LaTeX>
                              {
                                'y\\left(x\\right)=\\frac{\\lambda\\left(x\\right) e^{-x}}{{\\left(x+1\\right)}^2}'
                              }
                            </LaTeX>
                            <br />
                            <LaTeX>
                              {
                                '\\Rightarrow \\frac{\\left(\\lambda^\\prime\\left(x\\right) e^{-x}-\\lambda\\left(x\\right)e^{-x}\\right){\\left(x+1\\right)}^2-2\\lambda\\left(x\\right)e^{-x}\\left(x+1\\right)}{{\\left(x+1\\right)}^4}+\\left(1+\\frac{2}{x+1}\\right)\\frac{\\lambda\\left(x\\right) e^{-x}}{{\\left(x+1\\right)}^2}=\\frac{\\lambda^\\prime\\left(x\\right) e^{-x}}{{\\left(x+1\\right)}^2}=e^{-x}'
                              }
                            </LaTeX>
                            <br />
                            On intègre :<br />
                            <LaTeX>
                              {
                                '\\lambda\\left(x\\right)=\\int_{}^{}{{\\left(x+1\\right)}^2dx}=\\frac{1}{3}{\\left(x+1\\right)}^3+C'
                              }
                            </LaTeX>
                            <br />
                            <LaTeX>
                              {
                                '\\Rightarrow y\\left(x\\right)=\\left(\\frac{1}{3}\\left(x+1\\right)+\\frac{C}{{\\left(x+1\\right)}^2}\\right)e^{-x}'
                              }
                            </LaTeX>
                          </li>
                          <li style={{ textIndent: '2em' }}>
                            • e) Solution homogène :{' '}
                            <LaTeX>
                              {
                                'y_h\\left(x\\right)=\\frac{\\lambda}{1+\\tan^2{\\left(x\\right)}}'
                              }
                            </LaTeX>
                            .
                            <br />
                            On pose :{' '}
                            <LaTeX>
                              {
                                'y\\left(x\\right)=\\frac{\\lambda\\left(x\\right)}{1+\\tan^2{\\left(x\\right)}}'
                              }
                            </LaTeX>
                            <br />
                            <LaTeX>
                              {
                                '\\Rightarrow \\left(1+\\tan^2{\\left(x\\right)}\\right)\\frac{\\lambda^\\prime\\left(x\\right)\\left(1+\\tan^2{\\left(x\\right)}\\right)-2\\sin^2{\\left(x\\right)}\\lambda\\left(x\\right)}{{\\left(1+\\tan^2{\\left(x\\right)}\\right)}^2}+2\\sin^2{\\left(x\\right)}\\frac{\\lambda\\left(x\\right)}{1+\\tan^2{\\left(x\\right)}}=\\lambda^\\prime\\left(x\\right)=-\\sin^2{\\left(x\\right)}+2'
                              }
                            </LaTeX>
                            <br />
                            On intègre :<br />
                            <LaTeX>
                              {
                                '\\lambda\\left(x\\right)=\\int_{}^{}{\\left(-\\sin^2{\\left(x\\right)}+2\\right)dx}=\\cos{\\left(x\\right)}+2x+C'
                              }
                            </LaTeX>
                            <br />
                            <LaTeX>
                              {
                                '\\Rightarrow y\\left(x\\right)=\\cos^2{\\left(x\\right)}\\left(\\cos{\\left(x\\right)}+2x+C\\right)'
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

            {/* Section 4: Exercice 4 */}
            <section
              id="exercice4"
              className="scroll-mt-24 glass-card p-8 mb-8"
            >
              <h2 className="text-2xl font-bold text-slate-50 mb-6">
                * Exercice 4 : À partir de la solution
              </h2>

              <div className="space-y-6">
                <div id="exercice1-0">
                  <h3 className="text-xl font-semibold text-slate-200 mb-4">
                    Pour chaque famille de fonctions, déterminer l'EDL dont elle
                    est la solution générale :
                  </h3>
                  <p className="text-slate-300 mb-4">
                    <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-2">
                      <div>
                        <li style={{ textIndent: '2em' }}>
                          • a){' '}
                          <LaTeX>
                            {
                              'f\\left(x\\right)=Ce^{\\frac{1}{2}x}+2x^2+\\sin{\\left(x\\right)}'
                            }
                          </LaTeX>
                        </li>
                        <li style={{ textIndent: '2em' }}>
                          • b){' '}
                          <LaTeX>
                            {'g\\left(x\\right)=\\frac{2}{3}x+\\frac{C}{x^2}'}
                          </LaTeX>
                        </li>
                        <li style={{ textIndent: '2em' }}>
                          • c){' '}
                          <LaTeX>{'h\\left(x\\right)=Cx^2e^{3x}-e^{-x}'}</LaTeX>
                        </li>
                      </div>
                    </ul>
                  </p>
                  <ExerciseHelper
                    title="Aide"
                    hint={<p></p>}
                    solution={<p></p>}
                  />
                </div>
              </div>
            </section>
            {/* Section 5: Exercice 5 */}
            <section
              id="exercice5"
              className="scroll-mt-24 glass-card p-8 mb-8"
            >
              <h2 className="text-2xl font-bold text-slate-50 mb-6">
                ** Exercice 5 : Des EDL du premier ordre ?
              </h2>

              <div className="space-y-6">
                <div id="exercice1-0">
                  <h3 className="text-xl font-semibold text-slate-200 mb-4">
                    Utiliser un changement de variable pour transformer les
                    équations différentielles suivantes en EDL du premier ordre
                    et les résoudre :
                  </h3>
                  <p className="text-slate-300 mb-4">
                    <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-2">
                      <div>
                        <li style={{ textIndent: '2em' }}>
                          • a){' '}
                          <LaTeX>
                            {'y^{\\prime\\prime}-2y^\\prime =e^{2x}'}
                          </LaTeX>
                        </li>
                        <li style={{ textIndent: '2em' }}>
                          • b){' '}
                          <LaTeX>
                            {'\\left(x^2+1\\right)y^\\prime +2xy=3x^2+1'}
                          </LaTeX>
                        </li>
                        <li style={{ textIndent: '2em' }}>
                          • c){' '}
                          <LaTeX>
                            {
                              '\\sin{\\left(x\\right)}y^\\prime -\\cos{\\left(x\\right)}y=-1'
                            }
                          </LaTeX>
                        </li>
                      </div>
                      <div>
                        <li style={{ textIndent: '2em' }}>
                          • d){' '}
                          <LaTeX>
                            {
                              'y\\prime +\\left(1+\\frac{2}{x+1}\\right)y=e^{-x}'
                            }
                          </LaTeX>
                        </li>
                        <li style={{ textIndent: '2em' }}>
                          • e){' '}
                          <LaTeX>
                            {
                              '\\left(1+\\tan^2{\\left(x\\right)}\\right)y^\\prime +2\\sin^2{\\left(x\\right)}y=-\\sin{\\left(x\\right)}+2'
                            }
                          </LaTeX>
                        </li>
                      </div>
                    </ul>
                  </p>
                  <ExerciseHelper
                    title="Aide"
                    hint={<p></p>}
                    solution={<p></p>}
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
