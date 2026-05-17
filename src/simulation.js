// Nutrient diffusion simulation for a 50x50 tissue grid.
// Sources inject nutrients; diffusion spreads them each iteration.
// Cells below survivalThreshold are "oxygen-starved."

export const GRID = 50;

/**
 * Build the initial nutrient grid and channel mask for a given channel mode.
 * channelMode: "none" | "straight" | "branching"
 * Returns { grid, isChannel }
 */
export function buildInitialGrid(channelMode) {
  const grid = Array.from({ length: GRID }, () => new Float32Array(GRID).fill(0));
  const isChannel = Array.from({ length: GRID }, () => new Uint8Array(GRID).fill(0));

  if (channelMode === "none") {
    // No channels — nutrient sources only on the 4 outer edges
    for (let c = 0; c < GRID; c++) {
      grid[0][c] = 1.0;
      grid[GRID - 1][c] = 1.0;
      grid[c][0] = 1.0;
      grid[c][GRID - 1] = 1.0;
      isChannel[0][c] = 1;
      isChannel[GRID - 1][c] = 1;
      isChannel[c][0] = 1;
      isChannel[c][GRID - 1] = 1;
    }
  } else if (channelMode === "straight") {
    // Outer edges plus 3 straight vertical channels through the tissue
    for (let c = 0; c < GRID; c++) {
      grid[0][c] = 1.0;
      grid[GRID - 1][c] = 1.0;
      grid[c][0] = 1.0;
      grid[c][GRID - 1] = 1.0;
      isChannel[0][c] = 1;
      isChannel[GRID - 1][c] = 1;
      isChannel[c][0] = 1;
      isChannel[c][GRID - 1] = 1;
    }
    // 3 evenly-spaced vertical channels
    const cols = [Math.round(GRID * 0.25), Math.round(GRID * 0.5), Math.round(GRID * 0.75)];
    for (const col of cols) {
      for (let r = 0; r < GRID; r++) {
        grid[r][col] = 1.0;
        isChannel[r][col] = 1;
      }
    }
  } else if (channelMode === "branching") {
    // Outer edges plus a tree-like branching network
    for (let c = 0; c < GRID; c++) {
      grid[0][c] = 1.0;
      grid[GRID - 1][c] = 1.0;
      grid[c][0] = 1.0;
      grid[c][GRID - 1] = 1.0;
      isChannel[0][c] = 1;
      isChannel[GRID - 1][c] = 1;
      isChannel[c][0] = 1;
      isChannel[c][GRID - 1] = 1;
    }

    // Main trunk — vertical center column
    const trunk = Math.round(GRID / 2);
    for (let r = 1; r < GRID - 1; r++) {
      grid[r][trunk] = 1.0;
      isChannel[r][trunk] = 1;
    }

    // Level-1 branches — horizontal at 25% and 75% rows
    for (const branchRow of [Math.round(GRID * 0.25), Math.round(GRID * 0.5), Math.round(GRID * 0.75)]) {
      for (let c = Math.round(GRID * 0.1); c < Math.round(GRID * 0.9); c++) {
        grid[branchRow][c] = 1.0;
        isChannel[branchRow][c] = 1;
      }
    }

    // Level-2 branches — short vertical stubs off each horizontal branch
    for (const branchRow of [Math.round(GRID * 0.25), Math.round(GRID * 0.5), Math.round(GRID * 0.75)]) {
      for (const branchCol of [
        Math.round(GRID * 0.2),
        Math.round(GRID * 0.35),
        Math.round(GRID * 0.65),
        Math.round(GRID * 0.8),
      ]) {
        for (let dr = -6; dr <= 6; dr++) {
          const r = branchRow + dr;
          if (r > 0 && r < GRID - 1) {
            grid[r][branchCol] = 1.0;
            isChannel[r][branchCol] = 1;
          }
        }
      }
    }
  }

  return { grid, isChannel };
}

/**
 * Run `iterations` steps of diffusion on the grid.
 * diffusionRate: 0.1–0.9 — fraction of neighbor average blended each step.
 * Channel cells are held at 1.0 throughout.
 * Returns the updated grid (Float32Array rows).
 */
export function runDiffusion(grid, isChannel, diffusionRate, iterations) {
  // Work on a copy to avoid aliasing
  let current = grid.map(row => new Float32Array(row));

  for (let iter = 0; iter < iterations; iter++) {
    const next = current.map(row => new Float32Array(row));

    for (let r = 1; r < GRID - 1; r++) {
      for (let c = 1; c < GRID - 1; c++) {
        if (isChannel[r][c]) continue; // channels are fixed sources

        const neighborAvg = (
          current[r - 1][c] +
          current[r + 1][c] +
          current[r][c - 1] +
          current[r][c + 1]
        ) / 4;

        next[r][c] = current[r][c] + diffusionRate * (neighborAvg - current[r][c]);
        // Clamp to [0, 1]
        if (next[r][c] < 0) next[r][c] = 0;
        if (next[r][c] > 1) next[r][c] = 1;
      }
    }

    // Restore channel values after each step
    for (let r = 0; r < GRID; r++) {
      for (let c = 0; c < GRID; c++) {
        if (isChannel[r][c]) next[r][c] = 1.0;
      }
    }

    current = next;
  }

  return current;
}

/**
 * Compute summary metrics from a nutrient grid.
 * survivalThreshold: 0–1
 */
export function computeMetrics(grid, survivalThreshold) {
  let total = 0;
  let aboveThreshold = 0;
  let minVal = 1;

  for (let r = 0; r < GRID; r++) {
    for (let c = 0; c < GRID; c++) {
      const v = grid[r][c];
      total += v;
      if (v >= survivalThreshold) aboveThreshold++;
      if (v < minVal) minVal = v;
    }
  }

  const cells = GRID * GRID;
  const avgLevel = total / cells;
  const percentHealthy = (aboveThreshold / cells) * 100;
  const percentStarved = 100 - percentHealthy;

  return {
    percentHealthy: percentHealthy.toFixed(1),
    percentStarved: percentStarved.toFixed(1),
    avgLevel: (avgLevel * 100).toFixed(1),
    minLevel: (minVal * 100).toFixed(1),
  };
}
