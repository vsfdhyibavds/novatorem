// scripts/generate_token.js
// Generates a Spotify API token using Client Credentials flow
// Requires CLIENT_ID and CLIENT_SECRET set as environment variables


require('dotenv').config();
const https = require('https');


const clientId = process.env.CLIENT_ID;
const clientSecret = process.env.CLIENT_SECRET;

if (!clientId || !clientSecret) {
  console.error('Error: CLIENT_ID and CLIENT_SECRET must be set as environment variables.');
  process.exit(1);
}

const auth = Buffer.from(`${clientId}:${clientSecret}`).toString('base64');

const options = {
  hostname: 'accounts.spotify.com',
  path: '/api/token',
  method: 'POST',
  headers: {
    'Authorization': `Basic ${auth}`,
    'Content-Type': 'application/x-www-form-urlencoded'
  }
};

const postData = 'grant_type=client_credentials';

const req = https.request(options, (res) => {
  let data = '';
  res.on('data', (chunk) => {
    data += chunk;
  });
  res.on('end', () => {
    if (res.statusCode === 200) {
      const token = JSON.parse(data).access_token;
      console.log('Spotify API Token:', token);
    } else {
      console.error('Failed to get token:', res.statusCode, data);
    }
  });
});

req.on('error', (e) => {
  console.error('Request error:', e);
});

req.write(postData);
req.end();
