// Combat Formulas - Accurate OSRS calculations

import type { Prayer, AttackStyle } from '../types/combat.types';

/**
 * Calculate effective level for attack/strength/ranged/magic
 */
export function calculateEffectiveLevel(
  baseLevel: number,
  potionBoost: number,
  prayerMultiplier: number,
  styleBonus: number
): number {
  return Math.floor((baseLevel + potionBoost) * prayerMultiplier + styleBonus);
}

/**
 * Calculate attack roll
 */
export function calculateAttackRoll(
  effectiveLevel: number,
  equipmentBonus: number
): number {
  return effectiveLevel * (equipmentBonus + 64);
}

/**
 * Calculate defense roll
 */
export function calculateDefenceRoll(
  effectiveDefenceLevel: number,
  defenceBonus: number
): number {
  return effectiveDefenceLevel * (defenceBonus + 64);
}

/**
 * Calculate hit chance (accuracy)
 */
export function calculateAccuracy(
  attackRoll: number,
  defenceRoll: number
): number {
  if (attackRoll > defenceRoll) {
    return 1 - (defenceRoll + 2) / (2 * (attackRoll + 1));
  } else {
    return attackRoll / (2 * (defenceRoll + 1));
  }
}

/**
 * Calculate melee max hit
 */
export function calculateMeleeMaxHit(
  baseLevel: number,
  potionBoost: number,
  prayerMultiplier: number,
  styleBonus: number,
  strengthBonus: number,
  otherBonus: number = 0
): number {
  const effectiveStrength = Math.floor(
    (baseLevel + potionBoost) * prayerMultiplier + styleBonus
  );
  const baseDamage = Math.floor(0.5 + effectiveStrength * (strengthBonus + 64) / 640);
  return Math.floor(baseDamage * (1 + otherBonus));
}

/**
 * Calculate ranged max hit
 */
export function calculateRangedMaxHit(
  baseLevel: number,
  potionBoost: number,
  prayerMultiplier: number,
  styleBonus: number,
  rangedStrength: number,
  otherBonus: number = 0
): number {
  const effectiveRanged = Math.floor(
    (baseLevel + potionBoost) * prayerMultiplier + styleBonus
  );
  const baseDamage = Math.floor(0.5 + effectiveRanged * (rangedStrength + 64) / 640);
  return Math.floor(baseDamage * (1 + otherBonus));
}

/**
 * Calculate magic max hit
 */
export function calculateMagicMaxHit(
  spellBaseDamage: number,
  _magicLevel: number,
  magicDamageBonus: number,
  otherBonus: number = 0
): number {
  const damageMultiplier = 1 + magicDamageBonus / 100;
  return Math.floor(spellBaseDamage * damageMultiplier * (1 + otherBonus));
}

/**
 * Get prayer multipliers for attack
 */
export function getPrayerAttackMultiplier(prayers: Prayer[], style: 'melee' | 'ranged' | 'magic'): number {
  let multiplier = 1;

  for (const prayer of prayers) {
    if (style === 'melee' && prayer.effects.attackMultiplier) {
      multiplier *= prayer.effects.attackMultiplier;
    } else if (style === 'ranged' && prayer.effects.rangedMultiplier) {
      multiplier *= prayer.effects.rangedMultiplier;
    } else if (style === 'magic' && prayer.effects.magicMultiplier) {
      multiplier *= prayer.effects.magicMultiplier;
    }
  }

  return multiplier;
}

/**
 * Get prayer multipliers for strength/damage
 */
export function getPrayerStrengthMultiplier(prayers: Prayer[], style: 'melee' | 'ranged' | 'magic'): number {
  let multiplier = 1;

  for (const prayer of prayers) {
    if (style === 'melee' && prayer.effects.strengthMultiplier) {
      multiplier *= prayer.effects.strengthMultiplier;
    } else if (style === 'ranged' && prayer.effects.rangedStrengthMultiplier) {
      multiplier *= prayer.effects.rangedStrengthMultiplier;
    } else if (style === 'magic' && prayer.effects.magicDamageMultiplier) {
      multiplier *= prayer.effects.magicDamageMultiplier;
    }
  }

  return multiplier;
}

/**
 * Check if player is protected from attack style
 */
export function isProtectedFrom(prayers: Prayer[], attackStyle: AttackStyle): boolean {
  for (const prayer of prayers) {
    if (attackStyle === 'stab' || attackStyle === 'slash' || attackStyle === 'crush') {
      if (prayer.effects.protectMelee) return true;
    } else if (attackStyle === 'ranged') {
      if (prayer.effects.protectRanged) return true;
    } else if (attackStyle === 'magic') {
      if (prayer.effects.protectMagic) return true;
    }
  }
  return false;
}

/**
 * Roll for damage (0 to maxHit)
 */
export function rollDamage(maxHit: number): number {
  return Math.floor(Math.random() * (maxHit + 1));
}

/**
 * Check if attack hits based on accuracy
 */
export function rollHit(accuracy: number): boolean {
  return Math.random() < accuracy;
}

/**
 * Calculate full damage roll with accuracy check
 */
export function performDamageRoll(
  attackRoll: number,
  defenceRoll: number,
  maxHit: number,
  isProtected: boolean = false
): { hit: boolean; damage: number; accuracy: number } {
  const accuracy = calculateAccuracy(attackRoll, defenceRoll);
  const hit = rollHit(accuracy);

  let damage = 0;
  if (hit) {
    damage = rollDamage(maxHit);

    // Protection prayers reduce damage
    if (isProtected) {
      damage = 0;
    }
  }

  return {
    hit,
    damage,
    accuracy
  };
}

/**
 * Calculate DPS (Damage Per Second)
 */
export function calculateDPS(
  maxHit: number,
  accuracy: number,
  attackSpeed: number // in ticks
): number {
  const averageDamage = (maxHit / 2) * accuracy;
  const attacksPerSecond = 1 / (attackSpeed * 0.6);
  return averageDamage * attacksPerSecond;
}
