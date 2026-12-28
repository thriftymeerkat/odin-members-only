// routes/indexRouter.js
const { Router } = require("express");
const logoutRouter = Router();
const authController = require("../controllers/authController");

logoutRouter.post("/", authController.logoutPost);

module.exports = logoutRouter;