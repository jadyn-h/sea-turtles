const ocean = document.querySelector("#ocean");
const button = document.querySelector("#shake");
const message = document.querySelector("#message");

const messages = [
    "hi thanks for swimming by",
    "look what the catfish dragged in >-<",
    "hi tide!",
    "ooh hi!",
    "seaweed salutations!",
    "greetings guppy!",
    "aloha! <3"

];

button.addEventListener("click", () => {
    ocean.classList.add("shaking");
    setTimeout(() => ocean.classList.remove("shaking"), 600);

    const pick = Math.floor(Math.random() * messages.length);
    message.textContent = messages[pick];
});