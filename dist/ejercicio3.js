"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class UserNotFoundError extends Error {
    constructor(user) {
        super(`User "${user}" not found`);
        this.name = "UserNotFoundError";
    }
}
class IncorrectPasswordError extends Error {
    constructor() {
        super("Incorrect Password");
        this.name = "IncorrectPasswordError";
    }
}
const users = [
    { username: "Paula", password: "pass123" },
    { username: "Kevin", password: "pass456" },
];
console.log("Registered users:", users.map(user => user.username).join(", "));
function login(username, password) {
    const user = users.find(user => user.username === username);
    if (!user) {
        throw new UserNotFoundError(username);
    }
    if (user.password !== password) {
        throw new IncorrectPasswordError();
    }
    return `Login successful: ${username}`;
}
try {
    console.log(login("Paula", "pass123")); //CORRECT
}
catch (e) {
    if (e instanceof Error) {
        console.error("Error:", e.message);
    }
}
try {
    console.log(login("Kevin", "other456")); //PASSWORD INCORRECT
}
catch (e) {
    if (e instanceof Error) {
        console.error("Error:", e.message);
    }
}
try {
    console.log(login("Maikol", "x123")); //DOESN'T EXIST
}
catch (e) {
    if (e instanceof Error) {
        console.error("Error:", e.message);
    }
}
