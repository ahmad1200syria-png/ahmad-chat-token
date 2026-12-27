const { RtcTokenBuilder, RtcRole } = require('agora-access-token');

module.exports = (req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  const appID = '881f5f7cd00145feb7797b1a58295b15';
  const appCertificate = '96cd0f202b4a47fb953e022b700a936b';
  const channelName = req.query.channel || 'general';
  const uid = parseInt(req.query.uid) || 0;
  const role = RtcRole.PUBLISHER;
  const expirationTimeInSeconds = 86400;
  const currentTimestamp = Math.floor(Date.now() / 1000);
  const privilegeExpiredTs = currentTimestamp + expirationTimeInSeconds;

  const token = RtcTokenBuilder.buildTokenWithUid(
    appID,
    appCertificate,
    channelName,
    uid,
    role,
    privilegeExpiredTs
  );

  res.status(200).json({ token });
};
