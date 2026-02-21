const mongoose = require('mongoose');

const commentSchema = new mongoose.Schema({
  author: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  content: {
    type: String,
    required: true,
    maxlength: 1000,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

const postSchema = new mongoose.Schema(
  {
    author: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    community: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Community',
      required: true,
    },
    type: {
      type: String,
      enum: ['discussion', 'showcase', 'swap', 'question', 'event-recap'],
      default: 'discussion',
    },
    title: {
      type: String,
      required: [true, 'Post title is required'],
      trim: true,
      maxlength: 150,
    },
    content: {
      type: String,
      required: [true, 'Post content is required'],
      maxlength: 5000,
    },
    images: [
      {
        type: String,
      },
    ],
    // Meaningful reactions instead of likes
    reactions: {
      resonate: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }], // "I feel this"
      sparked: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],  // "This inspired me"
      learned: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],  // "I learned something"
      support: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],  // "I support this"
    },
    comments: [commentSchema],
    // Swap-specific fields
    swapDetails: {
      offering: { type: String },
      seeking: { type: String },
      condition: {
        type: String,
        enum: ['new', 'like-new', 'good', 'fair', 'worn', ''],
        default: '',
      },
      isAvailable: { type: Boolean, default: true },
    },
    isPinned: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

// Virtual for total reaction count
postSchema.virtual('reactionCount').get(function () {
  return (
    this.reactions.resonate.length +
    this.reactions.sparked.length +
    this.reactions.learned.length +
    this.reactions.support.length
  );
});

postSchema.set('toJSON', { virtuals: true });

module.exports = mongoose.model('Post', postSchema);
