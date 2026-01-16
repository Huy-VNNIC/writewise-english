"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Navbar, Button } from "@/components/ui";

interface LeaderboardUser {
  id: string;
  name: string;
  rank: number;
  totalPoints: number;
  totalSentences: number;
  avgAccuracy: number;
  streak: number;
  level: string;
}

// Mock data
const mockLeaderboard: LeaderboardUser[] = [
  { id: "1", name: "Minh Anh", rank: 1, totalPoints: 15420, totalSentences: 580, avgAccuracy: 92.5, streak: 45, level: "ADVANCED" },
  { id: "2", name: "Thanh Hằng", rank: 2, totalPoints: 14280, totalSentences: 520, avgAccuracy: 89.2, streak: 38, level: "ADVANCED" },
  { id: "3", name: "Văn Đức", rank: 3, totalPoints: 12850, totalSentences: 485, avgAccuracy: 87.8, streak: 32, level: "INTERMEDIATE" },
  { id: "4", name: "Thu Trang", rank: 4, totalPoints: 11200, totalSentences: 420, avgAccuracy: 85.5, streak: 28, level: "INTERMEDIATE" },
  { id: "5", name: "Hoàng Nam", rank: 5, totalPoints: 10500, totalSentences: 390, avgAccuracy: 84.2, streak: 25, level: "INTERMEDIATE" },
  { id: "6", name: "Lan Phương", rank: 6, totalPoints: 9800, totalSentences: 365, avgAccuracy: 82.8, streak: 21, level: "INTERMEDIATE" },
  { id: "7", name: "Quốc Bảo", rank: 7, totalPoints: 8950, totalSentences: 340, avgAccuracy: 80.5, streak: 18, level: "BEGINNER" },
  { id: "8", name: "Hương Giang", rank: 8, totalPoints: 8200, totalSentences: 310, avgAccuracy: 79.2, streak: 15, level: "BEGINNER" },
  { id: "9", name: "Đức Anh", rank: 9, totalPoints: 7500, totalSentences: 285, avgAccuracy: 77.8, streak: 12, level: "BEGINNER" },
  { id: "10", name: "Mai Linh", rank: 10, totalPoints: 6800, totalSentences: 260, avgAccuracy: 76.5, streak: 10, level: "BEGINNER" },
  // Current user
  { id: "demo", name: "Demo User (You)", rank: 15, totalPoints: 1250, totalSentences: 48, avgAccuracy: 78.5, streak: 7, level: "INTERMEDIATE" },
];

