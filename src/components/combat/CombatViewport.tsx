// CombatViewport - Main combat rendering area

import { useEffect, useRef } from 'react';
import type { Player, Boss } from '../../types/combat.types';

interface CombatViewportProps {
  player: Player;
  boss: Boss;
  currentTick: number;
}

export function CombatViewport({ player, boss, currentTick }: CombatViewportProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Clear canvas
    ctx.fillStyle = '#1a1a1a';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Draw arena background
    ctx.fillStyle = '#2a2a2a';
    ctx.fillRect(50, 50, 700, 500);

    // Draw player
    drawEntity(ctx, player.position.x, player.position.y, '#00ff00', 'You');

    // Draw boss
    drawEntity(ctx, boss.position.x, boss.position.y, '#ff0000', 'Ba-Ba', true);

    // Draw HP bars above entities
    drawHealthBar(ctx, player.position.x, player.position.y - 40, player.health.current, player.health.max, '#00ff00');
    drawHealthBar(ctx, boss.position.x, boss.position.y - 60, boss.health.current, boss.health.max, '#ff0000');

    // Draw tick pulse indicator
    if (currentTick > 0) {
      drawTickPulse(ctx, currentTick);
    }
  }, [player, boss, currentTick]);

  return (
    <div className="bg-gray-900 border-2 border-gray-700 rounded-lg p-4">
      <canvas
        ref={canvasRef}
        width={800}
        height={600}
        className="w-full rounded border border-gray-600"
      />
    </div>
  );
}

// Helper function to draw entities
function drawEntity(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  color: string,
  label: string,
  isBoss: boolean = false
) {
  const size = isBoss ? 40 : 30;

  // Draw circle for entity
  ctx.beginPath();
  ctx.arc(x, y, size, 0, Math.PI * 2);
  ctx.fillStyle = color;
  ctx.fill();
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 3;
  ctx.stroke();

  // Draw label
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 14px Arial';
  ctx.textAlign = 'center';
  ctx.fillText(label, x, y + size + 20);
}

// Helper function to draw health bars
function drawHealthBar(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  current: number,
  max: number,
  color: string
) {
  const width = 80;
  const height = 8;
  const percentage = Math.max(0, Math.min(1, current / max));

  // Background
  ctx.fillStyle = '#333333';
  ctx.fillRect(x - width / 2, y, width, height);

  // Health fill
  ctx.fillStyle = color;
  ctx.fillRect(x - width / 2, y, width * percentage, height);

  // Border
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 1;
  ctx.strokeRect(x - width / 2, y, width, height);
}

// Helper function to draw tick pulse
function drawTickPulse(ctx: CanvasRenderingContext2D, tick: number) {
  ctx.fillStyle = '#FFB000';
  ctx.font = 'bold 16px Arial';
  ctx.textAlign = 'right';
  ctx.fillText(`Tick: ${tick}`, 780, 30);

  // Pulse circle in corner
  const pulseSize = 10 + (tick % 2) * 5;
  ctx.beginPath();
  ctx.arc(750, 30, pulseSize, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(255, 176, 0, 0.5)';
  ctx.fill();
}
