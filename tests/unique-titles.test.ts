import { describe, it, expect, beforeAll } from 'vitest';
import { readdir, readFile } from 'fs/promises';
import { join } from 'path';

const DIST_DIR = 'dist/';

// Helper to recursively find all HTML files
async function findHtmlFiles(dir: string): Promise<string[]> {
  const htmlFiles: string[] = [];
  
  async function walk(currentDir: string) {
    const entries = await readdir(currentDir, { withFileTypes: true });
    
    for (const entry of entries) {
      const fullPath = join(currentDir, entry.name);
      
      if (entry.isDirectory()) {
        await walk(fullPath);
      } else if (entry.name.endsWith('.html')) {
        htmlFiles.push(fullPath.replace(DIST_DIR, ''));
      }
    }
  }
  
  await walk(dir);
  return htmlFiles;
}

// Extract and normalize title from HTML content
function extractTitle(html: string): string | null {
  const match = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
  if (!match) return null;
  
  // Normalize whitespace (like your CLI approach)
  return match[1].replace(/\s+/g, ' ').trim();
}

describe('Unique Titles', () => {
  let titleMap: Map<string, string[]>;

  beforeAll(async () => {
    const htmlFiles = await findHtmlFiles(DIST_DIR);
    titleMap = new Map();

    for (const file of htmlFiles) {
      const content = await readFile(join(DIST_DIR, file), 'utf-8');
      const title = extractTitle(content);
      
      if (title) {
        const files = titleMap.get(title) || [];
        files.push(file);
        titleMap.set(title, files);
      }
    }
  });

  it('should have unique titles across all pages', () => {
    const duplicates: { title: string; files: string[] }[] = [];

    for (const [title, files] of titleMap) {
      if (files.length >= 2) {
        duplicates.push({ title, files });
      }
    }

    if (duplicates.length > 0) {
      const report = duplicates
        .map(d => `\n"${d.title}" (${d.files.length} occurrences):\n${d.files.map(f => `  - ${f}`).join('\n')}`)
        .join('\n');
      
      expect.fail(`Found ${duplicates.length} duplicate title(s):${report}`);
    }
  });

  it('should list all titles for review', () => {
    // This test always passes but logs titles for visibility
    console.log(`\nFound ${titleMap.size} unique titles:`);
    
    const sortedTitles = [...titleMap.entries()].sort((a, b) => 
      a[0].localeCompare(b[0])
    );
    
    for (const [title, files] of sortedTitles) {
      const count = files.length > 1 ? ` (×${files.length})` : '';
      console.log(`  "${title}"${count}`);
    }
    
    expect(true).toBe(true);
  });
});
