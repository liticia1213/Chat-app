import express from "express";
import {
  createConversationController,
  getAllConversationsController,
  getConversationByIdController,
  deleteConversationController
} from "../controllers/conversations.controller.js";

const router = express.Router();

router.post("/", createConversationController);
router.get("/", getAllConversationsController);
router.get("/:id", getConversationByIdController);
router.delete("/:id", deleteConversationController);

export default router;
