// The rest parameter syntax allows  a function to accept an indefinite number of arguments
// As an array, providing a way to represent variadic functions in javascript.
// The sign of the rest operator is as same as the spread operator



function user(userData) {
    console.log(userData);
}

user("Huxn", 19, "programmer"); // Only Huxn will get printed

// But what if we want to print all the arguments provided inside the function
// We use spread operator (...)
function Data(...params) {
    console.log(params);
}

Data("Huxn", 19, "programmer"); //Now all of these arguments will get printed like an array as :  ['Huxn', 19, 'programmer']

// function user2(...username,x) {} //It will give an error because a rest parameter must be at last of the parameter list
    
function user3(x, ...userData) {
    console.log(x);
    console.log(userData);
}
user3("Huxn", 19, "Programming", "Football"); //Huxn will be the argument taken by x and not be considered by userData(rest Parameter) the next all other arguments were considered by userData

person = (firstName, LastName, ...Hobbies)=> {
    console.log('First Name: ',firstName);
    console.log('Last Name: ',LastName);
    console.log('Hobbies: ',Hobbies);
}

person("Rahul", "Choudhary", "Chess", "Cricket", "Music");


// Challenge-17
// Create a function which will take unlimited amount
// of parameters & log all of that params to the console.
function variadic(...params) {
console.log(params);
}
console.log("HuXn", "WebDev", 19, 20, ["one"]);

