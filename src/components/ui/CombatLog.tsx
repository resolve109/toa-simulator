// CombatLog Component - Displays combat events

import { useEffect, useRef } from 'react';
import type { CombatLogEntry } from '../../types/combat.types';

interface CombatLogProps {
  entries: CombatLogEntry[];
}

export function CombatLog({ entries }: CombatLogProps) {
  const logEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom on new entries
  useEffect(() => {
    logEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [entries]);

  const getEntryColor = (type: CombatLogEntry['type']) => {
    switch (type) {
      case 'damage':
        return 'text-red-400';
      case 'heal':
        return 'text-green-400';
      case 'miss':
        return 'text-gray-400';
      case 'special':
        return 'text-osrs-gold';
      case 'mechanic':
        return 'text-purple-400';
      default:
        return 'text-white';
    }
  };

  return (
    <div className="bg-gray-900 border-2 border-gray-700 rounded-lg p-4 h-64 overflow-y-auto">
      <div className="text-osrs-gold text-sm font-semibold mb-2">COMBAT LOG</div>
      <div className="space-y-1 font-mono text-xs">
        {entries.length === 0 && (
          <div className="text-gray-500 italic">No combat events yet...</div>
        )}
        {entries.map((entry, index) => (
          <div key={index} className={`${getEntryColor(entry.type)}`}>
            <span className="text-gray-500">[Tick {entry.tick}]</span> {entry.message}
            {entry.value !== undefined && (
              <span className="font-bold"> ({entry.value})</span>
            )}
          </div>
        ))}
        <div ref={logEndRef} />
      </div>
    </div>
  );
}
