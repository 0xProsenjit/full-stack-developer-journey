//Types of Scope
// scope is very important part of JavaScript, because all bugs originate from here.
// JavaScript scope controls where variables and functions are accessible in your code.
// Scope depends on where you declare a variable. You can use var, let, or const, but they behave differently in different scopes.
/*
1. Global scope
2. Local Scope
3. Function scope
4. Block scope
5. Lexical scope
6. Module Scope
*/

//global scope
let global = 'I am global';
function sayHello() {
  console.log(global); //Inside Accessible in variable
}
console.log(global); //outside Accessible in variable
sayHello();

//function scope
function say() {
  var inside = 'I am inside'; //function scope
  console.log(inside);
}
// console.log(inside); // Error: inside is not defined
say();


//Block Scope
if (true) {
  const insideBlock = "I'm inside block";
  console.log(insideBlock);
}
// console.log(insideBlock); // Error: insideBlock is not defined

//Block Scope in Loops
for (var i = 0; i < 5; i++) {
  // console.log(i); // 0, 1, 2, 3, 4
}
console.log(i); // 5 (unexpected behavior)

//Function Scope vs. Block Scope
function testScope() {
  if (true) {
    let blockScope = "I'm Block scope";
    var functionScope = "I'm Function scope";
    // console.log(scopeBlock)  // I'm Block scope - let is fully block scope rules
  }

  // console.log(blockScope)  // scopeBlock is not defined
  console.log(functionScope);
}
testScope();

//Closures and Function Scope
function outerFunction() {
  let outer = "I'm outside!";

  function innerFunction() {
    console.log(outer);  // can access outer due to closure
  }

  return innerFunction;
  // return innerFunction();  // output: I'm outside!
  // innerFunction();
}


// outerFunction();

const closureExample = outerFunction();
closureExample(); // output: I'm outside!

// deep closure exp
// value increment use return
function outer() {
  let num = 20;

  return function() {
     num++;
    return num;
  }
}

const result = outer();
console.log(result());  //output: 21
console.log(result()); //output: 22

// value not increment without return
function outervar() {
  let count = 10;

   function innerVar() {
     count++;
    console.log(count);
  }
  innerVar();
  // outervar();
}
  outervar(); //  //output: 11
  outervar(); //  //output: 11, no change

  // module scope
import { greet } from "./variable.js";
greet('Prosenjit');
