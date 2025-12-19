// db/controllers/user.controller.js
import { createUserService } from "../services/user.service.js";

export async function createUserController(req, res) {
  try {
    const user = await createUserService(req.body);
    res.status(201).json(user);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
}
