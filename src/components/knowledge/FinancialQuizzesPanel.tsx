import React, { useMemo, useState } from 'react';
import { Award, CheckCircle2, HelpCircle, RotateCcw, XCircle } from 'lucide-react';
import { SUBJECT_CATEGORIES, getKnowledgeCategory } from '../../data/knowledge/categories';
import {
  getQuizQuestions,
  scoreQuizAnswers,
} from '../../data/knowledge/quizzes';
import { KnowledgeDifficulty, KnowledgeSubjectCategorySlug } from '../../data/knowledge/types';

export const FinancialQuizzesPanel: React.FC = () => {
  const [selectedCategory, setSelectedCategory] =
    useState<KnowledgeSubjectCategorySlug>('investments');
  const [difficulty, setDifficulty] = useState<KnowledgeDifficulty | 'All'>('All');
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showScoreSummary, setShowScoreSummary] = useState(false);

  const questions = useMemo(
    () => getQuizQuestions({ categorySlug: selectedCategory, difficulty }),
    [selectedCategory, difficulty]
  );

  const safeIndex = Math.min(currentIndex, Math.max(0, questions.length - 1));
  const currentQuestion = questions[safeIndex];
  const score = useMemo(
    () => scoreQuizAnswers(questions, selectedAnswers),
    [questions, selectedAnswers]
  );

  const resetQuiz = (
    nextCategory: KnowledgeSubjectCategorySlug = selectedCategory,
    nextDifficulty: KnowledgeDifficulty | 'All' = difficulty
  ) => {
    setSelectedCategory(nextCategory);
    setDifficulty(nextDifficulty);
    setSelectedAnswers({});
    setCurrentIndex(0);
    setShowScoreSummary(false);
  };

  const handleSelectOption = (questionId: string, optionIndex: number) => {
    if (typeof selectedAnswers[questionId] === 'number') return;
    setSelectedAnswers((prev) => ({ ...prev, [questionId]: optionIndex }));
  };

  const activeCategoryMeta = getKnowledgeCategory(selectedCategory);

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-gold/20 bg-surface-card p-5 sm:p-6 space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <h2 className="font-serif text-xl sm:text-2xl font-bold text-stone-900 dark:text-white">
              Financial Literacy Quizzes (7 Categories)
            </h2>
            <p className="text-sm text-muted-foreground mt-1">
              Test practical understanding across Beginner and Intermediate questions with instant explanations—no account or registration needed.
            </p>
          </div>

          <div
            role="group"
            aria-label="Quiz difficulty filter"
            className="inline-flex items-center p-1 rounded-xl bg-bg-dark-2 dark:bg-zinc-900 border border-gold/15 self-start shrink-0"
          >
            {(['All', 'Beginner', 'Intermediate'] as const).map((level) => (
              <button
                key={level}
                type="button"
                onClick={() => resetQuiz(selectedCategory, level)}
                aria-pressed={difficulty === level}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                  difficulty === level
                    ? 'bg-gold text-stone-950'
                    : 'text-muted-foreground hover:text-stone-900 dark:hover:text-white'
                }`}
              >
                {level === 'All' ? 'All Levels' : level}
              </button>
            ))}
          </div>
        </div>

        {/* Category Pills / Tabs */}
        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Quiz category selector">
          {SUBJECT_CATEGORIES.map((cat) => {
            const isSelected = cat.slug === selectedCategory;
            return (
              <button
                key={cat.slug}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => resetQuiz(cat.slug as KnowledgeSubjectCategorySlug, difficulty)}
                className={`px-3.5 py-2 rounded-xl text-xs font-semibold border transition-colors cursor-pointer whitespace-nowrap ${
                  isSelected
                    ? 'border-gold bg-gold/15 text-stone-900 dark:text-white'
                    : 'border-gold/15 bg-bg-dark dark:bg-zinc-900/50 text-muted-foreground hover:border-gold/40'
                }`}
              >
                {cat.number}. {cat.shortName}
              </button>
            );
          })}
        </div>
      </div>

      {/* Quiz Runner or Final Scorecard */}
      {showScoreSummary ? (
        <div className="rounded-2xl border border-gold/25 bg-surface-card p-6 sm:p-8 text-center space-y-5 max-w-2xl mx-auto">
          <Award className="w-10 h-10 mx-auto text-gold-dim dark:text-gold" />
          <div>
            <div className="text-xs font-semibold uppercase tracking-wider text-gold-dim dark:text-gold mb-1">
              {activeCategoryMeta?.name} &middot; {difficulty}
            </div>
            <h3 className="font-serif text-2xl sm:text-3xl font-bold text-stone-900 dark:text-white">
              Score: {score.correctCount} / {score.totalQuestions} ({score.percentage}%)
            </h3>
            <p className="text-sm text-muted-foreground mt-2">
              {score.percentage >= 80
                ? 'Strong grasp of core concepts across this subject.'
                : score.percentage >= 50
                  ? 'Good foundation—review the article explanations for missed concepts.'
                  : 'Great starting point! Explore the Knowledge Centre guides in this category and retake the quiz.'}
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => resetQuiz(selectedCategory, difficulty)}
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-gold text-stone-950 text-xs font-bold cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Restart Quiz</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setShowScoreSummary(false);
                setCurrentIndex(0);
              }}
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl border border-gold/30 text-xs font-semibold text-stone-900 dark:text-white hover:border-gold cursor-pointer"
            >
              <span>Review Answers</span>
            </button>
          </div>
        </div>
      ) : currentQuestion ? (
        <div className="rounded-2xl border border-gold/20 bg-surface-card p-6 sm:p-8 space-y-6">
          {/* Progress Indicator */}
          <div className="space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-muted-foreground">
              <span>
                <strong className="text-stone-900 dark:text-white">
                  {activeCategoryMeta?.shortName}
                </strong>{' '}
                &middot; Question {safeIndex + 1} of {questions.length} &middot; {currentQuestion.difficulty}
              </span>
              <span className="tabular-nums font-semibold text-emerald-700 dark:text-emerald-400">
                Score so far: {score.correctCount}/{score.answeredCount}
              </span>
            </div>
            <div className="h-2 w-full rounded-full bg-bg-dark-2 dark:bg-zinc-800 overflow-hidden">
              <div
                className="h-full rounded-full bg-emerald-600 dark:bg-emerald-500 transition-all duration-300"
                style={{ width: `${((safeIndex + 1) / questions.length) * 100}%` }}
              />
            </div>
          </div>

          <h3 className="font-serif text-lg sm:text-xl font-bold text-stone-900 dark:text-white leading-snug">
            {currentQuestion.question}
          </h3>

          {/* Options */}
          <div className="space-y-2.5">
            {currentQuestion.options.map((opt, idx) => {
              const userChoice = selectedAnswers[currentQuestion.id];
              const isAnswered = typeof userChoice === 'number';
              const isUserPick = userChoice === idx;
              const isCorrectOption = currentQuestion.correctIndex === idx;

              let styleClass =
                'border-gold/20 bg-bg-dark dark:bg-zinc-900/60 hover:border-gold text-stone-800 dark:text-stone-200';
              if (isAnswered) {
                if (isCorrectOption) {
                  styleClass =
                    'border-emerald-600 bg-emerald-50 dark:bg-emerald-950/35 text-emerald-900 dark:text-emerald-200';
                } else if (isUserPick) {
                  styleClass =
                    'border-rose-500 bg-rose-50 dark:bg-rose-950/35 text-rose-900 dark:text-rose-200';
                } else {
                  styleClass =
                    'border-gold/10 bg-bg-dark/60 dark:bg-zinc-900/30 text-muted-foreground opacity-80';
                }
              }

              return (
                <button
                  key={idx}
                  type="button"
                  disabled={isAnswered}
                  onClick={() => handleSelectOption(currentQuestion.id, idx)}
                  className={`w-full text-left flex items-start gap-3 rounded-xl border p-4 text-sm transition-colors ${
                    isAnswered ? 'cursor-default' : 'cursor-pointer'
                  } ${styleClass}`}
                >
                  <span className="font-mono text-xs font-bold mt-0.5 shrink-0">
                    {String.fromCharCode(65 + idx)}.
                  </span>
                  <span className="flex-1 leading-relaxed">{opt}</span>
                  {isAnswered && isCorrectOption && (
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                  )}
                  {isAnswered && isUserPick && !isCorrectOption && (
                    <XCircle className="w-4 h-4 text-rose-600 dark:text-rose-400 shrink-0 mt-0.5" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Instant Explanation */}
          {typeof selectedAnswers[currentQuestion.id] === 'number' && (
            <div className="rounded-xl border border-gold/25 bg-bg-dark-2/75 dark:bg-zinc-900/70 p-4 space-y-1.5">
              <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-gold-dim dark:text-gold">
                <HelpCircle className="w-3.5 h-3.5" />
                <span>Explanation</span>
              </div>
              <p className="text-sm text-stone-800 dark:text-stone-200 leading-relaxed">
                {currentQuestion.explanation}
              </p>
            </div>
          )}

          {/* Navigation Controls */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-gold/10">
            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={safeIndex === 0}
                onClick={() => setCurrentIndex((i) => Math.max(0, i - 1))}
                className="px-3.5 py-2 rounded-lg border border-gold/25 text-xs font-semibold text-stone-800 dark:text-stone-200 disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
              >
                Previous
              </button>
              <button
                type="button"
                onClick={() => resetQuiz(selectedCategory, difficulty)}
                className="inline-flex items-center gap-1 px-3 py-2 rounded-lg text-xs font-medium text-muted-foreground hover:text-stone-900 dark:hover:text-white cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Restart</span>
              </button>
            </div>

            {safeIndex < questions.length - 1 ? (
              <button
                type="button"
                onClick={() => setCurrentIndex((i) => Math.min(questions.length - 1, i + 1))}
                className="px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold cursor-pointer"
              >
                Next Question
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setShowScoreSummary(true)}
                className="px-4 py-2 rounded-lg bg-gold text-stone-950 text-xs font-bold cursor-pointer"
              >
                View Final Score
              </button>
            )}
          </div>
        </div>
      ) : null}
    </div>
  );
};
