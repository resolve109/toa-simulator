// Raid Type Definitions for ToA Simulator

export interface Invocation {
  id: string;
  name: string;
  raidLevel: number;
  category: 'attempts' | 'time' | 'spirit' | 'path' | 'prayer' | 'restoration' | 'boss';
  boss?: 'baba' | 'kephri' | 'zebak' | 'akkha' | 'wardens';
  description: string;
  effect: InvocationEffect;
}

export interface InvocationEffect {
  type: 'stat_modifier' | 'mechanic_change' | 'restriction';
  modifier?: number;
  mechanicChange?: string;
}

export interface RaidSettings {
  invocations: Invocation[];
  raidLevel: number;
  pathLevel: number;
  teamSize: number;
}

export interface RaidScaling {
  hpMultiplier: number;
  defenceMultiplier: number;
  accuracyMultiplier: number;
  damageMultiplier: number;
}

export type PathLevel = 'entry' | 'normal' | 'expert';
export type BossName = 'baba' | 'kephri' | 'zebak' | 'akkha' | 'wardens';

export interface RaidState {
  settings: RaidSettings;
  completedBosses: BossName[];
  currentBoss: BossName | null;
  startTime: number;
  totalDamageDealt: number;
  totalDamageTaken: number;
  suppliesUsed: {
    food: number;
    potions: number;
  };
}

export interface RaidResult {
  completed: boolean;
  time: number;
  raidLevel: number;
  deaths: number;
  damageDealt: number;
  damageTaken: number;
  suppliesRemaining: number;
}
