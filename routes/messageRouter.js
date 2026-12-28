// routes/newRouter.js
const { Router } = require("express");
const messageRouter = Router();
const messageController = require("../controllers/messageController");

messageRouter.get("/new", messageController.newMessageGet);
messageRouter.post("/new", messageController.newMessagePost);
messageRouter.post("/delete", messageController.deleteMessagePost);

module.exports = messageRouter;