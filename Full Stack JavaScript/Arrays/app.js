
// -----------------------------------
// An array is an object that can store multiple values at once. For example,
// const words = ["hello", "world", "welcome"];
// ['string', 123, true, []]
// -----------------------------------

// -----------------------------------
// empty array
const myList = [];
console.log(myList);

// array of numbers
const numberArray = [2, 4, 6, 8];
console.log(numberArray);

// array of strings
const stringArray = ["eat", "work", "sleep"];
console.log(stringArray);

// array with mixed data types
let newData = ["work", "exercise", 1, true];
console.log(newData);

//Nested array or 2D array
const nestArray = ["one",[1,2,3],[4,5,6],"two"];
console.log(nestArray);

// -----------------------------------
const newData1 = [
  { task1: "exercise" },
  [1, 2, 3],
  function hello() {
    console.log("hello");
  },
];

// -----------------------------------
// ACCESSING ITEMS
const myArray = ["h", "e", "l", "l", "o"];

// first element
console.log(myArray[0]); // "h"

// second element
console.log(myArray[1]); // "e"


// Challenge-11
let favSingers = ["Arijit Singh","Vishal Mishra","Eminem"];
console.log(favSingers[0]);
let favNumbers = [1,2,3,4];
let mixedArr = ["string", [1,2,3,4,5,6], 123, true];
console.log(mixedArr[0]);
console.log(mixedArr[1]);
console.log(mixedArr[2]);
console.log(mixedArr[3]);

// Array methods
const fruits = [
  "apples",
  "pomegranate",
  "mango",
  "strawberry",
  "pineapple",
  "grapefruit",
]

console.log(fruits);
fruits.push("Banana"); //push method adds new element to an array
console.log(fruits.length);

console.log(fruits);
fruits.pop(); //pop method removes the last element from the array
console.log(fruits);

fruits.shift(fruits); //shift method removes the first element from the array
console.log(fruits);

fruits.unshift("orange","Papaya"); //unshift method adds elements to the beginning of the array
console.log(fruits);


const fruits1 = ["apples","pomegranate","mango"];
const fruits2 = ["Strawberries","Pineapples","grapefruit"];

const totalFruits = fruits1.concat(fruits2);
console.log(totalFruits);


const pl = ["javaScript","Golang","Python","Java"];
console.log(pl.includes("Golang")); // check if the given element is in the array or not

console.log(pl.join('-')); // join method joins array elements using the argument provided to join method


console.log(pl.reverse());

console.log(pl.slice(0,2));

const numbers = [3,5,2,4,1];
console.log(numbers.sort());