export default function LeaderboardPage() {
  const [users, setUsers] = useState<LeaderboardUser[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<"all" | "week" | "month">("all");
  const [category, setCategory] = useState<"points" | "accuracy" | "streak">("points");

  useEffect(() => {
    // TODO: Fetch actual leaderboard from API
    setTimeout(() => {
      setUsers(mockLeaderboard);
      setLoading(false);
    }, 500);
  }, []);

  const getRankStyle = (rank: number) => {
    switch (rank) {
      case 1:
        return "bg-gradient-to-r from-yellow-400 via-yellow-500 to-orange-500 text-black";
      case 2:
        return "bg-gradient-to-r from-gray-300 via-gray-400 to-gray-500 text-black";
      case 3:
        return "bg-gradient-to-r from-orange-400 via-orange-500 to-orange-600 text-black";
      default:
        return "bg-gray-700/50 text-gray-300";
    }
  };

  const getRankIcon = (rank: number) => {
    switch (rank) {
      case 1:
        return "🥇";
      case 2:
        return "🥈";
      case 3:
        return "🥉";
      default:
        return null;
    }
  };

  const getLevelColor = (level: string) => {
    switch (level) {
      case "ADVANCED":
        return "bg-red-500/20 text-red-400";
      case "INTERMEDIATE":
        return "bg-yellow-500/20 text-yellow-400";
      case "BEGINNER":
        return "bg-green-500/20 text-green-400";
      default:
        return "bg-gray-500/20 text-gray-400";
    }
  };

  const currentUser = users.find((u) => u.id === "demo");

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-900 to-gray-950">
        <Navbar />
        <div className="flex items-center justify-center py-20">
          <div className="w-12 h-12 border-4 border-gray-600 border-t-yellow-500 rounded-full animate-spin" />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-900 to-gray-950">
      <Navbar user={{ name: "Demo User", credits: 100, streak: 7 }} />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold text-white mb-3">
            <span className="text-5xl mr-3">🏆</span>
            Leaderboard
          </h1>
          <p className="text-gray-400">Compete with other learners and climb the ranks!</p>
        </div>

        {/* Top 3 Podium */}
        <div className="flex justify-center items-end gap-4 mb-10">
          {/* 2nd Place */}
          <div className="flex flex-col items-center">
            <div className="w-20 h-20 bg-gradient-to-br from-gray-300 to-gray-500 rounded-full flex items-center justify-center text-2xl font-bold text-black mb-2 shadow-lg">
              {users[1]?.name.charAt(0)}
            </div>
            <span className="text-3xl mb-1">🥈</span>
            <p className="text-white font-semibold">{users[1]?.name}</p>
            <p className="text-gray-400 text-sm">{users[1]?.totalPoints.toLocaleString()} pts</p>
            <div className="w-24 h-24 bg-gradient-to-t from-gray-600 to-gray-500 rounded-t-xl mt-3" />
          </div>

          {/* 1st Place */}
          <div className="flex flex-col items-center -mt-8">
            <div className="w-24 h-24 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center text-3xl font-bold text-black mb-2 shadow-xl ring-4 ring-yellow-400/50">
              {users[0]?.name.charAt(0)}
            </div>
            <span className="text-4xl mb-1">🥇</span>
            <p className="text-white font-bold text-lg">{users[0]?.name}</p>
            <p className="text-yellow-400 font-semibold">{users[0]?.totalPoints.toLocaleString()} pts</p>
            <div className="w-28 h-32 bg-gradient-to-t from-yellow-600 to-yellow-500 rounded-t-xl mt-3" />
          </div>

          {/* 3rd Place */}
          <div className="flex flex-col items-center">
            <div className="w-20 h-20 bg-gradient-to-br from-orange-400 to-orange-600 rounded-full flex items-center justify-center text-2xl font-bold text-black mb-2 shadow-lg">
              {users[2]?.name.charAt(0)}
            </div>
            <span className="text-3xl mb-1">🥉</span>
            <p className="text-white font-semibold">{users[2]?.name}</p>
            <p className="text-gray-400 text-sm">{users[2]?.totalPoints.toLocaleString()} pts</p>
            <div className="w-24 h-20 bg-gradient-to-t from-orange-700 to-orange-600 rounded-t-xl mt-3" />
          </div>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap justify-between items-center gap-4 mb-6">
          <div className="flex gap-2">
            {(["all", "week", "month"] as const).map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all ${
                  filter === f
                    ? "bg-yellow-500/20 text-yellow-400"
                    : "text-gray-400 hover:text-white hover:bg-gray-700/50"
                }`}
              >
                {f === "all" ? "All Time" : f === "week" ? "This Week" : "This Month"}
              </button>
            ))}
          </div>

          <div className="flex gap-2">
            {(["points", "accuracy", "streak"] as const).map((c) => (
              <button
                key={c}
                onClick={() => setCategory(c)}
                className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all ${
                  category === c
                    ? "bg-blue-500/20 text-blue-400"
                    : "text-gray-400 hover:text-white hover:bg-gray-700/50"
                }`}
              >
                {c === "points" ? "⭐ Points" : c === "accuracy" ? "🎯 Accuracy" : "🔥 Streak"}
              </button>
            ))}
          </div>
        </div>

        {/* Your Position */}
        {currentUser && currentUser.rank > 3 && (
          <div className="bg-gradient-to-r from-indigo-500/20 to-purple-500/20 rounded-2xl p-4 border border-indigo-500/30 mb-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-full flex items-center justify-center text-lg font-bold text-white">
                  #{currentUser.rank}
                </div>
                <div>
                  <p className="text-white font-bold">{currentUser.name}</p>
                  <span className={`text-xs px-2 py-0.5 rounded-full ${getLevelColor(currentUser.level)}`}>
                    {currentUser.level}
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-6 text-sm">
                <div className="text-center">
                  <p className="text-yellow-400 font-bold">{currentUser.totalPoints.toLocaleString()}</p>
                  <p className="text-gray-500">Points</p>
                </div>
                <div className="text-center">
                  <p className="text-blue-400 font-bold">{currentUser.avgAccuracy}%</p>
                  <p className="text-gray-500">Accuracy</p>
                </div>
                <div className="text-center">
                  <p className="text-orange-400 font-bold">{currentUser.streak}</p>
                  <p className="text-gray-500">Streak</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Leaderboard Table */}
        <div className="bg-gray-800/60 rounded-2xl border border-gray-700/50 overflow-hidden">
          <table className="w-full">
            <thead className="bg-gray-700/50">
              <tr>
                <th className="text-left py-4 px-6 text-gray-400 font-semibold">Rank</th>
                <th className="text-left py-4 px-6 text-gray-400 font-semibold">User</th>
                <th className="text-center py-4 px-6 text-gray-400 font-semibold">Level</th>
                <th className="text-center py-4 px-6 text-gray-400 font-semibold">Sentences</th>
                <th className="text-center py-4 px-6 text-gray-400 font-semibold">Accuracy</th>
                <th className="text-center py-4 px-6 text-gray-400 font-semibold">Streak</th>
                <th className="text-right py-4 px-6 text-gray-400 font-semibold">Points</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-700/50">
              {users.filter((u) => u.id !== "demo").map((user) => (
                <tr
                  key={user.id}
                  className={`hover:bg-gray-700/30 transition-colors ${
                    user.rank <= 3 ? "bg-gray-700/20" : ""
                  }`}
                >
                  <td className="py-4 px-6">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-bold ${getRankStyle(user.rank)}`}>
                      {getRankIcon(user.rank) || user.rank}
                    </div>
                  </td>
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-gradient-to-br from-gray-600 to-gray-700 rounded-full flex items-center justify-center text-white font-bold">
                        {user.name.charAt(0)}
                      </div>
                      <span className="text-white font-medium">{user.name}</span>
                    </div>
                  </td>
                  <td className="py-4 px-6 text-center">
                    <span className={`text-xs px-3 py-1 rounded-full ${getLevelColor(user.level)}`}>
                      {user.level}
                    </span>
                  </td>
                  <td className="py-4 px-6 text-center text-gray-300">
                    {user.totalSentences}
                  </td>
                  <td className="py-4 px-6 text-center">
                    <span className={`font-semibold ${
                      user.avgAccuracy >= 85 ? "text-green-400" :
                      user.avgAccuracy >= 70 ? "text-yellow-400" : "text-red-400"
                    }`}>
                      {user.avgAccuracy}%
                    </span>
                  </td>
                  <td className="py-4 px-6 text-center">
                    <span className="text-orange-400 font-semibold flex items-center justify-center gap-1">
                      🔥 {user.streak}
                    </span>
                  </td>
                  <td className="py-4 px-6 text-right">
                    <span className="text-yellow-400 font-bold">{user.totalPoints.toLocaleString()}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* CTA */}
        <div className="text-center mt-10">
          <p className="text-gray-400 mb-4">Want to climb higher? Keep practicing!</p>
          <Link href="/writing/exercises">
            <Button variant="primary" icon={<span>📝</span>}>
              Start Practicing
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
