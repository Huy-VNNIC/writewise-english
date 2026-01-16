import Link from "next/link";
import { Navbar } from "@/components/ui";

export default function WritingPage() {
  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar user={{ name: "Demo User", credits: 100, streak: 1 }} />

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-6xl font-bold mb-4">
            <span className="text-slate-900">Choose Your </span>
            <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
              Writing Style
            </span>
          </h1>
          <p className="text-slate-600 text-lg max-w-2xl mx-auto">
            Improve your English writing skills through interactive translation exercises. 
            Choose your preferred writing type below.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {/* IELTS Writing */}
          <Link href="/writing/exercises?skill=IELTS" className="group">
            <div className="bg-white rounded-3xl p-8 border-2 border-slate-200 hover:border-indigo-300 hover:shadow-xl transition-all duration-300 h-full">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 bg-gradient-to-br from-indigo-500 to-indigo-600 rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                  <span className="text-3xl">📝</span>
                </div>
                <div>
                  <h2 className="text-2xl md:text-3xl font-bold text-slate-900">IELTS Writing</h2>
                  <span className="text-indigo-600 text-sm font-semibold">Academic & General</span>
                </div>
              </div>
              <p className="text-slate-600 mb-6 leading-relaxed">
                Practice IELTS Academic Writing Task 1 and Task 2 with detailed feedback aligned to band score criteria.
              </p>
              <div className="space-y-3">
                <div className="flex items-center gap-3 text-slate-700">
                  <span className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center text-blue-600">📊</span>
                  <span>Task 1: Describe charts, graphs, maps</span>
                </div>
                <div className="flex items-center gap-3 text-slate-700">
                  <span className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center text-purple-600">📄</span>
                  <span>Task 2: Essay writing with structure</span>
                </div>
                <div className="flex items-center gap-3 text-slate-700">
                  <span className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center text-green-600">🎯</span>
                  <span>Band score aligned feedback</span>
                </div>
              </div>
              
              <div className="mt-8 flex items-center justify-between">
                <div className="flex items-center gap-2 text-slate-500 text-sm">
                  <span>🎓</span> 50+ exercises
                </div>
                <span className="text-indigo-600 font-semibold group-hover:translate-x-1 transition-transform flex items-center gap-1">
                  Start Practice <span>→</span>
                </span>
              </div>
            </div>
          </Link>

          {/* Paragraph Writing */}
          <Link href="/writing/exercises?skill=PARAGRAPH" className="group">
            <div className="bg-white rounded-3xl p-8 border-2 border-slate-200 hover:border-purple-300 hover:shadow-xl transition-all duration-300 h-full">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                  <span className="text-3xl">✍️</span>
                </div>
                <div>
                  <h2 className="text-2xl md:text-3xl font-bold text-slate-900">Paragraph Writing</h2>
                  <span className="text-purple-600 text-sm font-semibold">Real-world content</span>
                </div>
              </div>
              <p className="text-slate-600 mb-6 leading-relaxed">
                Master various types of English writing through practical, real-world exercises for everyday situations.
              </p>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { icon: "📧", label: "Emails" },
                  { icon: "📓", label: "Diaries" },
                  { icon: "📰", label: "Articles" },
                  { icon: "📖", label: "Stories" },
                  { icon: "📊", label: "Reports" },
                  { icon: "📝", label: "Essays" },
                ].map((item) => (
                  <div key={item.label} className="flex items-center gap-2 text-slate-700">
                    <span className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center text-lg">
                      {item.icon}
                    </span>
                    <span className="text-sm">{item.label}</span>
                  </div>
                ))}
              </div>
              
              <div className="mt-8 flex items-center justify-between">
                <div className="flex items-center gap-2 text-slate-500 text-sm">
                  <span>📚</span> 100+ exercises
                </div>
                <span className="text-purple-600 font-semibold group-hover:translate-x-1 transition-transform flex items-center gap-1">
                  Start Practice <span>→</span>
                </span>
              </div>
            </div>
          </Link>
                  <span>🎓</span> 100+ exercises available
                </div>
                <span className="text-purple-400 font-semibold group-hover:translate-x-1 transition-transform flex items-center gap-1">
                  Start Practice <span>→</span>
                </span>
              </div>
            </div>
          </Link>
        </div>

        {/* Quick Actions */}
        <div className="mt-16 grid sm:grid-cols-3 gap-4 max-w-4xl mx-auto">
          <Link
            href="/writing/exercises"
            className="bg-gray-800/60 rounded-xl p-6 border border-gray-700/50 hover:border-gray-600 transition-colors text-center group"
          >
            <span className="text-3xl block mb-3">📚</span>
            <h3 className="text-white font-semibold mb-1">All Exercises</h3>
            <p className="text-gray-500 text-sm">Browse all available exercises</p>
          </Link>
          
          <Link
            href="/vocabulary"
            className="bg-gray-800/60 rounded-xl p-6 border border-gray-700/50 hover:border-gray-600 transition-colors text-center group"
          >
            <span className="text-3xl block mb-3">📖</span>
            <h3 className="text-white font-semibold mb-1">My Vocabulary</h3>
            <p className="text-gray-500 text-sm">Review saved words</p>
          </Link>
          
          <Link
            href="/profile"
            className="bg-gray-800/60 rounded-xl p-6 border border-gray-700/50 hover:border-gray-600 transition-colors text-center group"
          >
            <span className="text-3xl block mb-3">📈</span>
            <h3 className="text-white font-semibold mb-1">My Progress</h3>
            <p className="text-gray-500 text-sm">View stats and achievements</p>
          </Link>
        </div>
      </div>
    </div>
  );
}
