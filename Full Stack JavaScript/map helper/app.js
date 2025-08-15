// The map() method creates a new array populated with the results of calling a provided function on every element in the calling array.
// It will not modify the existing array instead it creates another array


let numbers = [1,2,3,4,5];

let double = numbers.map(num => num * 2);

console.log(double); // [2, 4, 6, 8, 10]
console.log(numbers); // [1, 2, 3, 4, 5]


let peoples = [
    {firstName: "Macom", lastName: "Reynolds"},
    {firstName: "Kaylee", lastName: "Frye"},
    {firstName: "Jayne", lastName: "Cabb"},
];


const results = peoples.map((person) => {
    return [person.firstName, person.lastName];
});

console.log(results); //Convert each elements of the peoples from object to array