// console.log(window);
//console.log(this); //In this case this reserved keyword refers to the window object
//console.log(this === window); //true

// window.firstName = "Rahul";
// console.log(window);
// this.lastName="Choudhary";


//------------------------------
// function printThis() {
//     return this; //Window
// }

// const res = printThis();
// console.log(res);

// ------------------------------

// const obj = {
//     firstName: "Huxn",
//     lastName: "Webdev",
//     fullName: function () {
//         return this; //obj --> Owner Object
//     },
// };

// const res = obj.fullName();
// console.log(res);

// const obj = {
//     firstName: "Huxn",
//     lastName: "Webdev",
//     fullName: function () {
//         return `${this.firstName} ${this.lastName}`;  //Huxn Webdev
//     },
// };

// const res = obj.fullName();
// console.log(res);


// ----------------------------------
// In case of arrow function this reserved keyword will return the window object
// const obj = {
//     firstName: "Huxn",
//     lastName: "Webdev",
//     fullName: () => {
//         return this; //window
//     },
// };

// const res = obj.fullName();
// console.log(res);

// const obj = {
//     firstName: "Huxn",
//     lastName: "Webdev",
//     fullName: () => {
//         return `${this.firstName} ${this.lastName}`; //undefined undefined
//     },
// };

// const res = obj.fullName();
// console.log(res);


// ---------------------------------

// Challenge-1
// Create a person object and store name and age
// also create a method name (greetRegular) by using a regular function
// Print this messge `Hello, my name is ${this.name} & I'm ${this.age} years old.`
// Create one more method name (greetArrow) using arrow function
// Print this message `Hello, my name is ${this.name} & I'm ${this.age} years old.`


// Solution
// const person = {
//     name: "Rahul",
//     age: 20,
//     greetRegular: function () {
//         return `Hello, my name is ${this.name} & I'm ${this.age} years old.` //Hello, my name is Rahul & I'm 20 years old.
//     },
//     greetArrow: () => {
//         return `Hello, my name is ${this.name} & I'm ${this.age} years old.` //Hello, my name is undefined & I'm undefined years old.
//     },
// };


// console.log(person.greetRegular());
// console.log(person.greetArrow());


// ---------------------------------
// A factory function is a type of function that is used to create and return objects. It's a design pattern that provides an alternative way to create objects compared to  using constructors and the new keyword.

// When you return object from any function then that function is known as a factory function

// Why use factory functon?
// const Huxn = {
//     firstName: "Huxn",
//     lastName: "WebDev",
//     fullName : function () {
//         console.log(`Hello my name is ${this.firstName} ${this.lastName} & I love JavaScript`); 
//     },
// };

// const alex = {
//     firstName: "alex",
//     lastName: "WebDev",
//     fullName : function () {
//         console.log(`Hello my name is ${this.firstName} ${this.lastName} & I love JavaScript`); 
//     },
// };

// If let's suppose thousand peoples databases are prsent then we would have to repeat ourselves thousand times so to avoid repetition we use factory function

// function createPerson(firstName, lastName, pl) {
//     return {
//         firstName: firstName,
//         lastName: lastName,
//         pl: pl,
//         intro : function () {
//             console.log(`Hello my name is ${this.firstName} ${this.lastName} & I love ${this.pl}`);
//         },
//     };
// }

// const john = createPerson("John", "Doe", "Python");
// console.log(john);
// john.intro();

// const Rahul = createPerson("rahul", "Choudhary","Java");
// console.log(Rahul);
// Rahul.intro();


// ---------------------------------
// Challenge
// Create a factory function that generates different types of vehicles. Each vehicle object should have properties like type, brand, model, and year.

// Solution
// function createVehicle(type, brand, model, year) {
//     return {
//         type: type,
//         brand: brand,
//         model: model,
//         year: year,
//         CarIntro: function () {
//             console.log(
//                 `Your ${type} car is ${brand} ${model} and manufactured in the year ${year}.`
//             );
//         },
//     };
// }

// const alto = createVehicle("manual","alto","800", 1990);
// const tesla = createVehicle("automatic","TESLA","CyberTruck","2023");
// console.log(alto);
// alto.CarIntro();
// tesla.CarIntro();

// ---------------------------------

// Constructor function
// Constructor function in javascript are regular functions used with the new keyword to create and initialize objects with shared properties and methods. They act as blueprints for creating multiple instances of objects with the same structure and behaviour.

// function CreatePeople(firstName, lastName, pl) {
//     this.firstName = firstName;
//     this.lastName = lastName;
//     this.pl = pl;
//     this.info = function () {
//         console.log(
//             `Hello My name is ${this.firstName} ${lastName} & i love ${this.pl}`
//         );
//     }
// }

// const john = new CreatePeople("John", "doe", "Golang");
// console.log(john);
// john.info();

// // new Keyword:
// // 1. First it creates an empty object {}
// // 2. Sets "this" to point to that object
// // 3. We can omit the return statement using "new" keyword.

// const huxn = new CreatePeople("Huxn", "WebDev", "JavaScript");
// console.log(huxn);
// huxn.info();




// function Book(title, author, year){
//     this.title = title;
//     this.author = author;
//     this.year = year;

//     this.getInfo = function () {
//         return `${this.title} by ${this.author} (${this.year})`
//     };
// }

// const book1 = new Book("The subtle art of not giving a f*ck","Mark",2015);
// const book2 = new Book("Atomic Habits", "james Clear", 2014);

// console.log(book1);
// console.log(book1.getInfo());
// console.log(book2);
// console.log(book2.getInfo());


// Challenge
// 1. Create a person constructor which has parameters of (name, age, gender)
// 2. Access parameter values to the call object 
// 3. Create a method name (info), which will just print the info.
// 4. Create a few instances 
// 5. Access each property

function Person(name, age, gender) {
    this.name = name;
    this.age = age;
    this.gender = gender;

    this.info = function () {
        console.log(
            `${this.name} is a person whose age is ${this.age} and gender is ${gender}`
        );
    }
}

const person1 = Person("Ramu", 20, "Male");
console.log(person1);
person1.info();