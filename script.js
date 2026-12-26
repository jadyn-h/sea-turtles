const globe = document.querySelector("#front-scene");
const button = document.querySelector("#shake");
const message = document.querySelector("#message");

const messages = [
    "hi thanks for swimming by",
    "look what the catfish dragged in >-<",
    "hi tide!",

]

button.addEventListener("click", () => {
    globe.classList.add("shaking");
    setTimeout(() => globe.classList.remove("shaking"), 600);

const pick = Math.floor(Math.random() * message.length);
message.textContent = messages[pick]
});