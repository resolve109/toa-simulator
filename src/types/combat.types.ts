// Combat Type Definitions for ToA Simulator

export type CombatStyle = 'melee' | 'ranged' | 'magic';
export type AttackStyle = 'stab' | 'slash' | 'crush' | 'ranged' | 'magic';

export interface CombatStats {
  attack: number;
  strength: number;
  defence: number;
  ranged: number;
  magic: number;
  hitpoints: number;
  prayer: number;
}

export interface EquipmentBonus {
  stab: number;
  slash: number;
  crush: number;
  ranged: number;
  magic: number;
  strengthBonus: number;
  rangedStrength: number;
  magicDamage: number;
  prayer: number;
}

export interface DefenceBonus {
  stab: number;
  slash: number;
  crush: number;
  ranged: number;
  magic: number;
}

export interface Prayer {
  id: string;
  name: string;
  drainRate: number;
  effects: {
    attackMultiplier?: number;
    strengthMultiplier?: number;
    defenceMultiplier?: number;
    rangedMultiplier?: number;
    rangedStrengthMultiplier?: number;
    magicMultiplier?: number;
    magicDamageMultiplier?: number;
    protectMelee?: boolean;
    protectRanged?: boolean;
    protectMagic?: boolean;
  };
}

export interface DamageRoll {
  hit: boolean;
  damage: number;
  maxHit: number;
  accuracy: number;
}

export interface CombatAction {
  type: 'attack' | 'special' | 'eat' | 'drink' | 'prayer' | 'move';
  tick: number;
  delay?: number;
}

export interface Weapon {
  id: string;
  name: string;
  attackSpeed: number; // in ticks
  combatStyle: CombatStyle;
  bonuses: EquipmentBonus;
  specialAttack?: {
    cost: number;
    accuracyMultiplier?: number;
    damageMultiplier?: number;
    effect?: string;
  };
}

export interface Position {
  x: number;
  y: number;
}

export interface Entity {
  id: string;
  position: Position;
  health: {
    current: number;
    max: number;
  };
  stats: CombatStats;
  bonuses: EquipmentBonus;
  defenceBonus: DefenceBonus;
  activePrayers: Prayer[];
}

export interface Player extends Entity {
  inventory: InventoryItem[];
  equipment: Equipment;
  specialAttack: number; // 0-100
  prayerPoints: {
    current: number;
    max: number;
  };
  attackCooldown: number; // ticks until next attack
  actionQueue: CombatAction[];
}

export interface Boss extends Entity {
  name: string;
  weakTo: AttackStyle;
  resistantTo?: AttackStyle[];
  mechanics: BossMechanic[];
  currentPhase: number;
  attackPattern: BossAttack[];
  attackCooldown: number;
  raidLevel: number;
}

export interface BossAttack {
  type: 'melee' | 'ranged' | 'magic' | 'special';
  damage: number;
  style: AttackStyle;
  animation?: string;
  projectile?: boolean;
}

export interface BossMechanic {
  id: string;
  name: string;
  triggerType: 'hp' | 'tick' | 'pattern';
  triggerValue: number;
  effect: () => void;
}

export interface InventoryItem {
  id: string;
  name: string;
  quantity: number;
  slot: number;
}

export interface Equipment {
  head: Weapon | null;
  body: Weapon | null;
  legs: Weapon | null;
  weapon: Weapon | null;
  shield: Weapon | null;
  cape: Weapon | null;
  amulet: Weapon | null;
  ring: Weapon | null;
  gloves: Weapon | null;
  boots: Weapon | null;
  ammo: Weapon | null;
}

export interface CombatState {
  tick: number;
  player: Player;
  boss: Boss;
  isActive: boolean;
  isPaused: boolean;
  combatLog: CombatLogEntry[];
}

export interface CombatLogEntry {
  tick: number;
  message: string;
  type: 'damage' | 'heal' | 'miss' | 'special' | 'mechanic' | 'info';
  value?: number;
}
