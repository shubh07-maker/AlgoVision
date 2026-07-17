"use client";

import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  HelpCircle,
  Trophy,
  BookOpen,
  Lightbulb,
  Check,
  X,
  ArrowRight,
  RotateCcw,
} from "lucide-react";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from "@/components/ui/card";
import { getQuizForAlgo, QuizQuestion } from "@/config/quizzes";

export interface QuizPanelProps {
  algoKey: string;
  categorySlug: string;
}

export function QuizPanel({ algoKey, categorySlug }: QuizPanelProps) {
  const quizQuestions = React.useMemo(() => {
    return getQuizForAlgo(algoKey, categorySlug);
  }, [algoKey, categorySlug]);

  const [currentIdx, setCurrentIdx] = React.useState(0);
  const [selectedIdx, setSelectedIdx] = React.useState<number | null>(null);
  const [isAnswered, setIsAnswered] = React.useState(false);
  const [score, setScore] = React.useState(0);
  const [showHint, setShowHint] = React.useState(false);
  const [quizFinished, setQuizFinished] = React.useState(false);

  const currentQuestion: QuizQuestion = quizQuestions[currentIdx];

  // Handle Answer Submission
  const handleSubmit = () => {
    if (selectedIdx === null || isAnswered) return;

    setIsAnswered(true);
    if (selectedIdx === currentQuestion.correctAnswerIndex) {
      setScore((prev) => prev + 1);
    }
  };

  // Move to next question
  const handleNext = () => {
    setSelectedIdx(null);
    setIsAnswered(false);
    setShowHint(false);

    if (currentIdx < quizQuestions.length - 1) {
      setCurrentIdx((prev) => prev + 1);
    } else {
      setQuizFinished(true);
      saveQuizResults();
    }
  };

  // Restart Quiz
  const handleRestart = () => {
    setCurrentIdx(0);
    setSelectedIdx(null);
    setIsAnswered(false);
    setScore(0);
    setShowHint(false);
    setQuizFinished(false);
  };

  // Persist Results in LocalStorage
  const saveQuizResults = () => {
    const finalScore = score + (selectedIdx === currentQuestion.correctAnswerIndex ? 1 : 0);
    const passed = finalScore >= 4; // 80% passing grade

    try {
      const stored = localStorage.getItem("algovision_quiz_progress");
      const progress = stored ? JSON.parse(stored) : {};
      const current = progress[algoKey] || { maxScore: 0, passed: false, attempts: 0 };

      progress[algoKey] = {
        maxScore: Math.max(current.maxScore, finalScore),
        passed: current.passed || passed,
        attempts: current.attempts + 1,
      };

      localStorage.setItem("algovision_quiz_progress", JSON.stringify(progress));
      
      // Notify sidebar to refresh badges
      window.dispatchEvent(new Event("quiz-progress-update"));
    } catch (e) {
      console.error("Failed to save quiz progress to localStorage:", e);
    }
  };

  const progressPercent = ((currentIdx) / quizQuestions.length) * 100;

  if (quizFinished) {
    const isPass = score >= 4;

    return (
      <div className="flex-1 flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ type: "spring", stiffness: 350, damping: 25 }}
          className="w-full max-w-md glassmorphism border border-border/80 rounded-xl p-8 shadow-xl text-center flex flex-col items-center gap-6"
        >
          <div className={cn(
            "size-16 rounded-full flex items-center justify-center border-2",
            isPass
              ? "bg-emerald-500/10 border-emerald-500 text-emerald-500 shadow-[0_0_15px_rgba(16,185,129,0.2)]"
              : "bg-red-500/10 border-red-500 text-red-500 shadow-[0_0_15px_rgba(239,68,68,0.2)]"
          )}>
            <Trophy className="size-8 animate-bounce" />
          </div>

          <div className="flex flex-col gap-2">
            <h3 className="text-2xl font-bold font-mono tracking-tight">Quiz Complete!</h3>
            <p className="text-muted-foreground text-sm">
              {isPass
                ? "Congratulations! You passed with a perfect score."
                : "You didn't pass this time. 4/5 correct answers required."}
            </p>
          </div>

          {/* Score Counter */}
          <div className="flex flex-col items-center">
            <span className="text-5xl font-mono font-black text-foreground">
              {score} <span className="text-muted-foreground/40 text-3xl">/ {quizQuestions.length}</span>
            </span>
            <span className={cn(
              "text-xs font-mono font-bold mt-2 px-2 py-0.5 rounded border uppercase tracking-wider",
              isPass
                ? "bg-emerald-500/10 border-emerald-500/20 text-emerald-500"
                : "bg-red-500/10 border-red-500/20 text-red-500"
            )}>
              {isPass ? "✓ PASSED" : "✗ FAILED"}
            </span>
          </div>

          <div className="w-full h-px bg-border/40" />

          {/* Action Row */}
          <div className="flex items-center gap-3 w-full">
            <Button variant="outline" className="flex-1 gap-2 text-xs" onClick={handleRestart}>
              <RotateCcw className="size-3.5" />
              <span>Retry Quiz</span>
            </Button>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col gap-6 max-w-2xl w-full mx-auto p-4 select-none">
      {/* Progress header */}
      <div className="flex flex-col gap-2">
        <div className="flex items-center justify-between text-xs font-mono text-muted-foreground">
          <span>QUESTION {currentIdx + 1} OF {quizQuestions.length}</span>
          <span>SCORE: <strong className="text-foreground">{score}</strong></span>
        </div>
        <div className="w-full h-1 bg-secondary rounded-full overflow-hidden">
          <motion.div
            animate={{ width: `${progressPercent}%` }}
            transition={{ duration: 0.3 }}
            className="h-full bg-primary"
          />
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={currentIdx}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.2 }}
        >
          <Card className="glassmorphism border border-border/80 shadow-md">
            <CardHeader className="flex flex-row items-start gap-4 pb-4">
              <div className="p-2 bg-primary/10 rounded text-primary shrink-0">
                <HelpCircle className="size-5" />
              </div>
              <div className="flex-1">
                <CardTitle className="text-base font-semibold leading-relaxed leading-snug">
                  {currentQuestion.question}
                </CardTitle>
              </div>
            </CardHeader>

            <CardContent className="flex flex-col gap-3">
              {currentQuestion.options.map((option, idx) => {
                const isSelected = selectedIdx === idx;
                const isCorrect = idx === currentQuestion.correctAnswerIndex;

                let btnStyles = "border-border hover:bg-muted bg-card";
                if (isSelected && !isAnswered) {
                  btnStyles = "border-primary bg-primary/5 ring-1 ring-primary";
                }
                if (isAnswered) {
                  if (isCorrect) {
                    btnStyles = "border-emerald-500 bg-emerald-500/10 text-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.15)] pointer-events-none";
                  } else if (isSelected) {
                    btnStyles = "border-red-500 bg-red-500/10 text-red-500 pointer-events-none";
                  } else {
                    btnStyles = "border-border opacity-50 pointer-events-none bg-card";
                  }
                }

                return (
                  <button
                    key={idx}
                    disabled={isAnswered}
                    onClick={() => setSelectedIdx(idx)}
                    className={cn(
                      "w-full text-left p-3.5 rounded-lg border text-sm font-mono transition-all duration-150 flex items-center justify-between gap-4 outline-none",
                      btnStyles
                    )}
                  >
                    <span>{option}</span>
                    {isAnswered && isCorrect && <Check className="size-4 shrink-0 text-emerald-500" />}
                    {isAnswered && isSelected && !isCorrect && <X className="size-4 shrink-0 text-red-500" />}
                  </button>
                );
              })}
            </CardContent>

            {/* Hint Alert box */}
            {showHint && (
              <div className="mx-6 p-3 bg-amber-500/5 border border-amber-500/20 text-amber-600 dark:text-amber-500 rounded-lg text-xs leading-relaxed font-mono flex items-start gap-2.5">
                <Lightbulb className="size-4 shrink-0 text-amber-500 mt-0.5" />
                <div>
                  <span className="font-bold">HINT:</span> {currentQuestion.hint}
                </div>
              </div>
            )}

            {/* Solution Explanation Panel */}
            {isAnswered && (
              <div className="mx-6 p-4 bg-primary/5 border border-primary/20 rounded-lg text-xs leading-relaxed font-mono flex items-start gap-2.5 mt-3">
                <BookOpen className="size-4 shrink-0 text-primary mt-0.5" />
                <div>
                  <span className="font-bold text-primary">EXPLANATION:</span> {currentQuestion.solution}
                </div>
              </div>
            )}

            <CardFooter className="flex items-center justify-between border-t border-border/40 px-6 py-4 mt-6">
              {!isAnswered ? (
                <>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setShowHint((prev) => !prev)}
                    className="gap-1.5 text-xs text-amber-500 hover:text-amber-500 hover:bg-amber-500/5"
                  >
                    <Lightbulb className="size-3.5" />
                    <span>{showHint ? "Hide Hint" : "Reveal Hint"}</span>
                  </Button>

                  <Button
                    disabled={selectedIdx === null}
                    onClick={handleSubmit}
                    className="text-xs"
                    size="sm"
                  >
                    Submit Answer
                  </Button>
                </>
              ) : (
                <>
                  <div className="text-xs font-mono text-muted-foreground/60 select-none">
                    {selectedIdx === currentQuestion.correctAnswerIndex ? (
                      <span className="text-emerald-500 font-bold">✓ Correct!</span>
                    ) : (
                      <span className="text-red-500 font-bold">✗ Incorrect</span>
                    )}
                  </div>

                  <Button
                    onClick={handleNext}
                    size="sm"
                    className="gap-1 px-3 text-xs"
                  >
                    <span>{currentIdx < quizQuestions.length - 1 ? "Next" : "Finish"}</span>
                    <ArrowRight className="size-3.5" />
                  </Button>
                </>
              )}
            </CardFooter>
          </Card>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
