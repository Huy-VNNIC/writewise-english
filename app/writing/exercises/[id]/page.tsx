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
      <div className="min-h-screen bg-gray-900 flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-4 border-gray-600 border-t-yellow-500 rounded-full animate-spin" />
          <p className="text-gray-400">Loading exercise...</p>
        </div>
      </div>
    );
  }

  if (!exercise) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <span className="text-6xl block mb-4">📝</span>
          <h1 className="text-2xl font-bold text-white mb-2">
            Exercise not found
          </h1>
          <Link href="/writing/exercises" className="text-yellow-400 hover:underline">
            ← Back to exercises
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-900 to-gray-950">
      <Navbar
        user={{ name: "Demo User", credits: 100, streak: 1 }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm text-gray-400 mb-6">
          <Link href="/writing" className="hover:text-white transition-colors">
            Writing
          </Link>
          <span>→</span>
          <Link
            href="/writing/exercises"
            className="hover:text-white transition-colors"
          >
            Exercises
          </Link>
          <span>→</span>
          <span className="text-yellow-400">{exercise.skill}</span>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Main Content - Left Side */}
          <div className="lg:col-span-2 space-y-6">
            {/* Exercise Header */}
            <div className="bg-gray-800/60 rounded-2xl p-6 border border-gray-700/50">
              <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <span className="px-3 py-1 bg-yellow-500/20 text-yellow-400 rounded-full text-sm font-semibold">
                      {exercise.skill}
                    </span>
                    <span className="px-3 py-1 bg-blue-500/20 text-blue-400 rounded-full text-sm">
                      {exercise.taskType}
                    </span>
                    <span className="px-3 py-1 bg-purple-500/20 text-purple-400 rounded-full text-sm">
                      {exercise.level}
                    </span>
                  </div>
                  <h1 className="text-xl font-bold text-white line-clamp-2">
                    {exercise.title}
                  </h1>
                </div>

                <div className="flex items-center gap-4">
                  <div className="text-center">
                    <p className="text-2xl font-bold text-yellow-400">
                      {totalPoints}
                    </p>
                    <p className="text-xs text-gray-400">Points</p>
                  </div>
                  <div className="w-px h-10 bg-gray-700" />
                  <div className="text-center">
                    <p className="text-2xl font-bold text-green-400">
                      {exercise.creditsCostPerSentence}
                    </p>
                    <p className="text-xs text-gray-400">Credits/sent</p>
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
              <div className="bg-gray-800/60 rounded-2xl p-6 border border-gray-700/50">
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-xl">📋</span>
                  <h2 className="text-yellow-400 font-semibold">Question</h2>
                </div>
                <p className="text-gray-300 leading-relaxed">
                  {exercise.questionEn}
                </p>
              </div>
            )}

            {/* Vietnamese Passage */}
            <div className="bg-gray-800/60 rounded-2xl p-6 border border-gray-700/50">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <span className="text-xl">📖</span>
                  <h2 className="text-white font-semibold">Vietnamese Text</h2>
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
            <div className="bg-gray-800/60 rounded-2xl p-6 border border-gray-700/50">
              <div className="flex items-center gap-2 mb-4">
                <span className="text-xl">✍️</span>
                <h2 className="text-white font-semibold">Your Translation</h2>
                <span className="text-gray-500 text-sm ml-auto">
                  Sentence {currentSentence} of {exercise.sentencesTotal}
                </span>
              </div>

              <textarea
                value={userAnswer}
                onChange={(e) => setUserAnswer(e.target.value)}
                className="w-full bg-gray-700/50 text-white rounded-xl p-4 min-h-[140px] border border-gray-600/50 focus:border-yellow-500/50 focus:ring-2 focus:ring-yellow-500/20 focus:outline-none transition-all placeholder:text-gray-500 resize-none input-focus"
                placeholder="Type your English translation here..."
                disabled={submitting || isCompleted}
              />

              <div className="flex justify-between items-center mt-4">
                <p className="text-gray-500 text-sm">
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
              <div className="bg-gradient-to-r from-green-500/20 to-emerald-500/20 rounded-2xl p-8 border border-green-500/30 text-center animate-fade-in">
                <span className="text-6xl block mb-4">🎉</span>
                <h2 className="text-2xl font-bold text-green-400 mb-2">
                  Congratulations!
                </h2>
                <p className="text-gray-300 mb-6">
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
            <div className="bg-gray-800/60 rounded-2xl p-6 border border-gray-700/50">
              <h2 className="text-lg font-semibold text-white mb-4 text-center">
                Accuracy
              </h2>
              <AccuracyRing percent={feedback?.accuracyPercent ?? null} />
            </div>

            {/* Feedback Panel */}
            <FeedbackPanel feedback={feedback} isLoading={submitting} />

            {/* Quick Stats */}
            <div className="bg-gray-800/60 rounded-2xl p-6 border border-gray-700/50">
              <h2 className="text-lg font-semibold text-white mb-4">
                Today&apos;s Progress
              </h2>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-2xl">🔥</span>
                    <span className="text-gray-300">Streak</span>
                  </div>
                  <span className="text-orange-400 font-bold">1 day</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-2xl">📝</span>
                    <span className="text-gray-300">Sentences</span>
                  </div>
                  <span className="text-blue-400 font-bold">
                    {completedSentences}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-2xl">⭐</span>
                    <span className="text-gray-300">Points</span>
                  </div>
                  <span className="text-yellow-400 font-bold">{totalPoints}</span>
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
