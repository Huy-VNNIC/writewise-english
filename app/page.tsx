import Link from "next/link";
import { Navbar } from "@/components/ui";

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-indigo-50 via-white to-white">
        {/* Subtle background gradient */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(99,102,241,0.06),transparent_60%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(139,92,246,0.04),transparent_60%)]" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Column - Text Content */}
            <div className="space-y-8">
              {/* Badge */}
              <div className="inline-flex items-center gap-2 rounded-full bg-indigo-100 border border-indigo-200 px-4 py-2 text-sm text-indigo-700 font-medium">
                <span>✨</span>
                <span>AI-Powered Learning</span>
              </div>

              {/* Heading */}
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight">
                <span className="text-slate-900">Master English</span>
                <br />
                <span className="text-slate-900">with </span>
                <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">WriteWise</span>
              </h1>

              {/* Description */}
              <p className="text-lg md:text-xl text-slate-600 leading-relaxed">
                Learn through interactive sentence-by-sentence translation. Get instant AI feedback on spelling, grammar, vocabulary, and meaning.
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
                <Link
                  href="/writing"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-8 py-4 text-base font-semibold text-white hover:bg-indigo-700 shadow-lg shadow-indigo-200 transition-all hover:shadow-xl"
                >
                  <span>🚀</span>
                  Start Learning Free
                </Link>
                <Link
                  href="/leaderboard"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border-2 border-slate-300 bg-white px-8 py-4 text-base font-semibold text-slate-700 hover:border-indigo-300 hover:bg-slate-50 transition-all"
                >
                  <span>🏆</span>
                  Leaderboard
                </Link>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-6 pt-8 border-t border-slate-200">
                <div>
                  <p className="text-3xl font-bold text-indigo-600">10K+</p>
                  <p className="text-xs text-slate-500 mt-1">Learners</p>
                </div>
                <div>
                  <p className="text-3xl font-bold text-indigo-600">500K+</p>
                  <p className="text-xs text-slate-500 mt-1">Sentences</p>
                </div>
                <div>
                  <p className="text-3xl font-bold text-indigo-600">95%</p>
                  <p className="text-xs text-slate-500 mt-1">Satisfaction</p>
                </div>
              </div>
            </div>

            {/* Right Column - Visual Mockup */}
            <div className="relative hidden lg:block">
              <div className="rounded-2xl bg-white border-2 border-slate-200 p-6 shadow-2xl">
                <div className="space-y-4">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-red-500"></div>
                    <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                    <div className="w-3 h-3 rounded-full bg-green-500"></div>
                  </div>
                  <div className="space-y-3">
                    <div className="h-4 bg-slate-100 rounded w-3/4"></div>
                    <div className="h-4 bg-indigo-100 rounded w-full"></div>
                    <div className="h-32 bg-slate-50 rounded border border-slate-200 flex items-center justify-center">
                      <span className="text-5xl">✍️</span>
                    </div>
                    <div className="flex gap-2">
                      <div className="h-10 bg-indigo-600 rounded flex-1 flex items-center justify-center">
                        <span className="text-white text-xs font-semibold">Submit</span>
                      </div>
                      <div className="h-10 bg-slate-200 rounded w-24"></div>
                    </div>
                  </div>
                  <div className="bg-green-50 border border-green-200 rounded-lg p-4 space-y-2">
                    <div className="h-3 bg-green-200 rounded w-2/3"></div>
                    <div className="h-3 bg-green-200 rounded w-full"></div>
                    <div className="h-3 bg-green-200 rounded w-4/5"></div>
                  </div>
                </div>
              </div>
              <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-indigo-100 rounded-full blur-3xl"></div>
              <div className="absolute -top-4 -left-4 w-32 h-32 bg-purple-100 rounded-full blur-3xl"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
              Why Choose WriteWise?
            </h2>
            <p className="text-lg text-slate-600">
              Our unique approach combines AI technology with proven learning methods
            </p>
          </div>

          {/* Feature 1 - Left Image */}
          <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
            <div className="order-2 lg:order-1">
              <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-2xl p-12 flex items-center justify-center border border-indigo-100">
                <div className="text-center space-y-4">
                  <span className="text-8xl">🎯</span>
                  <div className="text-2xl font-bold text-indigo-600">Sentence by Sentence</div>
                </div>
              </div>
            </div>
            <div className="order-1 lg:order-2 space-y-4">
              <div className="inline-block px-4 py-2 bg-indigo-100 rounded-full text-sm font-semibold text-indigo-700">Learn Gradually</div>
              <h3 className="text-3xl font-bold text-slate-900">Break Down Complex Texts</h3>
              <p className="text-lg text-slate-600 leading-relaxed">
                Don't get overwhelmed by long passages. Our platform breaks texts into individual sentences, allowing you to focus on one translation at a time and build your skills progressively.
              </p>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <span className="text-green-600 text-xl">✓</span>
                  <span className="text-slate-700">Focus on one sentence at a time</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-green-600 text-xl">✓</span>
                  <span className="text-slate-700">Build confidence gradually</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-green-600 text-xl">✓</span>
                  <span className="text-slate-700">Track progress per sentence</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Feature 2 - Right Image */}
          <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
            <div className="space-y-4">
              <div className="inline-block px-4 py-2 bg-purple-100 rounded-full text-sm font-semibold text-purple-700">AI-Powered</div>
              <h3 className="text-3xl font-bold text-slate-900">Instant Detailed Feedback</h3>
              <p className="text-lg text-slate-600 leading-relaxed">
                Get comprehensive AI analysis on every translation. Our system checks spelling, grammar, vocabulary usage, and meaning accuracy - then provides detailed explanations in Vietnamese.
              </p>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <span className="text-green-600 text-xl">✓</span>
                  <span className="text-slate-700">Spelling & grammar checking</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-green-600 text-xl">✓</span>
                  <span className="text-slate-700">Vocabulary suggestions</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-green-600 text-xl">✓</span>
                  <span className="text-slate-700">Meaning accuracy analysis</span>
                </li>
              </ul>
            </div>
            <div>
              <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl p-12 flex items-center justify-center border border-purple-100">
                <div className="text-center space-y-4">
                  <span className="text-8xl">🤖</span>
                  <div className="text-2xl font-bold text-purple-600">AI Feedback</div>
                </div>
              </div>
            </div>
          </div>

          {/* Feature 3 - Left Image */}
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1">
              <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl p-12 flex items-center justify-center border border-green-100">
                <div className="text-center space-y-4">
                  <span className="text-8xl">🎮</span>
                  <div className="text-2xl font-bold text-green-600">Gamification</div>
                </div>
              </div>
            </div>
            <div className="order-1 lg:order-2 space-y-4">
              <div className="inline-block px-4 py-2 bg-green-100 rounded-full text-sm font-semibold text-green-700">Stay Motivated</div>
              <h3 className="text-3xl font-bold text-slate-900">Learn Through Gaming</h3>
              <p className="text-lg text-slate-600 leading-relaxed">
                Make learning addictive with points, streaks, achievements, and leaderboards. Compete with friends or challenge yourself to maintain daily streaks and unlock special badges.
              </p>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <span className="text-green-600 text-xl">✓</span>
                  <span className="text-slate-700">Earn points for every sentence</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-green-600 text-xl">✓</span>
                  <span className="text-slate-700">Maintain daily learning streaks</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-green-600 text-xl">✓</span>
                  <span className="text-slate-700">Unlock achievements & badges</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 bg-slate-50">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
              How It Works
            </h2>
            <p className="text-lg text-slate-600">Simple 4-step learning process</p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { step: 1, icon: "📖", title: "Read Vietnamese", desc: "Read the highlighted sentence" },
              { step: 2, icon: "✍️", title: "Translate", desc: "Write your English translation" },
              { step: 3, icon: "🤖", title: "Get Feedback", desc: "AI analyzes your work" },
              { step: 4, icon: "📈", title: "Improve", desc: "Learn and earn points" },
            ].map((item) => (
              <div key={item.step} className="text-center space-y-4">
                <div className="relative inline-block">
                  <div className="w-24 h-24 rounded-2xl bg-white border-2 border-indigo-200 flex items-center justify-center mx-auto shadow-sm">
                    <span className="text-5xl">{item.icon}</span>
                  </div>
                  <div className="absolute -top-3 -right-3 w-10 h-10 bg-indigo-600 rounded-full flex items-center justify-center text-white font-bold shadow-lg">
                    {item.step}
                  </div>
                </div>
                <h3 className="text-xl font-bold text-slate-900">{item.title}</h3>
                <p className="text-slate-600 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-b from-white to-indigo-50">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-gradient-to-br from-indigo-600 to-purple-600 p-12 md:p-16 text-center space-y-6 shadow-2xl">
            <h2 className="text-4xl md:text-5xl font-bold text-white">
              Ready to Improve Your English?
            </h2>
            <p className="text-indigo-100 text-xl max-w-xl mx-auto leading-relaxed">
              Join thousands of learners improving their English skills every day.
            </p>
            <Link
              href="/writing"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-10 py-5 text-lg font-bold text-indigo-600 hover:bg-slate-50 shadow-lg hover:shadow-xl transition-all"
            >
              <span>✨</span>
              Get Started Now - It&apos;s Free
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-slate-50 py-12">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-xl bg-indigo-600 flex items-center justify-center shadow-sm">
                <span className="text-xl">✍️</span>
              </div>
              <span className="text-xl font-bold text-slate-900">WriteWise</span>
            </div>
            <div className="flex gap-8 text-sm font-medium text-slate-600">
              <Link href="/about" className="hover:text-indigo-600 transition-colors">About</Link>
              <Link href="/privacy" className="hover:text-indigo-600 transition-colors">Privacy</Link>
              <Link href="/terms" className="hover:text-indigo-600 transition-colors">Terms</Link>
              <Link href="/contact" className="hover:text-indigo-600 transition-colors">Contact</Link>
            </div>
            <p className="text-sm text-slate-500">© 2026 WriteWise. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
