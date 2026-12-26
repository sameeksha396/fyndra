const express = require('express');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const HOST = '0.0.0.0';
const ROOT = __dirname;

app.disable('x-powered-by');

app.use('/assets', express.static(path.join(ROOT, 'assets'), { dotfiles: 'ignore' }));

const htmlPages = new Set([
  'index.html',
  'about.html',
  'team.html',
  'team-piyush-yadav.html',
  'team-sryansh-bajpai.html',
  'blog.html',
  'careers.html',
  'contact.html',
  'privacy.html',
  'services.html',
  'terms.html',
]);

app.get('/', (_req, res) => {
  res.sendFile(path.join(ROOT, 'index.html'));
});

app.get('/:page', (req, res, next) => {
  const raw = req.params.page;
  const candidate = raw.endsWith('.html') ? raw : `${raw}.html`;
  if (htmlPages.has(candidate)) {
    const filePath = path.join(ROOT, candidate);
    if (fs.existsSync(filePath)) {
      return res.sendFile(filePath);
    }
  }
  next();
});

app.use((_req, res) => {
  res.status(404).sendFile(path.join(ROOT, 'index.html'));
});

app.listen(PORT, HOST, () => {
  console.log(`Fyndra server running at http://${HOST}:${PORT}`);
});
