"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Navbar, AccuracyRing, ProgressBar, Button } from "@/components/ui";

interface UserProfile {
  id: string;
  name: string;
  email: string;
  credits: number;
  profile: {
    bio: string;
    totalPoints: number;
    totalSentences: number;
    avgAccuracy: number;
    level: string;
    rank: number;
  };
  streak: {
    currentStreak: number;
    longestStreak: number;
    lastActiveDate: string;
  };
  achievements: Array<{
    id: string;
    achievement: {
      name: string;
      icon: string;
      description: string;
    };
    earnedAt: string;
  }>;
  recentAttempts: Array<{
    id: string;
    exercise: {
      title: string;
      skill: string;
    };
    totalScore: number;
    sentencesCompleted: number;
    sentencesTotal: number;
    createdAt: string;
  }>;
}

// Mock data for demo
const mockProfile: UserProfile = {
  id: "1",
  name: "Demo User",
  email: "demo@writewise.com",
  credits: 100,
  profile: {
    bio: "Learning English every day! 📚",
    totalPoints: 1250,
    totalSentences: 48,
    avgAccuracy: 78.5,
    level: "INTERMEDIATE",
    rank: 15,
  },
  streak: {
    currentStreak: 7,
    longestStreak: 14,
    lastActiveDate: new Date().toISOString(),
  },
  achievements: [
    {
      id: "1",
      achievement: {
        name: "First Steps",
        icon: "🎯",
        description: "Complete your first sentence",
      },
      earnedAt: "2026-01-10",
    },
    {
      id: "2",
      achievement: {
        name: "Week Warrior",
        icon: "🔥",
        description: "7 days streak",
      },
      earnedAt: "2026-01-15",
    },
    {
      id: "3",
      achievement: {
        name: "Point Collector",
        icon: "⭐",
        description: "Earn 1000 points",
      },
      earnedAt: "2026-01-14",
    },
  ],
  recentAttempts: [
    {
      id: "1",
      exercise: {
        title: "IELTS Task 1: Pie Chart Analysis",
        skill: "IELTS",
      },
      totalScore: 85,
      sentencesCompleted: 11,
      sentencesTotal: 11,
      createdAt: "2026-01-16",
    },
    {
      id: "2",
      exercise: {
        title: "New Year's Eve Celebration",
        skill: "PARAGRAPH",
      },
      totalScore: 72,
      sentencesCompleted: 8,
      sentencesTotal: 19,
      createdAt: "2026-01-15",
    },
  ],
};

