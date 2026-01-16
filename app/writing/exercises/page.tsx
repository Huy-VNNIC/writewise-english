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
          <span className="px-3 py-1 bg-green-100 text-green-700 text-xs font-semibold rounded-full border border-green-200">
            ✨ New
          </span>
        );
      case "IN_PROGRESS":
        return (
          <span className="px-3 py-1 bg-yellow-100 text-yellow-700 text-xs font-semibold rounded-full border border-yellow-200">
            📝 In Progress
          </span>
        );
      case "COMPLETED":
        return (
          <span className="px-3 py-1 bg-blue-100 text-blue-700 text-xs font-semibold rounded-full border border-blue-200">
            ✓ Completed
          </span>
        );
      default:
        return (
          <span className="px-3 py-1 bg-green-100 text-green-700 text-xs font-semibold rounded-full border border-green-200">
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
        return "bg-green-100 text-green-700 border-green-200";
      case "INTERMEDIATE":
        return "bg-yellow-100 text-yellow-700 border-yellow-200";
      case "ADVANCED":
        return "bg-red-100 text-red-700 border-red-200";
      default:
        return "bg-gray-500/20 text-gray-400";
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-900 to-gray-950">
      <Navbar user={{ name: "Demo User", credits: 100, streak: 1 }} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm text-gray-400 mb-6">
          <Link href="/writing" className="hover:text-white transition-colors">
            Writing
          </Link>
          <span>→</span>
          <span className="text-yellow-400">{skill || "All Exercises"}</span>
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
            <h1 className="text-3xl font-bold text-white mb-2">
              {skill ? `${skill} Exercises` : "All Exercises"}
            </h1>
            <p className="text-gray-400">
              {total} exercises available • Practice and improve your writing skills
            </p>
          </div>

          {/* Quick Filters */}
          <div className="flex flex-wrap gap-2">
            <Link
              href="/writing/exercises"
              className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all ${
                !skill
                  ? "bg-yellow-500/20 text-yellow-400"
                  : "bg-gray-700/50 text-gray-400 hover:text-white"
              }`}
            >
              All
            </Link>
            <Link
              href="/writing/exercises?skill=IELTS"
              className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all ${
                skill === "IELTS"
                  ? "bg-blue-500/20 text-blue-400"
                  : "bg-gray-700/50 text-gray-400 hover:text-white"
              }`}
            >
              📝 IELTS
            </Link>
            <Link
              href="/writing/exercises?skill=PARAGRAPH"
              className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all ${
                skill === "PARAGRAPH"
                  ? "bg-purple-500/20 text-purple-400"
                  : "bg-gray-700/50 text-gray-400 hover:text-white"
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
              <div className="w-12 h-12 border-4 border-gray-600 border-t-yellow-500 rounded-full animate-spin" />
              <p className="text-gray-400">Loading exercises...</p>
            </div>
          </div>
        ) : exercises.length === 0 ? (
          <div className="text-center py-20">
            <span className="text-6xl block mb-4">📝</span>
            <h2 className="text-2xl font-bold text-white mb-2">No exercises found</h2>
            <p className="text-gray-400 mb-6">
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
                <div className="bg-gray-800/60 rounded-2xl p-6 border border-gray-700/50 hover:border-yellow-500/50 transition-all duration-300 h-full group card-hover">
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
                  <h3 className="text-white font-semibold text-lg mb-2 line-clamp-2 group-hover:text-yellow-400 transition-colors">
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
                    <span className="px-2 py-0.5 rounded-full text-xs bg-gray-700/50 text-gray-400">
                      {exercise.taskType}
                    </span>
                  </div>

                  {/* Preview */}
                  <p className="text-gray-400 text-sm line-clamp-3 mb-4 leading-relaxed">
                    {exercise.previewVi}
                  </p>

                  {/* Footer */}
                  <div className="flex items-center justify-between pt-4 border-t border-gray-700/50">
                    <div className="flex items-center gap-4 text-sm text-gray-500">
                      <span className="flex items-center gap-1">
                        <span>📄</span> {exercise.sentencesTotal} sentences
                      </span>
                      <span className="flex items-center gap-1">
                        <span>🔄</span> {exercise.attemptCount} attempts
                      </span>
                    </div>
                    <span className="text-yellow-400 text-sm font-semibold opacity-0 group-hover:opacity-100 transition-opacity">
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
              className="px-4 py-2 bg-gray-800/60 text-white rounded-xl border border-gray-700/50 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-700 transition-colors"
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
                        ? "bg-yellow-500 text-black"
                        : "bg-gray-800/60 text-white hover:bg-gray-700"
                    }`}
                  >
                    {pageNum}
                  </button>
                );
              })}

              {totalPages > 5 && (
                <>
                  <span className="text-gray-500 px-2">...</span>
                  <button
                    onClick={() => setPage(totalPages)}
                    className={`w-10 h-10 rounded-xl font-semibold transition-all ${
                      page === totalPages
                        ? "bg-yellow-500 text-black"
                        : "bg-gray-800/60 text-white hover:bg-gray-700"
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
              className="px-4 py-2 bg-gray-800/60 text-white rounded-xl border border-gray-700/50 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-700 transition-colors"
            >
              Next →
            </button>
          </div>
        )}

        <p className="text-center text-gray-500 text-sm mt-4">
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
        <div className="min-h-screen bg-gray-900 flex items-center justify-center">
          <div className="w-12 h-12 border-4 border-gray-600 border-t-yellow-500 rounded-full animate-spin" />
        </div>
      }
    >
      <ExerciseListContent />
    </Suspense>
  );
}
