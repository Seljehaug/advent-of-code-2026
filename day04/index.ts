export function part1(input: string): number | string {
  const barcodes = input.split('\n');

  let totalInstructions = 0;

  for (const barcode of barcodes) {
    
    let numberOfInstructions = 1;
    while (!canMakeBarcode(barcode, numberOfInstructions)) {
      numberOfInstructions++;
    }
    
    totalInstructions += numberOfInstructions;
  }

  return totalInstructions;
}

function canMakeBarcode(barcode: string, numberOfInstructions: number): boolean {
  // All instructions start as unknown
  const instructions: string[] = [];
  for (let i = 0; i < numberOfInstructions; i++) {
    instructions.push('?');
  }

  // The instruction the printer is using right now
  let currentInstruction = 0;

  for (const char of barcode) {
    if (char !== '?') { // Skip '?', any color is fine there
      if (instructions[currentInstruction] === '?') {
        // Not set yet -> use this color
        instructions[currentInstruction] = char;
      }
      else if (instructions[currentInstruction] !== char) {
        // This instruction is already set to another color -> doesn't work
        return false;
      }
    }

    // Next instruction. The printer repeats, so after the last one we go back to the first
    currentInstruction++;
    if (currentInstruction === numberOfInstructions) {
      currentInstruction = 0;
    }
  }

  return true;
}

export function part2(input: string): number | string {
  const barcode = input.split('\n').join('');

  let totalInstructions = 0;
  let numberOfInstructions = 1;
  
  while (!canMakeBarcode(barcode, numberOfInstructions)) {
    numberOfInstructions++;
  }

  totalInstructions += numberOfInstructions;

  return totalInstructions;
}
