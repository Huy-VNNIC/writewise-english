import Link from "next/link";

const levels = [
  {
    name: "Beginner",
    icon: "🌱",
    color: "from-green-400 to-emerald-600",
    description: "Ideal for those starting IELTS Writing (estimated Band 5.0–6.0). Focuses on simple grammar, basic sentence structures, and common vocabulary.",
    duration: "15–20 min per lesson"
  },
  {
    name: "Intermediate",
    icon: "⭐",
    color: "from-blue-400 to-indigo-600",
    description: "Designed for learners targeting Band 6.5–7.0. Emphasizes paragraphing, sentence variety, and task response.",
    duration: "20–30 min per lesson"
  },
  {
    name: "Advanced",
    icon: "👑",
    color: "from-purple-400 to-pink-600",
    description: "For those aiming for Band 8.0+. Focus on coherence, complex grammar, advanced vocabulary, and strong argument development.",
    duration: "30–40 min per lesson"
  }
];

export default function IELTSPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <nav className="bg-gray-900 text-white py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          <Link href="/" className="text-2xl font-bold text-yellow-400">WriteWise</Link>
          <div className="flex gap-6">
            <Link href="/writing" className="hover:text-yellow-400 font-semibold">Writing</Link>
            <Link href="/vocabulary" className="hover:text-yellow-400">Vocabulary</Link>
            <Link href="/rank" className="hover:text-yellow-400">Rank</Link>
            <Link href="/profile" className="hover:text-yellow-400">My Profile</Link>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="text-4xl font-bold text-yellow-500 mb-4">IELTS Writing</h1>
        
        {/* Choose Level */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-yellow-500 mb-6">Choose Your Level</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {levels.map((level) => (
              <div key={level.name} className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl p-6 text-white">
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-3xl">{level.icon}</span>
                  <h3 className="text-xl font-bold">{level.name}</h3>
                </div>
                <p className="text-gray-300 text-sm mb-4">{level.description}</p>
                <p className="text-gray-400 text-sm flex items-center gap-2">
                  <span>⏱️</span> {level.duration}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Select Task */}
        <div>
          <h2 className="text-2xl font-bold text-yellow-500 mb-6">Select Task</h2>
          <div className="grid md:grid-cols-2 gap-6 max-w-4xl">
            {/* Task 1 */}
            <Link href="/writing/exercises?skill=IELTS&taskType=Task1&level=Beginner">
              <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl p-8 text-white hover:shadow-2xl transition-all cursor-pointer border-2 border-transparent hover:border-yellow-500">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 bg-yellow-500 rounded-lg flex items-center justify-center">
                    <span className="text-2xl">📊</span>
                  </div>
                  <h3 className="text-2xl font-bold">Task 1</h3>
                </div>
                <p className="text-gray-300">
                  Describe charts, graphs, and processes in a formal report style.
                </p>
              </div>
            </Link>

            {/* Task 2 */}
            <Link href="/writing/exercises?skill=IELTS&taskType=Task2&level=Beginner">
              <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl p-8 text-white hover:shadow-2xl transition-all cursor-pointer border-2 border-transparent hover:border-yellow-500">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 bg-yellow-500 rounded-lg flex items-center justify-center">
                    <span className="text-2xl">📝</span>
                  </div>
                  <h3 className="text-2xl font-bold">Task 2</h3>
                </div>
                <p className="text-gray-300">
                  Develop a clear and well-structured essay in response to a specific question or issue.
                </p>
              </div>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
