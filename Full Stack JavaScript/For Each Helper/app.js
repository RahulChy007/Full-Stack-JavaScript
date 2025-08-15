// When we call the forEach helper we pass in anonymous callback function.
// This function gets called one time for every element in the array
// Whatever is inside the function that logic happens


const colors = ["teal", "blue", "red", "green"];

// Yeh hai Aam Jindagi
// for (var i = 0; i < colors.length; i++){
//     console.log(colors[i]);
// }

// Yeh hai mentos Jindagi
colors.forEach(color => console.log(color));


const words = ["hello", "bird", "table", "football", "pipe", "code"];

const capWords = words.forEach((word, index, arr) => {
    arr[index] = word[0].toUpperCase() + word.substring(1);
});

console.log(words);

// Explanation of above code: 
// The code is creating an array of words and then using the forEach method to iterate through each word in the array.
//  The forEach method takes in a callback function with three parameters: the current element, its index, and the entire array.
//  Inside the callback function, we are accessing each word by using its index and then modifying it by capitalizing its first letter using string concatenation.
//  We are also reassigning this modified word back into its original position in the array.
//  The forEach method does not return anything, so we do not need to assign it to a variable.
//  Instead, we can directly access and print out our updated words array after running the forEach loop.
//  This code demonstrates several programming concepts such as arrays, methods (specifically .forEach()), callbacks functions, string manipulation (using substring() and concatenation), and variable reassignment.
//  Firstly, we create an array called 'words' which contains six different strings representing various objects or actions.
//  Next, we use .forEach() on our 'words' array which iterates over each element inside of it.
//  We pass a callback function as an argument for .forEach().
//  This allows us to manipulate each individual element within our 'words' array without having to write separate lines of code for every single one.
//  Our callback function has three parameters: 'word', 'index', and 'arr'.
//  These represent respectively; what value is currently being manipulated within our iteration process ('word'), at what point that value exists within our original data set ('index'), and finally all values contained within said data set ('arr').
//  Within our curly braces {} following these parameters is where all of our actual work happens!
//  We take advantage of JavaScript's built-in String methods (.substring()) along with some basic math (+1) to target only specific characters from any given string - specifically just their first character!
//  Then comes another important concept known as "variable reassignment".
//  By
//  The code will capitalize the first letter of each word in the given array and store it in a new array called capWords, and then print out the original array with the capitalized words.


// Challenge-23
// 1. Create an array of numbers.
// 2. Create a variable to hold the sum.
// 3. Create the adder function which takes the parameter of number and add that with sum variable.
// 4. Loop over the array, incrementing the sum variable except this time a function gets referenced in the forEach
// 5. print the sum variable

let numbers = [1, 2, 3, 4, 5, 6, 7];

let sum = 0;
adder = (num) => {
    sum = sum + num;
}

numbers.forEach(adder);
console.log(sum); //28










