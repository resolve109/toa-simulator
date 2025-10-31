# Quick Start Guide

## Run the Simulator

```bash
# 1. Install dependencies (first time only)
npm install

# 2. Start development server
npm run dev
```

The app will open at **http://localhost:3000**

## How to Use

1. Click **"Start Combat"** button
2. Watch the combat unfold in the canvas viewport
3. Monitor:
   - Tick counter (increments every 0.6 seconds)
   - Player HP bar (left panel)
   - Ba-Ba HP bar (center panel)
   - Combat log (bottom of center panel)
4. Use **Pause**, **Resume**, or **Stop** controls as needed

## What You'll See

- **Player** (green circle on left) auto-attacks with Osmumten's Fang every 5 ticks
- **Ba-Ba** (red circle on right) attacks every 5 ticks
- **Damage numbers** appear in combat log
- **Protection prayers** prevent Ba-Ba from damaging you
- **Piety** increases your damage output

## Current Setup

Player has:
- 99 in all combat stats
- Osmumten's Fang (103 stab bonus, 103 strength bonus)
- Piety prayer (+20% attack, +23% strength)
- Protect from Melee (blocks all melee damage)

Ba-Ba has:
- 380 HP
- 80 Defence (weak to crush/stab)
- 34 max hit (blocked by protection prayer)

## Expected Behavior

With the current setup:
- Player deals ~10-20 damage per hit
- Ba-Ba never damages player (protected)
- Combat should complete in ~100-150 ticks (~60-90 seconds)

## Verify Tick Accuracy

Open browser console and you'll see timing information. Each tick should be exactly 600ms apart.

## Build for Production

```bash
npm run build
```

Output will be in `/dist` folder (~155KB total)

## Troubleshooting

**Nothing renders?**
- Check browser console for errors
- Make sure you ran `npm install`
- Try `npm run build` to verify TypeScript compiles

**Ticks not updating?**
- Click "Start Combat" button
- Check that JavaScript is enabled
- Try refreshing the page

**Combat feels slow?**
- This is correct! OSRS operates on 0.6s ticks
- Each attack takes 5 ticks = 3 seconds (accurate to OSRS)

## Next Steps

See `/mnt/e/github/toa-sim/toa-simulator/CLAUDE.md` for full project roadmap and Phase 2 plans.
