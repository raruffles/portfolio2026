const fs = require('fs');
const content = fs.readFileSync('previas/dr-ricardo-andrade/index.html', 'utf8');

// Strip scripts and styles
const cleanContent = content.replace(/<style[\s\S]*?<\/style>/gi, '').replace(/<script[\s\S]*?<\/script>/gi, '');

const englishWords = ['Smile', 'Dental', 'Teeth', 'Tooth', 'Dentist', 'Clinic', 'Book an Appointment', 'Select doctor', 'Treatment*'];
englishWords.forEach(w => {
  const count = (cleanContent.match(new RegExp(w, 'gi')) || []).length;
  console.log(`Word "${w}": ${count}`);
});
