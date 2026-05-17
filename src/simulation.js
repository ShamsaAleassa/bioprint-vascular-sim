// Nutrient diffusion simulation for a 50x50 tissue grid.
// Sources inject nutrients; diffusion spreads them each iteration.
// Cells below survivalThreshold are "oxygen-starved."

export const GRID = 50;

// Seed-based pseudo-random number generator (Mulberry32) for reproducible layouts.
function makePRNG(seed) {
  let s = seed >>> 0;
  return () => {
    s += 0x6d2b79f5;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t ^= t + Math.imul(t ^ (t >>> 7), 61 | t);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Fill the outer-edge border of a grid with channel sources.
function fillEdges(grid, isChannel) {
  for (let c = 0; c < GRID; c++) {
    grid[0][c] = 1.0; grid[GRID - 1][c] = 1.0;
    grid[c][0] = 1.0; grid[c][GRID - 1] = 1.0;
    isChannel[0][c] = 1; isChannel[GRID - 1][c] = 1;
    isChannel[c][0] = 1; isChannel[c][GRID - 1] = 1;
  }
}

// Mark a single cell as a channel source.
function setChannel(grid, isChannel, r, c) {
  if (r >= 0 && r < GRID && c >= 0 && c < GRID) {
    grid[r][c] = 1.0;
    isChannel[r][c] = 1;
  }
}

/**
 * Build the initial nutrient grid and channel mask for a given channel mode.
 * channelMode: "none" | "straight" | "branching"
 * Returns { grid, isChannel }
 */
export function buildInitialGrid(channelMode) {
  const grid = Array.from({ length: GRID }, () => new Float32Array(GRID).fill(0));
  const isChannel = Array.from({ length: GRID }, () => new Uint8Array(GRID).fill(0));

  fillEdges(grid, isChannel);

  if (channelMode === "straight") {
    const cols = [Math.round(GRID * 0.25), Math.round(GRID * 0.5), Math.round(GRID * 0.75)];
    for (const col of cols) {
      for (let r = 0; r < GRID; r++) setChannel(grid, isChannel, r, col);
    }
  } else if (channelMode === "branching") {
    const trunk = Math.round(GRID / 2);
    for (let r = 1; r < GRID - 1; r++) setChannel(grid, isChannel, r, trunk);

    for (const branchRow of [Math.round(GRID * 0.25), Math.round(GRID * 0.5), Math.round(GRID * 0.75)]) {
      for (let c = Math.round(GRID * 0.1); c < Math.round(GRID * 0.9); c++) {
        setChannel(grid, isChannel, branchRow, c);
      }
    }
    for (const branchRow of [Math.round(GRID * 0.25), Math.round(GRID * 0.5), Math.round(GRID * 0.75)]) {
      for (const branchCol of [
        Math.round(GRID * 0.2), Math.round(GRID * 0.35),
        Math.round(GRID * 0.65), Math.round(GRID * 0.8),
      ]) {
        for (let dr = -6; dr <= 6; dr++) setChannel(grid, isChannel, branchRow + dr, branchCol);
      }
    }
  }

  return { grid, isChannel };
}

/**
 * Build a random vascular layout using a seeded PRNG.
 * Generates a unique branching topology for each seed.
 * Returns { grid, isChannel, description }
 */
export function buildRandomGrid(seed) {
  const rand = makePRNG(seed);
  const grid = Array.from({ length: GRID }, () => new Float32Array(GRID).fill(0));
  const isChannel = Array.from({ length: GRID }, () => new Uint8Array(GRID).fill(0));

  fillEdges(grid, isChannel);

  // Randomly place 1 or 2 vertical trunks
  const numTrunks = rand() < 0.4 ? 2 : 1;
  const trunkCols = [];
  if (numTrunks === 1) {
    trunkCols.push(Math.round(GRID * (0.35 + rand() * 0.3)));
  } else {
    trunkCols.push(Math.round(GRID * (0.2 + rand() * 0.2)));
    trunkCols.push(Math.round(GRID * (0.6 + rand() * 0.2)));
  }

  for (const col of trunkCols) {
    for (let r = 1; r < GRID - 1; r++) setChannel(grid, isChannel, r, col);
  }

  // Random number of horizontal branch rows (2–5)
  const numBranches = 2 + Math.floor(rand() * 4);
  const usedRows = new Set();
  for (let b = 0; b < numBranches; b++) {
    let row;
    // Try to find a row not too close to existing branches
    for (let attempt = 0; attempt < 10; attempt++) {
      row = Math.round(GRID * (0.1 + rand() * 0.8));
      const tooClose = [...usedRows].some(r => Math.abs(r - row) < 5);
      if (!tooClose) break;
    }
    usedRows.add(row);

    // Branch extends a random width from each trunk
    const leftEdge = Math.round(GRID * (rand() * 0.15));
    const rightEdge = Math.round(GRID * (0.85 + rand() * 0.15));
    for (let c = leftEdge; c <= rightEdge; c++) setChannel(grid, isChannel, row, c);

    // Level-2 sub-branches off each horizontal branch (0–4 per branch)
    const numSubs = Math.floor(rand() * 4);
    for (let s = 0; s < numSubs; s++) {
      const subCol = Math.round(GRID * (0.1 + rand() * 0.8));
      const subLen = 3 + Math.floor(rand() * 8);
      const dir = rand() < 0.5 ? 1 : -1;
      for (let dr = 0; dr <= subLen; dr++) {
        setChannel(grid, isChannel, row + dir * dr, subCol);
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
  let current = grid.map(row => new Float32Array(row));

  for (let iter = 0; iter < iterations; iter++) {
    const next = current.map(row => new Float32Array(row));

    for (let r = 1; r < GRID - 1; r++) {
      for (let c = 1; c < GRID - 1; c++) {
        if (isChannel[r][c]) continue;

        const neighborAvg = (
          current[r - 1][c] + current[r + 1][c] +
          current[r][c - 1] + current[r][c + 1]
        ) / 4;

        next[r][c] = current[r][c] + diffusionRate * (neighborAvg - current[r][c]);
        if (next[r][c] < 0) next[r][c] = 0;
        if (next[r][c] > 1) next[r][c] = 1;
      }
    }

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
    // Raw floats for viability score calculation
    _healthy: percentHealthy,
    _starved: percentStarved,
    _avg: avgLevel * 100,
    _min: minVal * 100,
  };
}

/**
 * Compute a 0–100 viability score from metrics.
 * Weights: healthy tissue 45%, minimum nutrient 35%, average nutrient 15%, penalty for starved 5%.
 */
export function computeViabilityScore(metrics) {
  const score =
    metrics._healthy * 0.45 +
    metrics._min * 0.35 +
    metrics._avg * 0.15 -
    metrics._starved * 0.05;
  return Math.max(0, Math.min(100, score));
}

/**
 * Return a label and color class for a viability score.
 */
export function scoreLabel(score) {
  if (score >= 80) return { label: "Strong scaffold design", color: "text-green-600", bg: "bg-green-50 border-green-200" };
  if (score >= 60) return { label: "Moderate scaffold design", color: "text-blue-600", bg: "bg-blue-50 border-blue-200" };
  if (score >= 40) return { label: "Weak scaffold design", color: "text-amber-600", bg: "bg-amber-50 border-amber-200" };
  return { label: "High risk of dead-core formation", color: "text-red-600", bg: "bg-red-50 border-red-200" };
}
