// Enhanced object literals, introduced in ECMAScript 6
// (ES6), are a set of enhancements to the syntax for
// defining objects in JavaScript. These enhancements make
// it more convenient and concise to define object
// properties and methods

function user(name, age, work) {
    return {
        name: name,
        age: age,
        work: work,
    };
}

console.log(user("Rahul", 20, "Engineer"));
// Whenever user function will get called It will return an object

// Enhanced Object literals
// If we have an object whose value and key both are same then we will only write either the name of the key or the value like :-
function student(name, age, school) {
    return {
        name,
        age,
        school,
    }
}

console.log(student("Vivek", 20, "DAV"));
// It will work as it is as the the function user was working



// If we want to put a method to return so there is an enhancement
function student(name, age, school) {
    return {
        name,
        age,
        school,

        // intro: function () {
        //     console.log(`My name is ${name} & I am ${age} years old & I study at ${school}`);
        // } 

        // Enhanced version
        // intro() {
        //     console.log(`My name is ${name} & I am ${age} years old & I study at ${school}.`);
        // },

        // We can even put arrow function if we want
        intro: () => {
            console.log(`My name is ${name} & I am ${age} years old & I study at ${school}.`);
        },
    };
}

const rahul = student("Vivek", 20, "DAV");
console.log(rahul.intro());



// Challenge-14
// REFACTOR ES5 CODE TO ES6 (Enhanced Object Literals)
// ES5 code
// var a = 1;
// var b = 2;
// var c = 3;

// var obj = {
//         a: a,
//         c: c,
//         b: b,
// };

// console.log(obj);

// Solution
const a = 1, b = 2, c = 3;

const object = { a, b, c, };
console.log(object);

// //  Another Challenge ES5 code
// var lib = {
//     sum: function (a, b) {
//         return a + b;
//     },
//     mult: function (a, b) {
//         return a * b;
//     },
// };
// console.log(lib.sum(2, 3)); // 5
// console.log(lib.mult(2, 3)); // 6

// Converting to ES6
const library = {
    sum: (a, b) => a + b,
    mul: (a, b) => a * b,
};

console.log(`sum = ${library.sum(2, 3)} & mul = ${library.mul(2, 3)}`);

// Another Challenge
function getPersonES5(name, age, height) {
    return {
        name: name,
        age: age,
        height: height,
    };
}

console.log(getPersonES5("HuXn", 19, 200));
// Expected output: { name: 'HuXn', age: 19, height: 200 }

// Converting to ES6
function getPersonES6(name, age, height) {
    return {name, age, height};
}

console.log(getPersonES6("HuXn", 19, 200));







