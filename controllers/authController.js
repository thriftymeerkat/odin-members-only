// controllers/authController.js

// Imports
require("dotenv").config();

const { body, validationResult } = require("express-validator");
const passport = require('../config/passport');
const db = require("../db/queries");
const CustomNotFoundError = require("../errors/CustomNotFoundError");

// Validations
const validatelogin = [ 
    body("username").trim()
        .notEmpty().withMessage("Username is required."),
    body("password")
        .notEmpty().withMessage("Password is required.")
]

const validateJoin = [
    body("passcode")
        .notEmpty().withMessage("Passcode is required.").bail()
        .equals(`${process.env.JOIN_PASSCODE}`).withMessage("Passcode is incorrect.")
]

const validateAdmin = [
    body("passcode")
        .notEmpty().withMessage("Passcode is required.").bail()
        .equals(`${process.env.ADMIN_PASSCODE}`).withMessage("Passcode is incorrect.")
]

// Controllers
function loginGet(req, res) {
    const messages = req.session.messages || [];
    delete req.session.messages;

    res.render("login", {
        title: "Log In",
        errors: messages.map((msg) => ({ msg })),
    }); 
}

function handleValidation(req, res, next) {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        const parsedErrors = errors.array().reduce((acc, error) => {
            acc[error.path] = error;
            return acc;
        }, {});

        return res.status(400).render("login", {
            title: "Log In",
            errors: parsedErrors,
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

function logoutPost(req, res, next) {
    req.logout((err) => {
        if (err) {
            return next(err);
        }
    res.redirect("/");
    });
};

function joinGet(req, res, next) { 
    if (!req.user || req.user.membership_status) {
        return next(new CustomNotFoundError("Page not found!"));
    }
    res.cookie("Passcode", process.env.JOIN_PASSCODE);
    res.render("join", {
        title: "Join",
        errors: [],
    })
}

const joinPost = [
    validateJoin,

    async (req, res) => {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            const parsedErrors = errors.array().reduce((acc, error) => {
                acc[error.path] = error;
                return acc;
            }, {});


            return res.status(400).render("join", {
                title: "Join",
                errors: parsedErrors,
            });
        }

        await db.joinUser(req.user.id);

        res.redirect(`/`);
    }
]

function adminGet(req, res, next) {
    if (!req.user || req.user.admin) {
        return next(new CustomNotFoundError("Page not found!"));
    }
    res.render("admin", {
        title: "Become Admin",
        errors: [],
    })
}

const adminPost = [
    validateAdmin,

    async (req, res) => {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).render("admin", {
                title: "Become Admin",
                errors: errors.array(),
            });
        }

        await db.setUserToAdmin(req.user.id);

        res.redirect(`/`);
    }
]

module.exports = {
    loginGet,
    loginPost,
    logoutPost,
    joinGet,
    joinPost,
    adminGet,
    adminPost,
} 