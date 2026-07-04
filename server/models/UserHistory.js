const mongoose = require('mongoose');

const UserHistorySchema = new mongoose.Schema({
  username: {
    type: String,
    required: true,
  },
  name: {
    type: String,
  },
  avatar_url: {
    type: String,
  },
  followers: {
    type: Number,
  },
  following: {
    type: Number,
  },
  public_repos: {
    type: Number,
  },
  searched_at: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model('UserHistory', UserHistorySchema);
