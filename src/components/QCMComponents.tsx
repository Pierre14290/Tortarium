import React, { useState } from 'react';
import { Check, X, Move, GripVertical } from 'lucide-react';

interface BaseQuestionProps {
  id: string;
  question: React.ReactNode;
  explanation?: React.ReactNode;
  showFeedback?: boolean;
  isCorrect?: boolean;
}

// Question à choix unique
interface QuestionSingleChoiceProps extends BaseQuestionProps {
  options: { value: string; label: React.ReactNode }[];
  selectedAnswer: string | null;
  onAnswerChange: (id: string, answer: string) => void;
  correctAnswer: string;
}

export const QuestionSingleChoice: React.FC<QuestionSingleChoiceProps> = ({
  id,
  question,
  options,
  selectedAnswer,
  onAnswerChange,
  explanation,
  showFeedback = false,
  correctAnswer,
  isCorrect,
}) => {
  return (
    <div className="my-6 p-6 border border-blue-500/30 rounded-lg bg-blue-500/5">
      <div className="mb-4 font-medium text-blue-300 text-lg">{question}</div>
      <div className="space-y-3">
        {options.map((option) => {
          const isSelected = selectedAnswer === option.value;
          const isOptionCorrect = option.value === correctAnswer;

          let optionClass =
            'p-3 rounded-lg border transition-all duration-200 cursor-pointer hover:bg-slate-700/30';

          if (showFeedback) {
            if (isOptionCorrect) {
              optionClass += ' bg-green-600/20 border-green-500/50';
            } else if (isSelected && !isOptionCorrect) {
              optionClass += ' bg-red-600/20 border-red-500/50';
            } else {
              optionClass += ' border-slate-600/50';
            }
          } else {
            if (isSelected) {
              optionClass += ' bg-blue-600/20 border-blue-500/50';
            } else {
              optionClass += ' border-slate-600/50';
            }
          }

          return (
            <label key={option.value} className={optionClass}>
              <div className="flex items-center space-x-3">
                <input
                  type="radio"
                  name={id}
                  value={option.value}
                  checked={isSelected}
                  onChange={() => onAnswerChange(id, option.value)}
                  className="w-4 h-4 text-blue-500 focus:ring-blue-500"
                  disabled={showFeedback}
                />
                <span className="text-slate-200 flex-1">{option.label}</span>
                {showFeedback && isOptionCorrect && (
                  <Check size={20} className="text-green-400" />
                )}
                {showFeedback && isSelected && !isOptionCorrect && (
                  <X size={20} className="text-red-400" />
                )}
              </div>
            </label>
          );
        })}
      </div>
      {showFeedback && explanation && (
        <div className="mt-4 p-3 bg-slate-700/30 rounded-lg">
          <div className="text-sm text-slate-300">
            <strong className="text-blue-300">Explication :</strong>{' '}
            {explanation}
          </div>
        </div>
      )}
    </div>
  );
};

// Question à choix multiples
interface QuestionMultipleChoiceProps extends BaseQuestionProps {
  options: { value: string; label: React.ReactNode }[];
  selectedAnswers: string[];
  onAnswerChange: (id: string, answers: string[]) => void;
  correctAnswers: string[];
}

export const QuestionMultipleChoice: React.FC<QuestionMultipleChoiceProps> = ({
  id,
  question,
  options,
  selectedAnswers,
  onAnswerChange,
  explanation,
  showFeedback = false,
  correctAnswers,
  isCorrect,
}) => {
  const toggleOption = (optionValue: string) => {
    const updated = selectedAnswers.includes(optionValue)
      ? selectedAnswers.filter((val) => val !== optionValue)
      : [...selectedAnswers, optionValue];
    onAnswerChange(id, updated);
  };

  return (
    <div className="my-6 p-6 border border-green-500/30 rounded-lg bg-green-500/5">
      <div className="mb-4 font-medium text-green-300 text-lg">{question}</div>
      <div className="space-y-3">
        {options.map((option) => {
          const isSelected = selectedAnswers.includes(option.value);
          const isOptionCorrect = correctAnswers.includes(option.value);

          let optionClass =
            'p-3 rounded-lg border transition-all duration-200 cursor-pointer hover:bg-slate-700/30';

          if (showFeedback) {
            if (isOptionCorrect) {
              optionClass += ' bg-green-600/20 border-green-500/50';
            } else if (isSelected && !isOptionCorrect) {
              optionClass += ' bg-red-600/20 border-red-500/50';
            } else {
              optionClass += ' border-slate-600/50';
            }
          } else {
            if (isSelected) {
              optionClass += ' bg-green-600/20 border-green-500/50';
            } else {
              optionClass += ' border-slate-600/50';
            }
          }

          return (
            <label key={option.value} className={optionClass}>
              <div className="flex items-center space-x-3">
                <input
                  type="checkbox"
                  checked={isSelected}
                  onChange={() => toggleOption(option.value)}
                  className="w-4 h-4 text-green-500 focus:ring-green-500 rounded"
                  disabled={showFeedback}
                />
                <span className="text-slate-200 flex-1">{option.label}</span>
                {showFeedback && isOptionCorrect && (
                  <Check size={20} className="text-green-400" />
                )}
                {showFeedback && isSelected && !isOptionCorrect && (
                  <X size={20} className="text-red-400" />
                )}
              </div>
            </label>
          );
        })}
      </div>
      {showFeedback && explanation && (
        <div className="mt-4 p-3 bg-slate-700/30 rounded-lg">
          <div className="text-sm text-slate-300">
            <strong className="text-green-300">Explication :</strong>{' '}
            {explanation}
          </div>
        </div>
      )}
    </div>
  );
};

