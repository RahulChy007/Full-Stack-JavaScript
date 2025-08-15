// The ternary operator in JavaScript is a concise way of writing conditional expressions. It is the only javascript Operator that takes three operands: a condition followed by a question mark (?), an expression to execute if the condition is true, followed by a colon (:), and an expression to execute if the condition is false.

// Condition ? exprIfTrue : exprIfFalse;


let password = 8;

function passwordChecker(ps) {
    // if(ps === 8){
    //     return `Strong Password`;
    // } else {
    //     return `password should be 8 characters.`
    // }

    // Another way of writing this if-else statement in a shorter way is ternary operator : 
    return (ps === 8) ? `Strong Password` : `password should be 8 characters.`;
}

let check = passwordChecker(password);
console.log(check);



const age = 5;
const isAdult = age >= 18 ? "Adult" : "not an Adult";
console.log(isAdult);


// Challenge-21
// If the person have money "they can buy products"
// If the person don't have money "They should bring some money"

// solution
const money = 0;
const buyCapacity = money > 0 ? "you can buy products" : "You should bring some money";
console.log(buyCapacity); 