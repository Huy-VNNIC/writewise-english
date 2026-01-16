"use client";

interface Sentence {
  id: string;
  order: number;
  viText: string;
}

interface SentenceHighlighterProps {
  sentences: Sentence[];
  currentSentence: number;
  completedSentences: number;
}

export default function SentenceHighlighter({
  sentences,
  currentSentence,
  completedSentences,
}: SentenceHighlighterProps) {
  return (
    <div className="space-y-3">
      {sentences.map((sentence) => {
        const isActive = sentence.order === currentSentence;
        const isCompleted = sentence.order <= completedSentences;
        const isPending = sentence.order > currentSentence;

        return (
          <div
            key={sentence.id}
            className={`group transition-all duration-300 ${
              isActive
                ? "transform scale-[1.02]"
                : isCompleted
                ? "opacity-70"
                : "opacity-50"
            }`}
          >
            <div
              className={`relative rounded-xl p-4 transition-all ${
                isActive
                  ? "bg-gradient-to-r from-yellow-500/20 via-yellow-500/10 to-transparent border-l-4 border-yellow-400 shadow-lg shadow-yellow-500/10"
                  : isCompleted
                  ? "bg-green-500/10 border-l-4 border-green-500/50"
                  : "bg-gray-700/20 border-l-4 border-gray-600/30"
              }`}
            >
              {/* Sentence Number */}
              <div className="flex items-start gap-3">
                <span
                  className={`flex-shrink-0 w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold ${
                    isActive
                      ? "bg-yellow-500 text-black"
                      : isCompleted
                      ? "bg-green-500/30 text-green-400"
                      : "bg-gray-600/50 text-gray-500"
                  }`}
                >
                  {isCompleted && !isActive ? "✓" : sentence.order}
                </span>

                {/* Sentence Text */}
                <p
                  className={`leading-relaxed ${
                    isActive
                      ? "text-yellow-100 font-medium"
                      : isCompleted
                      ? "text-green-300/80"
                      : "text-gray-400"
                  }`}
                >
                  {sentence.viText}
                </p>
              </div>

              {/* Active indicator */}
              {isActive && (
                <div className="absolute -right-1 top-1/2 -translate-y-1/2">
                  <div className="w-2 h-8 bg-yellow-400 rounded-full animate-pulse" />
                </div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
