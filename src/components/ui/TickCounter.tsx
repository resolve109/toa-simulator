// TickCounter Component - Shows current tick with pulse animation

interface TickCounterProps {
  tick: number;
}

export function TickCounter({ tick }: TickCounterProps) {
  return (
    <div className="bg-gray-900 border-2 border-osrs-gold rounded-lg p-4 text-center">
      <div className="text-osrs-gold text-sm font-semibold mb-1">TICK</div>
      <div className="text-4xl font-bold text-white animate-pulse">
        {tick}
      </div>
      <div className="text-xs text-gray-400 mt-1">
        {(tick * 0.6).toFixed(1)}s
      </div>
    </div>
  );
}
