import express from 'express';
import { requireAuth, requireRole } from '../middleware/auth.js';

const router = express.Router();

router.use(requireAuth, requireRole('student'));

router.get('/overview', (req, res) => {
  // Placeholder response for student's schedule, assignments, and grades
  res.json({
    schedule: [
      { day: 'Senin', subject: 'Matematika', time: '08:00' },
      { day: 'Selasa', subject: 'Bahasa Indonesia', time: '10:00' },
    ],
    tasks: [
      { id: 't1', subject: 'Matematika', title: 'PR Aljabar', dueDate: '2025-10-25' },
    ],
    grades: [
      { subject: 'Fisika', score: 88 },
      { subject: 'Kimia', score: 92 },
    ],
  });
});

export default router;

