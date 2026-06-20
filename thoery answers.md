1. Execution Context
   What is Execution Context in JavaScript?

Execution Context is the environment where JavaScript code is executed.

Global Execution Context

The default execution context created when a JavaScript program starts.

Function Execution Context

Created whenever a function is called.

Creation Phase and Execution Phase

Creation Phase:

Memory is allocated for variables and functions.
Variables are initialized.

Execution Phase:

JavaScript executes the code line by line.
Values are assigned and functions run. 2. Event Loop
What is the JavaScript Event Loop?

The Event Loop is a mechanism that handles asynchronous operations in JavaScript.

Why is JavaScript called Single Threaded?

JavaScript uses a single Call Stack and executes one task at a time.

Relationship between Call Stack, Web APIs, Callback Queue, and Event Loop
Call Stack: Executes functions.
Web APIs: Handle asynchronous tasks like timers.
Callback Queue: Stores completed callbacks.
Event Loop: Moves callbacks from the queue to the stack when the stack is empty. 3. setTimeout() and setInterval()
What is setTimeout()?

setTimeout() executes a function once after a specified delay.

What is setInterval()?

setInterval() executes a function repeatedly after a specified interval.

Difference between setTimeout() and setInterval()
setTimeout() runs once.
setInterval() runs repeatedly.
Program to print "Hello World" after 3 seconds
setTimeout(() => {
console.log("Hello World");
}, 3000);
Digital Clock using setInterval()
setInterval(() => {
console.log(new Date().toLocaleTimeString());
}, 1000); 4. Callback Functions
What is a Callback Function?

A callback function is a function passed as an argument to another function.

Why are callbacks used?

Callbacks are used to execute code after another task is completed.

Example
function greet(callback) {
callback();
}

function sayHello() {
console.log("Hello");
}

greet(sayHello); 5. Promise
What is a Promise?

A Promise is an object that represents the result of an asynchronous operation.

Promise States

Pending

Initial state.

Fulfilled

Operation completed successfully.

Rejected

Operation failed.
Promise Example
const promise = new Promise((resolve) => {
setTimeout(() => {
resolve("Success");
}, 2000);
});

promise
.then(result => console.log(result))
.catch(error => console.log(error)); 6. Async/Await
What is async?

async makes a function return a Promise.

What is await?

await waits for a Promise to complete.

How does async/await improve readability?

It makes asynchronous code look like normal synchronous code and is easier to understand.

Promise Example Converted to Async/Await
const promise = new Promise((resolve) => {
setTimeout(() => {
resolve("Success");
}, 2000);
});

async function getData() {
const result = await promise;
console.log(result);
}

getData();
