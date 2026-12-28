// customValidations.js

const db = require("../../db/queries");

async function isUsernameTaken(username) {
    const result = await db.getUsername(username);
    if (result) {
        throw new Error("Attempting to register with registered username.");
    }
    return true;
}

async function isEmailTaken(email) {
    const result = await db.getEmail(email);
    if (result) {
        throw new Error("Attempting to register with registered email address.");
    }
    return true;
}

module.exports = {
    isUsernameTaken,
    isEmailTaken,
}