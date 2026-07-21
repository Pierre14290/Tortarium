import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, CheckCircle, XCircle, Award } from 'lucide-react';
import LaTeX from '../../../components/LaTeX';
import { Prerequisites } from '../../../components/CourseSection';
import {
  QuestionSingleChoice,
  QuestionMultipleChoice,
  QuestionMatching,
  QuestionOrdering,
  QuestionFillInTheBlank,
  QuestionStatementTrueFalse,
  QuestionCodeEvaluation,
} from '../../../components/QCMComponents';

// Types pour les différentes questions
interface BaseQuestion {
  id: string;
  type:
    | 'single'
    | 'multiple'
    | 'matching'
    | 'ordering'
    | 'fillInTheBlank'
    | 'trueFalse'
    | 'codeEvaluation';
  question: React.ReactNode;
  explanation?: React.ReactNode;
}

interface SingleChoiceQuestion extends BaseQuestion {
  type: 'single';
  options: { value: string; label: React.ReactNode }[];
  correctAnswer: string;
}

interface MultipleChoiceQuestion extends BaseQuestion {
  type: 'multiple';
  options: { value: string; label: React.ReactNode }[];
  correctAnswers: string[];
}

interface MatchingQuestion extends BaseQuestion {
  type: 'matching';
  leftItems: { id: string; content: React.ReactNode }[];
  rightItems: { id: string; content: React.ReactNode }[];
  correctMatches: Record<string, string>;
}

interface OrderingQuestion extends BaseQuestion {
  type: 'ordering';
  items: { id: string; content: React.ReactNode }[];
  correctOrder: string[];
}

interface FillInTheBlankQuestion extends BaseQuestion {
  type: 'fillInTheBlank';
  template: string;
  correctAnswers: Record<string, string>;
}

interface TrueFalseQuestion extends BaseQuestion {
  type: 'trueFalse';
  statements: { id: string; statement: React.ReactNode }[];
  correctAnswers: Record<string, boolean>;
}

interface CodeEvaluationQuestion extends BaseQuestion {
  type: 'codeEvaluation';
  code: string;
  language: string;
  options: { value: string; label: React.ReactNode }[];
  correctAnswer: string;
}

type Question =
  | SingleChoiceQuestion
  | MultipleChoiceQuestion
  | MatchingQuestion
  | OrderingQuestion
  | FillInTheBlankQuestion
  | TrueFalseQuestion
  | CodeEvaluationQuestion;

