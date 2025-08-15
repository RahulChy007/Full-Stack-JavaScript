// If we want to parse a data from a JSON format to the object format: JSON.parse()
// If we want to stringify means converting from object to JSON we use : JSON.stringify()

const person = {
    name: "John Doe",
    age: 28,
    email: "js@gmail.com",
    isSubscribed: true,
    hobbies: ["Reading", "Running", "Cooking"],
    Address: {
        city: "New York",
        idk: true
    }
}

const jsonString = JSON.stringify(person); //Converted object to json format
console.log(jsonString);

const ParsedObj = JSON.parse(jsonString);
console.log(ParsedObj);





