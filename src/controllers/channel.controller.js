const { fetchJWTToken } = require("../services/auth.service");
const { fetchChannels } = require("../services/channel.service");
const { extractChannelDetails } = require("../services/transform.service");

exports.getChannels = async (req, res) => {
  try {
    const token = await fetchJWTToken({
      url: process.env.AUTH_URL,
      usernameOrEmail: process.env.AUTH_USERNAME,
      password: process.env.AUTH_PASSWORD,
    });

    const channels = await fetchChannels(token);

    const formatted = extractChannelDetails(channels);

    res.json({
      total: formatted.length,
      channels: formatted,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
};
