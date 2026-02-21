const express = require('express');
const commentController = require('../controllers/commentController');
const authMiddleware = require('../middleware/authMiddleware');

const router = express.Router();

router.post('/', authMiddleware, commentController.createComment);
router.get('/post/:postId', commentController.getComments);
router.put('/:commentId', authMiddleware, commentController.updateComment);
router.delete('/:commentId', authMiddleware, commentController.deleteComment);
router.post('/:commentId/like', authMiddleware, commentController.likeComment);
router.post('/:commentId/unlike', authMiddleware, commentController.unlikeComment);

module.exports = router;
