// PrayerBar Component

interface PrayerBarProps {
  current: number;
  max: number;
  showText?: boolean;
}

export function PrayerBar({ current, max, showText = true }: PrayerBarProps) {
  const percentage = Math.max(0, Math.min(100, (current / max) * 100));

  return (
    <div className="w-full">
      <div className="text-sm font-semibold mb-1 text-white">Prayer</div>
      <div className="relative w-full h-6 bg-gray-800 border-2 border-gray-600 rounded">
        <div
          className="h-full bg-blue-500 transition-all duration-300 rounded"
          style={{ width: `${percentage}%` }}
        />
        {showText && (
          <div className="absolute inset-0 flex items-center justify-center text-xs font-bold text-white drop-shadow-[0_1px_1px_rgba(0,0,0,0.8)]">
            {current} / {max}
          </div>
        )}
      </div>
    </div>
  );
}
