import React, { useMemo, useState } from 'react';
import { Award, CheckCircle2, HelpCircle, RotateCcw, XCircle } from 'lucide-react';
import { SUBJECT_CATEGORIES, getKnowledgeCategory } from '../../data/knowledge/categories';
import {
  getQuizQuestions,
  scoreQuizAnswers,
} from '../../data/knowledge/quizzes';
import { KnowledgeDifficulty, KnowledgeSubjectCategorySlug } from '../../data/knowledge/types';
import { PremiumCard } from '../premium';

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
      <PremiumCard className="p-5 sm:p-7 space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-[#1D1D1F] dark:text-[#F5F5F7]">
              Financial Literacy Quizzes (7 Categories)
            </h2>
            <p className="text-sm text-[#6E6E73] dark:text-[#A1A1A6] mt-1">
              Test practical understanding across Beginner and Intermediate questions with instant explanations—no account or registration needed.
            </p>
          </div>

          <div
            role="group"
            aria-label="Quiz difficulty filter"
            className="inline-flex items-center p-1 rounded-full bg-[#F5F5F7] dark:bg-[#161618] border border-[#E5E7EB] dark:border-white/10 self-start shrink-0"
          >
            {(['All', 'Beginner', 'Intermediate'] as const).map((level) => (
              <button
                key={level}
                type="button"
                onClick={() => resetQuiz(selectedCategory, level)}
                aria-pressed={difficulty === level}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                  difficulty === level
                    ? 'bg-[#1D1D1F] text-white dark:bg-[#059669]'
                    : 'text-[#6E6E73] dark:text-[#A1A1A6] hover:text-[#1D1D1F] dark:hover:text-white'
                }`}
              >
                {level === 'All' ? 'All Levels' : level}
              </button>
            ))}
          </div>
        </div>

        {/* Category Tabs */}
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
                className={`px-3.5 py-2 rounded-full text-xs font-semibold border transition-colors cursor-pointer whitespace-nowrap ${
                  isSelected
                    ? 'border-[#059669] bg-[#059669]/10 text-[#047857] dark:text-[#34D399]'
                    : 'border-[#E5E7EB] dark:border-white/10 bg-[#F5F5F7] dark:bg-[#161618] text-[#6E6E73] dark:text-[#A1A1A6] hover:border-[#059669]/40'
                }`}
              >
                {cat.number}. {cat.shortName}
              </button>
            );
          })}
        </div>
      </PremiumCard>

      {/* Quiz Runner or Final Scorecard */}
      {showScoreSummary ? (
        <PremiumCard className="p-7 sm:p-10 text-center space-y-5 max-w-2xl mx-auto">
          <Award className="w-10 h-10 mx-auto text-[#D4AF37]" aria-hidden="true" />
          <div>
            <div className="text-xs font-semibold uppercase tracking-[0.16em] text-[#059669] dark:text-[#34D399] mb-1.5">
              {activeCategoryMeta?.name} &middot; {difficulty}
            </div>
            <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#1D1D1F] dark:text-[#F5F5F7] tabular-nums">
              Score: {score.correctCount} / {score.totalQuestions} ({score.percentage}%)
            </h3>
            <p className="text-sm text-[#6E6E73] dark:text-[#A1A1A6] mt-2 leading-relaxed">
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
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#059669] hover:bg-[#047857] text-white text-xs font-semibold cursor-pointer transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Restart Quiz</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setShowScoreSummary(false);
                setCurrentIndex(0);
              }}
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full border border-[#E5E7EB] dark:border-white/15 text-xs font-semibold text-[#1D1D1F] dark:text-[#F5F5F7] hover:border-[#059669]/50 cursor-pointer transition-colors"
            >
              <span>Review Answers</span>
            </button>
          </div>
        </PremiumCard>
      ) : currentQuestion ? (
        <PremiumCard className="p-6 sm:p-8 lg:p-9 space-y-6">
          {/* Progress Indicator */}
          <div className="space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#6E6E73] dark:text-[#A1A1A6]">
              <span>
                <strong className="font-semibold text-[#1D1D1F] dark:text-[#F5F5F7]">
                  {activeCategoryMeta?.shortName}
                </strong>{' '}
                &middot; Question {safeIndex + 1} of {questions.length} &middot; {currentQuestion.difficulty}
              </span>
              <span className="tabular-nums font-semibold text-[#059669] dark:text-[#34D399]">
                Score so far: {score.correctCount}/{score.answeredCount}
              </span>
            </div>
            <div className="h-1.5 w-full rounded-full bg-[#F5F5F7] dark:bg-[#161618] overflow-hidden">
              <div
                className="h-full rounded-full bg-[#059669] transition-all duration-300"
                style={{ width: `${((safeIndex + 1) / questions.length) * 100}%` }}
              />
            </div>
          </div>

          <h3 className="text-lg sm:text-xl font-bold tracking-tight text-[#1D1D1F] dark:text-[#F5F5F7] leading-snug">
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
                'border-[#E5E7EB] dark:border-white/10 bg-[#F5F5F7] dark:bg-[#161618] hover:border-[#059669]/55 text-[#1D1D1F] dark:text-[#F5F5F7]';
              if (isAnswered) {
                if (isCorrectOption) {
                  styleClass =
                    'border-[#059669] bg-[#059669]/8 dark:bg-[#059669]/18 text-[#047857] dark:text-[#A7F3D0]';
                } else if (isUserPick) {
                  styleClass =
                    'border-rose-500 bg-rose-500/8 text-rose-800 dark:text-rose-200';
                } else {
                  styleClass =
                    'border-[#E5E7EB] dark:border-white/8 bg-[#F5F5F7]/60 dark:bg-[#161618]/50 text-[#6E6E73] dark:text-[#A1A1A6] opacity-75';
                }
              }

              return (
                <button
                  key={idx}
                  type="button"
                  disabled={isAnswered}
                  onClick={() => handleSelectOption(currentQuestion.id, idx)}
                  className={`w-full text-left flex items-start gap-3 rounded-2xl border p-4 text-sm transition-colors ${
                    isAnswered ? 'cursor-default' : 'cursor-pointer'
                  } ${styleClass}`}
                >
                  <span className="font-mono text-xs font-bold mt-0.5 shrink-0">
                    {String.fromCharCode(65 + idx)}.
                  </span>
                  <span className="flex-1 leading-relaxed">{opt}</span>
                  {isAnswered && isCorrectOption && (
                    <CheckCircle2 className="w-4 h-4 text-[#059669] dark:text-[#34D399] shrink-0 mt-0.5" aria-hidden="true" />
                  )}
                  {isAnswered && isUserPick && !isCorrectOption && (
                    <XCircle className="w-4 h-4 text-rose-600 dark:text-rose-400 shrink-0 mt-0.5" aria-hidden="true" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Instant Explanation */}
          {typeof selectedAnswers[currentQuestion.id] === 'number' && (
            <div className="rounded-2xl border border-[#D4AF37]/30 bg-[#F5F5F7] dark:bg-[#161618] p-4 sm:p-5 space-y-1.5">
              <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.14em] text-[#9A7418] dark:text-[#D4AF37]">
                <HelpCircle className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Explanation</span>
              </div>
              <p className="text-sm text-[#1D1D1F] dark:text-[#F5F5F7] leading-relaxed">
                {currentQuestion.explanation}
              </p>
            </div>
          )}

          {/* Navigation Controls */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-[#E5E7EB] dark:border-white/10">
            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={safeIndex === 0}
                onClick={() => setCurrentIndex((i) => Math.max(0, i - 1))}
                className="px-4 py-2 rounded-full border border-[#E5E7EB] dark:border-white/15 text-xs font-semibold text-[#1D1D1F] dark:text-[#F5F5F7] disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed transition-colors"
              >
                Previous
              </button>
              <button
                type="button"
                onClick={() => resetQuiz(selectedCategory, difficulty)}
                className="inline-flex items-center gap-1 px-3 py-2 rounded-full text-xs font-medium text-[#6E6E73] dark:text-[#A1A1A6] hover:text-[#1D1D1F] dark:hover:text-white cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Restart</span>
              </button>
            </div>

            {safeIndex < questions.length - 1 ? (
              <button
                type="button"
                onClick={() => setCurrentIndex((i) => Math.min(questions.length - 1, i + 1))}
                className="px-5 py-2 rounded-full bg-[#059669] hover:bg-[#047857] text-white text-xs font-semibold cursor-pointer transition-colors"
              >
                Next Question
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setShowScoreSummary(true)}
                className="px-5 py-2 rounded-full bg-[#1D1D1F] hover:bg-[#0F172A] dark:bg-[#D4AF37] dark:text-[#1D1D1F] text-white text-xs font-semibold cursor-pointer transition-colors"
              >
                View Final Score
              </button>
            )}
          </div>
        </PremiumCard>
      ) : null}
    </div>
  );
};
