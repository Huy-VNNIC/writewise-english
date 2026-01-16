import Link from "next/link";
import { Navbar } from "@/components/ui";

export default function WritingPage() {
  return (
    <div className="min-h-screen bg-white dark:bg-[#0B1220] transition-colors">
      <Navbar user={{ name: "Demo User", credits: 100, streak: 1 }} />

      {/* Main Content */}
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4">
            <span className="text-slate-900 dark:text-white">Choose Your </span>
            <span className="bg-gradient-to-r from-indigo-600 to-purple-600 dark:from-indigo-400 dark:to-purple-400 bg-clip-text text-transparent">
              Writing Style
            </span>
          </h1>
          <p className="text-base md:text-lg text-slate-600 dark:text-slate-300 max-w-2xl mx-auto leading-relaxed">
            Improve your English writing skills through interactive translation exercises. 
            Choose your preferred writing type below.
          </p>
        </div>

        {/* Writing Type Cards */}
        <div className="grid md:grid-cols-2 gap-6 lg:gap-8 mb-12">
          {/* IELTS Writing */}
          <Link href="/writing/exercises?skill=IELTS" className="group">
            <div className="bg-white dark:bg-slate-800/50 rounded-2xl p-6 lg:p-8 border-2 border-slate-200 dark:border-white/10 hover:border-indigo-300 dark:hover:border-indigo-500/50 hover:shadow-xl dark:hover:shadow-indigo-500/10 transition-all duration-300 h-full backdrop-blur-sm">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 lg:w-16 lg:h-16 bg-gradient-to-br from-indigo-500 to-indigo-600 dark:from-indigo-400 dark:to-indigo-500 rounded-xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                  <span className="text-2xl lg:text-3xl">📝</span>
                </div>
                <div>
                  <h2 className="text-xl md:text-2xl lg:text-3xl font-bold text-slate-900 dark:text-white">IELTS Writing</h2>
                  <span className="text-indigo-600 dark:text-indigo-400 text-sm font-semibold">Academic & General</span>
                </div>
              </div>
              <p className="text-slate-600 dark:text-slate-300 mb-6 leading-relaxed">
                Practice IELTS Academic Writing Task 1 and Task 2 with detailed feedback aligned to band score criteria.
              </p>
              <div className="space-y-3 mb-6">
                <div className="flex items-center gap-3 text-slate-700 dark:text-slate-300">
                  <span className="w-8 h-8 bg-blue-100 dark:bg-blue-500/20 rounded-lg flex items-center justify-center text-blue-600 dark:text-blue-400">📊</span>
                  <span className="text-sm md:text-base">Task 1: Describe charts, graphs, maps</span>
                </div>
                <div className="flex items-center gap-3 text-slate-700 dark:text-slate-300">
                  <span className="w-8 h-8 bg-purple-100 dark:bg-purple-500/20 rounded-lg flex items-center justify-center text-purple-600 dark:text-purple-400">📄</span>
                  <span className="text-sm md:text-base">Task 2: Essay writing with structure</span>
                </div>
                <div className="flex items-center gap-3 text-slate-700 dark:text-slate-300">
                  <span className="w-8 h-8 bg-green-100 dark:bg-green-500/20 rounded-lg flex items-center justify-center text-green-600 dark:text-green-400">🎯</span>
                  <span className="text-sm md:text-base">Band score aligned feedback</span>
                </div>
              </div>
              
              <div className="flex items-center justify-between pt-6 border-t border-slate-200 dark:border-white/10">
                <div className="flex items-center gap-2 text-slate-500 dark:text-slate-400 text-sm">
                  <span>🎓</span> 50+ exercises
                </div>
                <span className="text-indigo-600 dark:text-indigo-400 font-semibold group-hover:translate-x-1 transition-transform flex items-center gap-1">
                  Start Practice <span>→</span>
                </span>
              </div>
            </div>
          </Link>

          {/* Paragraph Writing */}
          <Link href="/writing/exercises?skill=PARAGRAPH" className="group">
            <div className="bg-white dark:bg-slate-800/50 rounded-2xl p-6 lg:p-8 border-2 border-slate-200 dark:border-white/10 hover:border-purple-300 dark:hover:border-purple-500/50 hover:shadow-xl dark:hover:shadow-purple-500/10 transition-all duration-300 h-full backdrop-blur-sm">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 lg:w-16 lg:h-16 bg-gradient-to-br from-purple-500 to-purple-600 dark:from-purple-400 dark:to-purple-500 rounded-xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                  <span className="text-2xl lg:text-3xl">✍️</span>
                </div>
                <div>
                  <h2 className="text-xl md:text-2xl lg:text-3xl font-bold text-slate-900 dark:text-white">Paragraph Writing</h2>
                  <span className="text-purple-600 dark:text-purple-400 text-sm font-semibold">Real-world content</span>
                </div>
              </div>
              <p className="text-slate-600 dark:text-slate-300 mb-6 leading-relaxed">
                Master various types of English writing through practical, real-world exercises for everyday situations.
              </p>
              <div className="grid grid-cols-2 gap-3 mb-6">
                {[
                  { icon: "📧", label: "Emails" },
                  { icon: "📓", label: "Diaries" },
                  { icon: "📰", label: "Articles" },
                  { icon: "📖", label: "Stories" },
                  { icon: "📊", label: "Reports" },
                  { icon: "📝", label: "Essays" },
                ].map((item) => (
                  <div key={item.label} className="flex items-center gap-2 text-slate-700 dark:text-slate-300">
                    <span className="w-8 h-8 bg-purple-100 dark:bg-purple-500/20 rounded-lg flex items-center justify-center text-lg">
                      {item.icon}
                    </span>
                    <span className="text-sm">{item.label}</span>
                  </div>
                ))}
              </div>
              
              <div className="flex items-center justify-between pt-6 border-t border-slate-200 dark:border-white/10">
                <div className="flex items-center gap-2 text-slate-500 dark:text-slate-400 text-sm">
                  <span>📚</span> 100+ exercises
                </div>
                <span className="text-purple-600 dark:text-purple-400 font-semibold group-hover:translate-x-1 transition-transform flex items-center gap-1">
                  Start Practice <span>→</span>
                </span>
              </div>
            </div>
          </Link>
        </div>

        {/* Quick Actions */}
        <div className="grid sm:grid-cols-3 gap-4 lg:gap-6">
          <Link
            href="/writing/exercises"
            className="bg-white/50 dark:bg-slate-800/50 backdrop-blur-sm rounded-xl p-6 border border-slate-200 dark:border-white/10 hover:border-indigo-300 dark:hover:border-indigo-500/50 transition-all text-center group hover:shadow-lg"
          >
            <span className="text-3xl block mb-3">📚</span>
            <h3 className="text-slate-900 dark:text-white font-semibold mb-1">All Exercises</h3>
            <p className="text-slate-600 dark:text-slate-400 text-sm">Browse all available exercises</p>
          </Link>
          
          <Link
            href="/vocabulary"
            className="bg-white/50 dark:bg-slate-800/50 backdrop-blur-sm rounded-xl p-6 border border-slate-200 dark:border-white/10 hover:border-indigo-300 dark:hover:border-indigo-500/50 transition-all text-center group hover:shadow-lg"
          >
            <span className="text-3xl block mb-3">📖</span>
            <h3 className="text-slate-900 dark:text-white font-semibold mb-1">My Vocabulary</h3>
            <p className="text-slate-600 dark:text-slate-400 text-sm">Review saved words</p>
          </Link>
          
          <Link
            href="/profile"
            className="bg-white/50 dark:bg-slate-800/50 backdrop-blur-sm rounded-xl p-6 border border-slate-200 dark:border-white/10 hover:border-indigo-300 dark:hover:border-indigo-500/50 transition-all text-center group hover:shadow-lg"
          >
            <span className="text-3xl block mb-3">📈</span>
            <h3 className="text-slate-900 dark:text-white font-semibold mb-1">My Progress</h3>
            <p className="text-slate-600 dark:text-slate-400 text-sm">View stats and achievements</p>
          </Link>
        </div>
      </div>
    </div>
  );
}
