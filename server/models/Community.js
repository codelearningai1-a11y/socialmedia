const mongoose = require('mongoose');

const communitySchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Community name is required'],
      trim: true,
      maxlength: 80,
    },
    slug: {
      type: String,
      unique: true,
      lowercase: true,
      trim: true,
    },
    description: {
      type: String,
      required: [true, 'Description is required'],
      maxlength: 500,
    },
    category: {
      type: String,
      required: true,
      enum: [
        'vintage-fashion',
        'game-modding',
        'street-photography',
        'music-scene',
        'urban-gardening',
        'book-club',
        'food-culture',
        'diy-crafts',
        'local-sports',
        'art-collective',
        'tech-tinkering',
        'other',
      ],
    },
    location: {
      city: { type: String, required: true },
      neighborhood: { type: String, default: '' },
      coordinates: {
        lat: { type: Number },
        lng: { type: Number },
      },
    },
    coverImage: {
      type: String,
      default: '',
    },
    icon: {
      type: String,
      default: '',
    },
    rules: [
      {
        title: String,
        description: String,
      },
    ],
    creator: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    moderators: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
      },
    ],
    members: [
      {
        user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
        joinedAt: { type: Date, default: Date.now },
        role: {
          type: String,
          enum: ['member', 'moderator', 'creator'],
          default: 'member',
        },
      },
    ],
    memberCount: {
      type: Number,
      default: 0,
    },
    maxMembers: {
      type: Number,
      default: 150, // Dunbar's number — intentionally small
    },
    isPrivate: {
      type: Boolean,
      default: false,
    },
    tags: [String],
  },
  {
    timestamps: true,
  }
);

// Auto-generate slug from name
communitySchema.pre('save', function (next) {
  if (this.isModified('name')) {
    this.slug = this.name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');
  }
  next();
});

module.exports = mongoose.model('Community', communitySchema);
