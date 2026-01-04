const express = require('express');
const fetch = require('node-fetch');
const app = express();

const clientId = 'of8cx1sgxe25p5xf80dtl8ay5gezon';
const clientSecret = 'ivgpzxwmfpvws5tu9zdefpkwfd2jrs';
const redirectUri = 'http://localhost:3000/twitch/callback';

app.get('/twitch/login', (req, res) => {
  const url = `https://id.twitch.tv/oauth2/authorize?client_id=${clientId}&redirect_uri=${redirectUri}&response_type=code&scope=user:read:email`;
  res.redirect(url);
});

app.get('/twitch/callback', async (req, res) => {
  const code = req.query.code;
  if (!code) return res.send('No code received');

  // Exchange code for access token
  const tokenResponse = await fetch(`https://id.twitch.tv/oauth2/token?client_id=${clientId}&client_secret=${clientSecret}&code=${code}&grant_type=authorization_code&redirect_uri=${redirectUri}`, {
    method: 'POST'
  });
  const data = await tokenResponse.json();
  
  // data.access_token is what we’ll store for this user
  console.log('Twitch OAuth Token:', data.access_token);

  res.send('Twitch account linked! You can close this page.');
});

app.listen(3000, () => console.log('Twitch OAuth server running on http://localhost:3000'));