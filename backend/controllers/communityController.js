const Community = require('../models/Community');
const User = require('../models/User');
const { generateSlug } = require('../utils/slug');

exports.createCommunity = async (req, res) => {
  try {
    const { name, description, category, rules, isPrivate, maxMembers } = req.body;

    if (!name || !description || !category) {
      return res.status(400).json({ message: 'Missing required fields' });
    }

    const existingCommunity = await Community.findOne({ name });
    if (existingCommunity) {
      return res.status(409).json({ message: 'Community name already exists' });
    }

    const community = new Community({
      name,
      slug: generateSlug(name),
      description,
      category,
      creator: req.userId,
      members: [req.userId],
      moderators: [req.userId],
      rules: rules || [],
      isPrivate: isPrivate || false,
      maxMembers: maxMembers || null,
    });

    await community.save();

    const user = await User.findById(req.userId);
    user.communities.push(community._id);
    await user.save();

    res.status(201).json({
      message: 'Community created',
      community: {
        id: community._id,
        name: community.name,
        slug: community.slug,
        description: community.description,
        category: community.category,
      },
    });
  } catch (error) {
    res.status(500).json({ message: 'Failed to create community', error: error.message });
  }
};

exports.getCommunity = async (req, res) => {
  try {
    const { slug } = req.params;

    const community = await Community.findOne({ slug })
      .populate('creator', 'username displayName avatar')
      .populate('members', 'username displayName avatar')
      .populate('moderators', 'username displayName');

    if (!community) {
      return res.status(404).json({ message: 'Community not found' });
    }

    res.json({ community });
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch community', error: error.message });
  }
};

exports.listCommunities = async (req, res) => {
  try {
    const { category, search, limit = 20, page = 1 } = req.query;

    let query = { isPrivate: false };

    if (category) {
      query.category = category;
    }

    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
      ];
    }

    const communities = await Community.find(query)
      .populate('creator', 'username displayName')
      .limit(parseInt(limit))
      .skip((parseInt(page) - 1) * parseInt(limit))
      .sort({ createdAt: -1 });

    const total = await Community.countDocuments(query);

    res.json({
      communities,
      pagination: {
        total,
        page: parseInt(page),
        pages: Math.ceil(total / parseInt(limit)),
      },
    });
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch communities', error: error.message });
  }
};

exports.joinCommunity = async (req, res) => {
  try {
    const { communityId } = req.params;

    const community = await Community.findById(communityId);
    if (!community) {
      return res.status(404).json({ message: 'Community not found' });
    }

    if (community.members.includes(req.userId)) {
      return res.status(400).json({ message: 'Already a member' });
    }

    if (community.maxMembers && community.members.length >= community.maxMembers) {
      return res.status(400).json({ message: 'Community is full' });
    }

    community.members.push(req.userId);
    await community.save();

    const user = await User.findById(req.userId);
    user.communities.push(communityId);
    await user.save();

    res.json({ message: 'Joined community' });
  } catch (error) {
    res.status(500).json({ message: 'Failed to join community', error: error.message });
  }
};

exports.leaveCommunity = async (req, res) => {
  try {
    const { communityId } = req.params;

    const community = await Community.findById(communityId);
    if (!community) {
      return res.status(404).json({ message: 'Community not found' });
    }

    community.members = community.members.filter((id) => id.toString() !== req.userId);
    await community.save();

    const user = await User.findById(req.userId);
    user.communities = user.communities.filter((id) => id.toString() !== communityId);
    await user.save();

    res.json({ message: 'Left community' });
  } catch (error) {
    res.status(500).json({ message: 'Failed to leave community', error: error.message });
  }
};

exports.updateCommunity = async (req, res) => {
  try {
    const { communityId } = req.params;
    const { name, description, rules, coverImage, icon } = req.body;

    const community = await Community.findById(communityId);
    if (!community) {
      return res.status(404).json({ message: 'Community not found' });
    }

    if (community.creator.toString() !== req.userId) {
      return res.status(403).json({ message: 'Only creator can update community' });
    }

    if (name) {
      community.name = name;
      community.slug = generateSlug(name);
    }
    if (description) community.description = description;
    if (rules) community.rules = rules;
    if (coverImage) community.coverImage = coverImage;
    if (icon) community.icon = icon;

    await community.save();

    res.json({ message: 'Community updated', community });
  } catch (error) {
    res.status(500).json({ message: 'Failed to update community', error: error.message });
  }
};
