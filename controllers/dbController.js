// controllers/dbController.js

// Imports
const db = require("../db/queries");

// Helper Functions
function convertDate(timestamp) {
    const d = new Date(timestamp);
    const date = d.toLocaleDateString("en-gb", { dateStyle: 'medium' });
    const time = d.toLocaleTimeString("en-gb", {
        hour: '2-digit',
        minute: '2-digit',
        hour12: false,
    });
    return `${date} ${time}`;
}

// Controllers
async function getAllMessages(req, res) {
    const messages = await db.getAllMessages();
    messages.forEach(message => {
        message.created_at = convertDate(message.created_at);
    })
    console.log(messages);
    res.render("index", {
        title: "Messages",
        messages: messages,
    });
};

module.exports = {
    getAllMessages,
}