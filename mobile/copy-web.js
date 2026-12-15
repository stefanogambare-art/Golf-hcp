// Copia i file dell'app web (cartella principale) dentro www/, usata da Capacitor per l'app Android/iOS.
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..'), out = path.join(__dirname, 'www');
const files = ['index.html', 'app.js', 'golf-core.js', 'ratings.js', 'ratings.json', 'manifest.webmanifest', 'icon-180.png', 'icon-192.png', 'icon-512.png', 'privacy.html'];
fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(out);
for (const f of files) if (fs.existsSync(path.join(root, f))) fs.copyFileSync(path.join(root, f), path.join(out, f));
console.log('Copiati in www/: ' + fs.readdirSync(out).join(', '));
