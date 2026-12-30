// controllers/messageController.js

// Imports
const { body, validationResult, matchedData} = require("express-validator");
const db = require("../db/queries");
const CustomNotFoundError = require("../errors/CustomNotFoundError");

// Helper Functions
function parseErrors(array) {
    return array.array().reduce((acc, error) => {
        acc[error.path] = error;
        return acc;
    }, {});
}

// Validations
const validateMessage = [
    body("message").trim()
        .notEmpty().withMessage("Message is required.").bail()
        .isLength({ max: 280 }).withMessage(`Message cannot be more than 280 characters.`)
]

const validateDeleteId = [
    body("id").trim()
        .isInt({ min: 1 }).withMessage("Must be an integer of at least 1.")
]

// Controllers
async function newMessageGet (req, res, next) {
    if (!req.user) {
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
                errors: parseErrors(errors),
                message: req.body.message,
            });
        }
        
        const { message } = matchedData(req);
        await db.insertMessage(req.user.id, message);

        res.redirect(`/`);
    }
]

const deleteMessagePost = [
    validateDeleteId,

    async (req, res) => {
        const errors = validationResult(req);
        if (!errors.isEmpty() || !req.user.admin) {
            return res.redirect(`/`);
        }

        const { id } = matchedData(req);
        await db.deleteMessage(id);

        res.redirect(`/`);
    }
]

module.exports = {
    newMessageGet,
    newMessagePost,
    deleteMessagePost,
}