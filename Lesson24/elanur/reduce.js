
/* array.reduce(callback(accumulator, currentValue, currentIndex, array), initialValue);
  
- callback: A function that is executed on each element of the array. It takes four arguments:
- accumulator: The accumulated value that is returned after each iteration. It starts with the value of initialValue on the first iteration and is the result of the previous iteration in subsequent iterations.
- currentValue: The current element being processed in the array.
- currentIndex: The index of the current element being processed.
- array: The array on which reduce() was called.

- initialValue: An optional initial value for the accumulator. If not provided, the first element of the array is used as the initial value and the iteration starts from the second element.
*/


// Exercise 1:
// Calculate the sum of all numbers in the given array.
const numbersEx1 = [1, 2, 3, 4, 5];

const result = numbersEx1.reduce((accumulator, currentValue, currentIndex, array) => {
  console.log('Acc', accumulator, 'currentValue', currentValue, 'Index', currentIndex, 'array', array);
  return accumulator + currentValue;
}, 0);


console.log('Ex. 1', result);
// Exercise 2:
// Find the maximum value in the given array. (Hint: Use -Infinity to compare values to)
const numbersEx2 = [8, 3, 11, 6, 4];

const maxNumber = numbersEx2.reduce((accumulator, currentValue) => {
  if (currentValue > accumulator) {
    return currentValue;
  }
  return accumulator;
}, -Infinity);

console.log('EX. 2', maxNumber);

// Exercise 3: Explain the code
// Count the occurrences of each element in the given array and return an object with the counts.
// The accumulator starts as an empty object. For each letter, the count goes up by 1 when that key already exists; otherwise the key is created with a count of 1.
const elements = ['a', 'b', 'a', 'c', 'b', 'a'];

const elementCounts = elements.reduce((accumulator, currentValue) => {
  if (accumulator[currentValue]) {
    accumulator[currentValue]++;
  } else {
    accumulator[currentValue] = 1;
  }
  return accumulator;
}, {});
// {} => {a : 1} => {a : 1, b: 1} => {a : 2, b: 1} => {a : 2, b: 1, c: 1} => {a : 2, b: 2, c: 1} => {a : 3, b: 2, c: 1}

console.log(elementCounts); // Output: { a: 3, b: 2, c: 1 }


// Exercise 4:
// Calculate the average of all numbers in the given array.
const numbersEx4 = [10, 20, 30, 40, 50];

const sum = numbersEx4.reduce((accumulator, currentValue) => {
  return accumulator + currentValue;
}, 0);
const average = sum / numbersEx4.length;

console.log('EX. 4', average);

// Exercise 5: Explain the code below
// Count the number of unique elements in the array.
// The accumulator starts as an empty array. A number is pushed only when it is not already included, and .length returns how many unique numbers were collected.
const numbersEx5 = [1, 2, 3, 2, 4, 3, 5];
const numbers = [1, 2, 3, 2, 4, 3, 5];

const uniqueCount = numbers.reduce((accumulator, currentValue) => {
  if (!accumulator.includes(currentValue)) {
    accumulator.push(currentValue);
  }
  return accumulator;
}, []).length;

console.log(uniqueCount); // Output: 5






