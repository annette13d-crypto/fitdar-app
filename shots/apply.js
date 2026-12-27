// App Store screenshots only: adds shots/sample.js, with its photos, to prototype/app.js. Usage: node shots/apply.js, then npm run screens.
const fs = require('fs');
const path = require('path');
const photos = {};
for (const f of fs.readdirSync(path.join(__dirname, 'photos')))
  photos[path.parse(f).name] = `data:image/jpeg;base64,${fs.readFileSync(path.join(__dirname, 'photos', f)).toString('base64')}`;
const app = path.join(__dirname, '..', 'prototype', 'app.js');
const js = fs.readFileSync(app, 'utf8');
const end = js.lastIndexOf('}');
const sample = fs.readFileSync(path.join(__dirname, 'sample.js'), 'utf8').replace('__PHOTOS__', () => JSON.stringify(photos));
fs.writeFileSync(app, `${js.slice(0, end)}\n${sample}\n}\n`);
