import { existsSync, mkdirSync, writeFileSync } from 'node:fs';

const day = process.argv[2];
if (!day || !/^\d+$/.test(day)) {
  console.error('Usage: npm run new <day>');
  process.exit(1);
}

const folder = `day${day.padStart(2, '0')}`;
const dir = new URL(`../${folder}/`, import.meta.url);
mkdirSync(dir, { recursive: true });

const template = `export function part1(input: string): number | string {
  const lines = input.split('\\n');
  return lines.length;
}

export function part2(input: string): number | string {
  return 0;
}
`;

const puzzle = `# Day ${Number(day)}

https://adventofcode.com/2026/day/${Number(day)}

## Puzzle

(paste the puzzle text here)

## Notes

- Example answer part 1: 
- Example answer part 2: 
`;

const files: [string, string][] = [
  ['index.ts', template],
  ['input.txt', ''],
  ['example.txt', ''],
  ['puzzle.md', puzzle],
];

for (const [name, content] of files) {
  const path = new URL(name, dir);
  if (existsSync(path)) {
    console.log(`  skipped  ${folder}/${name} (already exists)`);
  } else {
    writeFileSync(path, content);
    console.log(`  created  ${folder}/${name}`);
  }
}
