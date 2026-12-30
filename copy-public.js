const fs = require('fs');
const path = require('path');

const publicFolder = path.join(__dirname, 'public');
const buildFolder = path.join(__dirname, 'dist');

for (const fileName of fs.readdirSync(publicFolder)) {
  const source = path.join(publicFolder, fileName);
  const destination = path.join(buildFolder, fileName);
  fs.cpSync(source, destination, { recursive: true });
}