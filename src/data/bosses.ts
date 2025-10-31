// Boss Data for ToA

import type { Boss, BossAttack, BossMechanic } from '../types/combat.types';

/**
 * Ba-Ba (Guardian of Apmeken) - The Gorilla Boss
 */
export function createBaBa(raidLevel: number = 0, teamSize: number = 1): Boss {
  const baseHP = teamSize === 1 ? 380 : 380 * (teamSize === 2 ? 1.5 : 2);

  return {
    id: 'baba',
    name: 'Ba-Ba',
    position: { x: 400, y: 300 },
    health: {
      current: baseHP,
      max: baseHP,
    },
    stats: {
      attack: 80,
      strength: 80,
      defence: 80,
      ranged: 1,
      magic: 1,
      hitpoints: baseHP,
      prayer: 0,
    },
    bonuses: {
      stab: 0,
      slash: 0,
      crush: 0,
      ranged: 0,
      magic: 0,
      strengthBonus: 80,
      rangedStrength: 0,
      magicDamage: 0,
      prayer: 0,
    },
    defenceBonus: {
      stab: 40,
      slash: 40,
      crush: 20, // Weak to crush
      ranged: 60,
      magic: 60,
    },
    activePrayers: [],
    weakTo: 'crush',
    resistantTo: ['ranged', 'magic'],
    mechanics: getBaBaMechanics(),
    currentPhase: 0,
    attackPattern: getBaBaAttackPattern(),
    attackCooldown: 0,
    raidLevel,
  };
}

/**
 * Ba-Ba attack patterns
 */
function getBaBaAttackPattern(): BossAttack[] {
  return [
    {
      type: 'melee',
      damage: 34,
      style: 'crush',
      animation: 'slam',
    },
  ];
}

/**
 * Ba-Ba mechanics
 */
function getBaBaMechanics(): BossMechanic[] {
  return [
    {
      id: 'rockfall',
      name: 'Rockfall',
      triggerType: 'pattern',
      triggerValue: 6, // Every 6 attacks
      effect: () => {
        console.log('Ba-Ba uses Rockfall!');
        // Implementation in combat logic
      },
    },
    {
      id: 'rock_throw',
      name: 'Rock Throw',
      triggerType: 'pattern',
      triggerValue: 10, // Every 10 attacks
      effect: () => {
        console.log('Ba-Ba throws a boulder!');
        // Implementation in combat logic
      },
    },
    {
      id: 'shockwave',
      name: 'Shockwave',
      triggerType: 'pattern',
      triggerValue: 8, // Every 8 attacks
      effect: () => {
        console.log('Ba-Ba does a shockwave!');
        // Implementation in combat logic
      },
    },
    {
      id: 'rolling_stones_66',
      name: 'Rolling Stones (66%)',
      triggerType: 'hp',
      triggerValue: 66.6,
      effect: () => {
        console.log('Ba-Ba triggers Rolling Stones at 66%!');
        // Implementation in combat logic
      },
    },
    {
      id: 'rolling_stones_33',
      name: 'Rolling Stones (33%)',
      triggerType: 'hp',
      triggerValue: 33.3,
      effect: () => {
        console.log('Ba-Ba triggers Rolling Stones at 33%!');
        // Implementation in combat logic
      },
    },
  ];
}

/**
 * Get all available bosses
 */
export const BOSSES = {
  BABA: 'baba',
  // Add more bosses in future phases
  // KEPHRI: 'kephri',
  // ZEBAK: 'zebak',
  // AKKHA: 'akkha',
  // WARDENS: 'wardens',
} as const;

/**
 * Create a boss by name
 */
export function createBoss(
  bossName: string,
  raidLevel: number = 0,
  teamSize: number = 1
): Boss {
  switch (bossName) {
    case BOSSES.BABA:
      return createBaBa(raidLevel, teamSize);
    default:
      throw new Error(`Unknown boss: ${bossName}`);
  }
}
