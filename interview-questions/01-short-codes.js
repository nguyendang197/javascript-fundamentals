// How do you run a JavaScript file?
// node [file name]

// What is the result of the below lines of codes
function makeAdder(x) {
  return function (y) {
    return x + y;
  }
}

// What will this code log?
console.log(typeof null);

// Fix the bug in this function
{
  console.log(add(1, 2));
  function add(a, b) {
    return a + b;
  }
}
// The function returns undefined (in certain cases). Why?
// It's not type safe: add(undefined, 2) returns undefined

// What does this print?
console.log(Boolean("false"));
