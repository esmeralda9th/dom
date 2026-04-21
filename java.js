const message = document.querySelector("#paragraph");
const box = document.querySelector("#box");
const typingBox = document.querySelector("#typingBox");
const liveText = document.querySelector("#liveText");

function changeText() {
    message.textContent = "You clicked the button!";
    message.style.color = "green";
}

function showAlert() {
    alert("Hello!");
}

function changeColor() {
    box.style.backgroundColor = "cyan";
}

typingBox.addEventListener("input", function () {
    liveText.textContent = typingBox.value;
});