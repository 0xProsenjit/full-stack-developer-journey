// primitive vs reference
let num = 10;
console.log(typeof num);

// Infinity number
let x = -1;
let y = 0;
let result = x / y;
console.log(result);

//Null
const a = 10;
const b = null;
const sum = a === b;
const nullTest = b === null;
console.log(typeof b);
console.log(sum); // false
console.log(nullTest); // true

// condition truthy & falsy value
const user = '';
if (user === '') {
  console.log('Successful login');
} else {
  console.log('Credential not match');
}
