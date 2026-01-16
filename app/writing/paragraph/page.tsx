import Link from "next/link";

const levels = [
  {
    name: "Beginner",
    icon: "🌱",
    description: "Perfect for those just starting their English journey. Simple sentences and basic vocabulary.",
    duration: "15–20 min per lesson"
  },
  {
    name: "Intermediate",
    icon: "⭐",
    description: "For learners ready to tackle more complex sentences and varied vocabulary.",
    duration: "20–30 min per lesson"
  },
  {
    name: "Advanced",
    icon: "👑",
    description: "Challenge yourself with sophisticated texts and professional vocabulary.",
    duration: "30–40 min per lesson"
  }
];

const contentTypes = [
  { name: "Emails", icon: "✉️", description: "Business and personal correspondence" },
  { name: "Diaries", icon: "📔", description: "Personal reflections and experiences" },
  { name: "Essays", icon: "✏️", description: "Academic and opinion pieces" },
  { name: "Articles", icon: "📰", description: "News and magazine content" },
  { name: "Stories", icon: "📖", description: "Short stories and narratives" },
  { name: "Reports", icon: "📈", description: "Business and research reports" },
];

export default function ParagraphPage() {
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
        <h1 className="text-4xl font-bold text-yellow-500 mb-4">Paragraph Writing</h1>
        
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

        {/* Select Content Type */}
        <div>
          <h2 className="text-2xl font-bold text-yellow-500 mb-6">Select Content Type</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {contentTypes.map((type) => (
              <Link 
                key={type.name} 
                href={`/writing/exercises?skill=Paragraph&taskType=${type.name}&level=Beginner`}
              >
                <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl p-6 text-white hover:shadow-2xl transition-all cursor-pointer border-2 border-transparent hover:border-yellow-500">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 bg-yellow-500 rounded-lg flex items-center justify-center">
                      <span className="text-xl">{type.icon}</span>
                    </div>
                    <h3 className="text-xl font-bold">{type.name}</h3>
                  </div>
                  <p className="text-gray-300 text-sm">{type.description}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
