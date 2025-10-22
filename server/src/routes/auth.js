import express from 'express';
import bcrypt from 'bcryptjs';
import { z } from 'zod';
import { readUsers, writeUsers } from '../utils/storage.js';
import { generateToken, requireAuth } from '../middleware/auth.js';

const router = express.Router();

// Ensure a default admin exists (email: admin@school.local, password: Admin123!)
function ensureSeedAdmin() {
  const users = readUsers();
  const hasAdmin = users.some((u) => u.role === 'admin');
  if (!hasAdmin) {
    const passwordHash = bcrypt.hashSync('Admin123!', 10);
    users.push({
      id: 'admin-1',
      name: 'Administrator',
      email: 'admin@school.local',
      role: 'admin',
      passwordHash,
      createdAt: new Date().toISOString(),
    });
    writeUsers(users);
    // eslint-disable-next-line no-console
    console.log('Seeded default admin: admin@school.local / Admin123!');
  }
}

ensureSeedAdmin();

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
});

router.post('/login', (req, res) => {
  const parse = loginSchema.safeParse(req.body);
  if (!parse.success) {
    return res.status(400).json({ message: 'Invalid credentials' });
  }
  const { email, password } = parse.data;
  const users = readUsers();
  const user = users.find((u) => u.email.toLowerCase() === email.toLowerCase());
  if (!user) return res.status(401).json({ message: 'Invalid email or password' });
  const ok = bcrypt.compareSync(password, user.passwordHash);
  if (!ok) return res.status(401).json({ message: 'Invalid email or password' });
  const token = generateToken({ id: user.id, role: user.role, name: user.name, email: user.email });
  return res.json({ token, user: { id: user.id, role: user.role, name: user.name, email: user.email } });
});

router.get('/me', requireAuth, (req, res) => {
  // req.user contains id, role, name, email from token
  res.json({ user: req.user });
});

export default router;

