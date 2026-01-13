"use client";

import { useState, useEffect } from "react";
import { supabase } from "@/lib/supabase";

interface QuizQuestion {
  id: string;
  lesson_id: number;
  question: string;
  options: string[]; // Array of option strings from database
  correct_answer_index: number; // Integer: 0, 1, 2, or 3
}

interface QuizModalProps {
  lessonId: number;
  userId: string;
  isOpen: boolean;
  onClose: () => void;
  onComplete: () => void;
}

export default function QuizModal({
  lessonId,
  userId,
  isOpen,
  onClose,
  onComplete,
}: QuizModalProps) {
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null); // Store index (0, 1, 2, 3)
  const [answers, setAnswers] = useState<Record<number, number>>({}); // Store index for each question
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);
  const [isPassed, setIsPassed] = useState(false);
  const [noRowsFound, setNoRowsFound] = useState(false);

  // Fetch questions from Supabase
  useEffect(() => {
    if (isOpen && lessonId) {
      setNoRowsFound(false);
      setQuestions([]);
      setCurrentQuestionIndex(0);
      setSelectedAnswer(null);
      setAnswers({});
      setShowResult(false);
      setScore(0);
      setIsPassed(false);
      fetchQuestions();
    }
  }, [isOpen, lessonId]);

  const fetchQuestions = async () => {
    try {
      setLoading(true);
      // Format lesson_id as exact string format: 'lesson-1', 'lesson-2', etc.
      // The database uses text IDs, not numbers
      const lessonIdString = `lesson-${lessonId}`;
      
      console.log("=== Quiz Query Debug ===");
      console.log("Input lessonId (number):", lessonId);
      console.log("Formatted lessonIdString (text):", lessonIdString);
      console.log("Executing query: supabase.from('quiz_questions').select('*').eq('lesson_id', 'lesson-1')");
      
      const { data, error } = await supabase
        .from("quiz_questions")
        .select("*")
        .eq("lesson_id", lessonIdString) // Using exact string format like 'lesson-1'
        .order("id");

      if (error) {
        console.error("Supabase query error:", error);
        console.error("Error details:", JSON.stringify(error, null, 2));
        throw error;
      }

      console.log("Raw response data:", data);
      console.log("Number of questions found:", data?.length || 0);
      if (data && data.length > 0) {
        console.log("First question sample:", {
          id: data[0].id,
          lesson_id: data[0].lesson_id,
          question: data[0].question?.substring(0, 50) + "...",
          correct_answer_index: data[0].correct_answer_index,
          options: data[0].options,
          options_type: Array.isArray(data[0].options) ? "array" : typeof data[0].options,
        });
      }
      console.log("========================");

      if (data && data.length > 0) {
        setQuestions(data);
        setCurrentQuestionIndex(0);
        setSelectedAnswer(null);
        setAnswers({});
        setShowResult(false);
        setNoRowsFound(false);
      } else {
        // Database connected but no rows found
        console.error("Database connected but no rows found");
        console.error("Query was: lesson_id =", lessonIdString);
        console.error("Make sure your quiz_questions table has rows with lesson_id =", lessonIdString);
        setQuestions([]); // Ensure questions array is empty to show error message
        setNoRowsFound(true);
      }
    } catch (error) {
      console.error("Error fetching questions:", error);
      setQuestions([]); // Ensure questions array is empty on error
      setNoRowsFound(false); // This is a connection/query error, not "no rows"
    } finally {
      setLoading(false);
    }
  };

  const handleAnswerSelect = (answerIndex: number) => {
    console.log("Answer selected (index):", answerIndex);
    setSelectedAnswer(answerIndex);
  };

  const handleNext = () => {
    if (selectedAnswer !== null) {
      const newAnswers = {
        ...answers,
        [currentQuestionIndex]: selectedAnswer,
      };
      console.log(`Saving answer for question ${currentQuestionIndex + 1}:`, selectedAnswer);
      console.log("All answers so far:", newAnswers);
      setAnswers(newAnswers);

      if (currentQuestionIndex < questions.length - 1) {
        setCurrentQuestionIndex(currentQuestionIndex + 1);
        setSelectedAnswer(newAnswers[currentQuestionIndex + 1] ?? null);
      } else {
        // Quiz completed, calculate score
        console.log("Quiz completed! Calculating score...");
        calculateScore(newAnswers);
      }
    }
  };

  const handlePrevious = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1);
      setSelectedAnswer(answers[currentQuestionIndex - 1] ?? null);
    }
  };

  const calculateScore = async (finalAnswers: Record<number, number>) => {
    console.log("=== Score Calculation Debug ===");
    console.log("Final answers (indices):", finalAnswers);
    console.log("Questions:", questions);
    
    let correctCount = 0;
    questions.forEach((question, index) => {
      const userSelectedIndex = finalAnswers[index];
      const correctAnswerIndex = question.correct_answer_index;
      
      console.log(`Question ${index + 1}:`);
      console.log(`  User selected index: ${userSelectedIndex}`);
      console.log(`  Correct answer index: ${correctAnswerIndex}`);
      console.log(`  Match: ${userSelectedIndex === correctAnswerIndex}`);
      
      // Compare numbers directly - no toLowerCase needed
      if (userSelectedIndex === correctAnswerIndex) {
        correctCount++;
        console.log(`  ✓ Correct!`);
      } else {
        console.log(`  ✗ Incorrect`);
      }
    });

    const percentage = (correctCount / questions.length) * 100;
    console.log(`Total correct: ${correctCount} out of ${questions.length}`);
    console.log(`Percentage: ${percentage}%`);
    console.log(`Passed (>=80%): ${percentage >= 80}`);
    console.log("==============================");

    setScore(percentage);
    setIsPassed(percentage >= 80);
    setShowResult(true);

    // Save to user_progress if passed
    if (percentage >= 80) {
      await saveProgress(percentage, correctCount, questions.length);
    }
  };

  const saveProgress = async (
    percentage: number,
    correctCount: number,
    totalQuestions: number
  ) => {
    try {
      setSubmitting(true);
      const { error } = await supabase.from("user_progress").insert({
        user_id: userId,
        lesson_id: lessonId,
        quiz_score: percentage,
        correct_answers: correctCount,
        total_questions: totalQuestions,
        completed_at: new Date().toISOString(),
      });

      if (error) throw error;
    } catch (error) {
      console.error("Error saving progress:", error);
    } finally {
      setSubmitting(false);
    }
  };

  const handleClose = () => {
    // Reset all quiz state
    setShowResult(false);
    setCurrentQuestionIndex(0);
    setSelectedAnswer(null);
    setAnswers({});
    setScore(0);
    setIsPassed(false);
    setNoRowsFound(false);
    setSubmitting(false);
    onClose();
  };

  const handleComplete = () => {
    handleClose();
    if (isPassed) {
      onComplete();
    }
  };

  if (!isOpen) return null;

  const currentQuestion = questions[currentQuestionIndex];
  const progress = ((currentQuestionIndex + 1) / questions.length) * 100;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm">
      <div className="relative mx-4 w-full max-w-2xl rounded-3xl border border-white/10 bg-slate-950 p-6 shadow-2xl sm:p-8">
        {/* Close button */}
        <button
          onClick={handleClose}
          className="absolute right-4 top-4 rounded-full p-2 text-slate-400 transition hover:bg-slate-800 hover:text-slate-200"
          aria-label="Close quiz"
        >
          <svg
            className="h-5 w-5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </button>

        {loading ? (
          <div className="py-12 text-center">
            <div className="mx-auto mb-4 h-12 w-12 animate-spin rounded-full border-4 border-slate-700 border-t-rose-500" />
            <p className="text-sm text-slate-400">Loading quiz questions...</p>
          </div>
        ) : showResult ? (
          // Results screen
          <div className="text-center">
            <div
              className={`mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full ${
                isPassed
                  ? "bg-emerald-500/20 border-2 border-emerald-500"
                  : "bg-rose-500/20 border-2 border-rose-500"
              }`}
            >
              {isPassed ? (
                <svg
                  className="h-10 w-10 text-emerald-400"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M5 13l4 4L19 7"
                  />
                </svg>
              ) : (
                <svg
                  className="h-10 w-10 text-rose-400"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              )}
            </div>

            <h2
              className={`mb-2 text-2xl font-semibold ${
                isPassed ? "text-emerald-400" : "text-rose-400"
              }`}
            >
              {isPassed ? "Lesson Completed!" : "Quiz Failed"}
            </h2>

            <p className="mb-6 text-slate-300">
              You scored{" "}
              <span className="font-semibold text-slate-50">{score.toFixed(0)}%</span>{" "}
              ({Math.round((score / 100) * questions.length)} out of{" "}
              {questions.length} questions)
            </p>

            {isPassed ? (
              <div className="mb-6 rounded-lg border border-emerald-500/40 bg-emerald-500/10 p-4">
                <p className="text-sm text-emerald-200">
                  🎉 Congratulations! You&apos;ve successfully completed this
                  lesson. Your progress has been saved.
                </p>
              </div>
            ) : (
              <div className="mb-6 rounded-lg border border-rose-500/40 bg-rose-500/10 p-4">
                <p className="text-sm text-rose-200">
                  You need to score at least 80% to complete this lesson. Review
                  the material and try again!
                </p>
              </div>
            )}

            <button
              onClick={handleComplete}
              disabled={submitting}
              className="inline-flex items-center justify-center rounded-full bg-white px-6 py-3 text-sm font-semibold tracking-tight text-slate-950 shadow-lg shadow-rose-500/20 transition hover:-translate-y-0.5 hover:bg-slate-100 disabled:opacity-50"
            >
              {submitting ? "Saving..." : "Close"}
            </button>
          </div>
        ) : currentQuestion ? (
          // Quiz question screen
          <div>
            {/* Progress bar */}
            <div className="mb-6">
              <div className="mb-2 flex items-center justify-between text-xs text-slate-400">
                <span>Question {currentQuestionIndex + 1} of {questions.length}</span>
                <span>{Math.round(progress)}%</span>
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-slate-800">
                <div
                  className="h-full bg-gradient-to-r from-rose-400 to-orange-300 transition-all"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>

            {/* Question */}
            <h2 className="mb-6 text-lg font-semibold text-slate-50 sm:text-xl">
              {currentQuestion.question}
            </h2>

            {/* Answer options */}
            <div className="mb-6 space-y-3">
              {(() => {
                // Progress Guard: Check if options exists and is a valid array
                if (!currentQuestion.options || !Array.isArray(currentQuestion.options)) {
                  return (
                    <div className="rounded-lg border border-rose-500/40 bg-rose-500/10 p-4">
                      <p className="text-sm font-semibold text-rose-200">
                        Database error: Options field is not a valid list.
                      </p>
                      <p className="mt-1 text-xs text-rose-300/80">
                        Expected an array, but received: {typeof currentQuestion.options}
                      </p>
                    </div>
                  );
                }

                // Use question.options.map() to show buttons
                return currentQuestion.options.map((optionText, index) => (
                  <button
                    key={index}
                    onClick={() => handleAnswerSelect(index)}
                    className={`w-full rounded-lg border p-4 text-left transition ${
                      selectedAnswer === index
                        ? "border-rose-500/40 bg-rose-500/10 text-slate-50"
                        : "border-white/10 bg-slate-900/60 text-slate-300 hover:border-white/20 hover:bg-slate-900/80"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="flex-1">{optionText}</span>
                      {selectedAnswer === index && (
                        <svg
                          className="h-5 w-5 text-rose-400"
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path
                            fillRule="evenodd"
                            d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                            clipRule="evenodd"
                          />
                        </svg>
                      )}
                    </div>
                  </button>
                ));
              })()}
            </div>

            {/* Navigation buttons */}
            <div className="flex items-center justify-between gap-4">
              <button
                onClick={handlePrevious}
                disabled={currentQuestionIndex === 0}
                className="rounded-full border border-white/15 bg-slate-900/70 px-6 py-2.5 text-sm font-medium text-slate-300 transition hover:border-white/40 hover:bg-slate-800 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Previous
              </button>

              <button
                onClick={handleNext}
                disabled={selectedAnswer === null}
                className="inline-flex items-center justify-center rounded-full bg-white px-6 py-2.5 text-sm font-semibold tracking-tight text-slate-950 shadow-lg shadow-rose-500/20 transition hover:-translate-y-0.5 hover:bg-slate-100 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:translate-y-0"
              >
                {currentQuestionIndex === questions.length - 1
                  ? "Submit Quiz"
                  : "Next"}
              </button>
            </div>
          </div>
        ) : noRowsFound && questions.length === 0 ? (
          <div className="py-12 text-center">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full border-2 border-rose-500/40 bg-rose-500/10">
              <svg
                className="h-8 w-8 text-rose-400"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
                />
              </svg>
            </div>
            <h3 className="mb-2 text-lg font-semibold text-slate-50">
              Database connected but no rows found
            </h3>
            <p className="text-sm text-slate-400">
              No quiz questions found for lesson-{lessonId}. Please check your Supabase quiz_questions table.
            </p>
          </div>
        ) : questions.length === 0 ? (
          <div className="py-12 text-center">
            <p className="text-slate-400">No questions available for this lesson.</p>
          </div>
        ) : null}
      </div>
    </div>
  );
}
