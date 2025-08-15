const container = document.querySelector(".container");
const box = document.querySelectorAll(".box");
const body = document.body;

box.forEach((box) => {
    box.addEventListener("click", () => {
        color = box.innerText;
        console.log(color);
        bgChanger(color);
    })
});

function bgChanger(color) {
    // body.classList="";
    switch (color) {
        case "red":
            container.classList.add('red');
            break;
        case "blue":
            container.classList.add('blue');
            break;
        case "green":
            container.classList.add("green");
            break;
        case "yellow":
            container.classList.add("yellow");
            break;
        case "orange":
            container.classList.add("orange");
            break;
        case "violet":
            container.classList.add("violet");
            break;
    }
}


