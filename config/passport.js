// config/passport.js

// Imports
const passport = require('passport');
const LocalStrategy = require('passport-local');
const db = require("../db/queries");
const bcrypt = require("bcryptjs");

passport.use(
    new LocalStrategy(async (username, password, done) => {
        try { 
            const LOGIN_ERROR_MESSAGE = "Incorrect username or password.";
            const user = await db.getUserForLogin(username);

            if (!user) {
                return done(null, false, { message: `${LOGIN_ERROR_MESSAGE}` });
            }
            const match = await bcrypt.compare(password, user.password);
            if (!match) {
                return done(null, false, { message: `${LOGIN_ERROR_MESSAGE}` });
            }
            return done(null, user);
        } catch(err) {
            return done(err);
        }
    })
);

passport.serializeUser((user, done) => {
    done(null, user.id);
});

passport.deserializeUser(async (id, done) => {
    try {
        const user = await db.getUserForDeserialize(id);

        done(null, user);
    } catch(err) {
        done(err);
    }
});

module.exports = passport;