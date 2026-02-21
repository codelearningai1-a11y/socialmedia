const mongoose = require('mongoose');

const meetupSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Meetup title is required'],
      trim: true,
      maxlength: 120,
    },
    description: {
      type: String,
      required: true,
      maxlength: 2000,
    },
    community: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Community',
      required: true,
    },
    organizer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    location: {
      name: { type: String, required: true },
      address: { type: String },
      city: { type: String },
      coordinates: {
        lat: { type: Number },
        lng: { type: Number },
      },
    },
    date: {
      type: Date,
      required: [true, 'Meetup date is required'],
    },
    duration: {
      type: Number, // in minutes
      default: 120,
    },
    maxAttendees: {
      type: Number,
      default: 20,
    },
    attendees: [
      {
        user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
        rsvpDate: { type: Date, default: Date.now },
        status: {
          type: String,
          enum: ['going', 'maybe', 'not-going'],
          default: 'going',
        },
      },
    ],
    tags: [String],
    status: {
      type: String,
      enum: ['upcoming', 'ongoing', 'completed', 'cancelled'],
      default: 'upcoming',
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('Meetup', meetupSchema);
