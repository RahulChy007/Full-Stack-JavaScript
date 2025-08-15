// If-else conditions
let a=10;
let b=10;

if (a > b) {
    console.log("a is greater than b");
} else if (a < b) {
    console.log("a is less than b");
} else {
    console.log("a is equal to b");
}

// Challenge-6
let password;

if (password == 8) {
    console.log("welcome");
} else if (password <= 8) {
    console.log("Password is too short");
} else if (password >= 8) {
    console.log("Too Long Password");
    console.log("Passaword should be 8 characters");
} else {
    console.log("Please Provide a Password");
}



// Switch Case statement
let x = 0;
let bulb;

switch (x) {
    case 0:
        bulb="off";
        console.log(bulb);
        break;
    case 1:
        bulb="on";
        console.log(bulb);
        break;
    default:
        bulb = "no value found";
        console.log(bulb);        
}


// Challenge-7
let fruit = "Banana";

switch (fruit) {
    case "Banana":
        console.log("Banana is good!");
        break;
    case "Orange":
        console.log("I am a fan of Orange");
        break;
    case "Apple":
        console.log("How can you like Apples?");
        break;
    default:
        console.log("I have never heard of that fruit");            
}



// Loop-control statement

// for loop
for (let i = 1; i <= 5; i++) {
    console.log("Hello World",i);    
}

// nested loops
for (let i=1; i<=5; i++){
    console.log("----Outer Loop----",i);
    for (let j=1; j<=i; j++){
        console.log("----Inner Loop----",j);
    }
}


// Challenge-7
let name = "Rahul";

for (let i=1; i<=10; i++) {
    console.log(name,i);
}


// While loop

// Challenge-8
let i = 10;

while (i <= 100) {
    console.log("rahul using while loop",i);
    i++;
}


// do-while loop

// Challenge-9
let j = 20;

do {
    console.log("Rahul using do-while loop",j);
    j++
} while (j<=400);



// Logical Operators

// 1. Logical AND (&&)
//  -- TRUE if both the operands/boolean values are true, else evaluates to FALSE
const p = true,
  q = false;
const r = 4;

console.log(p && q); // true
console.log(p && q); // false

console.log(r > 2 && r < 2); // false

// -----------------------------------
// 2. Logical OR (||)
// -- TRUE if either of the operands/boolean values is true. evaluates to false if both are FALSE

console.log(p || q); // true
console.log(q || q); // false
console.log(r > 2 || r < 2); // true

// -----------------------------------
// 3. Logical NOT (!)
// TRUE if the operand is false and vice-versa.
console.log(!p); // false
console.log(!q); // true


// -----------------------------------

let password1 = "huxn-webdev";

if (password1.length >= 8 && password1.includes("web")) {
  console.log("VALID PASSWORD");
} else {
  console.log("Invalid password");
}




