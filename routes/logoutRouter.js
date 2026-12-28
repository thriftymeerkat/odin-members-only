// routes/indexRouter.js
const { Router } = require("express");
const logoutRouter = Router();
const authController = require("../controllers/authController");

logoutRouter.get("/", authController.logoutGet);

module.exports = logoutRouter;