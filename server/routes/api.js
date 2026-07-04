const express = require('express');
const axios = require('axios');
const UserHistory = require('../models/UserHistory');

const router = express.Router();

// GET /api/user/:username -> fetch user from GitHub API and save to MongoDB
router.get('/user/:username', async (req, res) => {
  const { username } = req.params;

  try {
    const config = { headers: { 'User-Agent': 'github-users-hub' } };
    if (process.env.GITHUB_TOKEN) {
      config.headers['Authorization'] = `token ${process.env.GITHUB_TOKEN}`;
    }

    const response = await axios.get(`https://api.github.com/users/${username}`, config);
    const userData = response.data;

    // Save to MongoDB (upsert to avoid duplicates)
    await UserHistory.findOneAndUpdate(
      { username: userData.login },
      {
        username: userData.login,
        name: userData.name,
        avatar_url: userData.avatar_url,
        followers: userData.followers,
        following: userData.following,
        public_repos: userData.public_repos,
        searched_at: new Date(),
      },
      { upsert: true, new: true }
    );

    res.json(userData);
  } catch (error) {
    if (error.response && error.response.status === 404) {
      return res.status(404).json({ message: 'User not found' });
    }
    if (error.response && error.response.status === 403) {
      return res.status(403).json({ message: 'GitHub API rate limit exceeded. Add a GITHUB_TOKEN.' });
    }
    console.error('Error fetching user:', error.message);
    res.status(500).json({ message: 'Server error: ' + error.message });
  }
});

// GET /api/history -> get search history
router.get('/history', async (req, res) => {
  try {
    const history = await UserHistory.find().sort({ searched_at: -1 }).limit(20);
    res.json(history);
  } catch (error) {
    console.error('Error fetching history:', error.message);
    res.status(500).json({ message: 'Server error: ' + error.message });
  }
});

// DELETE /api/history/:id -> delete a history item
router.delete('/history/:id', async (req, res) => {
  try {
    await UserHistory.findByIdAndDelete(req.params.id);
    res.json({ message: 'Deleted successfully' });
  } catch (error) {
    console.error('Error deleting history:', error.message);
    res.status(500).json({ message: 'Server error: ' + error.message });
  }
});

module.exports = router;
