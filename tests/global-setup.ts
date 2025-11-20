import { execSync } from 'child_process';


export default async function globalSetup() {
  console.log('Building Astro site...');
  
  try {
    execSync('npm run build', { 
      stdio: 'inherit',
      cwd: process.cwd()
    });
    console.log('Build completed successfully');
  } catch (error) {
    console.error('Build failed:', error);
    throw error;
  }
}
