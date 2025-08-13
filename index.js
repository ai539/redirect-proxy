const express = require('express');
const app = express();
const PORT = 3000;

// Your redirect domain
const REDIRECT_TO = 'https://www.littleeds.com';

app.get('*', (req, res) => {
  const redirectUrl = REDIRECT_TO + req.originalUrl;
  console.log(`Redirecting to: ${redirectUrl}`);
  res.redirect(302, redirectUrl);
});

app.listen(PORT, () => {
  console.log(`Redirect proxy running at http://localhost:${PORT}`);
});
