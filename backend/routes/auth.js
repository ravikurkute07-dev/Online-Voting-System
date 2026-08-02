import express from 'express';
import { register, login, verifyContact, resendVerification } from '../controllers/authController.js';

const router = express.Router();

router.post('/register', register);
router.post('/login', login);
router.post('/verify', verifyContact);
router.post('/resend', resendVerification);

export default router;
