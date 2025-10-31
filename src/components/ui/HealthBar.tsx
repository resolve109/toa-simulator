// HealthBar Component

interface HealthBarProps {
  current: number;
  max: number;
  label?: string;
  showText?: boolean;
}

export function HealthBar({ current, max, label = 'HP', showText = true }: HealthBarProps) {
  const percentage = Math.max(0, Math.min(100, (current / max) * 100));

  const getColor = (pct: number) => {
    if (pct > 60) return 'bg-green-500';
    if (pct > 30) return 'bg-yellow-500';
    return 'bg-red-500';
  };

  return (
    <div className="w-full">
      {label && <div className="text-sm font-semibold mb-1 text-white">{label}</div>}
      <div className="relative w-full h-6 bg-gray-800 border-2 border-gray-600 rounded">
        <div
          className={`h-full ${getColor(percentage)} transition-all duration-300 rounded`}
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
