// Type Conversion
let money = "50"; 
console.log(typeof money); //string

//convering string to number
money = parseInt(money);
//Shortcut for above line (money = parseInt(money);) : 
money = +money;
//3rd way
money = Number(money);

console.log(typeof money); //number
 


//converting  number to string
let amount = 50;
console.log(typeof amount);

//1st way
amount = amount.toString();
//2nd way
amount = String(amount);

console.log(typeof amount);



// Convert String To Decimal
let num = "50.245";
console.log(num);
console.log(typeof num);

num = parseFloat(num);

console.log(num);
console.log(typeof num);

//Convert Decimal to Int

// 1st way
num = parseInt(num);
// 2nd way
num = Number.parseInt(num);

console.log(num);