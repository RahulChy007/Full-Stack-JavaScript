// Method --> Function inside an object


// // 1st way to create method
// function greet(){
//     return `hello my name is ${person.name} & I am ${person.age} years old.`;
// }

// const person = {
//     name:"John",
//     age: 30,
//     greet
// };
// console.log(person.greet());

// Another way to create method

const person = {
    name: "HuXn",
    age: 19,
    greet: function () {
    return `Hello, my name is ${person.name} & I am ${person.age} years old.`;
    }
}

console.log(person.greet());
