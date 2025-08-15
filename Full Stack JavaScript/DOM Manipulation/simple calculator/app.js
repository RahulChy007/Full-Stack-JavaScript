const exp = document.querySelector("#expression-space");
const btn = document.querySelector(".btn");

// Function to handle calculation and printing result
function printResult() {
    const expression = exp.value;
    const myArray = expression.split(" ");
    const num1 = Number(myArray[0]);
    const num2 = Number(myArray[2]);
    const sign = myArray[1];
    const result = maths(sign, num1, num2);
    exp.value = result;
}

// Function to handle button click
function handleClick() {
    printResult();
}

// Function to handle keypress event
function handleKeypress(e) {
    if (e.key === "Enter") {
        printResult();
    }
}

// Attach event listeners
btn.addEventListener("click", handleClick);
exp.addEventListener("keypress", handleKeypress);

// Function to perform mathematical operations
function maths(sign, num1, num2) {
    let result = 0;
    switch (sign) {
        case '+':
            result = num1 + num2;
            break;
        case '-':
            result = num1 - num2;
            break;
        case '*':
            result = num1 * num2;
            break;
        case '/':
            if (num2 !== 0) {
                result = num1 / num2;
            }
            break;
    }
    return result;
}
