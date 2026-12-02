import { readFileSync, existsSync } from 'node:fs';

const args = process.argv.slice(2);
const day = args.find((a) => /^\d+$/.test(a));
if (!day) {
  console.error('Usage: npm run day <day>   (or: npm run day -- <day> --example[=2])');
  process.exit(1);
}

const dir = `day${day.padStart(2, '0')}`;
// --example → example.txt, --example=2 → example2.txt
const exampleArg = args.find((a) => a.startsWith('--example'));
const file = exampleArg ? `example${exampleArg.split('=')[1] ?? ''}.txt` : 'input.txt';
const inputPath = new URL(`../${dir}/${file}`, import.meta.url);

if (!existsSync(inputPath)) {
  console.error(`Could not find ${dir}/${file}. Paste your input from adventofcode.com.`);
  process.exit(1);
}

const input = readFileSync(inputPath, 'utf8').replace(/\r\n/g, '\n').replace(/\n+$/, '');
const solution = await import(`../${dir}/index.ts`);

console.log(`Day ${day} (${file})`);
for (const part of ['part1', 'part2'] as const) {
  const start = performance.now();
  const answer = solution[part](input);
  const ms = (performance.now() - start).toFixed(1);
  console.log(`  ${part}: ${answer}   (${ms} ms)`);
}
