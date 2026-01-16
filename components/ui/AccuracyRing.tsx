"use client";

interface AccuracyRingProps {
  percent: number | null;
  size?: "sm" | "md" | "lg";
  showLabel?: boolean;
}

export default function AccuracyRing({
  percent,
  size = "md",
  showLabel = true,
}: AccuracyRingProps) {
  const sizes = {
    sm: { container: "w-20 h-20", text: "text-lg", stroke: 6, radius: 32 },
    md: { container: "w-32 h-32", text: "text-2xl", stroke: 8, radius: 56 },
    lg: { container: "w-40 h-40", text: "text-3xl", stroke: 10, radius: 68 },
  };

  const config = sizes[size];
  const circumference = 2 * Math.PI * config.radius;
  const dashArray = percent !== null ? (percent / 100) * circumference : 0;

  const getColor = () => {
    if (percent === null) return "text-gray-600";
    if (percent >= 80) return "text-green-500";
    if (percent >= 60) return "text-yellow-500";
    if (percent >= 40) return "text-orange-500";
    return "text-red-500";
  };

  const getGradient = () => {
    if (percent === null) return "from-gray-500 to-gray-600";
    if (percent >= 80) return "from-green-400 to-emerald-500";
    if (percent >= 60) return "from-yellow-400 to-orange-500";
    if (percent >= 40) return "from-orange-400 to-red-500";
    return "from-red-400 to-red-600";
  };

  return (
    <div className="flex flex-col items-center">
      <div className={`relative ${config.container}`}>
        <svg className={`${config.container} transform -rotate-90`}>
          {/* Background circle */}
          <circle
            className="text-gray-700"
            strokeWidth={config.stroke}
            stroke="currentColor"
            fill="transparent"
            r={config.radius}
            cx="50%"
            cy="50%"
          />
          {/* Progress circle */}
          <circle
            className={`${getColor()} transition-all duration-500 ease-out`}
            strokeWidth={config.stroke}
            strokeLinecap="round"
            stroke="currentColor"
            fill="transparent"
            r={config.radius}
            cx="50%"
            cy="50%"
            strokeDasharray={`${dashArray} ${circumference}`}
            style={{
              filter: percent !== null && percent >= 60 ? "drop-shadow(0 0 6px currentColor)" : "none",
            }}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span
            className={`${config.text} font-bold bg-gradient-to-r ${getGradient()} bg-clip-text text-transparent`}
          >
            {percent !== null ? `${percent.toFixed(0)}%` : "-"}
          </span>
        </div>
      </div>
      {showLabel && (
        <span className="text-gray-400 text-sm mt-2">Accuracy</span>
      )}
    </div>
  );
}
