// routes/signUpRouter.js
const { Router } = require("express");
const signUpRouter = Router();
const dbController = require("../controllers/dbController");

signUpRouter.get("/", dbController.signUpGet);
signUpRouter.post("/", dbController.signUpPost)

module.exports = signUpRouter;