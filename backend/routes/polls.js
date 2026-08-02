import express from 'express';
import {
  getPolls,
  getPoll,
  createPoll,
  castVote,
  closePoll,
} from '../controllers/pollController.js';
import { protect, admin } from '../middleware/authMiddleware.js';

const router = express.Router();

router.route('/').get(getPolls).post(protect, admin, createPoll);
router.route('/:id').get(getPoll);
router.route('/:id/vote').post(protect, castVote);
router.route('/:id/close').patch(protect, admin, closePoll);

export default router;
