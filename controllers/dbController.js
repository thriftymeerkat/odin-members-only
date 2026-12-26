// controllers/dbController.js

// Imports
const links = require("../links/links");
const { body, validationResult, matchedData} = require("express-validator");
const db = require("../db/queries");
const CustomNotFoundError = require("../errors/CustomNotFoundError");

// Controllers
async function getAllMessages(req, res) {
    const messages = await db.getAllMessages();
    res.render("index", {
        title: "Messages",
        links: links,
        messages: messages,
    });
};

module.exports = {
    getAllMessages,
}