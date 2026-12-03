export function part1(input: string): number | string {
  // Each row is a string, so grid[row][col] gives the character at that position
  const grid = input.split('\n');
  const rows = grid.length;
  const columns = grid[0].length;
  
  let squares = 0;

  for (let row = 0; row < rows; row++) {
    for (let column = 0; column < columns; column++) {
      // Only a tree can be the top-left corner of a square
      if (grid[row][column] !== '#') continue;

      // Try every size that still fits inside the map
      for (let size = 1; row + size < rows && column + size < columns; size++) {
        // top-right corner
        if (grid[row][column + size] !== '#') continue;
        // bottom-left
        if (grid[row + size][column] !== '#') continue;
        // bottom-right 
        if (grid[row + size][column + size] !== '#') continue;
        
        squares += 1;
      }
    }
  }

  return squares;
}

export function part2(input: string): number | string {
  const grid = input.split('\n');
  const rows = grid.length;
  const columns = grid[0].length;

  // Returns false outside the map, so we never need bounds checks
  const isTree = (row: number, column: number) => grid[row]?.[column] === '#';

  let squares = 0;

  // Every tree can be corner A of a square
  for (let aRow = 0; aRow < rows; aRow++) {
    for (let aColumn = 0; aColumn < columns; aColumn++) {
      if (!isTree(aRow, aColumn)) continue;

      // Try every first side A → B (down-right only, so each square is counted once)
      for (let firstSideDown = 0; firstSideDown < rows; firstSideDown++) {
        for (let firstSideRight = 1; firstSideRight < columns; firstSideRight++) {

          // Corner B: walk the first side from A
          const bRow = aRow + firstSideDown;
          const bColumn = aColumn + firstSideRight;
          if (!isTree(bRow, bColumn)) continue;

          // Second side B → C: the first side turned 90° clockwise
          const secondSideDown = firstSideRight;
          const secondSideRight = -firstSideDown;

          // Corner C: walk the second side from B
          const cRow = bRow + secondSideDown;
          const cColumn = bColumn + secondSideRight;
          if (!isTree(cRow, cColumn)) continue;

          // Corner D: walk the second side from A
          const dRow = aRow + secondSideDown;
          const dColumn = aColumn + secondSideRight;
          if (!isTree(dRow, dColumn)) continue;

          squares += 1;
        }
      }
    }
  }

  return squares;
}
