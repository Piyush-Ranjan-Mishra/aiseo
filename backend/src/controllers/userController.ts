import { Request, Response } from "express";
import { UserService } from "../services/userService";

const userService = new UserService();

export class UserController {
  static async getUser(req: Request, res: Response) {
    const id = parseInt(req.params.id, 10);

    const user = await userService.getUserById(id);
    if (user.status === 404) {
      return res.status(404).json({ errors: user.message });
    }
    return res.json(user);
  }

  static async createUser(req: Request, res: Response) {
    try {
      const { id, name, email } = req.body;
      const user = await userService.createUser(id, name, email);
      res.status(201).json(user);
    } catch (err: any) {
      res.status(400).json({ error: err.message });
    }
  }
}
