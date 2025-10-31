// Main App Component

import { useMemo } from 'react';
import { CombatViewport } from './components/combat/CombatViewport';
import { HealthBar } from './components/ui/HealthBar';
import { PrayerBar } from './components/ui/PrayerBar';
import { TickCounter } from './components/ui/TickCounter';
import { CombatLog } from './components/ui/CombatLog';
import { useCombatTick } from './hooks/useCombatTick';
import { createBaBa } from './data/bosses';
import { WEAPONS } from './data/equipment';
import { PRAYERS } from './data/prayers';
import type { Player } from './types/combat.types';

function App() {
  // Initialize player
  const initialPlayer: Player = useMemo(() => ({
    id: 'player',
    position: { x: 200, y: 300 },
    health: {
      current: 99,
      max: 99,
    },
    stats: {
      attack: 99,
      strength: 99,
      defence: 99,
      ranged: 99,
      magic: 99,
      hitpoints: 99,
      prayer: 99,
    },
    bonuses: {
      stab: 103,
      slash: 0,
      crush: 0,
      ranged: 0,
      magic: 0,
      strengthBonus: 103,
      rangedStrength: 0,
      magicDamage: 0,
      prayer: 0,
    },
    defenceBonus: {
      stab: 100,
      slash: 100,
      crush: 100,
      ranged: 100,
      magic: 100,
    },
    activePrayers: [PRAYERS.PROTECT_FROM_MELEE, PRAYERS.PIETY],
    inventory: [],
    equipment: {
      head: null,
      body: null,
      legs: null,
      weapon: WEAPONS.OSMUMTENS_FANG,
      shield: null,
      cape: null,
      amulet: null,
      ring: null,
      gloves: null,
      boots: null,
      ammo: null,
    },
    specialAttack: 100,
    prayerPoints: {
      current: 99,
      max: 99,
    },
    attackCooldown: 0,
    actionQueue: [],
  }), []);

  // Initialize boss
  const initialBoss = useMemo(() => createBaBa(0, 1), []);

  // Use combat hook
  const {
    combatState,
    startCombat,
    pauseCombat,
    resumeCombat,
    stopCombat,
  } = useCombatTick(initialPlayer, initialBoss);

  return (
    <div className="min-h-screen bg-gray-950 text-white p-8">
      {/* Header */}
      <header className="mb-8 text-center">
        <h1 className="text-4xl font-bold text-osrs-gold mb-2">
          Tombs of Amascut Simulator
        </h1>
        <p className="text-gray-400">
          Phase 1: Core Combat Engine - Ba-Ba Encounter
        </p>
      </header>

      {/* Main Grid Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
        {/* Left Panel - Player Stats */}
        <div className="space-y-4">
          <div className="bg-gray-900 border-2 border-gray-700 rounded-lg p-4">
            <h2 className="text-xl font-bold text-osrs-gold mb-4">Player</h2>
            <div className="space-y-3">
              <HealthBar
                current={combatState.player.health.current}
                max={combatState.player.health.max}
                label="Health"
              />
              <PrayerBar
                current={combatState.player.prayerPoints.current}
                max={combatState.player.prayerPoints.max}
              />
              <div className="text-sm space-y-1 text-gray-300">
                <div>Attack: {combatState.player.stats.attack}</div>
                <div>Strength: {combatState.player.stats.strength}</div>
                <div>Defence: {combatState.player.stats.defence}</div>
              </div>
              <div className="pt-2 border-t border-gray-700">
                <div className="text-xs text-gray-400 mb-1">Active Prayers:</div>
                {combatState.player.activePrayers.map(prayer => (
                  <div key={prayer.id} className="text-xs text-blue-400">
                    {prayer.name}
                  </div>
                ))}
              </div>
              <div className="pt-2 border-t border-gray-700">
                <div className="text-xs text-gray-400 mb-1">Weapon:</div>
                <div className="text-sm text-green-400">
                  {combatState.player.equipment.weapon?.name || 'None'}
                </div>
              </div>
            </div>
          </div>

          <TickCounter tick={combatState.tick} />
        </div>

        {/* Center Panel - Combat Viewport */}
        <div className="lg:col-span-2 space-y-4">
          <CombatViewport
            player={combatState.player}
            boss={combatState.boss}
            currentTick={combatState.tick}
          />

          {/* Controls */}
          <div className="bg-gray-900 border-2 border-gray-700 rounded-lg p-4">
            <div className="flex gap-4 justify-center">
              {!combatState.isActive && (
                <button
                  onClick={startCombat}
                  className="px-6 py-3 bg-green-600 hover:bg-green-700 text-white font-bold rounded-lg transition"
                >
                  Start Combat
                </button>
              )}
              {combatState.isActive && !combatState.isPaused && (
                <button
                  onClick={pauseCombat}
                  className="px-6 py-3 bg-yellow-600 hover:bg-yellow-700 text-white font-bold rounded-lg transition"
                >
                  Pause
                </button>
              )}
              {combatState.isActive && combatState.isPaused && (
                <button
                  onClick={resumeCombat}
                  className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-lg transition"
                >
                  Resume
                </button>
              )}
              {combatState.isActive && (
                <button
                  onClick={stopCombat}
                  className="px-6 py-3 bg-red-600 hover:bg-red-700 text-white font-bold rounded-lg transition"
                >
                  Stop
                </button>
              )}
            </div>
          </div>

          {/* Boss Stats */}
          <div className="bg-gray-900 border-2 border-gray-700 rounded-lg p-4">
            <h2 className="text-xl font-bold text-osrs-gold mb-4">
              Ba-Ba (Guardian of Apmeken)
            </h2>
            <div className="space-y-3">
              <HealthBar
                current={combatState.boss.health.current}
                max={combatState.boss.health.max}
                label="Health"
              />
              <div className="grid grid-cols-2 gap-4 text-sm text-gray-300">
                <div>
                  <div className="text-gray-400 text-xs">Weak to:</div>
                  <div className="text-orange-400">Crush</div>
                </div>
                <div>
                  <div className="text-gray-400 text-xs">Attack Speed:</div>
                  <div>5 ticks (3.0s)</div>
                </div>
                <div>
                  <div className="text-gray-400 text-xs">Defence:</div>
                  <div>{combatState.boss.stats.defence}</div>
                </div>
                <div>
                  <div className="text-gray-400 text-xs">Max Hit:</div>
                  <div className="text-red-400">34</div>
                </div>
              </div>
            </div>
          </div>

          {/* Combat Log */}
          <CombatLog entries={combatState.combatLog} />
        </div>
      </div>

      {/* Footer */}
      <footer className="mt-8 text-center text-gray-500 text-sm">
        <p>
          OSRS ToA Simulator - Phase 1: Core Combat Engine
        </p>
        <p className="mt-1">
          Tick System: 600ms | Combat Formulas: OSRS-Accurate
        </p>
      </footer>
    </div>
  );
}

export default App;
