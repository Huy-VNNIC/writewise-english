"use client";

import { useEffect, useState, Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Navbar, Button } from "@/components/ui";

interface Exercise {
  id: string;
  title: string;
  skill: string;
  level: string;
  taskType: string;
  sentencesTotal: number;
  attemptCount: number;
  status: string;
  previewVi: string;
}

function ExerciseListContent() {
  const searchParams = useSearchParams();
  const [exercises, setExercises] = useState<Exercise[]>([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [totalPages, setTotalPages] = useState(0);

  const skill = searchParams.get("skill") || "";
  const level = searchParams.get("level") || "";
  const taskType = searchParams.get("taskType") || "";

  useEffect(() => {
    fetchExercises();
  }, [page, skill, level, taskType]);

  const fetchExercises = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (skill) params.set("skill", skill);
      if (level) params.set("level", level);
      if (taskType) params.set("taskType", taskType);
      params.set("page", page.toString());
      params.set("pageSize", "12");

      const res = await fetch(`/api/exercises?${params}`);
      const data = await res.json();

      setExercises(data.items || []);
      setTotal(data.total || 0);
      setTotalPages(data.totalPages || 0);
    } catch (error) {
      console.error("Error fetching exercises:", error);
    } finally {
      setLoading(false);
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "NEW":
        return (
          <span className="px-3 py-1 bg-green-100 dark:bg-green-500/20 text-green-700 dark:text-green-400 text-xs font-semibold rounded-full border border-green-200 dark:border-green-500/30">
            ✨ New
          </span>
        );
      case "IN_PROGRESS":
        return (
          <span className="px-3 py-1 bg-yellow-100 dark:bg-yellow-500/20 text-yellow-700 dark:text-yellow-400 text-xs font-semibold rounded-full border border-yellow-200 dark:border-yellow-500/30">
            📝 In Progress
          </span>
        );
      case "COMPLETED":
        return (
          <span className="px-3 py-1 bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-400 text-xs font-semibold rounded-full border border-blue-200 dark:border-blue-500/30">
            ✓ Completed
          </span>
        );
      default:
        return (
          <span className="px-3 py-1 bg-green-100 dark:bg-green-500/20 text-green-700 dark:text-green-400 text-xs font-semibold rounded-full border border-green-200 dark:border-green-500/30">
            ✨ New
          </span>
        );
    }
  };

  const getSkillColor = (s: string) => {
    return s === "IELTS" ? "from-indigo-500 to-indigo-600" : "from-purple-500 to-purple-600";
  };

  const getLevelColor = (l: string) => {
    switch (l) {
      case "BEGINNER":
        return "bg-green-100 dark:bg-green-500/20 text-green-700 dark:text-green-400 border-green-200 dark:border-green-500/30";
      case "INTERMEDIATE":
        return "bg-yellow-100 dark:bg-yellow-500/20 text-yellow-700 dark:text-yellow-400 border-yellow-200 dark:border-yellow-500/30";
      case "ADVANCED":
        return "bg-red-100 dark:bg-red-500/20 text-red-700 dark:text-red-400 border-red-200 dark:border-red-500/30";
      default:
        return "bg-slate-200 dark:bg-slate-700/50 text-slate-600 dark:text-slate-400";
    }
  };

  return (
    <div className="min-h-screen bg-white dark:bg-[#0B1220] transition-colors">
      <Navbar user={{ name: "Demo User", credits: 100, streak: 1 }} />

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400 mb-6">
          <Link href="/writing" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
            Writing
          </Link>
          <span>→</span>
          <span className="text-indigo-600 dark:text-indigo-400">{skill || "All Exercises"}</span>
          {level && (
            <>
              <span>→</span>
              <span>{level}</span>
            </>
          )}
          {taskType && (
            <>
              <span>→</span>
              <span>{taskType}</span>
            </>
          )}
        </div>

        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-2">
              {skill ? `${skill} Exercises` : "All Exercises"}
            </h1>
            <p className="text-slate-600 dark:text-slate-400">
              {total} exercises available • Practice and improve your writing skills
            </p>
          </div>

          {/* Quick Filters */}
          <div className="flex flex-wrap gap-2">
            <Link
              href="/writing/exercises"
              className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all border ${
                !skill
                  ? "bg-indigo-100 dark:bg-indigo-500/20 text-indigo-700 dark:text-indigo-400 border-indigo-200 dark:border-indigo-500/30"
                  : "bg-white dark:bg-slate-800/50 text-slate-600 dark:text-slate-400 border-slate-200 dark:border-white/10 hover:border-indigo-300 dark:hover:border-indigo-500/50"
              }`}
            >
              All
            </Link>
            <Link
              href="/writing/exercises?skill=IELTS"
              className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all border ${
                skill === "IELTS"
                  ? "bg-indigo-100 dark:bg-indigo-500/20 text-indigo-700 dark:text-indigo-400 border-indigo-200 dark:border-indigo-500/30"
                  : "bg-white dark:bg-slate-800/50 text-slate-600 dark:text-slate-400 border-slate-200 dark:border-white/10 hover:border-indigo-300 dark:hover:border-indigo-500/50"
              }`}
            >
              📝 IELTS
            </Link>
            <Link
              href="/writing/exercises?skill=PARAGRAPH"
              className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all border ${
                skill === "PARAGRAPH"
                  ? "bg-purple-100 dark:bg-purple-500/20 text-purple-700 dark:text-purple-400 border-purple-200 dark:border-purple-500/30"
                  : "bg-white dark:bg-slate-800/50 text-slate-600 dark:text-slate-400 border-slate-200 dark:border-white/10 hover:border-purple-300 dark:hover:border-purple-500/50"
              }`}
            >
              ✍️ Paragraph
            </Link>
          </div>
        </div>

        {/* Exercise List */}
        {loading ? (
          <div className="flex items-center justify-center py-20">
            <div className="flex flex-col items-center gap-4">
              <div className="w-12 h-12 border-4 border-slate-300 dark:border-slate-600 border-t-indigo-600 dark:border-t-indigo-500 rounded-full animate-spin" />
              <p className="text-slate-600 dark:text-slate-400">Loading exercises...</p>
            </div>
          </div>
        ) : exercises.length === 0 ? (
          <div className="text-center py-20">
            <span className="text-6xl block mb-4">📝</span>
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">No exercises found</h2>
            <p className="text-slate-600 dark:text-slate-400 mb-6">
              Check back later for new content!
            </p>
            <Link href="/writing">
              <Button variant="primary">← Back to Writing</Button>
            </Link>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {exercises.map((exercise) => (
              <Link key={exercise.id} href={`/writing/exercises/${exercise.id}`}>
                <div className="bg-white dark:bg-slate-800/50 rounded-2xl p-6 border border-slate-200 dark:border-white/10 hover:border-indigo-300 dark:hover:border-indigo-500/50 transition-all duration-300 h-full group card-hover backdrop-blur-sm hover:shadow-xl">
                  {/* Header */}
                  <div className="flex justify-between items-start mb-4">
                    <div
                      className={`w-12 h-12 bg-gradient-to-br ${getSkillColor(
                        exercise.skill
                      )} rounded-xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform`}
                    >
                      <span className="text-xl">
                        {exercise.skill === "IELTS" ? "📝" : "✍️"}
                      </span>
                    </div>
                    {getStatusBadge(exercise.status)}
                  </div>

                  {/* Title */}
                  <h3 className="text-slate-900 dark:text-white font-semibold text-lg mb-2 line-clamp-2 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                    {exercise.title}
                  </h3>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    <span
                      className={`px-2 py-0.5 rounded-full text-xs ${getLevelColor(
                        exercise.level
                      )}`}
                    >
                      {exercise.level}
                    </span>
                    <span className="px-2 py-0.5 rounded-full text-xs bg-slate-100 dark:bg-slate-700/50 text-slate-600 dark:text-slate-400">
                      {exercise.taskType}
                    </span>
                  </div>

                  {/* Preview */}
                  <p className="text-slate-600 dark:text-slate-400 text-sm line-clamp-3 mb-4 leading-relaxed">
                    {exercise.previewVi}
                  </p>

                  {/* Footer */}
                  <div className="flex items-center justify-between pt-4 border-t border-slate-200 dark:border-white/10">
                    <div className="flex items-center gap-4 text-sm text-slate-500 dark:text-slate-400">
                      <span className="flex items-center gap-1">
                        <span>📄</span> {exercise.sentencesTotal} sentences
                      </span>
                      <span className="flex items-center gap-1">
                        <span>🔄</span> {exercise.attemptCount} attempts
                      </span>
                    </div>
                    <span className="text-indigo-600 dark:text-indigo-400 text-sm font-semibold opacity-0 group-hover:opacity-100 transition-opacity">
                      Start →
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex justify-center items-center gap-2 mt-10">
            <button
              onClick={() => setPage(Math.max(1, page - 1))}
              disabled={page === 1}
              className="px-4 py-2 bg-white dark:bg-slate-800/50 text-slate-900 dark:text-white rounded-xl border border-slate-200 dark:border-white/10 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors"
            >
              ← Previous
            </button>

            <div className="flex items-center gap-1">
              {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                const pageNum = i + 1;
                return (
                  <button
                    key={pageNum}
                    onClick={() => setPage(pageNum)}
                    className={`w-10 h-10 rounded-xl font-semibold transition-all ${
                      page === pageNum
                        ? "bg-indigo-600 dark:bg-indigo-500 text-white"
                        : "bg-white dark:bg-slate-800/50 text-slate-900 dark:text-white border border-slate-200 dark:border-white/10 hover:bg-slate-50 dark:hover:bg-slate-700/50"
                    }`}
                  >
                    {pageNum}
                  </button>
                );
              })}

              {totalPages > 5 && (
                <>
                  <span className="text-slate-500 dark:text-slate-400 px-2">...</span>
                  <button
                    onClick={() => setPage(totalPages)}
                    className={`w-10 h-10 rounded-xl font-semibold transition-all ${
                      page === totalPages
                        ? "bg-indigo-600 dark:bg-indigo-500 text-white"
                        : "bg-white dark:bg-slate-800/50 text-slate-900 dark:text-white border border-slate-200 dark:border-white/10 hover:bg-slate-50 dark:hover:bg-slate-700/50"
                    }`}
                  >
                    {totalPages}
                  </button>
                </>
              )}
            </div>

            <button
              onClick={() => setPage(Math.min(totalPages, page + 1))}
              disabled={page === totalPages}
              className="px-4 py-2 bg-white dark:bg-slate-800/50 text-slate-900 dark:text-white rounded-xl border border-slate-200 dark:border-white/10 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors"
            >
              Next →
            </button>
          </div>
        )}

        <p className="text-center text-slate-500 dark:text-slate-400 text-sm mt-4">
          Showing {(page - 1) * 12 + 1}-{Math.min(page * 12, total)} of {total}{" "}
          exercises
        </p>
      </div>
    </div>
  );
}

export default function ExercisesPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-white dark:bg-[#0B1220] flex items-center justify-center">
          <div className="w-12 h-12 border-4 border-slate-300 dark:border-slate-600 border-t-indigo-600 dark:border-t-indigo-500 rounded-full animate-spin" />
        </div>
      }
    >
      <ExerciseListContent />
    </Suspense>
  );
}