const QCMEquaDiffOrdre1: React.FC = () => {
  // Configuration des questions du QCM
  const questions: Question[] = [
    {
      id: 'q1',
      type: 'single',
      question: (
        <>Sélectionner la proposition fausse. Une équation différentielle...</>
      ),
      options: [
        {
          value: 'prop1',
          label: (
            <>
              met en relation une fonction inconnue et une ou plusieurs de ses
              dérivées.
            </>
          ),
        },
        {
          value: 'prop2',
          label: (
            <>
              donne directement la valeur de <LaTeX>{'y'}</LaTeX> en fonction de{' '}
              <LaTeX>{'x'}</LaTeX>.
            </>
          ),
        },
        {
          value: 'prop3',
          label: <>décrit un ensemble de fonction.</>,
        },
        {
          value: 'prop4',
          label: <>donne une règle d'évolution.</>,
        },
      ],
      correctAnswer: 'prop2',
      explanation: (
        <>
          Une équation différentielle est une équation dont l'inconnue est une
          fonction.
        </>
      ),
    },
    {
      id: 'q2',
      type: 'multiple',
      question:
        'Sélectionner les équations différentielles linéaires. (Plusieurs réponses possibles)',
      options: [
        {
          value: 'ed1',
          label: (
            <>
              a) <LaTeX>{'y^\\prime +xy=\\sin{\\left(x\\right)}'}</LaTeX>
            </>
          ),
        },
        {
          value: 'ed2',
          label: (
            <>
              b) <LaTeX>{'y^\\prime -y^2=1'}</LaTeX>
            </>
          ),
        },
        {
          value: 'ed3',
          label: (
            <>
              c) <LaTeX>{'2y^\\prime y=x'}</LaTeX>
            </>
          ),
        },
        {
          value: 'ed4',
          label: (
            <>
              d) <LaTeX>{'-y^\\prime =\\ln{\\left(x+3\\right)}y'}</LaTeX>
            </>
          ),
        },
        {
          value: 'ed5',
          label: (
            <>
              e){' '}
              <LaTeX>
                {'x\\left(y^\\prime +2y\\right)={\\left(x^2-1\\right)}^2'}
              </LaTeX>
            </>
          ),
        },
        {
          value: 'ed6',
          label: (
            <>
              f) <LaTeX>{'e^y+y^\\prime =0'}</LaTeX>
            </>
          ),
        },
      ],
      correctAnswers: ['ed1', 'ed4', 'ed5'],
      explanation: <></>,
    },
    {
      id: 'q3',
      type: 'multiple',
      question:
        'Quelles propriétés vérifie une EDL homogène ? (Plusieurs réponses possibles)',
      options: [
        {
          value: 'inertie',
          label: (
            <>
              Elle admet toujours la solution <LaTeX>{'y=0'}</LaTeX>.
            </>
          ),
        },
        { value: 'dynamique', label: 'Principe fondamental de la dynamique' },
        { value: 'action_reaction', label: "Principe d'action-réaction" },
        {
          value: 'conservation',
          label: "Principe de conservation de l'énergie",
        },
      ],
      correctAnswers: ['inertie', 'dynamique', 'action_reaction'],
      explanation:
        "Les trois lois de Newton sont : le principe d'inertie, le principe fondamental de la dynamique (F=ma), et le principe d'action-réaction.",
    },
    {
      id: 'q4',
      type: 'ordering',
      question:
        "Remettre les étapes dans l'ordre pour la méthode des coefficients indéterminés.",
      items: [
        {
          id: 'step1',
          content: (
            <>
              a) Trouver une solution particulière <LaTeX>{'y_p'}</LaTeX> en
              faisant attention aux cas de résonance.
            </>
          ),
        },
        {
          id: 'step2',
          content: <>b) Appliquer la condition initiale si elle est donnée.</>,
        },
        {
          id: 'step3',
          content: (
            <>
              c) Trouver la solution homogène <LaTeX>{'y_h'}</LaTeX>.
            </>
          ),
        },
        {
          id: 'step4',
          content: (
            <>
              d) Écrire la solution générale <LaTeX>{'y=y_h+y_p'}</LaTeX>.
            </>
          ),
        },
      ],
      correctOrder: ['step3', 'step1', 'step4', 'step2'],
      explanation: 'c) -> a) -> d) -> b)',
    },
    {
      id: 'q5',
      type: 'ordering',
      question:
        "Remettre les étapes dans l'ordre pour la méthode de la variation de la constante.",
      items: [
        {
          id: 'step1',
          content: (
            <>
              a) Trouver la solution homogène{' '}
              <LaTeX>{'y_h=\\lambda u\\left(x\\right)'}</LaTeX>.
            </>
          ),
        },
        {
          id: 'step2',
          content: (
            <>
              b) Exprimer <LaTeX>{'\\lambda^\\prime\\left(x\\right)'}</LaTeX>,
              puis intégrer.
            </>
          ),
        },
        {
          id: 'step3',
          content: (
            <>
              c) Multiplier par <LaTeX>{'u\\left(x\\right)'}</LaTeX>.
            </>
          ),
        },
        {
          id: 'step4',
          content: <>d) Dériver et injecter dans l’EDL.</>,
        },
        {
          id: 'step5',
          content: (
            <>
              e) Poser{' '}
              <LaTeX>
                {'y\\left(x\\right)=\\lambda\\left(x\\right)u\\left(x\\right)'}
              </LaTeX>
            </>
          ),
        },
      ],
      correctOrder: ['step1', 'step5', 'step4', 'step2', 'step3'],
      explanation: 'a) -> e) -> d) -> b) -> c)',
    },
    {
      id: 'q6',
      type: 'multiple',
      question:
        "Sélectionner les fonctions pour lesquelles il est possible d'appliquer la méthode des coefficients indéterminés. (Plusieurs réponses possibles)",
      options: [
        {
          value: 'prop1',
          label: (
            <>
              <LaTeX>{'x^2+3x+1'}</LaTeX>
            </>
          ),
        },
        {
          value: 'prop2',
          label: (
            <>
              <LaTeX>{'\\ln{\\left(x\\right)}'}</LaTeX>
            </>
          ),
        },
        {
          value: 'prop3',
          label: (
            <>
              <LaTeX>{'x^2e^{3x}'}</LaTeX>
            </>
          ),
        },
        {
          value: 'prop4',
          label: (
            <>
              <LaTeX>{'\\sin{\\left(2x\\right)}'}</LaTeX>
            </>
          ),
        },
        {
          value: 'prop5',
          label: (
            <>
              <LaTeX>{'e^{x^2}'}</LaTeX>
            </>
          ),
        },
      ],
      correctAnswers: ['prop1', 'prop3', 'prop4'],
      explanation: (
        <>
          Pour appliquer la méthode des coefficients indéterminés, le second
          membre doit engendrer un espace vectoriel de dimension finie par
          dérivation. Les seules fonctions le permettant sont{' '}
          <LaTeX>{'x^n'}</LaTeX>, <LaTeX>{'e^{\\alpha x}'}</LaTeX>,{' '}
          <LaTeX>{'\\cos{\\left(x\\right)}'}</LaTeX> et{' '}
          <LaTeX>{'\\sin{\\left(x\\right)}'}</LaTeX>, ainsi que leur somme et
          produit.
        </>
      ),
    },
    {
      id: 'q7',
      type: 'matching',
      question: 'Associer chaque formule à sa définition.',
      leftItems: [
        { id: 'a)', content: "a) Méthode générale de résolution d'une EDL" },
        { id: 'b)', content: 'b) Méthode de la variation de la constante' },
        { id: 'c)', content: 'c) Méthode du facteur intégrant' },
        { id: 'd)', content: 'd) Principe de superposition' },
      ],
      rightItems: [
        {
          id: 'facteur',
          content: (
            <>
              <LaTeX block>
                {
                  'y\\left(x\\right)=\\frac{1}{\\mu\\left(x\\right)}\\left(\\int_{}^{}{\\mu\\left(x\\right)b\\left(x\\right)dx}+C\\right)'
                }
              </LaTeX>
            </>
          ),
        },
        {
          id: 'constante',
          content: (
            <>
              <LaTeX block>
                {
                  'y\\left(x\\right)=\\lambda\\left(x\\right)e^{\\int_{}^{}{a\\left(x\\right)dx}}'
                }
              </LaTeX>
            </>
          ),
        },
        {
          id: 'générale',
          content: (
            <>
              <LaTeX block>{'y=y_h+y_p'}</LaTeX>
            </>
          ),
        },
        {
          id: 'superposition',
          content: (
            <>
              <LaTeX block>{'y_p={y_p}_1+{y_p}_2'}</LaTeX>
            </>
          ),
        },
      ],
      correctMatches: {
        'a)': 'générale',
        'b)': 'constante',
        'c)': 'facteur',
        'd)': 'superposition',
      },
      explanation: '',
    },
    {
      id: 'q8',
      type: 'single',
      question: (
        <>
          Quelle est la dimension de l’espace engendré par dérivation par{' '}
          <LaTeX>{'x^2e^x\\cos{\\left(x\\right)}'}</LaTeX> ?
        </>
      ),
      options: [
        {
          value: 'prop1',
          label: (
            <>
              <LaTeX>{'3'}</LaTeX>
            </>
          ),
        },
        {
          value: 'prop2',
          label: (
            <>
              <LaTeX>{'4'}</LaTeX>
            </>
          ),
        },
        {
          value: 'prop3',
          label: (
            <>
              <LaTeX>{'6'}</LaTeX>
            </>
          ),
        },
        {
          value: 'prop4',
          label: (
            <>
              <LaTeX>{'8'}</LaTeX>
            </>
          ),
        },
      ],
      correctAnswer: 'prop3',
      explanation: (
        <>
          Les fonctions <LaTeX>{'x^2'}</LaTeX>, <LaTeX>{'e^x'}</LaTeX> et{' '}
          <LaTeX>{'\\cos{\\left(x\\right)}'}</LaTeX> engendrent respectivement
          des espaces de dimension <LaTeX>{'3'}</LaTeX>, <LaTeX>{'1'}</LaTeX> et{' '}
          <LaTeX>{'2'}</LaTeX> : <LaTeX>{'3\\times 1\\times 2=6'}</LaTeX>.
        </>
      ),
    },
    {
      id: 'q9',
      type: 'fillInTheBlank',
      question: (
        <>
          Soit l'EDL{' '}
          <LaTeX>{'y^\\prime +y=x^2+x-4+4e^x\\cos{\\left(2x\\right)}'}</LaTeX>.
          On propose une solution particulière de la forme{' '}
          <LaTeX>
            {
              'Ax^2+Bx+C+De^x\\cos{\\left(2x\\right)}+Ee^x\\sin{\\left(2x\\right)}'
            }
          </LaTeX>
          .
        </>
      ),
      template:
        'On trouve les coefficients A=___, B=___, C=___, D=___ et E=___',
      correctAnswers: {
        'blank-0': '1',
        'blank-1': '-1',
        'blank-2': '-3',
        'blank-3': '1',
        'blank-4': '1',
      },
      explanation: (
        <>
          On injecte la forme de la solution particulière et de sa dérivée dans
          l'EDL. Puis on établit le système suivant par identification avec le
          second membre :{' '}
          <LaTeX block>
            {
              '\\left\\{\\begin{array}{cl}a=1\\\\2a+b=1\\\\B+C=-4\\\\2D+2E=4\\\\2E-2D=0\\end{array}\\right.'
            }
          </LaTeX>
          <br />
          La résolution de ce système permet de trouver :{' '}
          <LaTeX block>
            {
              '\\left\\{\\begin{array}{cl}a=1\\\\b=-1\\\\C=-3\\\\D=1\\\\E=1\\end{array}\\right.'
            }
          </LaTeX>
        </>
      ),
    },
    {
      id: 'q10',
      type: 'trueFalse',
      question:
        'Indiquez si les affirmations suivantes sont vraies ou fausses :',
      statements: [
        {
          id: 'statement1',
          statement:
            'La solution générale d’une EDL du premier ordre est la somme d’une solution homogène et d’une solution particulière.',
        },
        {
          id: 'statement2',
          statement: 'Un problème de Cauchy peut admettre plusieurs solutions.',
        },
        {
          id: 'statement3',
          statement:
            'Le phénomène de résonance apparaît lorsque le second membre est de la même forme qu’une solution de l’équation homogène.',
        },
        {
          id: 'statement4',
          statement: 'Une solution particulière est unique.',
        },
        {
          id: 'statement5',
          statement:
            'Si le second membre d’une EDL est un polynôme de degré 2, on cherche une solution particulière sous forme d’un polynôme de degré 2.',
        },
        {
          id: 'statement6',
          statement:
            'Le principe de superposition s’applique car l’équation est linéaire.',
        },
        {
          id: 'statement7',
          statement:
            'L’espace vectoriel des solutions de l’équation homogène associée à une EDL du premier ordre est de dimension 2.',
        },
      ],
      correctAnswers: {
        statement1: true,
        statement2: false,
        statement3: true,
        statement4: false,
        statement5: true,
        statement6: true,
        statement7: false,
      },
      explanation: (
        <>
          1) Vrai : <LaTeX>{'y=y_h+y_p'}</LaTeX>. 2) Faux : Un problème de
          Cauchy est composé d'une EDL et d'une condition initiale, il admet une
          unique solution. 3) Vrai : Il faut multiplier la forme de la solution
          particulière par <LaTeX>{'x'}</LaTeX> (ou <LaTeX>{'x^2'}</LaTeX>,{' '}
          <LaTeX>{'x^3'}</LaTeX>, si besoin) afin qu'elle soit linéairement
          indépendante de l'homogène. 4) Faux : Toutes les solutions
          particulières diffèrent d’une solution homogène. 5) Vrai : On cherche
          une solution particulière de la même forme que le second membre. 6)
          Vrai : Une application linéaire respecte la propriété :{' '}
          <LaTeX>
            {'L\\left[y_1+y_2\\right]=L\\left[y_1\\right]+L\\left[y_2\\right]'}
          </LaTeX>
          . 7) Faux : Il est de dimension <LaTeX>{'1'}</LaTeX>.
        </>
      ),
    },
    {
      id: 'q11',
      type: 'single',
      question: (
        <>
          Sélectionner l'EDL dont la solution générale est la famille de
          fonctions décrite par :{' '}
          <LaTeX>{'f\\left(x\\right)=\\frac{C+e^x}{1+2x}'}</LaTeX>.
        </>
      ),
      options: [
        {
          value: 'prop1',
          label: (
            <>
              <LaTeX>{'y^\\prime +y=\\frac{2e^x}{1+2x}'}</LaTeX>
            </>
          ),
        },
        {
          value: 'prop2',
          label: (
            <>
              <LaTeX>{'2y^\\prime +\\left(1+2x\\right)y=e^x'}</LaTeX>
            </>
          ),
        },
        {
          value: 'prop3',
          label: (
            <>
              <LaTeX>{'2y^\\prime +e^xy=1+2x'}</LaTeX>
            </>
          ),
        },
        {
          value: 'prop4',
          label: (
            <>
              <LaTeX>{'\\left(1+2x\\right)y^\\prime +2y=e^x'}</LaTeX>
            </>
          ),
        },
      ],
      correctAnswer: 'prop4',
      explanation: (
        <>
          La constante <LaTeX>{'C'}</LaTeX> n'intervient pas dans l'EDL et on
          sait que sa dérivée est <LaTeX>{'0'}</LaTeX>. L'astuce est donc
          d'exprimer <LaTeX>{'C'}</LaTeX> en fonction de <LaTeX>{'f'}</LaTeX>,
          puis de dériver. Ainsi, <LaTeX>{'C'}</LaTeX> disparaît et on fait
          apparaître <LaTeX>{'f^\\prime'}</LaTeX>.
          <LaTeX block>
            {
              'f\\left(x\\right)=\\frac{C+e^x}{1+2x} \\Leftrightarrow C=f\\left(x\\right)\\left(1+2x\\right)-e^x'
            }
          </LaTeX>
          Après dérivation :{' '}
          <LaTeX block>
            {
              '\\left(1+2x\\right)f^\\prime\\left(x\\right) +2f\\left(x\\right)-e^x=0'
            }
          </LaTeX>
          .
        </>
      ),
    },
    {
      id: 'q12',
      type: 'single',
      question: (
        <>
          Parmis les propositions suivantes, laquelle est une solution
          particulière de l'équation{' '}
          <LaTeX>
            {'y^\\prime -\\frac{x}{1+x^2}y=-x\\left(1+3x^2\\right)'}
          </LaTeX>{' '}
          ?
        </>
      ),
      options: [
        {
          value: 'prop1',
          label: (
            <>
              <LaTeX>{'1+x^2'}</LaTeX>
            </>
          ),
        },
        {
          value: 'prop2',
          label: (
            <>
              <LaTeX>{'1-x^4'}</LaTeX>
            </>
          ),
        },
        {
          value: 'prop3',
          label: (
            <>
              <LaTeX>{'{\\left(1+x\\right)}^2'}</LaTeX>
            </>
          ),
        },
        {
          value: 'prop4',
          label: (
            <>
              <LaTeX>{'x^3'}</LaTeX>
            </>
          ),
        },
      ],
      correctAnswer: 'prop2',
      explanation: (
        <>
          On remarque que <LaTeX>{'1-x^4'}</LaTeX> peut s'écrire{' '}
          <LaTeX>{'\\left(1+x^2\\right)\\left(1-x^2\\right)'}</LaTeX> et sa
          dérivée vaut <LaTeX>{'-4x^3'}</LaTeX>.
          <LaTeX block>
            {
              '-4x^3-\\frac{x\\left(1+x^2\\right)\\left(1-x^2\\right)}{1+x^2}=-4x^3-x\\left(1-x^2\\right)=-x\\left(1+3x^2\\right)'
            }
          </LaTeX>
        </>
      ),
    },
  ];

  // État pour stocker les réponses (structure dynamique basée sur les questions)
  const [answers, setAnswers] = useState<Record<string, any>>(() => {
    const initialAnswers: Record<string, any> = {};
    questions.forEach((question) => {
      switch (question.type) {
        case 'single':
        case 'codeEvaluation':
          initialAnswers[question.id] = null;
          break;
        case 'multiple':
          initialAnswers[question.id] = [];
          break;
        case 'matching':
          initialAnswers[question.id] = {};
          break;
        case 'ordering':
          if (question.type === 'ordering') {
            initialAnswers[question.id] = [
              ...question.items.map((item) => item.id),
            ];
          }
          break;
        case 'fillInTheBlank':
          if (question.type === 'fillInTheBlank') {
            const blanksCount = (question.template.match(/___/g) || []).length;
            initialAnswers[question.id] = Array.from(
              { length: blanksCount },
              (_, i) => ({
                id: `blank-${i}`,
                answer: '',
              })
            );
          }
          break;
        case 'trueFalse':
          initialAnswers[question.id] = {};
          break;
      }
    });
    return initialAnswers;
  });
  const [showFeedback, setShowFeedback] = useState(false);
  const [score, setScore] = useState<number | null>(null);

  // Gestionnaires génériques pour les réponses
  const handleAnswerChange = (questionId: string, answer: any) => {
    setAnswers((prev) => ({ ...prev, [questionId]: answer }));
  };

  const calculateScore = () => {
    let totalScore = 0;
    const maxScore = questions.length;

    questions.forEach((question) => {
      const userAnswer = answers[question.id];
      let isCorrect = false;

      switch (question.type) {
        case 'single':
        case 'codeEvaluation':
          isCorrect = userAnswer === question.correctAnswer;
          break;
        case 'multiple':
          if (question.type === 'multiple') {
            isCorrect =
              question.correctAnswers.every((answer) =>
                userAnswer.includes(answer)
              ) &&
              userAnswer.every((answer: string) =>
                question.correctAnswers.includes(answer)
              );
          }
          break;
        case 'matching':
          if (question.type === 'matching') {
            isCorrect = Object.keys(question.correctMatches).every(
              (key) => userAnswer[key] === question.correctMatches[key]
            );
          }
          break;
        case 'ordering':
          if (question.type === 'ordering') {
            isCorrect = userAnswer.every(
              (item: string, index: number) =>
                item === question.correctOrder[index]
            );
          }
          break;
        case 'fillInTheBlank':
          if (question.type === 'fillInTheBlank') {
            isCorrect = Object.keys(question.correctAnswers).every((key) => {
              const userBlankAnswer = userAnswer
                .find((blank: any) => blank.id === key)
                ?.answer?.toLowerCase()
                .trim();
              const correctAnswer = question.correctAnswers[key]
                .toLowerCase()
                .trim();
              return userBlankAnswer === correctAnswer;
            });
          }
          break;
        case 'trueFalse':
          if (question.type === 'trueFalse') {
            isCorrect = Object.keys(question.correctAnswers).every(
              (key) => userAnswer[key] === question.correctAnswers[key]
            );
          }
          break;
      }

      if (isCorrect) {
        totalScore += 1;
      }
    });
    return { totalScore, maxScore };
  };

  const handleSubmit = () => {
    const { totalScore, maxScore } = calculateScore();
    setScore(totalScore);
    setShowFeedback(true);
  };

  const resetQuiz = () => {
    const initialAnswers: Record<string, any> = {};
    questions.forEach((question) => {
      switch (question.type) {
        case 'single':
        case 'codeEvaluation':
          initialAnswers[question.id] = null;
          break;
        case 'multiple':
          initialAnswers[question.id] = [];
          break;
        case 'matching':
          initialAnswers[question.id] = {};
          break;
        case 'ordering':
          if (question.type === 'ordering') {
            initialAnswers[question.id] = [
              ...question.items.map((item) => item.id),
            ];
          }
          break;
        case 'fillInTheBlank':
          if (question.type === 'fillInTheBlank') {
            const blanksCount = (question.template.match(/___/g) || []).length;
            initialAnswers[question.id] = Array.from(
              { length: blanksCount },
              (_, i) => ({
                id: `blank-${i}`,
                answer: '',
              })
            );
          }
          break;
        case 'trueFalse':
          initialAnswers[question.id] = {};
          break;
      }
    });
    setAnswers(initialAnswers);
    setShowFeedback(false);
    setScore(null);
  };

  // Fonction pour vérifier si une question est correcte
  const isQuestionCorrect = (question: Question): boolean => {
    const userAnswer = answers[question.id];

    switch (question.type) {
      case 'single':
      case 'codeEvaluation':
        return userAnswer === question.correctAnswer;
      case 'multiple':
        if (question.type === 'multiple') {
          return (
            question.correctAnswers.every((answer) =>
              userAnswer.includes(answer)
            ) &&
            userAnswer.every((answer: string) =>
              question.correctAnswers.includes(answer)
            )
          );
        }
        break;
      case 'matching':
        if (question.type === 'matching') {
          return Object.keys(question.correctMatches).every(
            (key) => userAnswer[key] === question.correctMatches[key]
          );
        }
        break;
      case 'ordering':
        if (question.type === 'ordering') {
          return userAnswer.every(
            (item: string, index: number) =>
              item === question.correctOrder[index]
          );
        }
        break;
      case 'fillInTheBlank':
        if (question.type === 'fillInTheBlank') {
          return Object.keys(question.correctAnswers).every((key) => {
            const userBlankAnswer = userAnswer
              .find((blank: any) => blank.id === key)
              ?.answer?.toLowerCase()
              .trim();
            const correctAnswer = question.correctAnswers[key]
              .toLowerCase()
              .trim();
            return userBlankAnswer === correctAnswer;
          });
        }
        break;
      case 'trueFalse':
        if (question.type === 'trueFalse') {
          return Object.keys(question.correctAnswers).every(
            (key) => userAnswer[key] === question.correctAnswers[key]
          );
        }
        break;
    }
    return false;
  };

  const { totalScore, maxScore } = calculateScore();
  const percentage =
    maxScore > 0 ? Math.round((totalScore / maxScore) * 100) : 0;

  // Fonction pour rendre une question selon son type
  const renderQuestion = (question: Question, index: number) => {
    const questionNumber = index + 1;

    switch (question.type) {
      case 'single':
        return (
          <QuestionSingleChoice
            key={question.id}
            id={question.id}
            question={
              <>
                Question {questionNumber}: {question.question}
              </>
            }
            options={question.options}
            selectedAnswer={answers[question.id]}
            onAnswerChange={handleAnswerChange}
            correctAnswer={question.correctAnswer}
            explanation={question.explanation}
            showFeedback={showFeedback}
          />
        );
      case 'multiple':
        return (
          <QuestionMultipleChoice
            key={question.id}
            id={question.id}
            question={
              <>
                Question {questionNumber}: {question.question}
              </>
            }
            options={question.options}
            selectedAnswers={answers[question.id]}
            onAnswerChange={handleAnswerChange}
            correctAnswers={question.correctAnswers}
            explanation={question.explanation}
            showFeedback={showFeedback}
          />
        );
      case 'matching':
        return (
          <QuestionMatching
            key={question.id}
            id={question.id}
            question={
              <>
                Question {questionNumber}: {question.question}
              </>
            }
            leftItems={question.leftItems}
            rightItems={question.rightItems}
            matches={answers[question.id]}
            onMatchChange={handleAnswerChange}
            correctMatches={question.correctMatches}
            explanation={question.explanation}
            showFeedback={showFeedback}
          />
        );
      case 'ordering':
        return (
          <QuestionOrdering
            key={question.id}
            id={question.id}
            question={
              <>
                Question {questionNumber}: {question.question}
              </>
            }
            items={question.items}
            currentOrder={answers[question.id]}
            onOrderChange={handleAnswerChange}
            correctOrder={question.correctOrder}
            explanation={question.explanation}
            showFeedback={showFeedback}
          />
        );
      case 'fillInTheBlank':
        return (
          <QuestionFillInTheBlank
            key={question.id}
            id={question.id}
            question={
              <>
                Question {questionNumber}: {question.question}
              </>
            }
            template={question.template}
            blanks={answers[question.id]}
            onAnswerChange={handleAnswerChange}
            correctAnswers={question.correctAnswers}
            explanation={question.explanation}
            showFeedback={showFeedback}
          />
        );
      case 'trueFalse':
        return (
          <QuestionStatementTrueFalse
            key={question.id}
            id={question.id}
            question={
              <>
                Question {questionNumber}: {question.question}
              </>
            }
            statements={question.statements}
            answers={answers[question.id]}
            onAnswerChange={handleAnswerChange}
            correctAnswers={question.correctAnswers}
            explanation={question.explanation}
            showFeedback={showFeedback}
          />
        );
      case 'codeEvaluation':
        return (
          <QuestionCodeEvaluation
            key={question.id}
            id={question.id}
            question={
              <>
                Question {questionNumber}: {question.question}
              </>
            }
            code={question.code}
            language={question.language}
            options={question.options}
            selectedAnswer={answers[question.id]}
            onAnswerChange={handleAnswerChange}
            correctAnswer={question.correctAnswer}
            explanation={question.explanation}
            showFeedback={showFeedback}
          />
        );
      default:
        return null;
    }
  };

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
              QCM - Équations différentielles linéaires du premier ordre
            </h1>
            <p className="text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed"></p>
          </div>
        </div>
      </section>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Prerequisites
          items={[
            {
              title: 'Équations différentielles linéaires du premier ordre',
              href: '/maths/equa_diff_ordre_1',
            },
          ]}
        />

        {/* Score Display */}
        {showFeedback && (
          <div className="mb-8 p-6 glass-card border-l-4 border-green-400">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <Award size={32} className="text-yellow-400" />
                <div>
                  <h3 className="text-xl font-bold text-slate-50">
                    Résultats du QCM
                  </h3>
                  <p className="text-slate-300">
                    Score : {totalScore}/{maxScore} ({percentage}%)
                  </p>
                </div>
              </div>
              <button onClick={resetQuiz} className="btn-secondary">
                Recommencer
              </button>
            </div>
            <div className="mt-4 w-full bg-slate-700 rounded-full h-3">
              <div
                className={`h-3 rounded-full transition-all duration-500 ${
                  percentage >= 80
                    ? 'bg-green-500'
                    : percentage >= 60
                    ? 'bg-yellow-500'
                    : 'bg-red-500'
                }`}
                style={{ width: `${percentage}%` }}
              ></div>
            </div>
          </div>
        )}

        {/* Questions */}
        <div className="space-y-8">
          {questions.map((question, index) => renderQuestion(question, index))}
        </div>

        {/* Submit Button */}
        {!showFeedback && (
          <div className="mt-12 text-center">
            <button
              onClick={handleSubmit}
              className="btn-primary text-lg px-8 py-4"
            >
              Soumettre le QCM
            </button>
          </div>
        )}

        {/* Feedback Summary */}
        {showFeedback && (
          <div className="mt-12 p-6 glass-card">
            <h3 className="text-2xl font-bold text-slate-50 mb-4">
              Récapitulatif
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {questions.map((question, index) => {
                const questionNumber = index + 1;
                const isCorrect = isQuestionCorrect(question);
                const typeLabels = {
                  single: 'Choix unique',
                  multiple: 'Choix multiples',
                  matching: 'Association',
                  ordering: 'Classement',
                  fillInTheBlank: 'Texte à trous',
                  trueFalse: 'Vrai/Faux',
                  codeEvaluation: 'Code',
                };

                return (
                  <div
                    key={question.id}
                    className="flex items-center space-x-2"
                  >
                    {isCorrect ? (
                      <CheckCircle size={20} className="text-green-400" />
                    ) : (
                      <XCircle size={20} className="text-red-400" />
                    )}
                    <span className="text-slate-300">
                      Question {questionNumber} - {typeLabels[question.type]}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default QCMEquaDiffOrdre1;
