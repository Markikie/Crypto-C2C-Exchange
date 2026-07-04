import { Request, Response } from 'express';
import { registerUser, loginUser } from '../services/auth.service';

export async function register(req: Request, res: Response) {
  try {
    const { full_name, email, password } = req.body;

    const user = await registerUser(full_name, email, password);

    res.status(201).json({
      id: user.id,
      full_name: user.full_name,
      email: user.email,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: 'Register failed' });
  }
}

export async function login(req: Request, res: Response) {
  try {
    const { email, password } = req.body;

    const token = await loginUser(email, password);

    res.json({ token });
  } catch (error: any) {
    console.log(error);
    res.status(401).json({ message: error.message ?? 'Login failed' });
  }
}