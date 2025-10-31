// Tick Manager - Precise 600ms (0.6s) tick system for OSRS combat

export const TICK_DURATION = 600; // milliseconds

export type TickCallback = (tick: number) => void;

export class TickManager {
  private tick: number = 0;
  private intervalId: number | null = null;
  private callbacks: Set<TickCallback> = new Set();
  private isPaused: boolean = false;
  private lastTickTime: number = 0;
  private tickDrift: number = 0;

  constructor() {
    this.tick = 0;
  }

  /**
   * Start the tick system
   */
  start(): void {
    if (this.intervalId !== null) {
      return; // Already running
    }

    this.lastTickTime = performance.now();
    this.tickDrift = 0;

    // Use precise interval with drift correction
    this.intervalId = window.setInterval(() => {
      if (this.isPaused) return;

      const now = performance.now();
      const elapsed = now - this.lastTickTime;
      this.lastTickTime = now;

      // Calculate drift
      this.tickDrift += elapsed - TICK_DURATION;

      // Compensate for drift if significant (more than 50ms)
      if (Math.abs(this.tickDrift) > 50) {
        console.warn(`Tick drift detected: ${this.tickDrift.toFixed(2)}ms`);
        this.tickDrift = 0;
      }

      this.executeTick();
    }, TICK_DURATION);
  }

  /**
   * Stop the tick system
   */
  stop(): void {
    if (this.intervalId !== null) {
      clearInterval(this.intervalId);
      this.intervalId = null;
    }
    this.tick = 0;
  }

  /**
   * Pause the tick system (keeps interval running but doesn't execute callbacks)
   */
  pause(): void {
    this.isPaused = true;
  }

  /**
   * Resume the tick system
   */
  resume(): void {
    this.isPaused = false;
    this.lastTickTime = performance.now();
    this.tickDrift = 0;
  }

  /**
   * Execute a single tick
   */
  private executeTick(): void {
    this.tick++;

    // Execute all registered callbacks
    this.callbacks.forEach(callback => {
      try {
        callback(this.tick);
      } catch (error) {
        console.error('Error in tick callback:', error);
      }
    });
  }

  /**
   * Register a callback to be executed every tick
   */
  subscribe(callback: TickCallback): () => void {
    this.callbacks.add(callback);

    // Return unsubscribe function
    return () => {
      this.callbacks.delete(callback);
    };
  }

  /**
   * Get current tick number
   */
  getCurrentTick(): number {
    return this.tick;
  }

  /**
   * Check if running
   */
  isRunning(): boolean {
    return this.intervalId !== null;
  }

  /**
   * Check if paused
   */
  getPaused(): boolean {
    return this.isPaused;
  }

  /**
   * Reset tick counter
   */
  reset(): void {
    this.tick = 0;
    this.tickDrift = 0;
  }

  /**
   * Convert ticks to seconds
   */
  static ticksToSeconds(ticks: number): number {
    return (ticks * TICK_DURATION) / 1000;
  }

  /**
   * Convert seconds to ticks
   */
  static secondsToTicks(seconds: number): number {
    return Math.ceil((seconds * 1000) / TICK_DURATION);
  }
}

// Global singleton instance
export const tickManager = new TickManager();
