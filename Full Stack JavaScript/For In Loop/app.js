// The "for...in" loop in javaScript is used to iterate over the enumerable properties of an object. It is a way to loop through the keys (property names) of an object.

// for (let key in object) {...}


let person = {
    name: "Rahul",
    age: 20,
    gender: "male",
};

for (let key in person) {
    console.log(key, person[key]);
}


let list = ["Zero","one", "two", "three", "four"];

for (let index in list) {
    console.log(`${index} : ${list[index]}`);
}



// Challenge-22
// iterate over object & log the property and the value of that object using for in loop.
const object = {a: 1, b: 2, c: 3};

for (const key in object){
    console.log(`${key} : ${object[key]}`);
}

