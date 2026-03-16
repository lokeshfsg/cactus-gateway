const fs = require('fs');

const files = [
  'client/src/pages/Pricing.js',
  'client/src/pages/Contact.js',
  'client/src/pages/AdminDashboard.js'
];

files.forEach(file => {
  const filepath = 'c:/Users/hp/OneDrive/Desktop/gateway/' + file;
  let content = fs.readFileSync(filepath, 'utf8');
  content = content.replace(/Cactus,/g, 'Sprout,');
  content = content.replace(/<Cactus /g, '<Sprout ');
  content = content.replace(/<Cactus>/g, '<Sprout>');
  content = content.replace(/<\/Cactus>/g, '</Sprout>');
  fs.writeFileSync(filepath, content);
  console.log('Fixed: ' + file);
});

console.log('Done!');
