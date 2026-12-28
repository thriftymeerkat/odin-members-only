// routes/joinRouter.js
const { Router } = require("express");
const adminRouter = Router();
const authController = require("../controllers/authController");

adminRouter.get("/", authController.adminGet);
adminRouter.post("/", authController.adminPost);

module.exports = adminRouter;