// basic
/*
var = global scope and var is hoisted, reassign.
let + const = block scope and let + const not hoisted, not reassign.
*/

// // var example basic
var a = 10; //global scope
var b = 20;
var sum = a + b;
console.log(sum);

var massage = 'Hello';  // assign
console.log(massage); // output : Hello

massage = 'Welcome'; // re-assign
console.log(massage) // output: Welcome

var massage = 'Hello World' // re-declaration (not recommended)
console.log(massage); //output: Hello World

// let example
// let was introduced in ECMAScript 2015 (ES6)
let count = 0;  // assign
console.log(count); // output: 0

count = 1; //re-assign
console.log(count);  // output: 1
// let count = 2; // Error: Identifier 'count' has already been declared

if ( a === true) {
  let blockVar = 'Inside block'; //block scope
};

// console.log(blockVar);
//ReferenceError: blockVar is not defined (because blockVar wanted to access outside the block)

// console.log(age); // ReferenceError: Cannot access 'age' before initialization
let age = 25;
console.log(age); //output: 25


function letVar() {
  let n = 50; //block scope
  let m = 20;
  console.log(m + n);
};
letVar();

let name = 'Prosenjit'; //block scope
function sayHello() {
  let age = 30; //block scope
  return `${name} is ${age} year's old`;
}
let bio = sayHello();
console.log(bio);


let m = 20; //block scope
function number() {
  let n = 30; //block scope
  return m * n;
}

let result = number();
console.log(result);


//const example
// constant value is immutable
const value = 1000;
const modulas = 1000 % 3;
console.log(modulas);

// value = 2000; //TypeError: Assignment to constant variable.
// console.log(value);

// module scope
export const greet = (name) => {
  console.log(`Hello, ${name}!`);
}
