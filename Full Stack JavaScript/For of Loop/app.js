// The "for ... of " loop in JavaScript is a modern iteration statement introduced in ECMAScript 6 (ES6) that provides a concise and easy way to loop over elements in iterable objects like arrays, strings, maps, sets, and many more. It allows you to iterate directly over the values of the elements, rather than dealing with their indices or keys, which makes the code more readable and less error-prone.

// for (variable of iterable) {...}


let peoples = ["Huxn", "alex", "john", "bard"];

for (let people of peoples) {
    console.log(people); //Here we don't have to provide peoples[people] like for in loop
}


const text = "Hello";

for (const char of text) {
    console.log(char);
}


// Challenge-22
// Iterate over "array1" & log all the values using for of loop.

const array1 = ["a", "b", "c", "d"];

for (const element of array1){
    console.log(element);
}
