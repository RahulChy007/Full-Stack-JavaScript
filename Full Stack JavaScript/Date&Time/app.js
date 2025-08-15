// Date and Time in JS

const currentDate = new Date();
console.log(currentDate);  // Sun Mar 10 2024 19:19:54 GMT+0530 (India Standard Time)


// year, month, day, hours, minutes, seconds, milliseconds
const date = new Date(2024, 3, 25, 12, 31, 20, 12);
console.log(date); // Thu Apr 25 2024 12:31:20 GMT+0530 (India Standard Time)

const year = currentDate.getFullYear();
const month = currentDate.getMonth();
const day = currentDate.getDay();
const hours = currentDate.getHours();
const minutes = currentDate.getMinutes();
const seconds = currentDate.getSeconds();
const milliseconds = currentDate.getMilliseconds();
const TodayDate = currentDate.getDate();

console.log(`Year: ${year}`); //2024
console.log(`Month: ${month}`); //2-->march // 0-index based
console.log(`Day:${day}`); //0-->sunday // 0-index based
console.log(`Hours: ${hours}`);
console.log(`Minutes: ${minutes}`);
console.log(`Seconds: ${seconds}`);
console.log(`Milliseconds: ${milliseconds}`);
console.log(`Today's Date: ${TodayDate}`);


// Different kind of formats for date
console.log(currentDate.toDateString()); // Sun Mar 10 2024
console.log(currentDate.toLocaleDateString()); // 3/10/2024
console.log(currentDate.toISOString()); // 2024-03-10T13:40:58.922Z
console.log(currentDate.toLocaleTimeString()); // 7:12:05 PM
console.log(currentDate.toLocaleString()); // 3/10/2024, 7:13:16 PM

// Increment Date
date.setDate(currentDate.getDate() + 1); //next day
console.log(date); //Thu Apr 11 2024 12:31:20 GMT+0530 (India Standard Time)
// Everything which was given as an argument in date variable remains as it is only the date which is in the currentDate variable will gets updated by 1 and will be set to the date variable
// so the new date in the date variable will be (date in the currentDate variable + 1)




// SetInterval function is used to repeatedly execute a function or a block of code at a specific interval of time.
// setInterval(() => console.log(`This function will be executed every 2 second.`),2000);

// setTimeout function is used to execute a function or a block of code after a specified delay.
setTimeout(function (){
    console.log(`This function will be executed after 3 seconds`);
}, 3000);

// Stop the interval after 10 sec (clearInterval)
const intervalId = setInterval(function () {
    console.log(`This function is being executed at the specific Interval`);
},1000)

console.log(intervalId);

setTimeout(function () {
    clearInterval(intervalId);
    console.log("Interval stopped");
}, 10000)