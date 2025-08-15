// Template Strings, also known as a template literals, are a feature in javascript that allows you to create strings with embedded expressions. They are denoted by backticks `` instead of single or double quotes. Template strings provide a more flexible and concise way to construct strings, especially when they involve variables or expressions. 


const firstName = "Rahul";
const lastName = "Choudhary";
console.log(`My name is : ${firstName} ${lastName}`); //We can provide variables 

console.log(`${2 + 2}`); //4 //We can provide expressions

console.log(`${ ["Rahul","Vivek","Ankit"] }`); // We can provide arrays

function info() {
    return `My name is : ${firstName} ${lastName} & I am 19 years old`;
}
console.log(`${info()}`);//We can also provide functions


// If we want to provide variables inside this ""
console.log("This is some message "+firstName+" "+lastName);

// Challenge-12
const templateString = `The quick
brown fox
jumps over
the lazy dog`;
console.log(`${firstName} ${templateString} ${lastName}`);                      

