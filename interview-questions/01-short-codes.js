/**
 * The questions are gathered from various places
 * Mostly, LinkedIn
 */

// How do you run a JavaScript file?
// node [file name]

// What is the result of the below lines of codes
function makeAdder(x) {
  return function (y) {
    return x + y;
  };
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

/**
 * The code below looks harmless
 * However, the order link opens someone else's order
 * This is because the final result is 9007199254740992, not 9007199254740993
 * Why?
 * Then, what is the appropriate solution for this?
 */
{
  const res = '{"orderId": 9007199254740993}';
  const { orderId } = JSON.parse(res);
  console.log(orderId);
  console.log(Number.MAX_SAFE_INTEGER);
}
// The number exceeds Number.MAX_SAFE_INTEGER, causing precision issues
// The solution is to send the big number as string
// const res = '{"orderId": "9007199254740993"}';
// Then, it is converted to BigInt in JavaScript
// console.log(BigInt(orderId));
// Thanks to: https://www.linkedin.com/feed/update/urn:li:activity:7533828475560910850/
