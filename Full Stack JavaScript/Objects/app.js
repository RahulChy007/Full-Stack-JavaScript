// Objects --> Objects which allows us to store data with the key value pair

const person = {
    firstName: "Rahul",
    lastName: "Choudhary",
    age: 20,
    location: ['Planet','Earth'],
    isProgrammer: true,
    10: "ten"
};

console.log(person);
console.log(typeof person); //Object

let arr = [];
console.log(typeof arr); //It's also an Object

// Accessing Items from our Object
// 1. . method
console.log(person.firstName);
console.log(person.lastName);
console.log(person.age);
console.log(person.location);
console.log(person.isProgrammer);

// 2. [] method
// console.log(person[firstName]); //Error: firstName is not defined

console.log(person['firstName']); // Now it will work 
console.log(person['location']);

// console.log(person.10); //We can't do that it will give an error 
// so in this case we have to use the [] method
console.log(person[10]); //Number keys can be without Quotes also
console.log(person["10"]); //If we provide the quotes it is also completely Okay

// assigning value to the Object
const student = {
    Name:"Rahul Choudhary"
};

student.Roll = 20;
student.College = ["Haldia","Institute","of","technology"];

console.log(student);

// delete something from the object
delete student.Roll; //Roll will be deleted from the Object
console.log(student);




// Challenge-12
const car ={
    type:"TATA",
    model:"Tesla CyberTruck",
    color:"Gray"
};
console.log(typeof car);
car.type = "Toyota";
car.newProperty ="Wheels";
console.log(car);




