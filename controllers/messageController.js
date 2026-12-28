// controllers/messageController.js

// Imports
const { body, validationResult, matchedData} = require("express-validator");
const db = require("../db/queries");
const CustomNotFoundError = require("../errors/CustomNotFoundError");

// Validations
const validateMessage = [
    body("message").trim()
        .notEmpty().withMessage("Message is required.").bail()
        .isLength({ max: 280 }).withMessage(`Message cannot be more than 280 characters.`)
]

// Controllers
async function newMessageGet (req, res, next) {
    if (!req.user || !req.user.membership_status) {
        return next(new CustomNotFoundError("Page not found!"));
    }
    res.render("new", {
        title: "New Message",
        errors: [],
    });
}

const newMessagePost = [
    validateMessage,

    async (req, res) => {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).render("new", {
                title: "New Message",
                errors: errors.array(),
            });
        }

        const { message } = matchedData(req);
        await db.insertMessage(req.user.id, message);

        res.redirect(`/`);
    }
]
module.exports = {
    newMessageGet,
    newMessagePost,
}