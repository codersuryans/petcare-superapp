const express = require('express');
const { getPosts, createPost, likePost } = require('../controllers/communityController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

router.route('/').get(protect, getPosts).post(protect, createPost);
router.route('/:id/like').post(protect, likePost);

module.exports = router;
