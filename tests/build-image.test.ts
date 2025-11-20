import { describe, it, expect, beforeAll } from 'vitest';
import { readdir, readFile } from 'fs/promises';
import { join } from 'path';

// Configuration - adjust these for your project
const DIST_DIR = 'dist/_astro/';
const EXPECTED_IMG_FILES = {
  min: 50,     // Minimum expected HTML files
  max: 5000,    // Maximum expected (catches runaway generation)
};


// Helper to recursively find all HTML files
async function findImgFiles(dir: string): Promise<string[]> {
  const imgFiles: string[] = [];
  
  async function walk(currentDir: string) {
    const entries = await readdir(currentDir, { withFileTypes: true });
    
    for (const entry of entries) {
      const fullPath = join(currentDir, entry.name);
      
      if (entry.isDirectory()) {
        await walk(fullPath);
      } else if (entry.name.endsWith('.webp') || entry.name.endsWith('.jpg') || entry.name.endsWith('.png')) {
        // Store relative path from dist
        imgFiles.push(fullPath.replace(DIST_DIR, ''));
      }
    }
  }
  
  await walk(dir);
  return imgFiles;
}

describe('Build Output Image Tests', () => {
  let imgFiles: string[] = [];

  beforeAll(async () => {
    imgFiles = await findImgFiles(DIST_DIR);
  });

  describe('Image File Count', () => {
    it('should produce Image files', () => {
      expect(imgFiles.length).toBeGreaterThan(0);
    });

    it(`should have at least ${EXPECTED_IMG_FILES.min} image files`, () => {
      expect(imgFiles.length).toBeGreaterThanOrEqual(EXPECTED_IMG_FILES.min);
    });

    it(`should not exceed ${EXPECTED_IMG_FILES.max} image files`, () => {
      expect(imgFiles.length).toBeLessThanOrEqual(EXPECTED_IMG_FILES.max);
    });

    it('should count all generated image files', () => {
      // This test always passes but logs the files for visibility
      console.log(`\nGenerated ${imgFiles.length} image files:`);
      expect(true).toBe(true);
    });
  });

});


