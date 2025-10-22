import express from 'express';
import { requireAuth, requireRole } from '../middleware/auth.js';

const router = express.Router();

router.use(requireAuth, requireRole('teacher'));

router.get('/classes', (req, res) => {
  // Placeholder response for classes taught by the teacher
  res.json([
    { id: 'class-1', name: 'Kelas 10 IPA', subjects: ['Matematika', 'Fisika'] },
    { id: 'class-2', name: 'Kelas 11 IPA', subjects: ['Kimia'] },
  ]);
});

export default router;

