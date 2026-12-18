// Copies the face-api library and its models into www/ so the app works fully offline.
const fs = require('fs'), path = require('path');
const base = path.join(__dirname, 'node_modules', '@vladmandic', 'face-api');
fs.mkdirSync('www/models', { recursive: true });
fs.copyFileSync(path.join(base, 'dist', 'face-api.js'), 'www/face-api.js');
const need = ['tiny_face_detector_model', 'face_landmark_68_model', 'face_recognition_model'];
for (const f of fs.readdirSync(path.join(base, 'model')).filter(f => need.some(n => f.startsWith(n) && !f.startsWith('face_landmark_68_tiny')))) {
  fs.copyFileSync(path.join(base, 'model', f), path.join('www/models', f));
}
console.log('www ready');
