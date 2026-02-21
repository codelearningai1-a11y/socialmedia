const express = require('express');
const postController = require('../controllers/postController');
const authMiddleware = require('../middleware/authMiddleware');

const router = express.Router();

router.post('/', authMiddleware, postController.createPost);
router.get('/:postId', postController.getPost);
router.get('/community/:communityId', postController.getCommunityPosts);
router.put('/:postId', authMiddleware, postController.updatePost);
router.delete('/:postId', authMiddleware, postController.deletePost);
router.post('/:postId/like', authMiddleware, postController.likePost);
router.post('/:postId/unlike', authMiddleware, postController.unlikePost);

module.exports = router;
