export function part1(input: string): number {
  const lightsWithNeighbors = buildNeighbors(input);

  // Peel off the outer layer of the grid until only the middle light is left
  while (lightsWithNeighbors.size > 1) {
    // Find the whole outer layer first (fewer than 4 neighbors), and remove it afterwards
    const lightsToRemove = new Set<string>()
    for (const [light, neighbors] of lightsWithNeighbors) {
      if (neighbors.size < 4) {
        lightsToRemove.add(light);
      }
    }

    lightsToRemove.forEach(light => {
      // Remove the light from each of its neighbors' sets
      lightsWithNeighbors.get(light)?.forEach(neighbor => {
        lightsWithNeighbors.get(neighbor)?.delete(light);
      });

      lightsWithNeighbors.delete(light);
    });
  }

  // The only light left is the one in the middle
  return Number(lightsWithNeighbors.keys().toArray()[0]);
}

export function part2(input: string): number | string {
  const lightsWithNeighbors = buildNeighbors(input);

  // Where each light is in the grid, as [row, column]
  const gridPositions = new Map<string, [number, number]>();

  let firstCorner = '';

  // A corner is the only kind of light with exactly 2 neighbors. Use the first one found
  for (const [light, neighbors] of lightsWithNeighbors) {
    if (neighbors.size === 2) {
      firstCorner = light;
      break
    }
  }

  const firstRow = [firstCorner]
  // The first corner is at [0,0]
  gridPositions.set(firstCorner, [0, 0]);

  // Go along the edge from the first corner to the next corner. That is the first row
  let current = firstCorner;
  do {
    // The next light is on the edge too (has fewer than 4 neighbors) and has not been placed
    const next = [...lightsWithNeighbors.get(current)!].find(neighbor => !gridPositions.has(neighbor) && lightsWithNeighbors.get(neighbor)!.size < 4)!;
    gridPositions.set(next, [0, firstRow.length]); // firstRow grows by 1 for every light placed, so its length is the next column
    firstRow.push(next);
    current = next;
  } // stop at the next corner (the only kind of light with exactly 2 neighbors)
  while (lightsWithNeighbors.get(current)!.size !== 2);

  let previousRow = firstRow;

  // Start at 1, not 0: row 0 is firstRow, which has already been placed
  for (let row = 1; row < firstRow.length; row++) {
    const newRow: string[] = [];

    previousRow.forEach((light, column) => {
      // Left, right and above are already placed, so the only neighbor not placed yet is the one directly below
      const below = [...lightsWithNeighbors.get(light)!].find(neighbor => !gridPositions.has(neighbor))!;
      gridPositions.set(below, [row, column]);
      newRow.push(below);
    });

    previousRow = newRow;
  }

  const [row1, col1] = gridPositions.get('1')!;
  const [row2, col2] = gridPositions.get('2')!;
  const [row3, col3] = gridPositions.get('3')!;

  // console.log('Grid position for 1: ', gridPositions.get('1')!);
  // console.log('Grid position for 2: ', gridPositions.get('2')!);
  // console.log('Grid position for 3: ', gridPositions.get('3')!);

  // The example uses other coordinates, and asks for light 7 instead of 2026
  const isExample = !gridPositions.has('2026');
  // Coordinates on the airfield for light 1, 2 and 3
  const [x1, y1] = isExample ? [11, 20] : [47, 30];
  const [x2, y2] = isExample ? [10, 22] : [29, 59];
  const [x3, y3] = isExample ? [12, 20] : [56, 35];
  const target = isExample ? '7' : '2026';

  // How many rows and columns it is in the grid, from light 1 to light 2 and from light 1 to light 3
  const rowsTo2 = row2 - row1;
  const columnsTo2 = col2 - col1;
  const rowsTo3 = row3 - row1;
  const columnsTo3 = col3 - col1;

  // console.log('Rows from 1 to 2:', rowsTo2);
  // console.log('Rows from 1 to 3:', rowsTo3);
  // console.log('Columns from 1 to 2:', columnsTo2);
  // console.log('Columns from 1 to 3:', columnsTo3);

  // How much x and y change on the airfield for one step down and one step right in the grid.
  const [downX, rightX] = findStepSizes(rowsTo2, columnsTo2, x2 - x1, rowsTo3, columnsTo3, x3 - x1);
  const [downY, rightY] = findStepSizes(rowsTo2, columnsTo2, y2 - y1, rowsTo3, columnsTo3, y3 - y1);

  // Start at light 1's coordinates on the airfield. Add one step down for every row
  // between light 1 and the target, and one step right for every column
  const [rowTarget, colTarget] = gridPositions.get(target)!;
  const x = x1 + (rowTarget - row1) * downX + (colTarget - col1) * rightX;
  const y = y1 + (rowTarget - row1) * downY + (colTarget - col1) * rightY;

  return `${x},${y}`;
}

function buildNeighbors(input: string) {
  const lines = input.split('\n');

  const lightsWithNeighbors = new Map<string, Set<string>>();

  lines.forEach(line => {
    // "5-7,6,2": light 5 is connected to light 7, 6 and 2
    const [light, connectionsText] = line.split('-')
    const connections = connectionsText.split(',')

    const neighbors = lightsWithNeighbors.get(light) ?? new Set<string>();

    for (const connection of connections) {
      neighbors.add(connection);

      // Connections go both ways, so the light is also a neighbor of the connection
      const neighborsOfConnection = lightsWithNeighbors.get(connection) ?? new Set<string>();
      neighborsOfConnection.add(light);
      lightsWithNeighbors.set(connection, neighborsOfConnection);
    }

    lightsWithNeighbors.set(light, neighbors);
  });
  return lightsWithNeighbors;
}

// Finds how much one coordinate on the airfield (x or y, depending on what is passed in)
// changes for one step down and one step right in the grid.
// Two facts are known: going from light 1 to light 2 (and from light 1 to light 3)
// moves some rows and columns in the grid, and changes that coordinate by changeTo2 (and changeTo3).
function findStepSizes(
    rowsTo2: number, columnsTo2: number, changeTo2: number,
    rowsTo3: number, columnsTo3: number, changeTo3: number,
): [number, number] {
  // Try every combination of step sizes, and keep the one where both facts are true
  for (let down = -100; down <= 100; down++) {
    for (let right = -100; right <= 100; right++) {
      const guessedChangeTo2 = rowsTo2 * down + columnsTo2 * right;
      const guessedChangeTo3 = rowsTo3 * down + columnsTo3 * right;

      if (guessedChangeTo2 === changeTo2 && guessedChangeTo3 === changeTo3) {
        return [down, right];
      }

    }
  }

  throw new Error('No step sizes found, try a bigger range');
}