// Question d'association
interface QuestionMatchingProps extends BaseQuestionProps {
  leftItems: { id: string; content: React.ReactNode }[];
  rightItems: { id: string; content: React.ReactNode }[];
  matches: Record<string, string>;
  onMatchChange: (id: string, matches: Record<string, string>) => void;
  correctMatches: Record<string, string>;
}

export const QuestionMatching: React.FC<QuestionMatchingProps> = ({
  id,
  question,
  leftItems,
  rightItems,
  matches,
  onMatchChange,
  explanation,
  showFeedback = false,
  correctMatches,
  isCorrect,
}) => {
  const handleMatchChange = (leftId: string, rightId: string) => {
    const newMatches = { ...matches };
    if (newMatches[leftId] === rightId) {
      delete newMatches[leftId];
    } else {
      newMatches[leftId] = rightId;
    }
    onMatchChange(id, newMatches);
  };

  return (
    <div className="my-6 p-6 border border-purple-500/30 rounded-lg bg-purple-500/5">
      <div className="mb-4 font-medium text-purple-300 text-lg">{question}</div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-3">
          <h4 className="text-sm font-medium text-slate-300 mb-2">
            Éléments à associer
          </h4>
          {leftItems.map((item) => {
            const selectedRight = matches[item.id];
            const isCorrectMatch = correctMatches[item.id] === selectedRight;

            let itemClass = 'p-3 rounded-lg border';
            if (showFeedback) {
              if (selectedRight && isCorrectMatch) {
                itemClass += ' bg-green-600/20 border-green-500/50';
              } else if (selectedRight && !isCorrectMatch) {
                itemClass += ' bg-red-600/20 border-red-500/50';
              } else {
                itemClass += ' border-slate-600/50';
              }
            } else {
              itemClass += selectedRight
                ? ' bg-purple-600/20 border-purple-500/50'
                : ' border-slate-600/50';
            }

            return (
              <div key={item.id} className={itemClass}>
                <div className="flex items-center justify-between">
                  <span className="text-slate-200">{item.content}</span>
                  {showFeedback &&
                    selectedRight &&
                    (isCorrectMatch ? (
                      <Check size={20} className="text-green-400" />
                    ) : (
                      <X size={20} className="text-red-400" />
                    ))}
                </div>
              </div>
            );
          })}
        </div>

        <div className="space-y-3">
          <h4 className="text-sm font-medium text-slate-300 mb-2">
            Réponses possibles
          </h4>
          {rightItems.map((item) => {
            const isUsed = Object.values(matches).includes(item.id);

            return (
              <div key={item.id} className="space-y-2">
                <div className="p-3 rounded-lg border border-slate-600/50 bg-slate-700/20">
                  <span className="text-slate-200">{item.content}</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {leftItems.map((leftItem) => (
                    <button
                      key={leftItem.id}
                      onClick={() => handleMatchChange(leftItem.id, item.id)}
                      disabled={showFeedback}
                      className={`px-2 py-1 text-xs rounded transition-colors ${
                        matches[leftItem.id] === item.id
                          ? 'bg-purple-600 text-white'
                          : 'bg-slate-600 text-slate-300 hover:bg-slate-500'
                      } ${
                        showFeedback
                          ? 'cursor-not-allowed opacity-60'
                          : 'cursor-pointer'
                      }`}
                    >
                      {leftItem.id}
                    </button>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
      {showFeedback && explanation && (
        <div className="mt-4 p-3 bg-slate-700/30 rounded-lg">
          <div className="text-sm text-slate-300">
            <strong className="text-purple-300">Explication :</strong>{' '}
            {explanation}
          </div>
        </div>
      )}
    </div>
  );
};

// Question de classement
interface QuestionOrderingProps extends BaseQuestionProps {
  items: { id: string; content: React.ReactNode }[];
  currentOrder: string[];
  onOrderChange: (id: string, order: string[]) => void;
  correctOrder: string[];
}

export const QuestionOrdering: React.FC<QuestionOrderingProps> = ({
  id,
  question,
  items,
  currentOrder,
  onOrderChange,
  explanation,
  showFeedback = false,
  correctOrder,
  isCorrect,
}) => {
  const moveItem = (fromIndex: number, toIndex: number) => {
    const newOrder = [...currentOrder];
    const [movedItem] = newOrder.splice(fromIndex, 1);
    newOrder.splice(toIndex, 0, movedItem);
    onOrderChange(id, newOrder);
  };

  const getItemContent = (itemId: string) => {
    return items.find((item) => item.id === itemId)?.content;
  };

  return (
    <div className="my-6 p-6 border border-orange-500/30 rounded-lg bg-orange-500/5">
      <div className="mb-4 font-medium text-orange-300 text-lg">{question}</div>
      <div className="space-y-3">
        {currentOrder.map((itemId, index) => {
          const isCorrectPosition =
            showFeedback && correctOrder[index] === itemId;
          const correctPosition = correctOrder.indexOf(itemId) + 1;

          let itemClass = 'p-3 rounded-lg border flex items-center space-x-3';
          if (showFeedback) {
            if (isCorrectPosition) {
              itemClass += ' bg-green-600/20 border-green-500/50';
            } else {
              itemClass += ' bg-red-600/20 border-red-500/50';
            }
          } else {
            itemClass += ' border-slate-600/50 bg-slate-700/20';
          }

          return (
            <div key={itemId} className={itemClass}>
              <div className="flex items-center space-x-2">
                <span className="text-slate-400 font-mono text-sm w-6">
                  {index + 1}.
                </span>
                {!showFeedback && (
                  <div className="flex flex-col space-y-1">
                    <button
                      onClick={() => index > 0 && moveItem(index, index - 1)}
                      disabled={index === 0}
                      className="text-orange-400 hover:text-orange-300 disabled:opacity-30 disabled:cursor-not-allowed"
                    >
                      ↑
                    </button>
                    <button
                      onClick={() =>
                        index < currentOrder.length - 1 &&
                        moveItem(index, index + 1)
                      }
                      disabled={index === currentOrder.length - 1}
                      className="text-orange-400 hover:text-orange-300 disabled:opacity-30 disabled:cursor-not-allowed"
                    >
                      ↓
                    </button>
                  </div>
                )}
              </div>
              <span className="text-slate-200 flex-1">
                {getItemContent(itemId)}
              </span>
              {showFeedback && (
                <div className="flex items-center space-x-2">
                  {isCorrectPosition ? (
                    <Check size={20} className="text-green-400" />
                  ) : (
                    <div className="flex items-center space-x-1">
                      <X size={20} className="text-red-400" />
                      <span className="text-xs text-red-400">
                        → {correctPosition}
                      </span>
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
      {showFeedback && explanation && (
        <div className="mt-4 p-3 bg-slate-700/30 rounded-lg">
          <div className="text-sm text-slate-300">
            <strong className="text-orange-300">Explication :</strong>{' '}
            {explanation}
          </div>
        </div>
      )}
    </div>
  );
};

// Question à trous
interface QuestionFillInTheBlankProps extends BaseQuestionProps {
  template: string; // Texte avec des placeholders comme "La dérivée de x² est ___"
  blanks: { id: string; answer: string }[];
  onAnswerChange: (
    id: string,
    blanks: { id: string; answer: string }[]
  ) => void;
  correctAnswers: Record<string, string>;
}

export const QuestionFillInTheBlank: React.FC<QuestionFillInTheBlankProps> = ({
  id,
  question,
  template,
  blanks,
  onAnswerChange,
  explanation,
  showFeedback = false,
  correctAnswers,
  isCorrect,
}) => {
  const updateBlank = (blankId: string, value: string) => {
    const updatedBlanks = blanks.map((blank) =>
      blank.id === blankId ? { ...blank, answer: value } : blank
    );
    onAnswerChange(id, updatedBlanks);
  };

  const renderTemplate = () => {
    let parts = template.split('___');
    let result: React.ReactNode[] = [];

    parts.forEach((part, index) => {
      result.push(<span key={`text-${index}`}>{part}</span>);

      if (index < parts.length - 1) {
        const blankId = `blank-${index}`;
        const blank = blanks.find((b) => b.id === blankId);
        const isCorrect =
          showFeedback && correctAnswers[blankId] === blank?.answer;
        const isIncorrect =
          showFeedback &&
          blank?.answer &&
          correctAnswers[blankId] !== blank?.answer;

        let inputClass =
          'inline-block mx-1 px-2 py-1 border rounded text-center min-w-[80px]';
        if (showFeedback) {
          if (isCorrect) {
            inputClass += ' bg-green-600/20 border-green-500/50 text-green-300';
          } else if (isIncorrect) {
            inputClass += ' bg-red-600/20 border-red-500/50 text-red-300';
          } else {
            inputClass += ' border-slate-600/50 bg-slate-700/20';
          }
        } else {
          inputClass += ' border-slate-600/50 bg-slate-700/20 text-slate-200';
        }

        result.push(
          <input
            key={`blank-${index}`}
            type="text"
            value={blank?.answer || ''}
            onChange={(e) => updateBlank(blankId, e.target.value)}
            className={inputClass}
            disabled={showFeedback}
            placeholder="..."
          />
        );
      }
    });

    return result;
  };

  return (
    <div className="my-6 p-6 border border-yellow-500/30 rounded-lg bg-yellow-500/5">
      <div className="mb-4 font-medium text-yellow-300 text-lg">{question}</div>
      <div className="text-slate-200 text-lg leading-relaxed mb-4">
        {renderTemplate()}
      </div>
      {showFeedback && (
        <div className="mt-4 p-3 bg-slate-700/30 rounded-lg">
          <div className="text-sm text-slate-300 mb-2">
            <strong className="text-yellow-300">Réponses correctes :</strong>
          </div>
          {Object.entries(correctAnswers).map(([blankId, correctAnswer]) => (
            <div key={blankId} className="text-sm text-slate-300">
              Trou {blankId.split('-')[1]}:{' '}
              <span className="text-green-400">{correctAnswer}</span>
            </div>
          ))}
        </div>
      )}
      {showFeedback && explanation && (
        <div className="mt-4 p-3 bg-slate-700/30 rounded-lg">
          <div className="text-sm text-slate-300">
            <strong className="text-yellow-300">Explication :</strong>{' '}
            {explanation}
          </div>
        </div>
      )}
    </div>
  );
};

// Question Vrai/Faux
interface QuestionStatementTrueFalseProps extends BaseQuestionProps {
  statements: { id: string; statement: React.ReactNode }[];
  answers: Record<string, boolean | null>;
  onAnswerChange: (id: string, answers: Record<string, boolean | null>) => void;
  correctAnswers: Record<string, boolean>;
}

export const QuestionStatementTrueFalse: React.FC<
  QuestionStatementTrueFalseProps
> = ({
  id,
  question,
  statements,
  answers,
  onAnswerChange,
  explanation,
  showFeedback = false,
  correctAnswers,
  isCorrect,
}) => {
  const updateAnswer = (statementId: string, value: boolean | null) => {
    const updatedAnswers = { ...answers, [statementId]: value };
    onAnswerChange(id, updatedAnswers);
  };

  return (
    <div className="my-6 p-6 border border-indigo-500/30 rounded-lg bg-indigo-500/5">
      <div className="mb-4 font-medium text-indigo-300 text-lg">{question}</div>
      <div className="space-y-4">
        {statements.map((statement) => {
          const userAnswer = answers[statement.id];
          const correctAnswer = correctAnswers[statement.id];
          const isCorrect = showFeedback && userAnswer === correctAnswer;
          const isIncorrect =
            showFeedback && userAnswer !== null && userAnswer !== correctAnswer;

          let containerClass = 'p-4 rounded-lg border';
          if (showFeedback) {
            if (isCorrect) {
              containerClass += ' bg-green-600/20 border-green-500/50';
            } else if (isIncorrect) {
              containerClass += ' bg-red-600/20 border-red-500/50';
            } else {
              containerClass += ' border-slate-600/50';
            }
          } else {
            containerClass += ' border-slate-600/50 bg-slate-700/20';
          }

          return (
            <div key={statement.id} className={containerClass}>
              <div className="mb-3 text-slate-200">{statement.statement}</div>
              <div className="flex items-center space-x-4">
                <label className="flex items-center space-x-2 cursor-pointer">
                  <input
                    type="radio"
                    name={`${id}-${statement.id}`}
                    checked={userAnswer === true}
                    onChange={() => updateAnswer(statement.id, true)}
                    className="w-4 h-4 text-green-500 focus:ring-green-500"
                    disabled={showFeedback}
                  />
                  <span className="text-green-400">Vrai</span>
                </label>
                <label className="flex items-center space-x-2 cursor-pointer">
                  <input
                    type="radio"
                    name={`${id}-${statement.id}`}
                    checked={userAnswer === false}
                    onChange={() => updateAnswer(statement.id, false)}
                    className="w-4 h-4 text-red-500 focus:ring-red-500"
                    disabled={showFeedback}
                  />
                  <span className="text-red-400">Faux</span>
                </label>
                {showFeedback && (
                  <div className="flex items-center space-x-2">
                    {isCorrect ? (
                      <Check size={20} className="text-green-400" />
                    ) : isIncorrect ? (
                      <X size={20} className="text-red-400" />
                    ) : null}
                    <span className="text-xs text-slate-400">
                      (Correct: {correctAnswer ? 'Vrai' : 'Faux'})
                    </span>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
      {showFeedback && explanation && (
        <div className="mt-4 p-3 bg-slate-700/30 rounded-lg">
          <div className="text-sm text-slate-300">
            <strong className="text-indigo-300">Explication :</strong>{' '}
            {explanation}
          </div>
        </div>
      )}
    </div>
  );
};

// Question d'évaluation de code
interface QuestionCodeEvaluationProps extends BaseQuestionProps {
  code: string;
  language: string;
  options: { value: string; label: React.ReactNode }[];
  selectedAnswer: string | null;
  onAnswerChange: (id: string, answer: string) => void;
  correctAnswer: string;
}

export const QuestionCodeEvaluation: React.FC<QuestionCodeEvaluationProps> = ({
  id,
  question,
  code,
  language,
  options,
  selectedAnswer,
  onAnswerChange,
  explanation,
  showFeedback = false,
  correctAnswer,
  isCorrect,
}) => {
  return (
    <div className="my-6 p-6 border border-teal-500/30 rounded-lg bg-teal-500/5">
      <div className="mb-4 font-medium text-teal-300 text-lg">{question}</div>

      <div className="mb-4 p-4 bg-slate-900 rounded-lg border border-slate-700">
        <div className="text-xs text-slate-400 mb-2 uppercase tracking-wide">
          {language}
        </div>
        <pre className="text-slate-200 text-sm overflow-x-auto">
          <code>{code}</code>
        </pre>
      </div>

      <div className="space-y-3">
        {options.map((option) => {
          const isSelected = selectedAnswer === option.value;
          const isOptionCorrect = option.value === correctAnswer;

          let optionClass =
            'p-3 rounded-lg border transition-all duration-200 cursor-pointer hover:bg-slate-700/30';

          if (showFeedback) {
            if (isOptionCorrect) {
              optionClass += ' bg-green-600/20 border-green-500/50';
            } else if (isSelected && !isOptionCorrect) {
              optionClass += ' bg-red-600/20 border-red-500/50';
            } else {
              optionClass += ' border-slate-600/50';
            }
          } else {
            if (isSelected) {
              optionClass += ' bg-teal-600/20 border-teal-500/50';
            } else {
              optionClass += ' border-slate-600/50';
            }
          }

          return (
            <label key={option.value} className={optionClass}>
              <div className="flex items-center space-x-3">
                <input
                  type="radio"
                  name={id}
                  value={option.value}
                  checked={isSelected}
                  onChange={() => onAnswerChange(id, option.value)}
                  className="w-4 h-4 text-teal-500 focus:ring-teal-500"
                  disabled={showFeedback}
                />
                <span className="text-slate-200 flex-1 font-mono">
                  {option.label}
                </span>
                {showFeedback && isOptionCorrect && (
                  <Check size={20} className="text-green-400" />
                )}
                {showFeedback && isSelected && !isOptionCorrect && (
                  <X size={20} className="text-red-400" />
                )}
              </div>
            </label>
          );
        })}
      </div>

      {showFeedback && explanation && (
        <div className="mt-4 p-3 bg-slate-700/30 rounded-lg">
          <div className="text-sm text-slate-300">
            <strong className="text-teal-300">Explication :</strong>{' '}
            {explanation}
          </div>
        </div>
      )}
    </div>
  );
};
