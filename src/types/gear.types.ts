// Gear and Equipment Type Definitions

export type EquipmentSlot =
  | 'head'
  | 'body'
  | 'legs'
  | 'weapon'
  | 'shield'
  | 'cape'
  | 'amulet'
  | 'ring'
  | 'gloves'
  | 'boots'
  | 'ammo';

export interface GearItem {
  id: string;
  name: string;
  slot: EquipmentSlot;
  attackBonus: {
    stab: number;
    slash: number;
    crush: number;
    ranged: number;
    magic: number;
  };
  defenceBonus: {
    stab: number;
    slash: number;
    crush: number;
    ranged: number;
    magic: number;
  };
  otherBonus: {
    meleeStrength: number;
    rangedStrength: number;
    magicDamage: number;
    prayer: number;
  };
}

export interface GearPreset {
  id: string;
  name: string;
  style: 'melee' | 'ranged' | 'magic';
  tier: 'budget' | 'mid' | 'max';
  items: {
    [key in EquipmentSlot]?: GearItem;
  };
}

export interface Food {
  id: string;
  name: string;
  healAmount: number;
  delay: number; // in ticks
  canOverheal?: boolean;
  comboEating?: boolean;
  statDrain?: boolean;
}

export interface Potion {
  id: string;
  name: string;
  doses: number;
  effect: {
    stat: string;
    boost: number | ((baseLevel: number) => number);
    duration?: number; // in ticks
  };
  delay: number; // in ticks
}

export interface Supply {
  id: string;
  name: string;
  type: 'food' | 'potion' | 'special';
  data: Food | Potion;
}
