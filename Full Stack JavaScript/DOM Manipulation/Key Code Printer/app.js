const mainContainer = document.querySelector(".main-container");
const buttonContainer = document.querySelector(".button-container");
const btn = document.querySelector(".btn");


window.addEventListener("keyup", (e) => {
    create(e);
});

function create(key) {
    buttonContainer.innerHTML =
        `<div class="keys">
            <div class="key-container">
                <small>event.key</small>
                <div class="key">${key.key===" "? "Space" : key.key}</div>
            </div>
            <div class="key-container">
                <small>event.KeyCode</small>
                <div class="key">${key.keyCode}</div>
            </div>
            <div class="key-container">
                <small>event.code</small>
                <div class="key">${key.code}</div>
            </div>
        </div>`
}
