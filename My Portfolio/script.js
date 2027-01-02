console.log("Hello, World!");
console.log("Welcome to my portfolio website!");
console.log("I am learning JavaSript");
console.log("My goal is to become a fullstack developer");



let name = "Kiran";
let age = 22;
let universityName = "UTAS";
let isStudent = true;
let job = null;

console.log(name);
console.log(age);
console.log(universityName);
console.log(isStudent);
console.log(job);

let num1 = 20;
let num2 = 10;

console.log(num1 + num2);
console.log(num1 - num2);
console.log(num1 * num2);
console.log(num1 / num2);

let score = 10;

score += 5;
console.log(score);

score -= 3;
console.log(score);

score *= 2;
console.log(score);


let Age = 20;

console.log(Age >= 20);
console.log(Age === "20");

let AGE = 22;
let hasID = true;
let hasTicket = false;

console.log(AGE >= 18 && hasID);
console.log(hasTicket || hasID);
console.log(!hasTicket);

let Score = 65;

if (Score >= 80) {
    console.log("Grade: A");
} else if (Score >= 70) {
    console.log("Grade: B");
} else if (Score >= 50) {
    console.log("Grade: C");
} else {
    console.log("Grade: Fail");
}

let username = "admin";
let password = "12345";

if (username === "admin" && password === "12345") {
    console.log("Login successful");
} else if (username !== "admin" && password === "12345") {
    console.log("Invalid username");
} else if (username === "admin" && password !== "12345") {
    console.log("Invalid password");
} else {
    console.log("Invalid username and password");
}