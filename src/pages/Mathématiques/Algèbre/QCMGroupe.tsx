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
      question: <>Une structure algébrique est constituée :</>,
      options: [
        {
          value: 'prop1',
          label: <>d'un ensemble uniquement.</>,
        },
        {
          value: 'prop2',
          label: <>d'un ensemble et une loi externe.</>,
        },
        {
          value: 'prop3',
          label: (
            <>
              d'un ensemble, une ou plusieurs lois de composition interne et des
              axiomes.
            </>
          ),
        },
        {
          value: 'prop4',
          label: <>de nombres et opérations.</>,
        },
      ],
      correctAnswer: 'prop3',
      explanation: <></>,
    },
    {
      id: 'q2',
      type: 'multiple',
      question:
        'Lesquels des ensembles suivants peuvent servir de support à une structure algébrique ? (Plusieurs réponses possibles)',
      options: [
        {
          value: 'ens1',
          label: <>a) Les entiers naturels</>,
        },
        {
          value: 'ens2',
          label: <>b) Les matrices</>,
        },
        {
          value: 'ens3',
          label: <>c) Les fonctions</>,
        },
        {
          value: 'ens4',
          label: <>d) Les mots sur un alphabet</>,
        },
        {
          value: 'ens5',
          label: (
            <>
              e) Un ensemble symbolique{' '}
              <LaTeX>{'\\left\\{a,b,c\\right\\}'}</LaTeX>
            </>
          ),
        },
      ],
      correctAnswers: ['ens1', 'ens2', 'ens3', 'ens4', 'ens5'],
      explanation: <></>,
    },
    {
      id: 'q3',
      type: 'trueFalse',
      question:
        'Indiquez si les affirmations suivantes sont vraies ou fausses :',
      statements: [
        {
          id: 'statement1',
          statement: 'Toute loi de composition interne est associative.',
        },
        {
          id: 'statement2',
          statement:
            "Dans un magma non associatif, l'écriture x∗y∗z est toujours bien définie.",
        },
        {
          id: 'statement3',
          statement: "L'élément neutre d’un groupe est unique.",
        },
        {
          id: 'statement4',
          statement: "Le produit vectoriel est distributif sur l'addition.",
        },
        {
          id: 'statement5',
          statement:
            'Un groupe est commutatif, possède un élément neutre et tout élément est inversible.',
        },
      ],
      correctAnswers: {
        statement1: false,
        statement2: false,
        statement3: true,
        statement4: true,
        statement5: false,
      },
      explanation: (
        <>
          1) Faux : Le plus souvent, la loi est associative. Mais, il existe des
          lois de composition interne qui ne le sont pas, comme le produit
          vectoriel ou l'addition dans l'ensemble des octonions (nombres à 8
          dimensions).
        </>
      ),
    },
    {
      id: 'q4',
      type: 'multiple',
      question: 'Un monoïde est un magma qui vérifie :',
      options: [
        { value: 'associativité', label: "L'associativité" },
        { value: 'neutre', label: "L'existence d’un élément neutre" },
        {
          value: 'commutativité',
          label: 'La commutativité',
        },
        { value: 'inverse', label: "L'existence d’inverses" },
      ],
      correctAnswers: ['associativité', 'neutre'],
      explanation: '',
    },
    {
      id: 'q5',
      type: 'single',
      question: <>Un groupe est :</>,
      options: [
        {
          value: 'prop1',
          label: <>Un magma commutatif.</>,
        },
        {
          value: 'prop2',
          label: (
            <>Un monoïde dans lequel tous les éléments sont inversibles.</>
          ),
        },
        {
          value: 'prop3',
          label: <>Un anneau sans multiplication.</>,
        },
        {
          value: 'prop4',
          label: <>Une structure à deux lois internes.</>,
        },
      ],
      correctAnswer: 'prop2',
      explanation: <></>,
    },
    {
      id: 'q6',
      type: 'multiple',
      question:
        'Parmi les structures suivantes, lesquelles sont des groupes ? (Plusieurs réponses possibles)',
      options: [
        {
          value: 'N',
          label: (
            <>
              <LaTeX>{'\\left(\\mathbb{N},+\\right)'}</LaTeX>
            </>
          ),
        },
        {
          value: 'Z',
          label: (
            <>
              <LaTeX>{'\\left(\\mathbb{Z},+\\right)'}</LaTeX>
            </>
          ),
        },
        {
          value: 'R*',
          label: (
            <>
              <LaTeX>{'\\left(\\mathbb{R}^{\\ast},\\times\\right)'}</LaTeX>
            </>
          ),
        },
        {
          value: 'R',
          label: (
            <>
              <LaTeX>{'\\left(\\mathbb{R},\\times\\right)'}</LaTeX>
            </>
          ),
        },
      ],
      correctAnswers: ['Z', 'R*'],
      explanation: (
        <>
          L'ensemble <LaTeX>{'\\mathbb{N}'}</LaTeX> ne contient que les entiers
          positifs. Il ne contient donc pas les opposés additifs, qui sont les
          entiers négatifs, contrairement à <LaTeX>{'\\mathbb{Z}'}</LaTeX>. Dans{' '}
          <LaTeX>{'\\mathbb{R}'}</LaTeX>, le seul nombre non inversible par
          multiplication est <LaTeX>{'0'}</LaTeX>, il faut donc l'exclure.
        </>
      ),
    },
    {
      id: 'q7',
      type: 'matching',
      question: 'Associer chaque structure à sa définition la plus précise.',
      leftItems: [
        {
          id: 'a)',
          content: (
            <>
              a) <LaTeX>{'\\left(\\mathbb{Z},+\\right)'}</LaTeX>
            </>
          ),
        },
        {
          id: 'b)',
          content: (
            <>
              b) <LaTeX>{'SO\\left(2\\right)'}</LaTeX>
            </>
          ),
        },
        {
          id: 'c)',
          content: (
            <>
              c) <LaTeX>{'SO\\left(3\\right)'}</LaTeX>
            </>
          ),
        },
        {
          id: 'd)',
          content: (
            <>
              d) <LaTeX>{'\\left(i\\mathbb{R}^{\\ast},\\times\\right)'}</LaTeX>
            </>
          ),
        },
        {
          id: 'e)',
          content: (
            <>
              e) <LaTeX>{'\\left(\\mathbb{Q},+,\\times\\right)'}</LaTeX>
            </>
          ),
        },
        {
          id: 'f)',
          content: (
            <>
              f) <LaTeX>{'\\left(\\mathbb{R}^2,+,\\wedge\\right)'}</LaTeX>
            </>
          ),
        },
        {
          id: 'g)',
          content: (
            <>
              g){' '}
              <LaTeX>
                {
                  '\\left(\\mathcal{M}_d\\left(\\mathbb{R}\\right)\\setminus\\left\\{0\\right\\},\\times\\right)'
                }
              </LaTeX>
            </>
          ),
        },
        {
          id: 'h)',
          content: (
            <>
              h){' '}
              <LaTeX>
                {'\\left(\\mathbb{Z}/9\\mathbb{Z},+,\\times\\right)'}
              </LaTeX>
            </>
          ),
        },
      ],
      rightItems: [
        {
          id: 'intègre',
          content: <>Anneau intègre</>,
        },
        {
          id: 'groupe',
          content: <>Groupe</>,
        },
        {
          id: 'anneau',
          content: <>Anneau</>,
        },
        {
          id: 'magma',
          content: <>Magma</>,
        },
        {
          id: 'anneau_commutatif_unitaire',
          content: <>Anneau commutatif unitaire</>,
        },
        {
          id: 'abélien',
          content: <>Groupe abélien</>,
        },
        {
          id: 'corps',
          content: <>Corps</>,
        },
        {
          id: 'rien',
          content: <>Aucune de ces réponses</>,
        },
      ],
      correctMatches: {
        'a)': 'abélien',
        'b)': 'abélien',
        'c)': 'groupe',
        'd)': 'rien',
        'e)': 'corps',
        'f)': 'rien',
        'g)': 'abélien',
        'h)': 'anneau_commutatif_unitaire',
      },
      explanation: '',
    },
    {
      id: 'q8',
      type: 'single',
      question: (
        <>
          Dans un anneau <LaTeX>{'\\left(E,\\ast,\\circ\\right)'}</LaTeX>, la
          structure <LaTeX>{'\\left(E,\\ast\\right)'}</LaTeX> est toujours :
        </>
      ),
      options: [
        {
          value: 'prop1',
          label: <>Un magma.</>,
        },
        {
          value: 'prop2',
          label: <>Un monoïde.</>,
        },
        {
          value: 'prop3',
          label: <>Un groupe abélien.</>,
        },
        {
          value: 'prop4',
          label: <>Un corps.</>,
        },
      ],
      correctAnswer: 'prop3',
      explanation: <> </>,
    },
    {
      id: 'q9',
      type: 'multiple',
      question:
        'Un anneau intègre est un anneau : (Plusieurs réponses possibles)',
      options: [
        {
          value: 'commutatif',
          label: <>Commutatif</>,
        },
        {
          value: 'unitaire',
          label: <>Unitaire</>,
        },
        {
          value: 'zéro',
          label: <>Sans diviseur de zéro</>,
        },
        {
          value: 'inverse',
          label: <>Dans lequel tout élément est inversible</>,
        },
      ],
      correctAnswers: ['commutatif', 'unitaire', 'zéro'],
      explanation: <></>,
    },
    {
      id: 'q10',
      type: 'single',
      question: <>Quelle propriété distingue un corps d’un anneau intègre ?</>,
      options: [
        {
          value: 'prop1',
          label: <>La distributivité</>,
        },
        {
          value: 'prop2',
          label: <>L’existence d’un élément neutre multiplicatif</>,
        },
        {
          value: 'prop3',
          label: <>L’inversibilité de tous les éléments non nuls</>,
        },
        {
          value: 'prop4',
          label: <>La commutativité de l’addition</>,
        },
      ],
      correctAnswer: 'prop3',
      explanation: <></>,
    },
    {
      id: 'q11',
      type: 'trueFalse',
      question:
        'Indiquez si les affirmations suivantes sont vraies ou fausses :',
      statements: [
        {
          id: 'statement1',
          statement: 'Dans un anneau, la multiplication doit être associative.',
        },
        {
          id: 'statement2',
          statement: (
            <>
              L'anneau <LaTeX>{'\\mathbb{Z}/6\\mathbb{Z}'}</LaTeX> est un anneau
              intègre.
            </>
          ),
        },
        {
          id: 'statement3',
          statement: 'Tout corps est un anneau intègre.',
        },
      ],
      correctAnswers: {
        statement1: true,
        statement2: false,
        statement3: true,
      },
      explanation: (
        <>
          1) Faux : Le plus souvent, la loi est associative. Mais, il existe des
          lois de composition interne qui ne le sont pas, comme le produit
          vectoriel ou l'addition dans l'ensemble des octonions (nombres à 8
          dimensions).
        </>
      ),
    },
    {
      id: 'q12',
      type: 'multiple',
      question:
        "Lesquels des ensembles suivants munis de l'addition et de la multiplication sont des corps ? (Plusieurs réponses possibles)",
      options: [
        {
          value: 'Z',
          label: (
            <>
              <LaTeX>{'\\mathbb{Z}'}</LaTeX>
            </>
          ),
        },
        {
          value: 'Q',
          label: (
            <>
              <LaTeX>{'\\mathbb{Q}'}</LaTeX>
            </>
          ),
        },
        {
          value: 'R',
          label: (
            <>
              <LaTeX>{'\\mathbb{R}'}</LaTeX>
            </>
          ),
        },
        {
          value: 'C',
          label: (
            <>
              <LaTeX>{'\\mathbb{C}'}</LaTeX>
            </>
          ),
        },
        {
          value: 'Z/pZ',
          label: (
            <>
              <LaTeX>{'\\mathbb{Z}/p\\mathbb{Z}'}</LaTeX>, avec{' '}
              <LaTeX>{'p'}</LaTeX> premier
            </>
          ),
        },
        {
          value: 'M_n',
          label: (
            <>
              <LaTeX>{'\\mathcal{M}_n\\left(\\mathbb{R}\\right)'}</LaTeX>
            </>
          ),
        },
        {
          value: 'R_X',
          label: (
            <>
              <LaTeX>{'\\mathbb{R}\\left[X\\right]'}</LaTeX>
            </>
          ),
        },
      ],
      correctAnswers: ['Q', 'R', 'C', 'Z/pZ', 'R_X'],
      explanation: <></>,
    },
    {
      id: 'q13',
      type: 'single',
      question: (
        <>
          Quelle propriété n’est pas héréditaire lors du passage à une
          sous-structure ?
        </>
      ),
      options: [
        {
          value: 'prop1',
          label: <>Associativité</>,
        },
        {
          value: 'prop2',
          label: <>Commutativité</>,
        },
        {
          value: 'prop3',
          label: <>Distributivité</>,
        },
        {
          value: 'prop4',
          label: <>Existence de l’élément neutre</>,
        },
      ],
      correctAnswer: 'prop4',
      explanation: <></>,
    },
    {
      id: 'q14',
      type: 'multiple',
      question: (
        <>
          Pour montrer qu’un sous-ensemble <LaTeX>{'F'}</LaTeX> est un
          sous-groupe de <LaTeX>{'E'}</LaTeX>, il suffit de vérifier :
        </>
      ),
      options: [
        {
          value: 'non_vide',
          label: (
            <>
              <LaTeX>{'F\\neq\\emptyset'}</LaTeX>
            </>
          ),
        },
        {
          value: 'stable',
          label: (
            <>
              <LaTeX>{'\\forall x,y\\in F,x\\ast y\\in F'}</LaTeX>
            </>
          ),
        },
        {
          value: 'stable_opposé',
          label: (
            <>
              <LaTeX>{'\\forall x,y\\in F,x\\ast y^{-1}\\in F'}</LaTeX>, avec{' '}
              <LaTeX>{'y^{-1}'}</LaTeX> l'inverse de <LaTeX>{'y'}</LaTeX>
            </>
          ),
        },
        {
          value: 'commutativité',
          label: <>La commutativité</>,
        },
      ],
      correctAnswers: ['non_vide', 'stable_opposé'],
      explanation: <></>,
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
            to="/domaine/algebre"
            className="inline-flex items-center text-green-400 hover:text-green-300 transition-colors mb-6"
          >
            <ArrowLeft size={20} className="mr-2" />
            Retour "Algèbre"
          </Link>

          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-slate-50 mb-4">
              QCM - Structures algébriques 1 : Groupes, Anneaux et Corps
            </h1>
            <p className="text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed"></p>
          </div>
        </div>
      </section>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Prerequisites
          items={[
            {
              title: 'Structures algébriques 1 : Groupes, Anneaux et Corps',
              href: '/maths/groupe',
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
