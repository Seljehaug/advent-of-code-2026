const CONNECTIONS: Record<string, string[]> = {
  '|': ['up', 'down'],
  '-': ['left', 'right'],
  'F': ['down', 'right'],
  '7': ['down', 'left'],
  'L': ['up', 'right'],
  'J': ['up', 'left']
};

const PRINT_TIMES: Record<string, number> = {
  '|': 2,
  '-': 3,
  'F': 5,
  '7': 7,
  'L': 11,
  'J': 13,
};

export function part1(input: string): number | string {
  const grid = input.split('\n').map((line) => line.split(''));
  
  let changed = true;
  while (changed) {
    changed = false;
    
    for (let row = 0; row < grid.length; row++) {
      for (let col = 0; col < grid[0].length; col++) {
        let cellValue = grid[row][col];

        if (cellValue !== '.') continue;
        
        const above = row > 0 ? grid[row - 1][col] : undefined;
        const below = row < grid.length - 1 ? grid[row + 1][col] : undefined; 
        const left = grid[row][col - 1];
        const right = grid[row][col + 1];

        const up = check(above, 'down');
        const down = check(below, 'up');
        const l = check(left, 'right');
        const r = check(right, 'left');

        const statuses = { up, down, left: l, right: r };
        
        const matchingShapes: string[] = [];

        for (const [shape, directions] of Object.entries(CONNECTIONS)) {
          let fits = true;

          for (const [direction, status] of Object.entries(statuses)) {
            const connects = directions.includes(direction);

            // The neighbor points at this cell, but the shape doesn't point back: not a match
            if (status === 'must' && !connects) fits = false;
            // This shape points somewhere it's not allowed (edge, # or a neighbor not pointing back)
            if (status === 'cannot' && connects) fits = false;
          }

          if (fits) matchingShapes.push(shape);
        }

        if (matchingShapes.length === 1) {
          grid[row][col] = matchingShapes[0];
          changed = true;
        }
      }
    }
  }

  let totalTime = 0;

  for (let row = 0; row < grid.length; row++) {
    for (let col = 0; col < grid[0].length; col++) {
      const cellValue = grid[row][col];

      // No cost
      if (cellValue === '#' || cellValue === '.') continue;

      const positionFactor = 1 + row + 1000 * col;
      totalTime += PRINT_TIMES[cellValue] * positionFactor;
    }
  }

  return totalTime;
}

// 'must', 'cannot' or 'unknown' for one neighbor.
// pointsBack = the direction the neighbor must have to connect back
function check(neighbor: string | undefined, pointsBack: string): string {
  if (neighbor === undefined || neighbor === '#') return 'cannot';
  if (neighbor === '.') return 'unknown';
  if (CONNECTIONS[neighbor].includes(pointsBack)) return 'must';
  return 'cannot';
}

export function part2(input: string): number | string {
  return 0;
}
