type Instruction =
    | { type: 'at'; x: number; y: number }
    | { type: 'from'; target: string; dx: number; dy: number }
    | { type: 'between'; first: string; second: string };

export function part1(input: string): number | string {
  const lines = input.split('\n');
  
  const instructions = new Map<string, Instruction>();
  
  lines.forEach((line) => {
    const parts = line.split(' ');

    const name = parts[0];
    let target = '';
    
    // AT 
    if (parts[2] === 'at') {
      const [x, y] = parts[parts.length - 1].split(',');
      instructions.set(name, { type: 'at', x: Number(x), y: Number(y) });
    }
    
    // FROM 
    else if (startsWithOperatorOrNumber(parts[2])) {
      target = parts[parts.length - 1];
      const [x, y] = parts[2].split(',');
      instructions.set(name, { type: 'from', target, dx: Number(x), dy: Number(y) })
    }
    
    // BETWEEN 
    else if (parts[2] === 'between') {
      const first = parts[3];
      const second = parts[5];
      instructions.set(name, { type: 'between', first, second });
    }
  });
  
  const { x, y } = locate('SHOVEL', instructions);
  return `${x},${y}`;
}

function startsWithOperatorOrNumber(str: string) {
  return /^[+-0-9]/.test(str);
} 

function locate(name: string, instructions: Map<string, Instruction>): { x: number; y: number } {
  const instruction = instructions.get(name)!;

  if (instruction.type === 'at') return { x: instruction.x, y: instruction.y };
  
  if (instruction.type === 'from') {
    const targetPosition = locate(instruction.target, instructions);
    
    return {
      x: instruction.dx + targetPosition.x,
      y: instruction.dy + targetPosition.y
    }
  }
  
  if (instruction.type === 'between') {
    const firstPosition = locate(instruction.first, instructions);
    const secondPosition = locate(instruction.second, instructions);
    
    const x = ((firstPosition.x) + (secondPosition.x)) / 2;
    const y = ((firstPosition.y) + (secondPosition.y)) / 2;
    
    return { x: x, y: y };
  }
  
  return { x: 0, y: 0 };
}

export function part2(input: string): number | string {
  return 0;
}
