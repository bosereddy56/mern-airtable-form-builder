const axios = require('axios');
const User = require('../models/User');

exports.airtableCallback = async (req, res) => {
  const { code } = req.query;
  if(!code) return res.status(400).send('Missing code');
  try {
    const tokenRes = await axios.post('https://airtable.com/oauth2/v1/token', null, {
      params: {
        grant_type: 'authorization_code',
        code,
        client_id: process.env.AIRTABLE_CLIENT_ID,
        client_secret: process.env.AIRTABLE_CLIENT_SECRET,
        redirect_uri: process.env.AIRTABLE_OAUTH_REDIRECT_URI
      }
    });
    const { access_token, refresh_token } = tokenRes.data;
    // Note: Airtable profile retrieval is not standardized here. Store token and return user stub.
    const user = await User.findOneAndUpdate(
      { airtableUserId: 'airtable:' + Date.now() },
      { accessToken: access_token, refreshToken: refresh_token, loginAt: new Date() },
      { upsert: true, new: true }
    );
    res.json({ userId: user._id, accessToken: access_token, refreshToken: refresh_token });
  } catch(err){
    console.error(err?.response?.data || err.message);
    res.status(500).json({ error: 'OAuth exchange failed' });
  }
};
