import { Router } from 'express';
import { requireAuth, requireRole } from '../middleware/auth.js';
import { adminOnly, profile } from '../controllers/userController.js';

const router = Router();

router.get('/profile', requireAuth, profile);
router.get('/admin', requireAuth, requireRole('admin'), adminOnly);

export default router;
