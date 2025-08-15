// There are three reserved keywords for declaring variable in javaScript 
// var, let ,const(the value of const once declared we can't change it)
//Challenge-1st
let name="Rahul";
let WhatDoYouWannaBecomeInYourLife = "Programmer";
let gender = "Male";
let instaHandle = "_rahul_chy007";

// let a=20;
// let a=10; //let will give an error when it is redeclared (reassigning can be done a=10)

var a=20;
var a=10; //var can be redecalred and reassigned like this also 
console.log(a); //a is updated to 10

//var has a scope till whole function while let has only the scope of the block

console.log(name,WhatDoYouWannaBecomeInYourLife,gender,instaHandle);

// Primitive Types in JavaScript
  // 1. Number

  let num = 10.01; //Everything we can declare using let no need to care about the types of the datatype it will be automatically taken care of
  //We can store string, boolean, int, pos no.,neg no., and floating number as well
  console.log(typeof num); //reserverd keyword to check the type

  //Basic maths (Operators)
  console.log(2+2);
  console.log(2-2);
  console.log(2*2);
  console.log(2/2);
  console.log(2%2);
  console.log(2**3); // ** is used for calculating power --> (2 to the power 3) = 8
  
let counter=10;
console.log(counter++);
console.log(counter--);
console.log(++counter);
console.log(--counter);

// Challenge-2
let firstFavNum = 45;
let secondFavNum = 7;
console.log(firstFavNum+secondFavNum);
console.log(firstFavNum-secondFavNum);
console.log(firstFavNum*secondFavNum);
console.log(firstFavNum/secondFavNum);
console.log(firstFavNum%secondFavNum);
console.log(firstFavNum**secondFavNum);

//Boolean value declaration
let isTrue = false;
console.log(isTrue);

let number = 50;
console.log(number + undefined); //NaN --> Not a Number
console.log(undefined); //undefined
console.log(undefined+undefined);//NaN


//Falsy Values in javaScript
// --> false
// --> null
// --> undefined
// --> 0
// --> -0
// --> NaN
// --> "" , '' , `` -->(empty quotes)

//The diff b/w undefined and null is that null is set to any variable by the programmer if he don't want to give any value to the variable but undefined is like an error thrown by the compiler if we don't give any any value to a variable

//Challenge-3
let isJsProgrammingLanguage=true;
let isJsHard=false;
let favNum=12;
console.log(isJsProgrammingLanguage);
console.log(isJsHard);
console.log(favNum+undefined); //NaN


//Comparison Operators
// --> Relational Operators
// --> Equality Operators

// --> Relational Operators --> (>, <, >=, <=)
console.log(10>10); //false
console.log(10>=10);//true
console.log(10<=10);//true

// --> Equality Operators --> 
// === strict equality (type + value)
// !== strict non-equality (type + value)
// == loose equality (only value)
// != loose non-equality operator (only value)

console.log(10==='10'); //false because type is not same only value is same
console.log(10===10); //true
console.log(10=='10'); //true
console.log(10!=='10'); //true
console.log(10!==10); //false

//challenge-4
let fav1=45;
let fav2=21;
console.log(fav1>fav2); //true
console.log(fav1<fav2); //false
console.log(fav1>=fav2); //true
console.log(fav1<=fav2); //false
console.log(fav1===fav2); //false
console.log(fav1==fav2); //false
console.log(fav1!==fav2); //true
console.log(fav1!=fav2); //true



