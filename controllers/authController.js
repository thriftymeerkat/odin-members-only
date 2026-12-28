// controllers/authController.js

// Imports
const { body, validationResult } = require("express-validator");
const passport = require('../config/passport');

const validatelogin = [ 
    body("username").trim()
        .notEmpty().withMessage("Username is required."),
    body("password")
        .notEmpty().withMessage("Password is required.")
]

async function loginGet(req, res) {
    const messages = req.session.messages || [];
    delete req.session.messages;

    res.render("login", {
        title: "Login",
        errors: messages.map((msg) => ({ msg })),
    }); 
}

function handleValidation(req, res, next) {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).render("login", {
            title: "Login",
            errors: errors.array(),
        });
    }
    next();
}

const loginPost = [
    validatelogin,
    handleValidation,
    passport.authenticate("local", {
        successRedirect: "/",
        failureRedirect: "/login",
        failureMessage: true,
    }),
];

async function logoutPost(req, res, next) {
    req.logout((err) => {
        if (err) {
            return next(err);
        }
    res.redirect("/");
    });
};

module.exports = {
    loginGet,
    loginPost,
    logoutPost,
}