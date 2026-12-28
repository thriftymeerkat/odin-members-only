// routes/newRouter.js
const { Router } = require("express");
const newMessageRouter = Router();
const messageController = require("../controllers/messageController");

newMessageRouter.get("/", messageController.newMessageGet);
newMessageRouter.post("/", messageController.newMessagePost);

module.exports = newMessageRouter;