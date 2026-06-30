let score = 10;   // 'let' — this value can change later
score = 15;       // totally fine, we changed it

const pi = 3.14;  // 'const' — this value should NOT change
// pi = 3.15;     // this would throw an error


let data = "Hello";
console.log(typeof data); // "string"

data = 42;
console.log(typeof data); // "number"

let age = 25;           // Number  — whole numbers and decimals
let name = "Astrid";    // String  — text in quotes
let isStudent = true;   // Boolean — only true or false
let emptyValue = null;  // null    — you intentionally set this to "nothing"
let notDefined;         // undefined — you declared it but gave it no value

let text = "Welcome to Stockholm!";
console.log(text.length);          // 21 — how many characters
console.log(text.toUpperCase());   // "WELCOME TO STOCKHOLM!"
console.log(text.includes("to"));  // true — does it contain this?
console.log(text.slice(0, 7));     // "Welcome" — cut out a piece

let city = "Stockholm";
let greeting = "Hello, " + name + "! Welcome to " + city + ".";
console.log(greeting);


const greeting1 = `Hello ${name}!
Welcome to ${city}.`;

console.log(greeting1);
// Hello Astrid!
// Welcome to Gothenburg.

let userAge = 20;
let status = (userAge >= 18) ? "Adult" : "Minor";
console.log(status); // "Adult"

let hour = 14;

if (hour < 12) {
    console.log("Good morning");
} else if (hour < 18) {
    console.log("Good afternoon");
} else {
    console.log("Good evening");
}

let day = "Monday";

switch (day) {
    case "Monday":
        console.log("Start of the week!");
        break;
    case "Friday":
        console.log("Weekend is near!");
        break;
    default:
        console.log("Just another day.");
}

for (let i = 1; i <= 3; i++) {
    console.log("Count: " + i);
}
// Count: 1
// Count: 2
// Count: 3

const colors = ["Red", "Green", "Blue"];

for (const color of colors) {
    console.log(color);
}
// Red
// Green
// Blue

const personObj = { name: "Astrid", age: 25 };

for (const key in personObj) {
    console.log(key + ": " + personObj[key]);
}
// name: Astrid
// age: 25

console.log(greetUser("Astrid")); // called BEFORE the function is defined
// → "Hello, Astrid!" ← and it still works!

function greetUser(userName) {
    return "Hello, " + userName + "!";
}

const addNumbers = function(a, b) {
    return a + b;
};

console.log(addNumbers(5, 10)); // 15

//Arrow functions are shorter and easier to write
const double = (number) => number * 2;
console.log(double(10)); // 20

const introduce = (name, age) => {
    return name + " is " + age + " years old.";
};

// Default Parameters — giving a parameter a fallback value:
function welcome(userName = "Guest") {
    console.log("Welcome, " + userName + "!");
}

welcome("Lukas"); // "Welcome, Lukas!"
welcome();        // "Welcome, Guest!"

//Rest Parameters

function sumAll(...numbers) {
    return numbers.reduce((total, n) => total + n, 0);
}

console.log(sumAll(1, 2, 3.5, 4, 5.6)); // 16.1     0+1=1 1+2=3 3+3=6


// Callback Functions
function processInput(userName, callback) {
    console.log("Processing...");
    callback(userName);
}

processInput("Astrid", (n) => console.log("Hello " + n));
processInput("Astrid", (n) => console.log(n.toUpperCase()));

let fruits = ["Apple", "Banana"];

fruits.push("Orange"); // add to the end
fruits.pop();          // remove from the end
fruits.splice(1, 1);   // remove 1 item starting at index 1

console.log(fruits);   // ["Apple"]
fruits.forEach(fruit => console.log("Fruit: " + fruit));

//functional array methods
const numbers = [10, 20, 30, 40];

const doubled = numbers.map(n => n * 2);
// [20, 40, 60, 80]

const large = numbers.filter(n => n > 25);
// [30, 40]

const sum = numbers.reduce((total, n) => total + n, 0);
// 100

const found = numbers.find(n => n > 25);
// 30

const index = numbers.findIndex(n => n > 25);
// 2
console.log(index);

const car = {
    brand: "Volvo",
    model: "XC60",
    year: 2022
};
console.log(car.brand);    // "Volvo" — dot notation
console.log(car["model"]); // "XC60"  — bracket notation

car.year = 2023;      // change an existing property
car.color = "Silver"; // add a new property
delete car.model;     // remove a property

const jsonString = JSON.stringify(car);
// '{"brand":"Volvo","year":2023,"color":"Silver"}'

const backToObject = JSON.parse(jsonString);
console.log(backToObject.color); // "Silver"

//Error Handling
try {
    let x = y + 10; // y doesn't exist — this throws an error
} catch (error) {
    console.log("Error caught: " + error.message);
} finally {
    console.log("This always runs.");
}
//throw
function validateUser(name, age) {
    if (!name) {
        throw new Error("Name is required!");
    }
    if (age < 0) {
        throw new Error("Age cannot be negative!");
    }
    return `User ${name} is valid.`;
}

// Case 1: empty name
try {
    console.log(validateUser("", 25));
} catch (error) {
    console.log("Failed: " + error.message); // "Name is required!"
}

// Case 2: negative age
try {
    console.log(validateUser("Johan", -5));
} catch (error) {
    console.log("Failed: " + error.message); // "Age cannot be negative!"
}

// Case 3: valid input
try {
    console.log(validateUser("Astrid", 28)); // "User Astrid is valid."
} catch (error) {
    console.log("Failed: " + error.message);
}

// Dates
// Current date and time
const now = new Date();
console.log("Now:", now);

// A specific date: new Date(year, month, day)
// Remember: month is 0-indexed! 4 = May
const birthday = new Date(1995, 4, 15); // May 15, 1995
console.log("Year:", birthday.getFullYear()); // 1995
console.log("Month:", birthday.getMonth());   // 4  (= May)
console.log("Day:", birthday.getDate());      // 15

const now1 = new Date();

// Simple default format
console.log(now1.toLocaleString());
// e.g., "6/17/2026, 10:30:00 AM"

// Custom format — pass a locale and options
const options = {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
};
console.log(now1.toLocaleString("en-US", options));
// "Tuesday, June 17, 2026"

console.log(now1.toLocaleString("sv-SE", options));
// "tisdag 17 juni 2026"
