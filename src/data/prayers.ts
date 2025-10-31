// Prayer Data for OSRS

import type { Prayer } from '../types/combat.types';

export const PRAYERS: { [key: string]: Prayer } = {
  // Protection Prayers
  PROTECT_FROM_MELEE: {
    id: 'protect_melee',
    name: 'Protect from Melee',
    drainRate: 1, // points per tick
    effects: {
      protectMelee: true,
    },
  },
  PROTECT_FROM_MISSILES: {
    id: 'protect_missiles',
    name: 'Protect from Missiles',
    drainRate: 1,
    effects: {
      protectRanged: true,
    },
  },
  PROTECT_FROM_MAGIC: {
    id: 'protect_magic',
    name: 'Protect from Magic',
    drainRate: 1,
    effects: {
      protectMagic: true,
    },
  },

  // Melee Prayers
  CLARITY_OF_THOUGHT: {
    id: 'clarity',
    name: 'Clarity of Thought',
    drainRate: 0.5,
    effects: {
      attackMultiplier: 1.05,
    },
  },
  IMPROVED_REFLEXES: {
    id: 'improved_reflexes',
    name: 'Improved Reflexes',
    drainRate: 0.5,
    effects: {
      attackMultiplier: 1.10,
    },
  },
  INCREDIBLE_REFLEXES: {
    id: 'incredible_reflexes',
    name: 'Incredible Reflexes',
    drainRate: 0.5,
    effects: {
      attackMultiplier: 1.15,
    },
  },
  BURST_OF_STRENGTH: {
    id: 'burst_strength',
    name: 'Burst of Strength',
    drainRate: 0.5,
    effects: {
      strengthMultiplier: 1.05,
    },
  },
  SUPERHUMAN_STRENGTH: {
    id: 'superhuman_strength',
    name: 'Superhuman Strength',
    drainRate: 0.5,
    effects: {
      strengthMultiplier: 1.10,
    },
  },
  ULTIMATE_STRENGTH: {
    id: 'ultimate_strength',
    name: 'Ultimate Strength',
    drainRate: 0.5,
    effects: {
      strengthMultiplier: 1.15,
    },
  },
  CHIVALRY: {
    id: 'chivalry',
    name: 'Chivalry',
    drainRate: 2,
    effects: {
      attackMultiplier: 1.15,
      strengthMultiplier: 1.18,
      defenceMultiplier: 1.20,
    },
  },
  PIETY: {
    id: 'piety',
    name: 'Piety',
    drainRate: 2,
    effects: {
      attackMultiplier: 1.20,
      strengthMultiplier: 1.23,
      defenceMultiplier: 1.25,
    },
  },

  // Ranged Prayers
  SHARP_EYE: {
    id: 'sharp_eye',
    name: 'Sharp Eye',
    drainRate: 0.5,
    effects: {
      rangedMultiplier: 1.05,
      rangedStrengthMultiplier: 1.05,
    },
  },
  HAWK_EYE: {
    id: 'hawk_eye',
    name: 'Hawk Eye',
    drainRate: 0.5,
    effects: {
      rangedMultiplier: 1.10,
      rangedStrengthMultiplier: 1.10,
    },
  },
  EAGLE_EYE: {
    id: 'eagle_eye',
    name: 'Eagle Eye',
    drainRate: 0.5,
    effects: {
      rangedMultiplier: 1.15,
      rangedStrengthMultiplier: 1.15,
    },
  },
  RIGOUR: {
    id: 'rigour',
    name: 'Rigour',
    drainRate: 2,
    effects: {
      rangedMultiplier: 1.20,
      rangedStrengthMultiplier: 1.23,
      defenceMultiplier: 1.25,
    },
  },

  // Magic Prayers
  MYSTIC_WILL: {
    id: 'mystic_will',
    name: 'Mystic Will',
    drainRate: 0.5,
    effects: {
      magicMultiplier: 1.05,
    },
  },
  MYSTIC_LORE: {
    id: 'mystic_lore',
    name: 'Mystic Lore',
    drainRate: 0.5,
    effects: {
      magicMultiplier: 1.10,
    },
  },
  MYSTIC_MIGHT: {
    id: 'mystic_might',
    name: 'Mystic Might',
    drainRate: 0.5,
    effects: {
      magicMultiplier: 1.15,
    },
  },
  AUGURY: {
    id: 'augury',
    name: 'Augury',
    drainRate: 2,
    effects: {
      magicMultiplier: 1.25,
      magicDamageMultiplier: 1.25,
      defenceMultiplier: 1.25,
    },
  },
};

// Helper function to get prayer by ID
export function getPrayerById(id: string): Prayer | undefined {
  return Object.values(PRAYERS).find(prayer => prayer.id === id);
}

// Get all prayers as array
export function getAllPrayers(): Prayer[] {
  return Object.values(PRAYERS);
}

// Get prayers by category
export function getPrayersByCategory(category: 'protection' | 'melee' | 'ranged' | 'magic'): Prayer[] {
  const prayers = Object.values(PRAYERS);

  switch (category) {
    case 'protection':
      return prayers.filter(p => p.effects.protectMelee || p.effects.protectRanged || p.effects.protectMagic);
    case 'melee':
      return prayers.filter(p => p.effects.attackMultiplier || p.effects.strengthMultiplier);
    case 'ranged':
      return prayers.filter(p => p.effects.rangedMultiplier || p.effects.rangedStrengthMultiplier);
    case 'magic':
      return prayers.filter(p => p.effects.magicMultiplier || p.effects.magicDamageMultiplier);
    default:
      return [];
  }
}
