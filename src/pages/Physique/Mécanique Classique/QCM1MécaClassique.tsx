import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, CheckCircle, XCircle, Award } from 'lucide-react';
import LaTeX from '../components/LaTeX';
import { Prerequisites } from '../components/CourseSection';
import {
  QuestionSingleChoice,
  QuestionMultipleChoice,
  QuestionMatching,
  QuestionOrdering,
  QuestionFillInTheBlank,
  QuestionStatementTrueFalse,
  QuestionCodeEvaluation,
} from '../components/QCMComponents';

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

const QCM1MécaClassique: React.FC = () => {
  // Configuration des questions du QCM
  const questions: Question[] = [
    {
      id: 'q1',
      type: 'single',
      question: <>Quelle est la deuxième loi de Newton ?</>,
      options: [
        {
          value: 'newton1',
          label: (
            <>
              Un objet soumis à aucune force reste au repos ou en mouvement
              rectiligne uniforme
            </>
          ),
        },
        {
          value: 'newton2',
          label: (
            <>
              <LaTeX>F = ma</LaTeX>
            </>
          ),
        },
        {
          value: 'newton3',
          label: <>À toute action correspond une réaction égale et opposée</>,
        },
        {
          value: 'newton4',
          label: <>La force est proportionnelle à la vitesse</>,
        },
      ],
      correctAnswer: 'newton2',
      explanation: (
        <>
          La deuxième loi de Newton s'exprime par <LaTeX>{'F = ma'}</LaTeX>, où{' '}
          <LaTeX>{'F'}</LaTeX>
          est la force résultante, <LaTeX>{'m'}</LaTeX> la masse et{' '}
          <LaTeX>{'a'}</LaTeX> l'accélération.
        </>
      ),
    },
    {
      id: 'q2',
      type: 'single',
      question: <>Dans quel cadre s'applique la mécanique Newtonienne ?</>,
      options: [
        { value: 'cadre1', label: <>À très grande échelle</> },
        {
          value: 'cadre2',
          label: <>À des vitesses proches de celle de la lumière</>,
        },
        {
          value: 'cadre3',
          label: (
            <>
              À l'échelle locale, pour des vitesses faibles devant{' '}
              <LaTeX>{'c'}</LaTeX>
            </>
          ),
        },
        { value: 'cadre4', label: <>Pour des phénomènes quantiques</> },
      ],
      correctAnswer: 'cadre3',
      explanation: <></>,
    },
    {
      id: 'q3',
      type: 'single',
      question: (
        <>
          À quelle grandeur correspond la variation de la vitesse par rapport au
          temps ?
        </>
      ),
      options: [
        { value: 'position', label: <>La position</> },
        { value: 'puissance', label: <>La puissance</> },
        { value: 'énergie', label: <>L'énergie</> },
        { value: 'accélération', label: <>L'accélération</> },
      ],
      correctAnswer: 'accélération',
      explanation: (
        <>
          La dérivée de la vitesse par rapport au temps s'écrit{' '}
          <LaTeX>{'\\frac{dv}{dt}'}</LaTeX>, ce qui correspond en terme d'unité
          à une vitesse divisée par le temps : soit <LaTeX>{'m.s^{-2}'}</LaTeX>,
          l'unité de l'accélération. Cette grandeur décrit comment la vitesse
          évolue au court du temps.
        </>
      ),
    },
    {
      id: 'q4',
      type: 'multiple',
      question:
        "Quels sont les types d'énergie mécanique ? (Plusieurs réponses possibles)",
      options: [
        { value: 'energie_cinetique', label: 'Énergie cinétique' },
        { value: 'energie_potentielle', label: 'Énergie potentielle' },
        { value: 'energie_thermique', label: 'Énergie thermique' },
        { value: 'energie_electrique', label: 'Énergie électrique' },
      ],
      correctAnswers: ['energie_cinetique', 'energie_potentielle'],
      explanation:
        "L'énergie mécanique comprend l'énergie cinétique (liée au mouvement) et l'énergie potentielle (liée à la position). En l'absence de forces non conservatives, l'énergie mécanique d'un système se conserve.",
    },
    {
      id: 'q4',
      type: 'multiple',
      question:
        'Quelles sont les lois de Newton ? (Plusieurs réponses possibles)',
      options: [
        { value: 'inertie', label: "Principe d'inertie" },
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
      id: 'q5',
      type: 'matching',
      question:
        'Associez chaque grandeur physique à son unité dans le système international :',
      leftItems: [
        { id: 'force', content: 'Force' },
        { id: 'energie', content: 'Énergie' },
        { id: 'puissance', content: 'Puissance' },
        { id: 'vitesse', content: 'Vitesse' },
      ],
      rightItems: [
        { id: 'newton', content: 'Newton (N)' },
        { id: 'joule', content: 'Joule (J)' },
        { id: 'watt', content: 'Watt (W)' },
        { id: 'ms', content: 'm/s' },
      ],
      correctMatches: {
        force: 'newton',
        energie: 'joule',
        puissance: 'watt',
        vitesse: 'ms',
      },
      explanation:
        'Force → Newton, Énergie → Joule, Puissance → Watt, Vitesse → m/s',
    },
    {
      id: 'q6',
      type: 'ordering',
      question:
        "Classez les étapes de résolution d'un problème de mécanique dans le bon ordre :",
      items: [
        { id: 'step1', content: 'Identifier les forces en présence' },
        { id: 'step2', content: 'Appliquer les lois de Newton' },
        { id: 'step3', content: 'Résoudre les équations' },
        { id: 'step4', content: 'Vérifier la cohérence du résultat' },
      ],
      correctOrder: ['step1', 'step2', 'step3', 'step4'],
      explanation:
        'La méthode systématique : identifier les forces, appliquer Newton, résoudre, puis vérifier.',
    },
    {
      id: 'q7',
      type: 'fillInTheBlank',
      question: 'Complétez les phrases suivantes :',
      template:
        "La dérivée de x² est ___ et la deuxième loi de Newton s'écrit ___.",
      correctAnswers: {
        'blank-0': '2x',
        'blank-1': 'F = ma',
      },
      explanation:
        'La dérivée de x² est 2x (règle de dérivation des puissances) et F = ma (deuxième loi de Newton).',
    },
    {
      id: 'q8',
      type: 'trueFalse',
      question:
        'Indiquez si les affirmations suivantes sont vraies ou fausses :',
      statements: [
        {
          id: 'statement1',
          statement:
            'La vitesse est la dérivée de la position par rapport au temps',
        },
        {
          id: 'statement2',
          statement:
            "La force et l'accélération sont toujours dans des directions opposées",
        },
        {
          id: 'statement3',
          statement:
            "L'énergie mécanique se conserve en l'absence de forces dissipatives",
        },
      ],
      correctAnswers: {
        statement1: true,
        statement2: false,
        statement3: true,
      },
      explanation:
        "1) Vrai : v = dx/dt. 2) Faux : F et a sont dans la même direction (F = ma). 3) Vrai : principe de conservation de l'énergie mécanique.",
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
            to="/domaine/mechanics"
            className="inline-flex items-center text-green-400 hover:text-green-300 transition-colors mb-6"
          >
            <ArrowLeft size={20} className="mr-2" />
            Retour à la Mécanique Classique
          </Link>

          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-slate-50 mb-4">
              QCM - Mécanique Classique
            </h1>
            <p className="text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed">
              Testez vos connaissances sur les concepts fondamentaux de la
              mécanique classique avec ce questionnaire interactif comprenant
              différents types de questions.
            </p>
          </div>
        </div>
      </section>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Prerequisites
          items={[
            {
              title: 'Généralités de la mécanique classique',
              href: '/physics/mechanics',
            },
            { title: 'Lois de Newton', href: '#' },
            { title: 'Énergie et travail', href: '#' },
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

export default QCMMécaniqueClassique;
