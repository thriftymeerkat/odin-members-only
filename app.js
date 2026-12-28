// app.js

// Imports
require("dotenv").config();

const express = require("express");
const app = express();
const path = require("node:path");
const CustomNotFoundError = require("./errors/CustomNotFoundError");
const links = require("./links/links");
const session = require("express-session");
const passport = require('./config/passport');

// Routers
const indexRouter = require("./routes/indexRouter");
const signUpRouter = require("./routes/signupRouter");
const loginRouter = require("./routes/loginRouter");
const logoutRouter = require("./routes/logoutRouter");
const joinRouter = require("./routes/joinRouter");
const messageRouter = require("./routes/messageRouter");
const adminRouter = require("./routes/adminRouter");

// Defining public assets directory and serving static files
const assetsPath = path.join(__dirname, "public");
app.use(express.static(assetsPath));

// Passport config and parsing form data to be available in req.body
app.use(session({ secret: process.env.SESSION_SECRET, resave: false, saveUninitialized: false }));
app.use(passport.session());
app.use(express.urlencoded({ extended: false }));

// Configuring EJS views and template engine
app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");

// Configuring locals
app.use((req, res, next) => {
    res.locals.links = links;
    res.locals.currentPath = req.path;
    res.locals.currentUser = req.user;
    next();
});

// Connecting routers to paths
app.use("/", indexRouter);
app.use("/sign-up", signUpRouter);
app.use("/login", loginRouter);
app.use("/logout", logoutRouter);
app.use("/join", joinRouter);
app.use("/message", messageRouter);
app.use("/admin", adminRouter);

// Handling requests for pages that don't exist
app.use((req, res, next) => {
    next(new CustomNotFoundError("Page not found!"));
});

// Error-handling middleware goes last
app.use((err, req, res, next) => {
    console.error(err);
    res.status(err.statusCode || 500).render("404", {
        title: "404!",
        message: err.message,
    });
});

// Railway configuration
const PORT = process.env.PORT || 3000;

app.listen(PORT, "0.0.0.0", (error) => {
    // This is important!
    // Without this, any startup errors will silently fail
    // instead of giving you a helpful error messsage.
    if (error) {
        throw error;
    }
    console.log(`Express app - listening on port ${PORT}`);
})