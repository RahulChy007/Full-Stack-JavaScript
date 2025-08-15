// // Destructuring allows us to "unpack" values from data-structures (Arrays, objects) into separate distinct variables.

// const foo = ["one", "two", "three"];
// const one = foo[0];
// const two = foo[1];
// const three = foo[2];

// // It can be a way to extract data from the array but it would be difficult if array size is big so to tackle that we use destructuring


// // Syntax for destructuring 

// const food = ["Pizza", "Burger", "Chowmein"];

// const [first, second, third] = food; //Creating three variables naming first second and third and assigning respective array elements to it

// console.log(first);
// console.log(second);
// console.log(third);

// const actor = ["Shahrukh", "Salman", "Amir"];

// const [fav] = actor;
// console.log(fav); //It will take the first element from the array and assign it to the fav variable

// const [fav2] = actor[2]; //output --> A (the first letter of the 2nd indexed element of array as it destructured the string "Amir" and the first indexed cahracter is A) 
// console.log(fav2);


// // What if our array has less elements than the no. of variables we are using for destructuring
// const lang = ['C++', 'Go'];

// const [firstlang, secondlang, thirdlang, fourthlang] = lang;

// console.log(firstlang); // C++
// console.log(secondlang); // Go
// console.log(thirdlang); // undefined
// console.log(fourthlang); // undefined



// let a, b;
// [a = 5, b = 8] = [1]; //Default value for a = 5 but if we specify the value inside the box, a will take that first value
// console.log(a); //1

// [a = 5, b = 8] = [];
// console.log(a);//5 //If we didn't specify anything we will be having a value by default which was provided 
// console.log(b);//8

// [a = 5, b = 8] = [2, 6];
// console.log(a, b); // a-->2 & b-->6

// [a = 5, b = 8] = [2, 6, 8];
// console.log(a, b); // a-->2 & b-->6



// // Destructuring with functions
// function f() {
//     return [1, 2];
// }
// let [a1, b1] = f();
// console.log(a1); // 1
// console.log(b1); // 2



// // How to Ignore any specific value returned by the function 
// function f1() {
//     return [1, 2, 3];
// }
// const [x, , y] = f1(); // ignoring 2nd element
// console.log([x, , y]);
// // [1, empty, 3] //but the length is still 3



// // Assigning the rest of an array elements to a variable
// const [p, ...q] = ["One", "Two", "Three", "Four", true, 12, [15, 14]];
// console.log(p); //One
// console.log(q); //  ['Two', 'Three', 'Four', true, 12, [15,14]]



// // Challenge-18
// const colors = ["red", "green", "blue", "yellow", "orange"];
// // Your task is to use array destructuring to extract the first three colors from the colors array and assign them to separate variables named color1, color2, and color3.
// // After extracting the colors, log each variable's value to the console.

// // Solution
// const [color1, color2, color3] = colors;
// console.log(color1);
// console.log(color2);
// console.log(color3);




// // Object Destructuring
// // In object destructuring order doesn't matter but the name does matter while in array destructuring name does not matter while the order does.

// const student = { name: "HuXn", position: "First", rollNo: 27 };

// const { name, position, rollNo } = student; // In object destructuring use curly braces {} not [] 
// console.log(name);
// console.log(position);
// console.log(rollNo);



// // Challenge-19
// const person = {
//     name1: "John Doe",
//     age: 30,
//     gender: "male",
//     country: "USA",
// };
// // Your task is to use object destructuring to extract the name, age, and country properties from the person object.
// // After extracting the properties, log each variable's value to the console.

// // Solution
// const { name1, country, age } = person; // Order doesn't matter country is written behind age but it will still take the value USA but we can't change the name of the key
// console.log(name1, age, country);



// // But what if we want to change the name of the key in object destructuring
// const { name1: myName, country: notMyCountry } = person;
// console.log(myName, notMyCountry); // John Doe USA



// // Object destructuring and rest operator
// let { a: l, b: m, ...rest } = { a: 100, b: 200, c: 300, d: 400, e: 500 };
// console.log(l); //100
// console.log(m); //200
// console.log(rest); //{c: 300, d: 400, e: 500}



