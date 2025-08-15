// A function is a Block of code that performs a specific task 
// Function makes the code reusable. You can declare it once and use it muliple times
// Function makes the program easier as each small task is divided into a function
// Function increases readability
// DRY - Don't Repeat Yourself


// Syntax
// function name(parameterIfAny) {.......}

// Function declarartion
function greet() {
    console.log("Hello from a function");
}

// call, run, execute
greet();

function sayHello(name){
    console.log(`Hello ${name}`);
}

sayHello("Rahul");
sayHello("Alex");

// Return Keyword in function
function add(x, y) {
    return x+y;
}

console.log(add(10,20));

const res1=add(10,49);
const res2=add(30,20);
const res3=add(70,20);

console.log(res1);
console.log(res2);
console.log(res3);


// Challenge-13
function myFunction(x, y){
    return x*y;
}

let result = myFunction(45,7);
console.log(result);


// Function Declaration
function hello(username){
    console.log(`Hello ${username}`);
}
hello("Rahul");


// Function Expression
const greetings = function (user) {
    console.log(`Hello ${user}`);
}
greetings("John");

// Note: If we declare the function using function declaration then we can use it anywhere I Want even we can use it above to it where it declared
// but if we declare it using function expression and using it above declaration, gives an error


// Callback Function
// When we provide function as an argument to another function, that function is known as a callback function
// A callback is a function passed as an argument to another function
//This technique allows a function to call another function
//A callback function can run after another function has finished


// Note: JavaScript functions are executed in the sequence they are called. Not in the sequence they are defined.




function showCallFunc(fn) {
    const value = 10;
    fn(value);
}
showCallFunc(function (value) {
    console.log(value); //10
});



// function greet(name, cb) {
//     console.log(`Hello ${name}`);
//     cb();
// }
// function cb () {
//     console.log(`I am callback function`);
// }
// greet("Johny",cb);

// Challenge-13
function showCallFunc (fn) {
    let value=10;
    fn(value);
}
showCallFunc(function callback(value) {
    console.log(value);
});