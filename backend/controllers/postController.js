const Post = require('../models/Post');
const Community = require('../models/Community');
const { createNotification } = require('./notificationController');
const { broadcastToCommunity } = require('../config/socket');

exports.createPost = async (req, res) => {
  try {
    const { content, communityId, images } = req.body;

    if (!content || !communityId) {
      return res.status(400).json({ message: 'Content and community required' });
    }

    const community = await Community.findById(communityId);
    if (!community) {
      return res.status(404).json({ message: 'Community not found' });
    }

    if (!community.members.includes(req.userId)) {
      return res.status(403).json({ message: 'Not a member of this community' });
    }

    const post = new Post({
      content,
      author: req.userId,
      community: communityId,
      images: images || [],
    });

    await post.save();
    await post.populate('author', 'username displayName avatar');

    // Broadcast new post to community members via Socket.IO
    const io = req.app.get('io');
    broadcastToCommunity(io, communityId, 'new_post', post);

    res.status(201).json({
      message: 'Post created',
      post,
    });
  } catch (error) {
    res.status(500).json({ message: 'Failed to create post', error: error.message });
  }
};

exports.getPost = async (req, res) => {
  try {
    const { postId } = req.params;

    const post = await Post.findById(postId)
      .populate('author', 'username displayName avatar')
      .populate('comments');

    if (!post) {
      return res.status(404).json({ message: 'Post not found' });
    }

    res.json({ post });
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch post', error: error.message });
  }
};

exports.getCommunityPosts = async (req, res) => {
  try {
    const { communityId } = req.params;
    const { limit = 20, page = 1 } = req.query;

    const community = await Community.findById(communityId);
    if (!community) {
      return res.status(404).json({ message: 'Community not found' });
    }

    const posts = await Post.find({ community: communityId })
      .populate('author', 'username displayName avatar')
      .limit(parseInt(limit))
      .skip((parseInt(page) - 1) * parseInt(limit))
      .sort({ createdAt: -1 });

    const total = await Post.countDocuments({ community: communityId });

    res.json({
      posts,
      pagination: {
        total,
        page: parseInt(page),
        pages: Math.ceil(total / parseInt(limit)),
      },
    });
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch posts', error: error.message });
  }
};

exports.updatePost = async (req, res) => {
  try {
    const { postId } = req.params;
    const { content, images } = req.body;

    const post = await Post.findById(postId);
    if (!post) {
      return res.status(404).json({ message: 'Post not found' });
    }

    if (post.author.toString() !== req.userId) {
      return res.status(403).json({ message: 'Only author can edit post' });
    }

    if (content) post.content = content;
    if (images) post.images = images;
    post.isEdited = true;
    post.editedAt = new Date();

    await post.save();

    res.json({ message: 'Post updated', post });
  } catch (error) {
    res.status(500).json({ message: 'Failed to update post', error: error.message });
  }
};

exports.deletePost = async (req, res) => {
  try {
    const { postId } = req.params;

    const post = await Post.findById(postId);
    if (!post) {
      return res.status(404).json({ message: 'Post not found' });
    }

    if (post.author.toString() !== req.userId) {
      return res.status(403).json({ message: 'Only author can delete post' });
    }

    await Post.findByIdAndDelete(postId);

    res.json({ message: 'Post deleted' });
  } catch (error) {
    res.status(500).json({ message: 'Failed to delete post', error: error.message });
  }
};

exports.likePost = async (req, res) => {
  try {
    const { postId } = req.params;

    const post = await Post.findById(postId);
    if (!post) {
      return res.status(404).json({ message: 'Post not found' });
    }

    if (post.likes.includes(req.userId)) {
      return res.status(400).json({ message: 'Already liked' });
    }

    post.likes.push(req.userId);
    await post.save();

    // Notify post author of the like
    const io = req.app.get('io');
    await createNotification(io, {
      recipient: post.author,
      sender: req.userId,
      type: 'like_post',
      post: post._id,
      message: 'liked your post',
    });

    res.json({ message: 'Post liked', likes: post.likes.length });
  } catch (error) {
    res.status(500).json({ message: 'Failed to like post', error: error.message });
  }
};

exports.unlikePost = async (req, res) => {
  try {
    const { postId } = req.params;

    const post = await Post.findById(postId);
    if (!post) {
      return res.status(404).json({ message: 'Post not found' });
    }

    post.likes = post.likes.filter((id) => id.toString() !== req.userId);
    await post.save();

    res.json({ message: 'Post unliked', likes: post.likes.length });
  } catch (error) {
    res.status(500).json({ message: 'Failed to unlike post', error: error.message });
  }
};
