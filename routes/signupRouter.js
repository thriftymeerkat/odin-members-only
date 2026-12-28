// routes/signUpRouter.js
const { Router } = require("express");
const signUpRouter = Router();
const signupController = require("../controllers/signupController");

signUpRouter.get("/", signupController.signUpGet);
signUpRouter.post("/", signupController.signUpPost)

module.exports = signUpRouter;