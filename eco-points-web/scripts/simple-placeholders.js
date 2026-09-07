import { mkdirSync, writeFileSync, existsSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const lessons = [
  'sustainability',
  'waste',
  'energy',
  'transportation',
  'food',
  'water',
  'fashion',
  'zerowaste'
];

const colors = [
  '#4CAF50', '#2196F3', '#9C27B0', '#FF9800',
  '#E91E63', '#009688', '#673AB7', '#FF5722'
];

const outputDir = join(__dirname, '../src/assets/lessons');

// Create directory if it doesn't exist
if (!existsSync(outputDir)) {
  mkdirSync(outputDir, { recursive: true });
}

lessons.forEach((lesson, index) => {
  const color = colors[index % colors.length];
  const svg = `
    <svg width="800" height="400" viewBox="0 0 800 400" xmlns="http://www.w3.org/2000/svg">
      <rect width="800" height="400" fill="${color}" />
      <text x="50%" y="50%" 
            font-family="Arial, sans-serif" 
            font-size="32" 
            fill="white" 
            text-anchor="middle" 
            dominant-baseline="middle"
            font-weight="bold">
        ${lesson.charAt(0).toUpperCase() + lesson.slice(1)}
      </text>
    </svg>
  `;
  
  const filePath = join(outputDir, `${lesson}.svg`);
  writeFileSync(filePath, svg.trim());
  console.log(`Created: ${filePath}`);
});

console.log('\nAll placeholder images generated successfully!');
