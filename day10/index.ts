type Position = [number, number];

export function part1(input: string): number | string {
  const regions = input.split('\n\n');
  
  let answer = 1;
  
  for (const region of regions) {
    const grid = region.split('\n');
    
    const robots = findAll(grid, '@');
    const shelters = findAll(grid, 'S');
    
    const distanceTable = buildDistanceTable(grid, robots, shelters);
    
    let regionSteps = 0;
    for (const row of distanceTable) {
      regionSteps += row.filter(steps => steps !== -1)[0];
    }
    
    answer *= regionSteps;
  }
  
  return answer;
}

export function part2(input: string): number | string {
  return 0;
}

// All positions in the grid that contain the given character
function findAll(grid: string[], char: string): Position[] {
  const positions: Position[] = [];
  
  for (let row = 0; row < grid.length; row++) {
    for (let col = 0; col < grid[row].length; col++) {
      if (grid[row][col] === char) {
        positions.push([row, col]);
      }
    }
  }
  
  return positions;
}

// Makes a table of the distance from every robot to every shelter.
// distanceTable[i][j] = steps from robot i to shelter j (or -1 if the robot can't get there)
function buildDistanceTable(grid: string[], robots: Position[], shelters: Position[]): number[][] {
  const distanceTable: number[][] = [];

  for (const [robotRow, robotCol] of robots) {
    const distance = bfs(grid, robotRow, robotCol);

    const distancesFromRobot: number[] = [];
    for (const [shelterRow, shelterCol] of shelters) {
      distancesFromRobot.push(distance[shelterRow][shelterCol]);
    }
    distanceTable.push(distancesFromRobot);
  }

  return distanceTable;
}

function bfs(grid: string[], startRow: number, startCol: number): number[][] {
  // Distance from start to every cell. -1 means not visited yet
  const distance: number[][] = [];
  for (let row = 0; row < grid.length; row++) {
    distance.push(new Array(grid[row].length).fill(-1));
  }

  // Four possible ways to move: up, down, left, right
  const directions = [[-1, 0], [1, 0], [0, -1], [0, 1]];

  // Cells we have found but not looked at yet.
  // Removing from the front of an array is slow, so we keep an index to the next cell instead
  const queue: [number, number][] = [[startRow, startCol]];
  let next = 0;
  distance[startRow][startCol] = 0;

  while (next < queue.length) {
    const [row, col] = queue[next];
    next++;

    for (const [dRow, dCol] of directions) {
      const newRow = row + dRow;
      const newCol = col + dCol;

      // Outside the map
      if (newRow < 0 || newRow >= grid.length || newCol < 0 || newCol >= grid[newRow].length) {
        continue;
      }
      // Wall
      if (grid[newRow][newCol] === '#') {
        continue;
      }
      // Already visited. Found it earlier, so it already has the shortest distance
      if (distance[newRow][newCol] !== -1) {
        continue;
      }

      distance[newRow][newCol] = distance[row][col] + 1;
      queue.push([newRow, newCol]);
    }
  }
  
  return distance;
}