// // Challenge-20
// const person3 = {
//     name: "John Doe",
//     age: 30,
//     gender: "male",
//     country: "USA",
// };
// // Your task is to use object destructuring to extract the name, age, and country properties from the person object and assign them to separate variables named personName, personAge, and personCountry.

// // After extracting the properties, log each variable's value to the console.

// // Solution
// const {name:personName, age:personAge, country:personCountry} = person3;
// console.log(personName,personAge,personCountry);





// // Destructuring using function
// const person4 = {
//     name: "Rahul",
//     age: 20,
//     country: "India"
// };
// function printPersonInfo (person5) { //Providing an object as a parameter
//     // console.log(`Name: ${person5.name}`);
//     // console.log(`Age: ${person5.age}`);
//     // console.log(`Country: ${person5.country}`);
//     // we can do it like this way but we are some sort of repeating our code

//     console.log({name:meName, age:meAge, country:meCountry}= person5); // using destructuring
// }

// printPersonInfo(person4); //Calling function with an object as an argument


// // Destructuring using functions another method
// let options = {
//     title: "My Menu",
//     items: ["Food", "Study"],
// };

// // destructuring inside function parameter
// function showMenu({
//     title = "Untitled", // Assigning a default value to title
//     width: w = 100, // renaming the property names giving it a value
//     height: h= 200,
//     items:[item1, item2], // Destructuring array
// }) {
//     console.log(`${title}, ${w}, ${h}`);
//     console.log(item1);
//     console.log(item2);
// }

// showMenu(options);




// // Nested Destructuring
// const songs = [
//     {name: "Lucky you", singer: "Joyner", duration: 4.34},
//     {name: "Just Like you", singer: "NF", duration: 3.23},
//     {name: "Humble singer", singer: "Kendrich Lamar", duration: 2.33},
//     {name: "Old town Road", singer: "Lil Nas x", duration: 1.43},
//     {name: "Cold Shoulder", singer: "Central Cee", duration: 5.23},
// ];

// const [ , , , {name: n, singer: s, duration: d}] = songs; // first we are destructuring array and then object inside that array. ignoring three objects from top and providing another name for keys of the 4th object of array named 'songs'
// console.log(n);
// console.log(s);
// console.log(d);


// Destructuring mixture
const data = {
    user: {
        id: 123,
        name: "John Doe",
        age: 30,
        email: "John.doe@example.com",
        address: {
            city: "NewYork",
            country: "USA",
        },
        hobbies: ['Reading', 'Painting', 'cooking'],
        scores: {
            math : 95,
            science: 88,
            history: 75,
        },
    },
    products: [
        {id: 1, name: "Laptop", price: 1000},
        {id: 2, name: "Phone", price: 800},
        {id: 3, name: "Tablet", price: 500},
    ],
    settings: {
        darkMode: true,
        notifications: {
            email: true,
            sms: false,
            push: true,
        },
        language: "English",
    },
};


// Destructure
const {
    user : {
        id, name, age , email, address: {city, country},
        hobbies : [Hobby1, Hobby2, Hobby3],
        scores,
    },
    products : [product1, product2, product3],
    settings: {
        darkMode, notifications : {email: emailNotifications, sms: smsNotifications, push: pushNotifications},
        language,
    },} = data;


// Log

console.log(`Name: ${name}`);
console.log(`Hobby2: ${Hobby2}`);
console.log(`Email: ${email}`);
console.log(`Country : ${country}`);
console.log(`History Score : ${scores.history}`);
console.log(scores); //{math: 95, science: 88, history: 75}
console.log(`Product1 name: ${product1.name}`); //Laptop
console.log(`Product3 Price: $${product3.price}`); //$500
console.log(`Darkmode: ${darkMode}`);
console.log(`Email notification: ${emailNotifications}`);
console.log(`SMS notifications: ${smsNotifications}`);
console.log(`Language : ${language}`);






