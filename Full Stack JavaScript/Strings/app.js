// Strings
let firstName = 'Rahul';
let secondName = "Choudhary";
let midName = `Kumar`;

//1.String Concatenation

//method-1
let fullName = firstName + ' ' + midName + ' ' +secondName;
console.log(fullName); 

//method-2 (concat)
fullName = firstName.concat(midName.concat(secondName));
console.log(fullName); 


// 2.Append
firstName=firstName+" something else"; //FirstName+=" something else" is also same
console.log(firstName);


// 3.Length
console.log(firstName.length); //20


// 4. Cases
console.log(firstName.toLowerCase()); //function
console.log(firstName.toUpperCase()); //function


// 5.Slice
console.log(firstName.slice(0,5)); //Rahul
 //slice(start,end) --> starting point is 0 index based and the ending point is 1 index based {It's Weird}


// 6.Split and Join
console.log(firstName.split()); //['Rahul something else'] --> 1 length array
console.log(firstName.split('')); //['R', 'a', 'h', 'u', 'l', ' ', 's', 'o', 'm', 'e', 't', 'h', 'i', 'n', 'g', ' ', 'e', 'l', 's', 'e'] --> 20 length array
console.log(firstName.split(' ')); //['Rahul', 'something', 'else'] --> 3 length array

console.log(firstName.split().join()); //Rahul something else
console.log(firstName.split(' ').join('')); //Rahulsomethingelse
console.log(firstName.split('').join(' ')); //R a h u l   s o m e t h i n g   e l s e


// 7.Includes
console.log(firstName.includes('T')); //false


// 8.trim
let hello = "      Hello     "
console.log(hello.trim());
//trim removes last and first extra spaces 




//Backticks(``) usecases

// let desc = "this is my random
//         Text
// "

// We can't do this using single quotes or double quotes

let desc = `this is my     random
         Text
`
console.log(desc); //It will get printed as it is with same format and spaces,new line

// The backticks can also be used to append variables or other strings

let name1 = "Rahul";
let name2 = "Choudhary";

let CompleteName = `${name1}        ${name2} something     else`;
console.log(CompleteName);



// Challenge-5

let favActorFirstName = "Shahrukh";
let favActorLastName = "Khan";

let favActorFullName = favActorFirstName.concat(favActorLastName);
console.log(favActorFullName);

let uppercase = favActorFullName.toUpperCase();
console.log(uppercase);

let message = `MY favourite Actor Is ${favActorFullName}. He is the King Khan of Bollywood.`

let fullMessage = `${message} His bestshow is Silicon Valley.`;
console.log(fullMessage);


