// Scope in javascript refers to the current context of code, which determines the accesibility of variables to javaScript.

// There are two types of scopes in JavaScript.

// Global Scope variables are those declared outside of a block.

// Local Scope variables are those declared inside of a block.



let textMessage = "Hi"; //Global variable --> can be accessed anywhere
console.log(textMessage); 

function showMessage() {
    let textMessage = "Hello"; // Local variable --> can be accsessed only inside the block
    console.log(textMessage);
}

showMessage(); // Hello

console.log(textMessage); // Hi



