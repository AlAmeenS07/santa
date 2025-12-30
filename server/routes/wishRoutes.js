import express from 'express';
import { createWish, getMyWishes, getAllWishes, updateWishStatus, revealGift } from '../controllers/wishController.js';
import { protect, admin } from '../middleware/authMiddleware.js';

const router = express.Router();

router.route('/')
    .post(protect, createWish)
    .get(protect, admin, getAllWishes);

router.route('/my').get(protect, getMyWishes);

router.route('/:id/status').put(protect, admin, updateWishStatus);
router.route('/:id/reveal').put(protect, revealGift);

export default router;
