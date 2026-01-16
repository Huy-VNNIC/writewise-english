"use client";

interface ProgressBarProps {
  current: number;
  total: number;
  showLabel?: boolean;
  size?: "sm" | "md" | "lg";
}

export default function ProgressBar({
  current,
  total,
  showLabel = true,
  size = "md",
}: ProgressBarProps) {
  const percent = total > 0 ? (current / total) * 100 : 0;

  const sizes = {
    sm: "h-1.5",
    md: "h-2.5",
    lg: "h-4",
  };

  return (
    <div className="w-full">
      <div className={`w-full bg-gray-700/50 rounded-full overflow-hidden ${sizes[size]}`}>
        <div
          className={`${sizes[size]} bg-gradient-to-r from-yellow-400 via-yellow-500 to-orange-500 rounded-full transition-all duration-500 ease-out relative`}
          style={{ width: `${percent}%` }}
        >
          {/* Shimmer effect */}
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-shimmer" />
        </div>
      </div>
      {showLabel && (
        <div className="flex justify-between mt-1.5 text-sm">
          <span className="text-gray-400">Progress</span>
          <span className="text-white font-medium">
            <span className="text-yellow-400">{current}</span>
            <span className="text-gray-500">/</span>
            {total}
          </span>
        </div>
      )}
    </div>
  );
}
