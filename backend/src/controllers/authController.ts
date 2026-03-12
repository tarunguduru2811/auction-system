import { Request, Response } from "express";
import { signupUser, loginUser } from "../services/authService";

export const signup = async (req: Request, res: Response) => {
  try {
    const { username, email, password } = req.body;

    const result = await signupUser(username, email, password);

    res.status(201).json(result);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
};

export const login = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;

    const result = await loginUser(email, password);

    res.json(result);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
};