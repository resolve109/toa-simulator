// Raid Scaling Formulas for ToA

import type { RaidScaling } from '../types/raid.types';

/**
 * Calculate raid scaling modifiers based on raid level
 * For every 5 raid levels:
 * - HP: +2%
 * - Defence: +2%
 * - Accuracy: +2%
 * - Damage: +2% (capped at +150% at raid level 375+)
 */
export function calculateRaidScaling(raidLevel: number): RaidScaling {
  const baseMultiplier = 1 + (raidLevel / 250);

  return {
    hpMultiplier: baseMultiplier,
    defenceMultiplier: baseMultiplier,
    accuracyMultiplier: baseMultiplier,
    damageMultiplier: Math.min(baseMultiplier, 2.5), // Capped at 2.5x (150% increase)
  };
}

/**
 * Apply raid scaling to a base stat value
 */
export function applyRaidScaling(
  baseValue: number,
  multiplier: number
): number {
  return Math.floor(baseValue * multiplier);
}

/**
 * Calculate team scaling (affects HP)
 */
export function calculateTeamScaling(teamSize: number): number {
  if (teamSize === 1) return 1;
  if (teamSize === 2) return 1.5;
  if (teamSize === 3) return 1.875;
  if (teamSize === 4) return 2.125;
  if (teamSize === 5) return 2.375;
  if (teamSize === 6) return 2.5;
  if (teamSize === 7) return 2.625;
  if (teamSize === 8) return 2.75;
  return 2.75; // Max 8 players
}

/**
 * Calculate path level modifier
 */
export function getPathLevelModifier(pathLevel: 'entry' | 'normal' | 'expert'): number {
  switch (pathLevel) {
    case 'entry':
      return 0.6;
    case 'normal':
      return 1.0;
    case 'expert':
      return 1.5;
  }
}

/**
 * Calculate final boss HP with all scaling
 */
export function calculateBossHP(
  baseHP: number,
  raidLevel: number,
  teamSize: number,
  hasInsanity: boolean
): number {
  const raidScaling = calculateRaidScaling(raidLevel);
  const teamScaling = calculateTeamScaling(teamSize);

  let hp = baseHP * teamScaling;

  if (hasInsanity) {
    hp *= 2;
  }

  hp = applyRaidScaling(hp, raidScaling.hpMultiplier);

  return Math.floor(hp);
}

/**
 * Calculate invocation total raid level
 */
export function calculateTotalRaidLevel(invocationLevels: number[]): number {
  return invocationLevels.reduce((sum, level) => sum + level, 0);
}
