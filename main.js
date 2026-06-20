
// PART A
// ==

// setTimeout Example
setTimeout(() => {
    console.log("Hello World");
}, 3000);

// Digital Clock using setInterval
function updateClock() {
    const now = new Date();
    document.getElementById("clock").textContent =
        now.toLocaleTimeString();
}

setInterval(updateClock, 1000);

// Callback Function
function greet(callback) {
    callback();
}

function sayHello() {
    console.log("Hello from callback");
}

greet(sayHello);

// Promise Example
const myPromise = new Promise((resolve, reject) => {
    setTimeout(() => {
        resolve("Promise Resolved");
    }, 2000);
});

myPromise
.then(result => console.log(result))
.catch(error => console.log(error));

// Async Await Example
async function getData() {
    try {
        const result = await myPromise;
        console.log("Async/Await:", result);
    } catch(error) {
        console.log(error);
    }
}

getData();


// ====
// PART-B
// ====

// getElementById
const title = document.getElementById("title");

// querySelector
const text = document.querySelector(".text");

// querySelectorAll
const buttons = document.querySelectorAll("button");

console.log(title);
console.log(text);
console.log(buttons);

// Change Text Content
document.getElementById("changeBtn").addEventListener("click", () => {
    text.textContent = "Text Changed!";
});

// Change HTML Content
title.innerHTML = "<span style='color:blue'>Module 9 Assignment</span>";

// Change CSS Style
title.style.color = "red";

// Create and Append Element
document.getElementById("addBtn").addEventListener("click", () => {

    const newElement = document.createElement("p");

    newElement.textContent = "New Element Added";

    document.getElementById("container").appendChild(newElement);
});

// Remove Element
document.getElementById("removeBtn").addEventListener("click", () => {

    const paragraph = document.querySelector(".text");

    if(paragraph){
        paragraph.remove();
    }
});

// Input Event
document.getElementById("nameInput").addEventListener("input", (event) => {

    document.getElementById("output").textContent =
        event.target.value;
});

// Submit Event
document.getElementById("myForm").addEventListener("submit", (event) => {

    event.preventDefault();

    console.log("Form Submitted");
});