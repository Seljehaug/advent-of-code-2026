export function part1(input: string): number | string {
  const lines = input.split('\n');
  
  let acc = 2026; // Accumulator 
  
  console.log(lines)
  
  for (const line of lines) {
    // The left part of " = " is always acc 
    const [, instruction] = line.split(' = ');
    // console.log(acc, instruction);
    
    const [calculation, condition] = instruction.split(' if ');
    
    if (condition) {
      // The left part of a condition is always acc
      const [, operator, value] = condition.split(' ');
      const compareValue = Number(value);
      
      // Does not satisfy the condition, go to next line
      if (operator === '<' && acc >= compareValue) continue;
      if (operator === '>' && acc <= compareValue) continue;
    }
    
    const [left, operator, right] = calculation.split(' ');
    const leftValue = left === 'acc' ? acc : Number(left);
    const rightValue = right === 'acc' ? acc : Number(right);
    
    if (operator === '+') {
      acc = leftValue + rightValue;
    }
    else if (operator === '-') {
      acc = leftValue - rightValue;
    }
  }
  
  return acc;
}

export function part2(input: string): number | string {
  return 0;
}
