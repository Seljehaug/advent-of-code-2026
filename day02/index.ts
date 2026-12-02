type CHAR_IN_PATTERN = 'r' | 'o' | 'y' | 'g' | 'b' | 'v';

const PATTERN: CHAR_IN_PATTERN[] = ['r', 'o', 'y', 'g', 'b', 'v'];

// Distance from the current color (row) to the next waypoint of each color (column)
const DISTANCES: Record<CHAR_IN_PATTERN, Record<CHAR_IN_PATTERN, number>> = {
  r: { r: 6, o: 1, y: 2, g: 3, b: 4, v: 5 },
  o: { r: 5, o: 6, y: 1, g: 2, b: 3, v: 4 },
  y: { r: 4, o: 5, y: 6, g: 1, b: 2, v: 3 },
  g: { r: 3, o: 4, y: 5, g: 6, b: 1, v: 2 },
  b: { r: 2, o: 3, y: 4, g: 5, b: 6, v: 1 },
  v: { r: 1, o: 2, y: 3, g: 4, b: 5, v: 6 },
};

export function part1(input: string): number | string {
  const chars = input.split('') as CHAR_IN_PATTERN[];
  
  let currentChar: CHAR_IN_PATTERN = 'r';
  let totalDistance = 0;
  
  for (const char of chars) {
    totalDistance += DISTANCES[currentChar][char];
    currentChar = char;
  }
  
  return totalDistance;
}

export function part2(input: string): number | string {
  const chars = input.split('') as CHAR_IN_PATTERN[];

  let remainingColors = new Map<CHAR_IN_PATTERN, number>();
  
  for (const char of chars) {
    remainingColors.set(char, (remainingColors.get(char) ?? 0) + 1)
  }
  
  let currentChar: CHAR_IN_PATTERN = 'r';
  let totalDistance = 0;
  
  for (let i = 0; i < chars.length; i++) {
    let bestColor: CHAR_IN_PATTERN = 'r';
    let bestDistance = 0;
    
    for (const color of PATTERN) {
      const left = remainingColors.get(color) ?? 0;
      const distance = DISTANCES[currentChar][color];
      
      if (left > 0 && distance > bestDistance) {
        bestColor = color;
        bestDistance = distance;
      }
    }
    
    totalDistance += bestDistance;
    remainingColors.set(bestColor, remainingColors.get(bestColor)! - 1);
    currentChar = bestColor;
  }

  return totalDistance;
}
