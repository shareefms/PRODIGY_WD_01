import { User } from '../models/User.js';
import { clearAuthCookie, setAuthCookie, signAuthToken } from '../utils/token.js';

export async function register(req, res, next) {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      res.status(400);
      throw new Error('Name, email, and password are required.');
    }

    const normalizedEmail = email.toLowerCase().trim();
    const existingUser = await User.findOne({ email: normalizedEmail });

    if (existingUser) {
      res.status(409);
      throw new Error('An account with that email already exists.');
    }

    const user = await User.create({
      name,
      email: normalizedEmail,
      password
    });
    const token = signAuthToken(user);
    setAuthCookie(res, token);

    res.status(201).json({
      user: user.toSafeObject()
    });
  } catch (error) {
    next(error);
  }
}

export async function login(req, res, next) {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      res.status(400);
      throw new Error('Email and password are required.');
    }

    const user = await User.findOne({ email: email.toLowerCase().trim() }).select('+password');

    if (!user || !(await user.comparePassword(password))) {
      res.status(401);
      throw new Error('Invalid email or password.');
    }

    const token = signAuthToken(user);
    setAuthCookie(res, token);

    res.json({
      user: user.toSafeObject()
    });
  } catch (error) {
    next(error);
  }
}

export function logout(req, res) {
  clearAuthCookie(res);
  res.json({ message: 'Logged out successfully.' });
}

export function me(req, res) {
  res.json({ user: req.user.toSafeObject() });
}
