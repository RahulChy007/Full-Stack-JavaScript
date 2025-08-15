const emojies = [
    "😍","🫣","😂","😊","😥","🔥","🤣","😁","🥰","😍","🤩","😶","😐","🤨","🫡","😪","🫠"
];

const emoji = document.querySelector(".emoji");

emoji.addEventListener("mouseover",(e)=>{
    emoji.textContent = emojies[(Math.floor(Math.random()*emojies.length))];
})



