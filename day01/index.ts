// The 3 most frequent numbers, multiplied by each other
export function part1(input: string): number | string {
  const numbersWithCountArray = createNumbersWithCountArrayFrom(input);
  const sorted = numbersWithCountArray.toSorted((a, b) => b[1] - a[1]);
  return multiplyFirstThree(sorted);
}

// Top 3 least frequent numbers multiplied with each other
export function part2(input: string): number | string {
  const numbersWithCountArray = createNumbersWithCountArrayFrom(input);
  const sorted = numbersWithCountArray.toSorted((a, b) => a[1] - b[1]);
  return multiplyFirstThree(sorted);
}

function createNumbersWithCountArrayFrom(input: string) {
  const lines = input.split('\n');
  const numbers = lines.map((line) => parseInt(line, 10));

  const numbersWithCountMap = new Map<number, number>();

  numbers.forEach(number => {
    numbersWithCountMap.set(number, (numbersWithCountMap.get(number) ?? 0) + 1);
  });

  return [...numbersWithCountMap.entries()];
}

function multiplyFirstThree(sorted: [number, number][]): number {
  const [[first], [second], [third, thirdCount], [, fourthCount]] = sorted;

  if (thirdCount === fourthCount) {
    throw new Error('Tie at 3rd place, answer is ambiguous');
  }

  return first * second * third;
}