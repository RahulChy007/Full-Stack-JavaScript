// Arrow functions also known as a fat arrow functions, are a concise and shorter way to define a functions in the JavaScript. They were introduced in ECMAScript 6 (ES6) and provide a more compact syntax compared to traditional function  expressions

// Normal Function
// function greet(username) {
//     console.log(`Hello ${username}`);
// }
// greet("Rahul");



// Arrow function
// greet = (username) => {
//     console.log(`Hello ${username}`);
// }
// greet("Rahul");

// For one argument we can remove the parenthesis
// greet = username => {
//     console.log(`Hello ${username}`);
// }
// greet("Rahul");

// For one line of code inside the function we can remove the middle bracket as well
// greet = username => console.log(`Hello ${username}`);
// greet("Rahul");

// You can store the arrow function as a variable also
const greet = username => console.log(`Hello ${username}`);
greet("Rahul");


// We don't even have to write return keyword for 
const double = n => n * 2;
console.log(double(2));


// Challenge-13
// Refactor this code to ES6 Arrow function
setTimeout(function () {
    console.log("Hello");
    setTimeout(function () {
        console.log("Hey");
        setTimeout(function () {
            console.log("Namaste");
            setTimeout(function () {
                console.log("Hii");
                setTimeout(function () {
                    console.log("Bonjour");
                }, 2000);
            }, 2000);
        }, 2000);
    }, 2000);
}, 2000);

// Solution
setTimeout(() => {
    console.log("Hello");
    setTimeout(() => {
        console.log("Hey");
        setTimeout(() => {
            console.log("Namaste");
            setTimeout(() => {
                console.log("Hii");
                setTimeout(() => {
                    console.log("Bonjour");
                }, 2000);
            }, 2000);
        }, 2000);
    }, 2000);
}, 2000);


