// controllers/dbController.js

// Imports
const db = require("../db/queries");

// Controllers
async function getAllMessages(req, res) {
    const messages = await db.getAllMessages();
    res.render("index", {
        title: "Messages",
        messages: messages,
    });
};

module.exports = {
    getAllMessages,
}