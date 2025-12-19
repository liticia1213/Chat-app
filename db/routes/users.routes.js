// db/routes/users.routes.js
import express from "express";
import { createUserController } from "../controllers/user.controller.js";

const router = express.Router();

router.post("/", createUserController);

export default router;
