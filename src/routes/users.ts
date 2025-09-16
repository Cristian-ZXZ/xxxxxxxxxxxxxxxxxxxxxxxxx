import { Router } from "express";
import { getUsers, createUser } from "../controllers/users.ts";
import { validateUser } from "../middleware/validateUser.ts";

const router: Router = Router();

// GET all users
router.get("/", (req, res) => getUsers(req, res));

// POST create user
router.post("/", validateUser, (req, res) => createUser(req, res));

export { router };
