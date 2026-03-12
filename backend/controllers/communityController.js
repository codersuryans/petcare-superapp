const { db } = require('../config/firebaseAdmin');

// @desc    Get all community posts
// @route   GET /api/community/posts
// @access  Private
const getPosts = async (req, res) => {
    try {
        const postsSnapshot = await db.collection('posts').orderBy('createdAt', 'desc').get();
        const posts = postsSnapshot.docs.map(doc => ({ _id: doc.id, ...doc.data() }));
        res.json(posts);
    } catch (err) {
        console.error('Get Posts Error:', err);
        res.status(500).json({ message: 'Failed to get posts' });
    }
};

// @desc    Create a new post
// @route   POST /api/posts
// @access  Private
const createPost = async (req, res) => {
    try {
        const { text, image } = req.body;

        const postData = {
            userId: req.user._id,
            userName: req.user.name,
            userAvatar: req.user.profilePic || '',
            text,
            image: image || '',
            likes: [],
            createdAt: new Date()
        };

        const postRef = await db.collection('posts').add(postData);
        res.status(201).json({ _id: postRef.id, ...postData });
    } catch (err) {
        console.error('Create Post Error:', err);
        res.status(500).json({ message: 'Failed to create post' });
    }
};

// @desc    Like/Unlike a post
// @route   POST /api/community/posts/:id/like
// @access  Private
const likePost = async (req, res) => {
    try {
        const postRef = db.collection('posts').doc(req.params.id);
        const postDoc = await postRef.get();

        if (postDoc.exists) {
            const post = postDoc.data();
            const likes = post.likes || [];
            const isLiked = likes.includes(req.user._id);

            if (isLiked) {
                // Unlike
                const updatedLikes = likes.filter(id => id !== req.user._id);
                await postRef.update({ likes: updatedLikes });
            } else {
                // Like
                likes.push(req.user._id);
                await postRef.update({ likes: likes });
            }

            const updatedDoc = await postRef.get();
            res.json({ _id: updatedDoc.id, ...updatedDoc.data() });
        } else {
            res.status(404).json({ message: 'Post not found' });
        }
    } catch (err) {
        console.error('Like Post Error:', err);
        res.status(500).json({ message: 'Failed to like post' });
    }
};

module.exports = { getPosts, createPost, likePost };
