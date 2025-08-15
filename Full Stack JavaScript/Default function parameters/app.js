// Default function parameters, introduced in
// ECMAScript 6 (ES6), allow you to assign default values
// to function parameters. When a function is called, and
// an argument is not provided for a parameter, the
// default value will be used instead. This feature makes
// it easier to handle cases where arguments might be
// missing or undefined.



function countTo5(count = true) {
    if (count === true) {
        for (let i = 1; i <= 5; i++) {
            console.log(`Count : ${i}`);
        }
    }
}
countTo5(); // Since the default value of count is set to true so if we call the function even without the argument it will still work

function ratings(rate = 0) {
    if (rate === 5) {
        console.log(`High Ratings :)`);
    } else if (rate === 0) {
        console.log(`Low Ratings :(`);
    }
}
ratings();


// Challenge-15
// 1. Create function name (multiply) with 2 parameters (a, b) which will multiply the parameters value.
// 2. Provide 1 as the default value to parameter "b"

multiply = (a, b=1) => a * b;

console.log(multiply(4)); // 4 will be considered as the value for a because there is only one argument, and b will get the value by default 1, we can not give the default value to a and call it using one parameter and hoping that it will be considered by b, it will not happen. 

console.log(multiply(4,2)); //4 for a and 2 for b

add = (a = 1, b = 2) => a + b; // We can also provide both the argument's a default value

console.log(add()); //3
console.log(add(8)); // 10 as 8 will be considered a value for a and b will get the default value
console.log(add(2,5));







