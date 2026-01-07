#!/usr/bin/env node

function fibs(n) {
  if (n < 1) return;
  if (n === 1) return [0];

  const answer = [0, 1];

  for (let i = 0; i < n - 2; i++) {
    let x = answer[i];
    let y = answer[i + 1];
    let z = x + y;

    answer.push(z);
  }

  return answer;
}

function fibsRecArray(n) {
  if (n === 1) return [0];
  if (n === 2) return [0, 1];

  const initialFib = fibsRecArray(n - 1);
  const x = initialFib.at(-1);
  const y = initialFib.at(-2);
  const nextFibNumber = x + y;
  initialFib.push(nextFibNumber);

  return initialFib;
}

console.log(fibs(10));
console.log(fibsRecArray(10));
