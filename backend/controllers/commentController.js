const Comment = require('../models/Comment');
const Post = require('../models/Post');
const { createNotification } = require('./notificationController');

exports.createComment = async (req, res) => {
  try {
    const { content, postId, parentCommentId } = req.body;

    if (!content || !postId) {
      return res.status(400).json({ message: 'Content and post required' });
    }

    const post = await Post.findById(postId);
    if (!post) {
      return res.status(404).json({ message: 'Post not found' });
    }

    const comment = new Comment({
      content,
      author: req.userId,
      post: postId,
      parentComment: parentCommentId || null,
    });

    await comment.save();
    await comment.populate('author', 'username displayName avatar');

    post.comments.push(comment._id);
    await post.save();

    // Notify post author of the comment
    const io = req.app.get('io');
    await createNotification(io, {
      recipient: post.author,
      sender: req.userId,
      type: 'comment',
      post: postId,
      comment: comment._id,
      message: 'commented on your post',
    });

    if (parentCommentId) {
      const parentComment = await Comment.findById(parentCommentId);
      parentComment.replies.push(comment._id);
      await parentComment.save();

      // Notify parent comment author of the reply
      await createNotification(io, {
        recipient: parentComment.author,
        sender: req.userId,
        type: 'reply',
        post: postId,
        comment: comment._id,
        message: 'replied to your comment',
      });
    }

    res.status(201).json({
      message: 'Comment created',
      comment,
    });
  } catch (error) {
    res.status(500).json({ message: 'Failed to create comment', error: error.message });
  }
};

exports.getComments = async (req, res) => {
  try {
    const { postId } = req.params;
    const { limit = 10, page = 1 } = req.query;

    const comments = await Comment.find({ post: postId, parentComment: null })
      .populate('author', 'username displayName avatar')
      .populate({
        path: 'replies',
        populate: { path: 'author', select: 'username displayName avatar' },
      })
      .limit(parseInt(limit))
      .skip((parseInt(page) - 1) * parseInt(limit))
      .sort({ createdAt: -1 });

    const total = await Comment.countDocuments({ post: postId, parentComment: null });

    res.json({
      comments,
      pagination: {
        total,
        page: parseInt(page),
        pages: Math.ceil(total / parseInt(limit)),
      },
    });
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch comments', error: error.message });
  }
};

exports.updateComment = async (req, res) => {
  try {
    const { commentId } = req.params;
    const { content } = req.body;

    const comment = await Comment.findById(commentId);
    if (!comment) {
      return res.status(404).json({ message: 'Comment not found' });
    }

    if (comment.author.toString() !== req.userId) {
      return res.status(403).json({ message: 'Only author can edit comment' });
    }

    comment.content = content;
    comment.isEdited = true;
    comment.editedAt = new Date();

    await comment.save();

    res.json({ message: 'Comment updated', comment });
  } catch (error) {
    res.status(500).json({ message: 'Failed to update comment', error: error.message });
  }
};

exports.deleteComment = async (req, res) => {
  try {
    const { commentId } = req.params;

    const comment = await Comment.findById(commentId);
    if (!comment) {
      return res.status(404).json({ message: 'Comment not found' });
    }

    if (comment.author.toString() !== req.userId) {
      return res.status(403).json({ message: 'Only author can delete comment' });
    }

    const post = await Post.findById(comment.post);
    post.comments = post.comments.filter((id) => id.toString() !== commentId);
    await post.save();

    await Comment.findByIdAndDelete(commentId);

    res.json({ message: 'Comment deleted' });
  } catch (error) {
    res.status(500).json({ message: 'Failed to delete comment', error: error.message });
  }
};

exports.likeComment = async (req, res) => {
  try {
    const { commentId } = req.params;

    const comment = await Comment.findById(commentId);
    if (!comment) {
      return res.status(404).json({ message: 'Comment not found' });
    }

    if (comment.likes.includes(req.userId)) {
      return res.status(400).json({ message: 'Already liked' });
    }

    comment.likes.push(req.userId);
    await comment.save();

    res.json({ message: 'Comment liked', likes: comment.likes.length });
  } catch (error) {
    res.status(500).json({ message: 'Failed to like comment', error: error.message });
  }
};

exports.unlikeComment = async (req, res) => {
  try {
    const { commentId } = req.params;

    const comment = await Comment.findById(commentId);
    if (!comment) {
      return res.status(404).json({ message: 'Comment not found' });
    }

    comment.likes = comment.likes.filter((id) => id.toString() !== req.userId);
    await comment.save();

    res.json({ message: 'Comment unliked', likes: comment.likes.length });
  } catch (error) {
    res.status(500).json({ message: 'Failed to unlike comment', error: error.message });
  }
};
