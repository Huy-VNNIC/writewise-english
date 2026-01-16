"use client";

import { useEffect, useState, use } from "react";
import Link from "next/link";
import {
  Navbar,
  AccuracyRing,
  ProgressBar,
  DictionaryDrawer,
  FeedbackPanel,
  SentenceHighlighter,
  Button,
} from "@/components/ui";

interface Sentence {
  id: string;
  order: number;
  viText: string;
  referenceEn?: string;
}

interface DictionaryEntry {
  id: string;
  term: string;
  pos: string;
  meaningVi: string;
  exampleEn: string;
}

interface Exercise {
  id: string;
  title: string;
  skill: string;
  level: string;
  taskType: string;
  questionEn?: string;
  creditsCostPerSentence: number;
  basePointsPerSentence: number;
  sentencesTotal: number;
  sentences: Sentence[];
  dictionary: DictionaryEntry[];
}

interface FeedbackResult {
  overallScore: number;
  accuracyPercent: number;
  suggestedCorrection: string;
  errors: Array<{
    type: string;
    original: string;
    suggestion?: string;
    messageVi: string;
  }>;
  explanationsVi: string[];
  tips: string[];
}

export default function ExerciseDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const [exercise, setExercise] = useState<Exercise | null>(null);
  const [loading, setLoading] = useState(true);
  const [currentSentence, setCurrentSentence] = useState(1);
  const [userAnswer, setUserAnswer] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<FeedbackResult | null>(null);
  const [attemptId, setAttemptId] = useState<string | null>(null);
  const [completedSentences, setCompletedSentences] = useState(0);
  const [totalPoints, setTotalPoints] = useState(0);
  const [showDictionary, setShowDictionary] = useState(false);
  const [isCompleted, setIsCompleted] = useState(false);

  useEffect(() => {
    fetchExercise();
  }, [id]);

  const fetchExercise = async () => {
    try {
      const res = await fetch(`/api/exercises/${id}`);
      const data = await res.json();
      setExercise(data);

      // Create or get attempt
      const attemptRes = await fetch("/api/attempts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ exerciseId: id }),
      });
      const attemptData = await attemptRes.json();
      setAttemptId(attemptData.attemptId);
      setCompletedSentences(attemptData.sentencesCompleted);
      setCurrentSentence(attemptData.currentOrder || 1);
    } catch (error) {
      console.error("Error:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async () => {
    if (!attemptId || !userAnswer.trim()) return;

    setSubmitting(true);
    setFeedback(null);

    try {
      const res = await fetch(
        `/api/attempts/${attemptId}/sentences/${currentSentence}/submit`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ userAnswerEn: userAnswer }),
        }
      );

      const data = await res.json();

      if (data.error) {
        alert(data.error);
        return;
      }

      setFeedback(data.result);
      setTotalPoints((prev) => prev + data.attempt.pointsEarnedDelta);
      setCompletedSentences(data.attempt.sentencesCompleted);
      setIsCompleted(data.attempt.isCompleted);
    } catch (error) {
      console.error("Error submitting:", error);
      alert("Failed to submit. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleNextSentence = () => {
    if (exercise && currentSentence < exercise.sentencesTotal) {
      setCurrentSentence((prev) => prev + 1);
      setUserAnswer("");
      setFeedback(null);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-white dark:bg-[#0B1220] flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-4 border-slate-300 dark:border-slate-600 border-t-indigo-600 dark:border-t-indigo-500 rounded-full animate-spin" />
          <p className="text-slate-600 dark:text-slate-400">Loading exercise...</p>
        </div>
      </div>
    );
  }

  if (!exercise) {
    return (
      <div className="min-h-screen bg-white dark:bg-[#0B1220] flex items-center justify-center">
        <div className="text-center">
          <span className="text-6xl block mb-4">📝</span>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">
            Exercise not found
          </h1>
          <Link href="/writing/exercises" className="text-indigo-600 dark:text-indigo-400 hover:underline">
            ← Back to exercises
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white dark:bg-[#0B1220] transition-colors">
      <Navbar
        user={{ name: "Demo User", credits: 100, streak: 1 }}
      />

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-6 lg:py-8">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400 mb-6">
          <Link href="/writing" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
            Writing
          </Link>
          <span>→</span>
          <Link
            href="/writing/exercises"
            className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
          >
            Exercises
          </Link>
          <span>→</span>
          <span className="text-indigo-600 dark:text-indigo-400">{exercise.skill}</span>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Main Content - Left Side */}
          <div className="lg:col-span-2 space-y-6">
            {/* Exercise Header */}
            <div className="bg-white dark:bg-slate-800/50 rounded-2xl p-6 border border-slate-200 dark:border-white/10 backdrop-blur-sm">
              <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <span className="px-3 py-1 bg-indigo-100 dark:bg-indigo-500/20 text-indigo-700 dark:text-indigo-400 rounded-full text-sm font-semibold border border-indigo-200 dark:border-indigo-500/30">
                      {exercise.skill}
                    </span>
                    <span className="px-3 py-1 bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-400 rounded-full text-sm border border-blue-200 dark:border-blue-500/30">
                      {exercise.taskType}
                    </span>
                    <span className="px-3 py-1 bg-purple-100 dark:bg-purple-500/20 text-purple-700 dark:text-purple-400 rounded-full text-sm border border-purple-200 dark:border-purple-500/30">
                      {exercise.level}
                    </span>
                  </div>
                  <h1 className="text-xl font-bold text-slate-900 dark:text-white line-clamp-2">
                    {exercise.title}
                  </h1>
                </div>

                <div className="flex items-center gap-4">
                  <div className="text-center">
                    <p className="text-2xl font-bold text-indigo-600 dark:text-indigo-400">
                      {totalPoints}
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">Points</p>
                  </div>
                  <div className="w-px h-10 bg-slate-200 dark:bg-white/10" />
                  <div className="text-center">
                    <p className="text-2xl font-bold text-green-600 dark:text-green-400">
                      {exercise.creditsCostPerSentence}
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">Credits/sent</p>
                  </div>
                </div>
              </div>

              <ProgressBar
                current={completedSentences}
                total={exercise.sentencesTotal}
              />
            </div>

            {/* Question (IELTS) */}
            {exercise.questionEn && (
              <div className="bg-white dark:bg-slate-800/50 rounded-2xl p-6 border border-slate-200 dark:border-white/10 backdrop-blur-sm">
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-xl">📋</span>
                  <h2 className="text-indigo-600 dark:text-indigo-400 font-semibold">Question</h2>
                </div>
                <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                  {exercise.questionEn}
                </p>
              </div>
            )}

            {/* Vietnamese Passage */}
            <div className="bg-white dark:bg-slate-800/50 rounded-2xl p-6 border border-slate-200 dark:border-white/10 backdrop-blur-sm">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <span className="text-xl">📖</span>
                  <h2 className="text-slate-900 dark:text-white font-semibold">Vietnamese Text</h2>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setShowDictionary(true)}
                  icon={<span>📚</span>}
                >
                  Dictionary
                </Button>
              </div>

              <SentenceHighlighter
                sentences={exercise.sentences}
                currentSentence={currentSentence}
                completedSentences={completedSentences}
              />
            </div>

            {/* Translation Input */}
            <div className="bg-white dark:bg-slate-800/50 rounded-2xl p-6 border border-slate-200 dark:border-white/10 backdrop-blur-sm">
              <div className="flex items-center gap-2 mb-4">
                <span className="text-xl">✍️</span>
                <h2 className="text-slate-900 dark:text-white font-semibold">Your Translation</h2>
                <span className="text-slate-500 dark:text-slate-400 text-sm ml-auto">
                  Sentence {currentSentence} of {exercise.sentencesTotal}
                </span>
              </div>

              <textarea
                value={userAnswer}
                onChange={(e) => setUserAnswer(e.target.value)}
                className="w-full bg-slate-50 dark:bg-slate-700/50 text-slate-900 dark:text-white rounded-xl p-4 min-h-[140px] border border-slate-200 dark:border-white/10 focus:border-indigo-500 dark:focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 dark:focus:ring-indigo-500/20 focus:outline-none transition-all placeholder:text-slate-400 dark:placeholder:text-slate-500 resize-none input-focus"
                placeholder="Type your English translation here..."
                disabled={submitting || isCompleted}
              />

              <div className="flex justify-between items-center mt-4">
                <p className="text-slate-500 dark:text-slate-400 text-sm">
                  {userAnswer.length} characters
                </p>

                <div className="flex gap-3">
                  {feedback && !isCompleted && currentSentence < exercise.sentencesTotal && (
                    <Button
                      variant="success"
                      onClick={handleNextSentence}
                      icon={<span>→</span>}
                    >
                      Next Sentence
                    </Button>
                  )}
                  <Button
                    variant="primary"
                    onClick={handleSubmit}
                    disabled={!userAnswer.trim() || isCompleted}
                    loading={submitting}
                  >
                    {isCompleted ? "Completed! 🎉" : "Submit"}
                  </Button>
                </div>
              </div>
            </div>

            {/* Completion Message */}
            {isCompleted && (
              <div className="bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-500/20 dark:to-emerald-500/20 rounded-2xl p-8 border border-green-200 dark:border-green-500/30 text-center animate-fade-in">
                <span className="text-6xl block mb-4">🎉</span>
                <h2 className="text-2xl font-bold text-green-600 dark:text-green-400 mb-2">
                  Congratulations!
                </h2>
                <p className="text-slate-700 dark:text-slate-300 mb-6">
                  You have completed this exercise with {totalPoints} points!
                </p>
                <div className="flex justify-center gap-4">
                  <Link href="/writing/exercises">
                    <Button variant="secondary">More Exercises</Button>
                  </Link>
                  <Link href="/leaderboard">
                    <Button variant="primary" icon={<span>🏆</span>}>
                      View Leaderboard
                    </Button>
                  </Link>
                </div>
              </div>
            )}
          </div>

          {/* Right Sidebar */}
          <div className="lg:col-span-1 space-y-6">
            {/* Accuracy Ring */}
            <div className="bg-white dark:bg-slate-800/50 rounded-2xl p-6 border border-slate-200 dark:border-white/10 backdrop-blur-sm">
              <h2 className="text-lg font-semibold text-slate-900 dark:text-white mb-4 text-center">
                Accuracy
              </h2>
              <AccuracyRing percent={feedback?.accuracyPercent ?? null} />
            </div>

            {/* Feedback Panel */}
            <FeedbackPanel feedback={feedback} isLoading={submitting} />

            {/* Quick Stats */}
            <div className="bg-white dark:bg-slate-800/50 rounded-2xl p-6 border border-slate-200 dark:border-white/10 backdrop-blur-sm">
              <h2 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">
                Today&apos;s Progress
              </h2>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-2xl">🔥</span>
                    <span className="text-slate-600 dark:text-slate-300">Streak</span>
                  </div>
                  <span className="text-orange-600 dark:text-orange-400 font-bold">1 day</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-2xl">📝</span>
                    <span className="text-slate-600 dark:text-slate-300">Sentences</span>
                  </div>
                  <span className="text-blue-600 dark:text-blue-400 font-bold">
                    {completedSentences}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-2xl">⭐</span>
                    <span className="text-slate-600 dark:text-slate-300">Points</span>
                  </div>
                  <span className="text-indigo-600 dark:text-indigo-400 font-bold">{totalPoints}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Dictionary Drawer */}
      <DictionaryDrawer
        isOpen={showDictionary}
        onClose={() => setShowDictionary(false)}
        entries={exercise.dictionary}
      />
    </div>
  );
}
