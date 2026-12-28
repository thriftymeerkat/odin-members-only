// routes/indexRouter.js
const { Router } = require("express");
const joinRouter = Router();
const authController = require("../controllers/authController");

joinRouter.get("/", authController.joinGet);
joinRouter.post("/", authController.joinPost);

module.exports = joinRouter;