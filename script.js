const subjects = [
    "Your future",
    "Today",
    "This week",
    "Your next challenge"
];

const verbs = [
    "will bring",
    "holds",
    "reveals",
    "is hiding"
];

const outcomes = [
    "unexpected success",
    "a small obstacle",
    "a pleasant surprise",
    "a lesson worth learning"
];

function getRandomItem(array) {
    return array[Math.floor(Math.random() * array.length)];
}

function generateMessage() {
    const message = `${getRandomItem(subjects)} ${getRandomItem(verbs)} ${getRandomItem(outcomes)}.`;
    document.getElementById("message").textContent = message;
}

document
   .getElementById("generate-btn")
   .addEventListener("click", generateMessage);