import { execSync } from 'child_process';
import open from 'open';

// Start the Vite dev server
console.log('Starting development server...');
try {
  // Start the Vite dev server in the background
  const viteProcess = execSync('npm run dev', { stdio: 'inherit' });
  
  // Open the browser after a short delay
  setTimeout(() => {
    console.log('Opening browser...');
    open('http://localhost:3000');
  }, 3000);
} catch (error) {
  console.error('Error starting the development server:', error);
  process.exit(1);
}
