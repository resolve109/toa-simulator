// Equipment Data

import type { Weapon } from '../types/combat.types';

/**
 * Common weapons for ToA
 */
export const WEAPONS: { [key: string]: Weapon } = {
  // Melee Weapons
  OSMUMTENS_FANG: {
    id: 'fang',
    name: "Osmumten's Fang",
    attackSpeed: 5,
    combatStyle: 'melee',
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
    specialAttack: {
      cost: 25,
      accuracyMultiplier: 1.0, // Double accuracy roll
      effect: 'double_accuracy_roll',
    },
  },

  ABYSSAL_WHIP: {
    id: 'whip',
    name: 'Abyssal Whip',
    attackSpeed: 4,
    combatStyle: 'melee',
    bonuses: {
      stab: 0,
      slash: 82,
      crush: 0,
      ranged: 0,
      magic: 0,
      strengthBonus: 82,
      rangedStrength: 0,
      magicDamage: 0,
      prayer: 0,
    },
  },

  DRAGON_DAGGER: {
    id: 'dds',
    name: 'Dragon Dagger',
    attackSpeed: 4,
    combatStyle: 'melee',
    bonuses: {
      stab: 40,
      slash: 25,
      crush: 0,
      ranged: 0,
      magic: 0,
      strengthBonus: 40,
      rangedStrength: 0,
      magicDamage: 0,
      prayer: 0,
    },
    specialAttack: {
      cost: 25,
      accuracyMultiplier: 1.15,
      damageMultiplier: 2.3,
      effect: 'Double hit with 115% accuracy and 230% damage',
    },
  },

  // Ranged Weapons
  TWISTED_BOW: {
    id: 'tbow',
    name: 'Twisted Bow',
    attackSpeed: 5,
    combatStyle: 'ranged',
    bonuses: {
      stab: 0,
      slash: 0,
      crush: 0,
      ranged: 70,
      magic: 0,
      strengthBonus: 0,
      rangedStrength: 20,
      magicDamage: 0,
      prayer: 4,
    },
  },

  TOXIC_BLOWPIPE: {
    id: 'blowpipe',
    name: 'Toxic Blowpipe',
    attackSpeed: 2,
    combatStyle: 'ranged',
    bonuses: {
      stab: 0,
      slash: 0,
      crush: 0,
      ranged: 60,
      magic: 0,
      strengthBonus: 0,
      rangedStrength: 40,
      magicDamage: 0,
      prayer: 0,
    },
    specialAttack: {
      cost: 50,
      effect: 'Heal 50% of damage dealt',
    },
  },

  ZARYTE_CROSSBOW: {
    id: 'zcb',
    name: 'Zaryte Crossbow',
    attackSpeed: 6,
    combatStyle: 'ranged',
    bonuses: {
      stab: 0,
      slash: 0,
      crush: 0,
      ranged: 110,
      magic: 0,
      strengthBonus: 0,
      rangedStrength: 120,
      magicDamage: 0,
      prayer: 2,
    },
    specialAttack: {
      cost: 75,
      accuracyMultiplier: 2.0,
      effect: 'Guaranteed hit with 10% damage boost',
    },
  },

  // Magic Weapons
  TUMEKENS_SHADOW: {
    id: 'shadow',
    name: "Tumeken's Shadow",
    attackSpeed: 5,
    combatStyle: 'magic',
    bonuses: {
      stab: 0,
      slash: 0,
      crush: 0,
      ranged: 0,
      magic: 90,
      strengthBonus: 0,
      rangedStrength: 0,
      magicDamage: 100, // 4x in ToA (400%)
      prayer: 0,
    },
    specialAttack: {
      cost: 100,
      damageMultiplier: 1.0,
      effect: 'Special attack',
    },
  },

  HARMONISED_NIGHTMARE_STAFF: {
    id: 'harm_staff',
    name: 'Harmonised Nightmare Staff',
    attackSpeed: 4,
    combatStyle: 'magic',
    bonuses: {
      stab: 0,
      slash: 0,
      crush: 0,
      ranged: 0,
      magic: 80,
      strengthBonus: 0,
      rangedStrength: 0,
      magicDamage: 15,
      prayer: 0,
    },
  },
};

/**
 * Helper to get weapon by ID
 */
export function getWeaponById(id: string): Weapon | undefined {
  return Object.values(WEAPONS).find(weapon => weapon.id === id);
}

/**
 * Get all weapons as array
 */
export function getAllWeapons(): Weapon[] {
  return Object.values(WEAPONS);
}

/**
 * Get weapons by combat style
 */
export function getWeaponsByStyle(style: 'melee' | 'ranged' | 'magic'): Weapon[] {
  return Object.values(WEAPONS).filter(weapon => weapon.combatStyle === style);
}
