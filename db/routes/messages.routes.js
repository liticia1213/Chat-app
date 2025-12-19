import express from "express";
import {
  createMessageController,
  getAllMessagesController,
  deleteMessageController
} from "../controllers/messages.controller.js";

const router = express.Router();

router.post("/", createMessageController);
router.get("/", getAllMessagesController);
router.delete("/:id", deleteMessageController);

export default router;
