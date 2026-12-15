require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { RtcTokenBuilder, RtcRole } = require('agora-token');

const app = express();
app.use(cors());

const PORT = process.env.PORT || 4000;
const APP_ID = process.env.AGORA_APP_ID;
const APP_CERTIFICATE = process.env.AGORA_APP_CERTIFICATE;

// Orinak: GET /api/agora-token?channel=evoca_room1&uid=123456
app.get('/api/agora-token', (req, res) => {
  const channelName = (req.query.channel || '').trim();
  const uid = Number(req.query.uid || 0);

  if (!APP_ID || !APP_CERTIFICATE) {
    return res.status(500).json({ error: 'Missing AGORA_APP_ID or AGORA_APP_CERTIFICATE' });
  }
  if (!channelName) {
    return res.status(400).json({ error: 'channel is required' });
  }

  // Token-@ ashxatum e 1 zham (3600 vayrkyan)
  const tokenExpireInSeconds = 3600;
  const privilegeExpireInSeconds = 3600;

  const token = RtcTokenBuilder.buildTokenWithUid(
    APP_ID,
    APP_CERTIFICATE,
    channelName,
    uid,
    RtcRole.PUBLISHER,
    tokenExpireInSeconds,
    privilegeExpireInSeconds
  );

  return res.json({
    token,
    uid,
    channel: channelName,
    expiresIn: tokenExpireInSeconds,
  });
});

app.listen(PORT, () => {
  console.log(`Agora Token Server running on http://localhost:${PORT}`);
});