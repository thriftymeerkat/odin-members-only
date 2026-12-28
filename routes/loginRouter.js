// routes/indexRouter.js
const { Router } = require("express");
const loginRouter = Router();
const authController = require("../controllers/authController");

loginRouter.get("/", authController.loginGet);
loginRouter.post("/", authController.loginPost);

module.exports = loginRouter;