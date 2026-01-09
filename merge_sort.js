#!/usr/bin/env node

function mergeSort(object) {
  if (object.length === 1) return object;

  // split into half
  const half = Math.floor(object.length / 2);

  // get left array
  const leftHalf = object.slice(0, half);
  const subLeftHalf = mergeSort(leftHalf);

  // get right array
  const rightHalf = object.slice(half);
  const subRightHalf = mergeSort(rightHalf);

  let i = 0;
  let j = 0;
  const mergedArray = [];

  // compare left halves and right halves
  while (i < subLeftHalf.length && j < subRightHalf.length) {
    if (subLeftHalf[i] < subRightHalf[j]) {
      mergedArray.push(subLeftHalf[i]);
      i++;
    } else {
      mergedArray.push(subRightHalf[j]);
      j++;
    }
  }

  // Add the remaining numbers
  while (i < subLeftHalf.length) {
    mergedArray.push(subLeftHalf[i]);
    i++;
  }

  while (j < subRightHalf.length) {
    mergedArray.push(subRightHalf[j]);
    j++;
  }

  return mergedArray;
}

const trial = mergeSort([105, 79, 100, 110]);
console.log(trial);
