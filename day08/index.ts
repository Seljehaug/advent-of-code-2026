export function part1(input: string): number | string {
  const lines = input.split('\n');
  
  let seed = lines[0].split(' ')[1];
  const passwordStart = Number(lines[1].split(' ')[2]);
  const passwordLength = Number(lines[2].split(' ')[2]);
  
  const minimumAcceptableSeedLength = (passwordStart + passwordLength) - 1;
  
  let n = 1;
  while (seed.length < minimumAcceptableSeedLength) {
    const chars = seed.substring(n-1, (n-1)+n);
    const reversed = [...chars].reverse().join('');
    
    seed += reversed;
    n++;
  }
  
  return seed.substring((passwordStart-1), (passwordStart-1) + passwordLength);
}

export function part2(input: string): number | string {
  return input.length;
}