export default function ProfilePage() {
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<"overview" | "achievements" | "history">("overview");

  useEffect(() => {
    // TODO: Fetch actual profile from API
    setTimeout(() => {
      setProfile(mockProfile);
      setLoading(false);
    }, 500);
  }, []);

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

  if (!profile) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-900 to-gray-950">
        <Navbar />
        <div className="text-center py-20">
          <p className="text-gray-400">Please login to view your profile</p>
          <Link href="/auth/login">
            <Button variant="primary" className="mt-4">
              Login
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-900 to-gray-950">
      <Navbar user={{ name: profile.name, credits: profile.credits, streak: profile.streak.currentStreak }} />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Profile Header */}
        <div className="bg-gray-800/60 rounded-2xl p-8 border border-gray-700/50 mb-8">
          <div className="flex flex-col md:flex-row items-center md:items-start gap-6">
            {/* Avatar */}
            <div className="relative">
              <div className="w-28 h-28 bg-gradient-to-br from-yellow-400 via-orange-500 to-red-500 rounded-full flex items-center justify-center text-4xl font-bold text-white shadow-xl">
                {profile.name.charAt(0).toUpperCase()}
              </div>
              <div className="absolute -bottom-2 -right-2 bg-gradient-to-r from-yellow-500 to-orange-500 px-3 py-1 rounded-full text-xs font-bold text-black">
                #{profile.profile.rank}
              </div>
            </div>

            {/* Info */}
            <div className="flex-1 text-center md:text-left">
              <h1 className="text-3xl font-bold text-white mb-1">{profile.name}</h1>
              <p className="text-gray-400 mb-2">{profile.email}</p>
              <p className="text-gray-500 text-sm mb-4">{profile.profile.bio}</p>
              
              <div className="flex flex-wrap justify-center md:justify-start gap-3">
                <span className="px-4 py-1.5 bg-purple-500/20 text-purple-400 rounded-full text-sm font-semibold">
                  {profile.profile.level}
                </span>
                <span className="px-4 py-1.5 bg-orange-500/20 text-orange-400 rounded-full text-sm font-semibold flex items-center gap-1">
                  <span>🔥</span> {profile.streak.currentStreak} day streak
                </span>
                <span className="px-4 py-1.5 bg-blue-500/20 text-blue-400 rounded-full text-sm font-semibold flex items-center gap-1">
                  <span>💎</span> {profile.credits} credits
                </span>
              </div>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-3 gap-4 mt-4 md:mt-0">
              <div className="text-center bg-gray-700/30 rounded-xl p-4">
                <p className="text-3xl font-bold text-yellow-400">{profile.profile.totalPoints.toLocaleString()}</p>
                <p className="text-gray-400 text-sm">Points</p>
              </div>
              <div className="text-center bg-gray-700/30 rounded-xl p-4">
                <p className="text-3xl font-bold text-green-400">{profile.profile.totalSentences}</p>
                <p className="text-gray-400 text-sm">Sentences</p>
              </div>
              <div className="text-center bg-gray-700/30 rounded-xl p-4">
                <p className="text-3xl font-bold text-blue-400">{profile.profile.avgAccuracy.toFixed(0)}%</p>
                <p className="text-gray-400 text-sm">Avg Accuracy</p>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-6">
          {(["overview", "achievements", "history"] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-5 py-2.5 rounded-xl font-semibold transition-all ${
                activeTab === tab
                  ? "bg-yellow-500/20 text-yellow-400"
                  : "text-gray-400 hover:text-white hover:bg-gray-700/50"
              }`}
            >
              {tab === "overview" && "📊 Overview"}
              {tab === "achievements" && "🏆 Achievements"}
              {tab === "history" && "📜 History"}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        {activeTab === "overview" && (
          <div className="grid md:grid-cols-2 gap-6">
            {/* Accuracy Chart */}
            <div className="bg-gray-800/60 rounded-2xl p-6 border border-gray-700/50">
              <h3 className="text-lg font-semibold text-white mb-6">Overall Accuracy</h3>
              <div className="flex justify-center">
                <AccuracyRing percent={profile.profile.avgAccuracy} size="lg" />
              </div>
            </div>

            {/* Streak Info */}
            <div className="bg-gray-800/60 rounded-2xl p-6 border border-gray-700/50">
              <h3 className="text-lg font-semibold text-white mb-6">Streak Progress</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-gray-400">Current Streak</span>
                  <span className="text-2xl font-bold text-orange-400 flex items-center gap-2">
                    🔥 {profile.streak.currentStreak} days
                  </span>
                </div>
                <ProgressBar current={profile.streak.currentStreak} total={profile.streak.longestStreak} />
                <p className="text-gray-500 text-sm text-center">
                  Longest streak: <span className="text-white font-semibold">{profile.streak.longestStreak} days</span>
                </p>
              </div>
            </div>

            {/* Recent Activity */}
            <div className="bg-gray-800/60 rounded-2xl p-6 border border-gray-700/50 md:col-span-2">
              <h3 className="text-lg font-semibold text-white mb-4">Recent Activity</h3>
              <div className="space-y-3">
                {profile.recentAttempts.map((attempt) => (
                  <div
                    key={attempt.id}
                    className="flex items-center justify-between bg-gray-700/30 rounded-xl p-4 hover:bg-gray-700/50 transition-colors"
                  >
                    <div className="flex items-center gap-4">
                      <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                        attempt.exercise.skill === "IELTS" ? "bg-blue-500/20" : "bg-purple-500/20"
                      }`}>
                        <span className="text-2xl">
                          {attempt.exercise.skill === "IELTS" ? "📝" : "✍️"}
                        </span>
                      </div>
                      <div>
                        <p className="text-white font-medium">{attempt.exercise.title}</p>
                        <p className="text-gray-500 text-sm">
                          {attempt.sentencesCompleted}/{attempt.sentencesTotal} sentences
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className={`text-xl font-bold ${
                        attempt.totalScore >= 80 ? "text-green-400" :
                        attempt.totalScore >= 60 ? "text-yellow-400" : "text-red-400"
                      }`}>
                        {attempt.totalScore}%
                      </p>
                      <p className="text-gray-500 text-sm">{attempt.createdAt}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === "achievements" && (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {profile.achievements.map((ua) => (
              <div
                key={ua.id}
                className="bg-gray-800/60 rounded-2xl p-6 border border-gray-700/50 text-center hover:border-yellow-500/50 transition-colors"
              >
                <span className="text-5xl block mb-4">{ua.achievement.icon}</span>
                <h3 className="text-lg font-bold text-white mb-1">{ua.achievement.name}</h3>
                <p className="text-gray-400 text-sm mb-3">{ua.achievement.description}</p>
                <p className="text-gray-500 text-xs">Earned: {ua.earnedAt}</p>
              </div>
            ))}
            
            {/* Locked achievements placeholder */}
            {[1, 2, 3].map((i) => (
              <div
                key={`locked-${i}`}
                className="bg-gray-800/40 rounded-2xl p-6 border border-gray-700/30 text-center opacity-50"
              >
                <span className="text-5xl block mb-4">🔒</span>
                <h3 className="text-lg font-bold text-gray-500 mb-1">???</h3>
                <p className="text-gray-600 text-sm">Keep learning to unlock!</p>
              </div>
            ))}
          </div>
        )}

        {activeTab === "history" && (
          <div className="bg-gray-800/60 rounded-2xl border border-gray-700/50 overflow-hidden">
            <table className="w-full">
              <thead className="bg-gray-700/50">
                <tr>
                  <th className="text-left py-4 px-6 text-gray-400 font-semibold">Exercise</th>
                  <th className="text-center py-4 px-6 text-gray-400 font-semibold">Progress</th>
                  <th className="text-center py-4 px-6 text-gray-400 font-semibold">Score</th>
                  <th className="text-right py-4 px-6 text-gray-400 font-semibold">Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-700/50">
                {profile.recentAttempts.map((attempt) => (
                  <tr key={attempt.id} className="hover:bg-gray-700/30 transition-colors">
                    <td className="py-4 px-6">
                      <p className="text-white font-medium">{attempt.exercise.title}</p>
                      <span className={`text-xs px-2 py-0.5 rounded-full ${
                        attempt.exercise.skill === "IELTS" ? "bg-blue-500/20 text-blue-400" : "bg-purple-500/20 text-purple-400"
                      }`}>
                        {attempt.exercise.skill}
                      </span>
                    </td>
                    <td className="py-4 px-6 text-center">
                      <span className="text-gray-300">
                        {attempt.sentencesCompleted}/{attempt.sentencesTotal}
                      </span>
                    </td>
                    <td className="py-4 px-6 text-center">
                      <span className={`text-lg font-bold ${
                        attempt.totalScore >= 80 ? "text-green-400" :
                        attempt.totalScore >= 60 ? "text-yellow-400" : "text-red-400"
                      }`}>
                        {attempt.totalScore}%
                      </span>
                    </td>
                    <td className="py-4 px-6 text-right text-gray-400">
                      {attempt.createdAt}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
