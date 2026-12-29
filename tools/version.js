/* Stamps a new version on every file link in index.html, so that nobody gets a new page with old scripts.
   Run it before each upload: node tools/version.js */
const fs = require('fs'), p = require('path').join(__dirname, '..', 'index.html'), d = new Date();
const v = d.toISOString().slice(0, 16).replace(/[-T:]/g, '');
fs.writeFileSync(p, fs.readFileSync(p, 'utf8').replace(/((?:href|src)="(?:css|js|assets)\/[^"?]+)(?:\?v=\d+)?"/g, `$1?v=${v}"`));
console.log('version', v);
