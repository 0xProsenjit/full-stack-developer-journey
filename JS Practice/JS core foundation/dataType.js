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

//null & undefined
const rahim = null;
const karim = undefined;
const equalCheck = rahim == karim; //true
const equalTest = rahim === karim; //false
console.log(equalCheck);
console.log(equalTest);

// undefined
function greet(name) {
  return name;
}
console.log(greet());

// Nullish Coalescing
const number = 0;
// const number = null; //10
const count = number ?? 10; //0
// const count = number || 10; //10
console.log(count);

// Optional Chaining 
const users = {
  name: 'John',
  address: 'london',
};

const verify = users?.address?.phone;
console.log(verify);