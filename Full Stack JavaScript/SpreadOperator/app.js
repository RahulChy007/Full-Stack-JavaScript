// The spread operator is a new addition to the set of operators in JavaScript ES6.
// It takes in an iterable (e.g an array) and expands it into individual elements.
// The spread operator is commonly used to make shallow copies of JS objects.
// Using this operator makes the code concise and enhances its readability.


// Spread operator with functions
function giveme4(a,b,c,d) {
    console.log("a :", a);
    console.log("b :", b);
    console.log("c :", c);
    console.log("d :", d);
}
giveme4(1,2,3,4);


const colors = ["red", "green", "blue", "teal"];

giveme4(colors); // In this case a will get the value of whole array and rest of b, c, d will be undefined

giveme4(...colors); // now array will get spread out and the respective values will be provided to the arguments as :-
// a : red
// b : green
// c : blue
// d : teal


// Spread Operator with arrays
const strNums = ['one', 'two', 'three'];
const morestrNums = ['four', 'five', 'six'];
const concat = ([...strNums, ...morestrNums]);
console.log(concat);

let peoples = ['Huxn', 'alex', 'jordan'];
const allPeaps =['kumar', ...peoples, 'John'];
console.log(allPeaps);


// Spread Operator with arrays
const obj1 = {x:1, y:2};
const obj2 = {z:3};
const obj3 = {...obj1, ...obj2};
console.log(obj3);


// Create a Shallow copy
let person = {
    name: "Rahul",
    age: 20,
    gender: "male",
};

const clone = {...person};
console.log(clone); //clone has a shallow copy of person

console.log(person === clone); //false


// Creating a Deep copy
console.log(person = clone);

console.log(person === clone); // true


// Challenge-16
// 1. Make a clone of "arr1, arr2" by using spread operator
// 2. Make a clone of "user" object using spraed operator
let arr1= [1,2,3];
let arr2 = [4,5];

const user = {
    name: "Jen",
    age: 22,
};

// solution
const arrClone = [...arr1, ...arr2];
console.log(arrClone);

const userClone = {...user};
console.log(userClone);





