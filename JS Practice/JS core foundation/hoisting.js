
// variable hoisting
console.log(a);  // undefined
var a = 20;
console.log(a); // 20


// function hoisting & Expression
/*
sayHello();

var sayHello = function() {
  console.log('Hi!'); //TypeError: sayHello is not a function
}
*/

/*
hello();

var func = function hello() {
  return 'Hi!'; //ReferenceError: hello is not defined
}
console.log(func());
*/

var func = function() {
  return 'Hi!'; //Hi
}
console.log(func());


sayHello();

function sayHello() {
  console.log('Hello!');
}

//Nested function hoisted
first();

function first() {
  console.log('First');

  second();
  function second() {
    console.log('Second');
  }
}


//TDZ
{
  // --- এখান থেকে TDZ শুরু ---
  // console.log(massage); //ReferenceError: Cannot access 'x' before initialization
 // ইনশিয়ালাইজ হওয়ার আগ পর্যন্ত TDZ
  let massage = 'ready'; //--- এখানে এসে TDZ শেষ ---
  console.log(massage);
}

const name = 'Outer name';

{
  // console.log(name); //ReferenceError: Cannot access 'name' before initialization
  const name = 'Inner name';
  console.log(name);
}
