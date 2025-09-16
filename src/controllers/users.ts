import type { Request, Response } from "express";
import { handleHttpError } from "../utils/error.handler.ts";
import type { httpErrorStatus } from "../types/types.ts";
import { getUsersService, createUserService } from "../services/user.service.ts";
import { validateUser } from "../middleware/validateUser.ts";

export const getUsers = async (req: Request, res: Response) => {
  let statuscode: httpErrorStatus = 500;
  try {
    const response = await getUsersService();
    res.json(response);
  } catch (err) {
    handleHttpError(res, "Error getting users", statuscode, err);
  }
};

export const createUser = async (req: Request, res: Response) => {
  let statuscode: httpErrorStatus = 500;
  try {
    const { name, email } = req.body;
    if (!name || !email) {
      return res.status(400).json({ error: "Name and email required" });
    }
    const response = await createUserService({ name, email });
    res.status(201).json(response);
  } catch (err) {
    handleHttpError(res, "Error creating user", statuscode, err);
  }
};
