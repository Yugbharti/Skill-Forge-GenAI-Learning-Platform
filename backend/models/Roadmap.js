import mongoose from 'mongoose';

const roadmapSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    default: "My Roadmap"
  },
  userId: {
    type: String,
    required: true,
    default: () => new mongoose.Types.ObjectId().toString()
  },
  currentLevel: {
    type: String,
    required: true
  },
  targetGoal: {
    type: String,
    required: true
  },
  timeline: {
    type: String,
    required: true
  },
  dailyHours: {
    type: Number,
    required: true
  },
  weeks: [{
    weekNumber: Number,
    topics: [String],
    practice: [String],
    project: String,
    websites: [String],
    youtubeChannels: [String],
    completedSubtasks: { type: [String], default: [] },
    completed: { type: Boolean, default: false }
  }],
  createdAt: {
    type: Date,
    default: Date.now
  }
});

const Roadmap = mongoose.model('Roadmap', roadmapSchema);
export default Roadmap;
