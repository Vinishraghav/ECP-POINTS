import { writeFile, mkdir } from 'fs/promises';
import { existsSync } from 'fs';
import path from 'path';
import { ECO_LESSONS } from '../src/data/lessons';

const IMAGE_WIDTH = 800;
const IMAGE_HEIGHT = 400;
const IMAGE_BASE_URL = 'https://placehold.co';
const OUTPUT_DIR = path.join(__dirname, '../src/assets/lessons');

// Create a simple SVG placeholder
function createSVGPlaceholder(text: string, width: number, height: number): string {
  const bgColor = '#' + Math.floor(Math.random() * 0xffffff).toString(16).padStart(6, '0');
  const textColor = '#ffffff';
  
  return `
    <svg width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" xmlns="http://www.w3.org/2000/svg">
      <rect width="${width}" height="${height}" fill="${bgColor}" />
      <text x="50%" y="50%" 
            font-family="Arial, sans-serif" 
            font-size="24" 
            fill="${textColor}" 
            text-anchor="middle" 
            dominant-baseline="middle"
            style="font-weight: bold;"
            width="${width - 40}">
        ${text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')}
      </text>
    </svg>
  `;
}

// Generate and save placeholder images
async function generatePlaceholderImages() {
  console.log('Generating lesson placeholder images...');
  
  try {
    // Create output directory if it doesn't exist
    if (!existsSync(OUTPUT_DIR)) {
      await mkdir(OUTPUT_DIR, { recursive: true });
    }
    
    for (const lesson of ECO_LESSONS) {
      const imageName = `${lesson.image}.svg`; // Using SVG for better text rendering
      const imagePath = path.join(OUTPUT_DIR, imageName);
      
      // Skip if image already exists
      if (existsSync(imagePath)) {
        console.log(`✓ ${imageName} already exists`);
        continue;
      }
      
      // Create SVG placeholder
      const svgContent = createSVGPlaceholder(lesson.title, IMAGE_WIDTH, IMAGE_HEIGHT);
      
      // Save the SVG file
      await writeFile(imagePath, svgContent, 'utf-8');
      console.log(`✓ Generated ${imageName}`);
    }
    
    console.log('\nAll placeholder images have been generated!');
    console.log(`Location: ${path.resolve(OUTPUT_DIR)}`);
  } catch (error) {
    console.error('Error generating placeholder images:', error);
    process.exit(1);
  }
}

// Run the script
generatePlaceholderImages();
