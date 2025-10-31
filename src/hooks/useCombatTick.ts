// useCombatTick - Main hook for tick-based combat system

import { useState, useEffect, useCallback } from 'react';
import { tickManager } from '../utils/tickManager';
import type { CombatState, Player, Boss } from '../types/combat.types';
import {
  calculateAttackRoll,
  calculateDefenceRoll,
  calculateMeleeMaxHit,
  performDamageRoll,
  getPrayerAttackMultiplier,
  getPrayerStrengthMultiplier,
  isProtectedFrom,
} from '../utils/combatFormulas';

export function useCombatTick(initialPlayer: Player, initialBoss: Boss) {
  const [combatState, setCombatState] = useState<CombatState>({
    tick: 0,
    player: initialPlayer,
    boss: initialBoss,
    isActive: false,
    isPaused: false,
    combatLog: [],
  });

  // Add combat log entry
  const addLog = useCallback((
    message: string,
    type: 'damage' | 'heal' | 'miss' | 'special' | 'mechanic' | 'info',
    value?: number
  ) => {
    setCombatState(prev => ({
      ...prev,
      combatLog: [
        ...prev.combatLog.slice(-50), // Keep last 50 entries
        {
          tick: prev.tick,
          message,
          type,
          value,
        },
      ],
    }));
  }, []);

  // Process player attack
  const processPlayerAttack = useCallback((state: CombatState): CombatState => {
    const { player, boss } = state;

    // Check if player can attack
    if (player.attackCooldown > 0) {
      return {
        ...state,
        player: {
          ...player,
          attackCooldown: player.attackCooldown - 1,
        },
      };
    }

    // Get weapon
    const weapon = player.equipment.weapon;
    if (!weapon) {
      return state;
    }

    // Calculate attack roll
    const attackMultiplier = getPrayerAttackMultiplier(player.activePrayers, weapon.combatStyle);
    const effectiveAttack = Math.floor((player.stats.attack + 8) * attackMultiplier + 8);
    const attackBonus = weapon.bonuses.stab; // Using stab for simplicity
    const attackRoll = calculateAttackRoll(effectiveAttack, attackBonus);

    // Calculate defence roll
    const effectiveDefence = Math.floor(boss.stats.defence + 8 + 1);
    const defenceRoll = calculateDefenceRoll(effectiveDefence, boss.defenceBonus.stab);

    // Calculate max hit
    const strengthMultiplier = getPrayerStrengthMultiplier(player.activePrayers, weapon.combatStyle);
    const maxHit = calculateMeleeMaxHit(
      player.stats.strength,
      0, // No potion boost for now
      strengthMultiplier,
      8, // Accurate style bonus
      weapon.bonuses.strengthBonus
    );

    // Check if boss is protected
    const protected_ = isProtectedFrom(boss.activePrayers, 'stab');

    // Perform damage roll
    const damageRoll = performDamageRoll(attackRoll, defenceRoll, maxHit, protected_);

    // Apply damage
    const newBossHP = Math.max(0, boss.health.current - damageRoll.damage);

    // Log the attack
    if (damageRoll.hit) {
      addLog(
        `You hit Ba-Ba for ${damageRoll.damage} damage`,
        'damage',
        damageRoll.damage
      );
    } else {
      addLog('Your attack misses', 'miss');
    }

    // Reset attack cooldown
    const newPlayer = {
      ...player,
      attackCooldown: weapon.attackSpeed,
    };

    const newBoss = {
      ...boss,
      health: {
        ...boss.health,
        current: newBossHP,
      },
    };

    return {
      ...state,
      player: newPlayer,
      boss: newBoss,
    };
  }, [addLog]);

  // Process boss attack
  const processBossAttack = useCallback((state: CombatState): CombatState => {
    const { player, boss } = state;

    // Check if boss can attack
    if (boss.attackCooldown > 0) {
      return {
        ...state,
        boss: {
          ...boss,
          attackCooldown: boss.attackCooldown - 1,
        },
      };
    }

    // Get boss attack pattern
    const attack = boss.attackPattern[0]; // Using first attack for now

    // Calculate boss attack roll
    const attackRoll = calculateAttackRoll(boss.stats.attack + 8, boss.bonuses.strengthBonus);

    // Calculate player defence roll
    const defenceRoll = calculateDefenceRoll(player.stats.defence + 8, player.bonuses.stab);

    // Calculate max hit
    const maxHit = attack.damage;

    // Check if player is protected
    const protected_ = isProtectedFrom(player.activePrayers, attack.style);

    // Perform damage roll
    const damageRoll = performDamageRoll(attackRoll, defenceRoll, maxHit, protected_);

    // Apply damage
    const newPlayerHP = Math.max(0, player.health.current - damageRoll.damage);

    // Log the attack
    if (damageRoll.hit) {
      if (protected_) {
        addLog('Ba-Ba attacks but you are protected', 'info');
      } else {
        addLog(
          `Ba-Ba hits you for ${damageRoll.damage} damage`,
          'damage',
          damageRoll.damage
        );
      }
    } else {
      addLog('Ba-Ba attacks but misses', 'miss');
    }

    // Reset boss attack cooldown (5 ticks for Ba-Ba)
    const newBoss = {
      ...boss,
      attackCooldown: 5,
    };

    const newPlayer = {
      ...player,
      health: {
        ...player.health,
        current: newPlayerHP,
      },
    };

    return {
      ...state,
      player: newPlayer,
      boss: newBoss,
    };
  }, [addLog]);

  // Process single tick
  const processTick = useCallback((tick: number) => {
    setCombatState(prevState => {
      if (!prevState.isActive || prevState.isPaused) {
        return prevState;
      }

      let newState = {
        ...prevState,
        tick,
      };

      // Process player attack
      newState = processPlayerAttack(newState);

      // Process boss attack
      newState = processBossAttack(newState);

      // Check win/loss conditions
      if (newState.boss.health.current <= 0) {
        addLog('Ba-Ba has been defeated!', 'special');
        newState.isActive = false;
      } else if (newState.player.health.current <= 0) {
        addLog('You have been defeated!', 'special');
        newState.isActive = false;
      }

      return newState;
    });
  }, [processPlayerAttack, processBossAttack, addLog]);

  // Start combat
  const startCombat = useCallback(() => {
    setCombatState(prev => ({ ...prev, isActive: true, isPaused: false }));
    tickManager.start();
    addLog('Combat begins!', 'info');
  }, [addLog]);

  // Pause combat
  const pauseCombat = useCallback(() => {
    setCombatState(prev => ({ ...prev, isPaused: true }));
    tickManager.pause();
    addLog('Combat paused', 'info');
  }, [addLog]);

  // Resume combat
  const resumeCombat = useCallback(() => {
    setCombatState(prev => ({ ...prev, isPaused: false }));
    tickManager.resume();
    addLog('Combat resumed', 'info');
  }, [addLog]);

  // Stop combat
  const stopCombat = useCallback(() => {
    setCombatState(prev => ({ ...prev, isActive: false, isPaused: false }));
    tickManager.stop();
    addLog('Combat ended', 'info');
  }, [addLog]);

  // Toggle prayer
  const togglePrayer = useCallback((_prayerId: string) => {
    setCombatState(prev => {
      // For now, just toggle single prayer (no prayer from data yet)
      // This will be expanded when prayer system is fully implemented

      return prev;
    });
  }, []);

  // Subscribe to tick manager
  useEffect(() => {
    const unsubscribe = tickManager.subscribe(processTick);
    return unsubscribe;
  }, [processTick]);

  return {
    combatState,
    startCombat,
    pauseCombat,
    resumeCombat,
    stopCombat,
    togglePrayer,
  };
}
