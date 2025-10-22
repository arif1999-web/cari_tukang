import express from 'express';
import bcrypt from 'bcryptjs';
import { z } from 'zod';
import { readUsers, writeUsers } from '../utils/storage.js';
import { requireAuth, requireRole } from '../middleware/auth.js';
import { v4 as uuidv4 } from 'uuid';

const router = express.Router();

const userSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  password: z.string().min(6),
  role: z.enum(['teacher', 'student']),
});

router.use(requireAuth, requireRole('admin'));

router.get('/', (req, res) => {
  const users = readUsers().filter((u) => u.role !== 'admin');
  res.json(users.map(({ passwordHash, ...u }) => u));
});

router.post('/', (req, res) => {
  const parse = userSchema.safeParse(req.body);
  if (!parse.success) {
    return res.status(400).json({ message: 'Invalid user payload' });
  }
  const { name, email, password, role } = parse.data;
  const users = readUsers();
  const exists = users.some((u) => u.email.toLowerCase() === email.toLowerCase());
  if (exists) return res.status(409).json({ message: 'Email already exists' });
  const passwordHash = bcrypt.hashSync(password, 10);
  const newUser = {
    id: uuidv4(),
    name,
    email: email.toLowerCase(),
    role,
    passwordHash,
    createdAt: new Date().toISOString(),
  };
  users.push(newUser);
  writeUsers(users);
  const { passwordHash: _, ...safeUser } = newUser;
  res.status(201).json(safeUser);
});

export default router;

