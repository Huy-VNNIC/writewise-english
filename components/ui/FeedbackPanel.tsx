"use client";

interface FeedbackError {
  type: string;
  original: string;
  suggestion?: string;
  messageVi: string;
}

interface FeedbackResult {
  overallScore: number;
  accuracyPercent: number;
  suggestedCorrection: string;
  errors: FeedbackError[];
  explanationsVi: string[];
  tips: string[];
}

interface FeedbackPanelProps {
  feedback: FeedbackResult | null;
  isLoading?: boolean;
}

export default function FeedbackPanel({ feedback, isLoading }: FeedbackPanelProps) {
  const getErrorTypeColor = (type: string) => {
    switch (type) {
      case "spelling":
        return "bg-red-500/20 text-red-400 border-red-500/30";
      case "grammar":
        return "bg-orange-500/20 text-orange-400 border-orange-500/30";
      case "vocabulary":
        return "bg-purple-500/20 text-purple-400 border-purple-500/30";
      case "punctuation":
        return "bg-blue-500/20 text-blue-400 border-blue-500/30";
      case "capitalization":
        return "bg-cyan-500/20 text-cyan-400 border-cyan-500/30";
      case "meaning":
        return "bg-pink-500/20 text-pink-400 border-pink-500/30";
      default:
        return "bg-gray-500/20 text-gray-400 border-gray-500/30";
    }
  };

  const getErrorTypeIcon = (type: string) => {
    switch (type) {
      case "spelling":
        return "📝";
      case "grammar":
        return "📖";
      case "vocabulary":
        return "💬";
      case "punctuation":
        return "❗";
      case "capitalization":
        return "🔠";
      case "meaning":
        return "💡";
      default:
        return "❓";
    }
  };

  if (isLoading) {
    return (
      <div className="bg-gray-800/60 rounded-2xl p-6 border border-gray-700/50">
        <div className="flex items-center justify-center py-8">
          <div className="flex flex-col items-center gap-4">
            <div className="relative">
              <div className="w-12 h-12 border-4 border-gray-600 border-t-yellow-500 rounded-full animate-spin" />
              <span className="absolute inset-0 flex items-center justify-center text-xl">
                🤖
              </span>
            </div>
            <p className="text-gray-400 animate-pulse">AI đang chấm bài...</p>
          </div>
        </div>
      </div>
    );
  }

  if (!feedback) {
    return (
      <div className="bg-gray-800/60 rounded-2xl p-6 border border-gray-700/50">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center">
            <span className="text-lg">💡</span>
          </div>
          <h2 className="text-lg font-semibold text-white">Feedback</h2>
        </div>
        <div className="text-center py-6">
          <span className="text-4xl block mb-3">✨</span>
          <p className="text-gray-400 text-sm leading-relaxed">
            Nhập bản dịch tiếng Anh và bấm <span className="text-yellow-400 font-semibold">Submit</span> để nhận feedback từ AI.
            <br />
            Hệ thống sẽ phân tích về spelling, grammar, vocabulary và meaning.
          </p>
        </div>
      </div>
    );
  }

  const comment = feedback.explanationsVi[feedback.explanationsVi.length - 1];
  const improvements = feedback.explanationsVi.slice(0, -1);

  return (
    <div className="bg-gray-800/60 rounded-2xl border border-gray-700/50 overflow-hidden">
      {/* Header with Score */}
      <div className="bg-gradient-to-r from-gray-800 to-gray-800/50 px-6 py-4 border-b border-gray-700/50">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center">
              <span className="text-lg">💡</span>
            </div>
            <h2 className="text-lg font-semibold text-white">Feedback</h2>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-gray-400 text-sm">Score:</span>
            <span
              className={`text-xl font-bold ${
                feedback.overallScore >= 80
                  ? "text-green-400"
                  : feedback.overallScore >= 60
                  ? "text-yellow-400"
                  : "text-red-400"
              }`}
            >
              {feedback.overallScore}
            </span>
          </div>
        </div>
      </div>

      <div className="p-6 space-y-5">
        {/* Suggested Correction */}
        <div className="bg-gradient-to-r from-green-500/10 to-emerald-500/10 rounded-xl p-4 border border-green-500/20">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-green-400">✓</span>
            <h3 className="text-green-400 font-semibold text-sm">Suggested Correction</h3>
          </div>
          <p className="text-green-300 text-sm leading-relaxed">
            {feedback.suggestedCorrection}
          </p>
        </div>

        {/* Errors */}
        {feedback.errors.length > 0 && (
          <div>
            <h3 className="text-gray-400 text-sm font-semibold mb-3 flex items-center gap-2">
              <span>⚠️</span> Issues Found ({feedback.errors.length})
            </h3>
            <div className="space-y-2">
              {feedback.errors.map((error, i) => (
                <div
                  key={i}
                  className={`rounded-lg p-3 border ${getErrorTypeColor(error.type)}`}
                >
                  <div className="flex items-center gap-2 mb-1">
                    <span>{getErrorTypeIcon(error.type)}</span>
                    <span className="text-xs font-semibold uppercase tracking-wide">
                      {error.type}
                    </span>
                    {error.original && (
                      <span className="text-xs">
                        <span className="line-through opacity-60">{error.original}</span>
                        {error.suggestion && (
                          <>
                            <span className="mx-1">→</span>
                            <span className="font-semibold">{error.suggestion}</span>
                          </>
                        )}
                      </span>
                    )}
                  </div>
                  <p className="text-sm opacity-90">{error.messageVi}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Improvements */}
        {improvements.length > 0 && (
          <div>
            <h3 className="text-gray-400 text-sm font-semibold mb-3 flex items-center gap-2">
              <span>📝</span> Improvements
            </h3>
            <ul className="space-y-2">
              {improvements.map((explanation, i) => (
                <li
                  key={i}
                  className="text-gray-300 text-sm flex items-start gap-2 bg-gray-700/30 rounded-lg px-3 py-2"
                >
                  <span className="text-yellow-400 mt-0.5">•</span>
                  <span>{explanation}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Comment */}
        {comment && (
          <div className="bg-gradient-to-r from-indigo-500/10 to-purple-500/10 rounded-xl p-4 border border-indigo-500/20">
            <p className="text-indigo-300 text-sm italic text-center">{comment}</p>
          </div>
        )}

        {/* Tips */}
        {feedback.tips.length > 0 && (
          <div className="border-t border-gray-700/50 pt-4">
            <h3 className="text-blue-400 text-sm font-semibold mb-3 flex items-center gap-2">
              <span>💡</span> Tips
            </h3>
            <div className="space-y-2">
              {feedback.tips.map((tip, i) => (
                <p key={i} className="text-gray-400 text-sm flex items-start gap-2">
                  <span className="text-blue-400 mt-0.5">→</span>
                  {tip}
                </p>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
