export function part1(input: string): number | string {
  const buttons = input.split(' ');
  
  const distinctValues = new Set<number>([0]);

  pressAllButtons(buttons, 0, 3, distinctValues);

  let sum = 0;
  for (const value of distinctValues) {
    sum += value;
  }

  return sum;
}

export function part2(input: string): number | string {
  const buttons = input.split(' ');

  // 0 is on the screen before we press anything
  const distinctValues = new Set<number>([0]);

  pressAllButtonsWithoutLimit(buttons, 0, distinctValues);

  let sum = 0;
  for (const value of distinctValues) {
    sum += value;
  }

  return sum;
}

// Press every button on displayedValue, and keep pressing from each new value until we have no presses left
function pressAllButtons(buttons: string[], displayedValue: number, pressesLeft: number, distinctValues: Set<number>): void {
  if (pressesLeft === 0) return;

  for (let i = 0; i < buttons.length; i++) {
    const valueForButton = findButtonAndGetValue(buttons[i], displayedValue);
    distinctValues.add(valueForButton);

    // Keep pressing from the new value, now with one press less
    pressAllButtons(buttons, valueForButton, pressesLeft - 1, distinctValues);
  }
}


// Stops by itself once every button only leads to numbers that have already been found
function pressAllButtonsWithoutLimit(buttons: string[], displayedValue: number, distinctValues: Set<number>): void {
  for (let i = 0; i < buttons.length; i++) {
    const valueForButton = findButtonAndGetValue(buttons[i], displayedValue);

    // Over four digits, the button does nothing. Try the next button
    if (valueForButton > 9999) continue;

    // Already found, have already pressed every button from it, so don't go there again
    if (distinctValues.has(valueForButton)) continue;

    distinctValues.add(valueForButton);
    pressAllButtonsWithoutLimit(buttons, valueForButton, distinctValues);
  }
}

function findButtonAndGetValue(buttonValue: string, displayedValue: number): number {
  // Remove the brackets
  const button = buttonValue.slice(1, -1);

  if (button === 'bksp') return backspace(displayedValue);
  else if (button === 'oct') return octalNumberForA(displayedValue);
  else if (button[0] === '*')
    return multiplyByA(displayedValue, parseInt(button.slice(1), 10));
  else if (button[0] === '/')
    return divideByA(displayedValue, parseInt(button.slice(1), 10));
  else if (button.includes('->')) {
    const [a, b] = button.split('->');
    return replaceAValuesWithB(displayedValue, parseInt(a, 10), parseInt(b, 10));
  }
  return appendA(displayedValue, parseInt(button, 10));
}

function appendA(current:number, a: number): number {
  if (current === 0) return a; 
  return parseInt(current.toString() + a.toString(), 10);
}

function multiplyByA(current:number, a:number): number {
  return current * a;
}

function divideByA(current: number, a: number) {
  return Math.floor(current / a);
}

function replaceAValuesWithB(current: number, a: number, b: number): number {
  return parseInt(current.toString().replaceAll(a.toString(), b.toString()), 10);
}

function octalNumberForA(a: number): number {
  return parseInt(a.toString(8), 10);
}

function backspace(current: number): number {
  if (current.toString().length === 1) return 0;
  return parseInt(current.toString().slice(0, -1), 10);
}
