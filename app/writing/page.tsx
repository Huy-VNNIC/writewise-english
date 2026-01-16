import Link from "next/link";

export default function WritingPage() {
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

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="text-4xl font-bold text-yellow-500 mb-12 text-center">WRITING</h1>
        
        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {/* IELTS Writing */}
          <Link href="/writing/ielts">
            <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl p-8 text-white hover:shadow-2xl transition-all cursor-pointer border-2 border-transparent hover:border-yellow-500">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 bg-yellow-500 rounded-full flex items-center justify-center">
                  <span className="text-3xl">📝</span>
                </div>
                <h2 className="text-3xl font-bold">IELTS Writing</h2>
              </div>
              <p className="text-gray-300 mb-4">
                Practice IELTS Academic Writing Task 1 and Task 2 with detailed feedback.
              </p>
              <ul className="space-y-2 text-gray-400">
                <li>• Task 1: Describe charts, graphs, and processes</li>
                <li>• Task 2: Essay writing with clear structure</li>
                <li>• Band score aligned feedback</li>
              </ul>
            </div>
          </Link>

          {/* Paragraph Writing */}
          <Link href="/writing/paragraph">
            <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl p-8 text-white hover:shadow-2xl transition-all cursor-pointer border-2 border-transparent hover:border-yellow-500">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 bg-yellow-500 rounded-full flex items-center justify-center">
                  <span className="text-3xl">✍️</span>
                </div>
                <h2 className="text-3xl font-bold">Paragraph Writing</h2>
              </div>
              <p className="text-gray-300 mb-4">
                Master various types of English writing through practical exercises.
              </p>
              <ul className="space-y-2 text-gray-400">
                <li>• Emails, Diaries, Essays</li>
                <li>• Articles, Stories, Reports</li>
                <li>• Real-world writing scenarios</li>
              </ul>
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
}
