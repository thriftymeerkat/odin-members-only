// controllers/signupController.js

// Imports
const { isUsernameTaken, isEmailTaken } = require("./validations/customValidations");
const { body, validationResult, matchedData} = require("express-validator");
const db = require("../db/queries");
const bcrypt = require("bcryptjs");

// Helper Functions
function parseErrors(array) {
    return array.array().reduce((acc, error) => {
        acc[error.path] = error;
        return acc;
    }, {});
}

// Validations
const NAME_CHAR_LIMIT = "cannot be more than 64 characters."

const validateSignUp = [
    body("firstName").trim()
        .optional({ values: "falsy" }).isLength({ max: 64 }).withMessage(`First name ${NAME_CHAR_LIMIT}`),
    body("lastName").trim()
        .optional({ values: "falsy" }).isLength({ max: 64 }).withMessage(`Last name ${NAME_CHAR_LIMIT}`),
    body("username").trim()
        .notEmpty().withMessage("Username is required.").bail()
        .isLength({ max: 64 }).withMessage(`username ${NAME_CHAR_LIMIT}`).bail()
        .not().matches(/\s/)
        .withMessage("Username cannot contain any whitespace.").bail()
        .custom(async username => isUsernameTaken(username)).withMessage("Username already taken."),
    body("email").trim()
        .notEmpty().withMessage("Email is required.").bail()
        .isEmail().withMessage("Invalid email address.").bail()
        .custom(async email => isEmailTaken(email)).withMessage("Email address already taken."),
    body("password")
        .notEmpty().withMessage("Password is required.").bail()
        .isStrongPassword({ minLength: 12 }).withMessage("Password must be at least 12 characters long and contain at least 1 lowercase letter, 1 uppercase letter, 1 number, and 1 symbol."),
    body("confirmPassword")
        .custom((confirmPassword, { req }) => confirmPassword === req.body.password).withMessage("Passwords do not match.")
]

// Controllers
function signUpGet(req, res) {
    res.render("signUp", {
        title: "Sign Up",
        errors: [],
    });
};

const signUpPost = [
    validateSignUp,

    async (req, res) => {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            const { firstName, lastName, username, email } = req.body;
            return res.status(400).render("signUp", {
                title: "Sign Up",
                errors: parseErrors(errors),
                firstName,
                lastName,
                username,
                email,
            });
        }
        const { firstName, lastName, username, email, password } = matchedData(req);
        const hashedPassword = await bcrypt.hash(password, 10);

        await db.insertUser(firstName, lastName, username, email, hashedPassword);

        res.redirect(`/`);
    }
]

module.exports = {
    signUpGet,
    signUpPost,
}