// For more Details refer to: https://www.javascripttutorial.net/javascript-callback/

// function filter(numbers){
//     let results = [];

//     for(let number of numbers){
//         if (number%2 !== 0){
//             results.push(number);
//         }
//     }
//     return results;
// }
// let nums = [2,3,5,7,38,90,34,32];
// console.log(filter(nums));

// 

function download(url, callback) {
    setTimeout(() => {
        // script to download the picture here
        console.log(`Downloading ${url} ...`);
        
        // process the picture once it is completed
        callback(url);
    }, 5000);
}

function process(picture) {
    console.log(`Processing ${picture}`);
}

let url = 'https://wwww.javascripttutorial.net/pic.jpg';
download(url, process);