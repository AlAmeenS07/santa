import asyncHandler from 'express-async-handler';
import Wish from '../models/Wish.js';

// @desc    Create a new wish
// @route   POST /api/wishes
// @access  Private
const createWish = asyncHandler(async (req, res) => {
    const { title, description } = req.body;

    const wishExists = await Wish.findOne({ user: req.user._id });

    if (wishExists) {
        res.status(400);
        throw new Error('You have already made a wish! Santa only accepts one wish per child.');
    }

    const wish = new Wish({
        user: req.user._id,
        title,
        description,
    });

    const createdWish = await wish.save();
    res.status(201).json(createdWish);
});

// @desc    Get logged in user wishes
// @route   GET /api/wishes/my
// @access  Private
const getMyWishes = asyncHandler(async (req, res) => {
    const wishes = await Wish.find({ user: req.user._id });
    res.json(wishes);
});

// @desc    Get all wishes
// @route   GET /api/wishes
// @access  Private/Admin
const getAllWishes = asyncHandler(async (req, res) => {
    const wishes = await Wish.find({}).populate('user', 'id name email');
    res.json(wishes);
});

// @desc    Update wish status
// @route   PUT /api/wishes/:id/status
// @access  Private/Admin
const updateWishStatus = asyncHandler(async (req, res) => {
    const wish = await Wish.findById(req.params.id);

    if (wish) {
        wish.status = req.body.status || wish.status;
        const updatedWish = await wish.save();
        res.json(updatedWish);
    } else {
        res.status(404);
        throw new Error('Wish not found');
    }
});

// @desc    Reveal and save a gift
// @route   PUT /api/wishes/:id/reveal
// @access  Private
const revealGift = asyncHandler(async (req, res) => {
    const wish = await Wish.findOne({ _id: req.params.id, user: req.user._id });

    if (wish) {
        if (wish.status !== 'gifted') {
            res.status(400);
            throw new Error('Wish is not ready to be revealed yet!');
        }

        wish.gift = req.body.gift; // { name, image, description }
        const updatedWish = await wish.save();
        res.json(updatedWish);
    } else {
        res.status(404);
        throw new Error('Wish not found');
    }
});

export { createWish, getMyWishes, getAllWishes, updateWishStatus, revealGift };
