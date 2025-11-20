import { describe, it, expect, beforeAll } from "vitest";
import { readdir, readFile } from "fs/promises";
import { join } from "path";
import { HtmlValidate } from "html-validate";

// Configuration - adjust these for your project
const DIST_DIR = "dist/";
const EXPECTED_HTML_FILES = {
  min: 5, // Minimum expected HTML files
  max: 100, // Maximum expected (catches runaway generation)
};

// Pages you expect to exist
const REQUIRED_PAGES = [
  "index.html",
  // Add more expected pages:
  // '404.html',
  // 'about/index.html',
  // 'blog/index.html',
];

// HTML Validator configuration
const htmlValidate = new HtmlValidate({
  extends: ["html-validate:recommended"],
  rules: {
    // Customize rules as needed
    "no-trailing-whitespace": "off",
    "void-style": ["error", { style: "omit" }], // allows <meta ... > and not <meta />
    "no-inline-style": "off",
  },
});

// Helper to recursively find all HTML files
async function findHtmlFiles(dir: string): Promise<string[]> {
  const htmlFiles: string[] = [];

  async function walk(currentDir: string) {
    const entries = await readdir(currentDir, { withFileTypes: true });

    for (const entry of entries) {


      
      const fullPath = join(currentDir, entry.name);

      if (entry.isDirectory()) {
        await walk(fullPath);
      } else if (entry.name.endsWith(".html")) {
        // Store relative path from dist
        htmlFiles.push(fullPath.replace(DIST_DIR, ""));
      }
    }
  }

  await walk(dir);
  return htmlFiles;
}

describe("Build Output Tests", () => {
  let htmlFiles: string[] = [];

  beforeAll(async () => {
    htmlFiles = await findHtmlFiles(DIST_DIR);
  });

  describe("HTML File Count", () => {
    it("should produce HTML files", () => {
      expect(htmlFiles.length).toBeGreaterThan(0);
    });

    it(`should have at least ${EXPECTED_HTML_FILES.min} HTML files`, () => {
      expect(htmlFiles.length).toBeGreaterThanOrEqual(EXPECTED_HTML_FILES.min);
    });

    it(`should not exceed ${EXPECTED_HTML_FILES.max} HTML files`, () => {
      expect(htmlFiles.length).toBeLessThanOrEqual(EXPECTED_HTML_FILES.max);
    });

    it("should list all generated HTML files", () => {
      // This test always passes but logs the files for visibility
      console.log(`\nGenerated ${htmlFiles.length} HTML files:`);
      htmlFiles.forEach((file) => console.log(`  - ${file}`));
      expect(true).toBe(true);
    });
  });

  describe("Required Pages", () => {
    for (const page of REQUIRED_PAGES) {
      it(`should generate ${page}`, () => {
        expect(htmlFiles).toContain(page);
      });
    }
  });

  describe("HTML Validation", () => {
    it("should validate all HTML files", async () => {
      const errors: { file: string; messages: string[] }[] = [];

      for (const file of htmlFiles) {
        const filePath = join(DIST_DIR, file);
        const content = await readFile(filePath, "utf-8");
        const report = await htmlValidate.validateString(content);

        if (!report.valid) {
          errors.push({
            file,
            messages: report.results.flatMap((r) =>
              r.messages.map((m) => `Line ${m.line}: ${m.message}`)
            ),
          });
        }
      }

      if (errors.length > 0) {
        const errorReport = errors
          .map(
            (e) =>
              `\n${e.file}:\n${e.messages.map((m) => `  - ${m}`).join("\n")}`
          )
          .join("\n");

        expect.fail(
          `HTML validation failed for ${errors.length} file(s):${errorReport}`
        );
      }
    });

  });
  describe("Content Sanity Checks", () => {
    it("should have proper DOCTYPE in index.html", async () => {
      const indexPath = join(DIST_DIR, "index.html");
      const content = await readFile(indexPath, "utf-8");

      expect(content.trim().toLowerCase()).toMatch(/^<!doctype html>/);
    });

    it("should have meta charset in index.html", async () => {
      const indexPath = join(DIST_DIR, "index.html");
      const content = await readFile(indexPath, "utf-8");

      expect(content).toMatch(/<meta[^>]+charset/i);
    });

    it("should have a title tag in index.html", async () => {
      const indexPath = join(DIST_DIR, "index.html");
      const content = await readFile(indexPath, "utf-8");

      expect(content).toMatch(/<title>[^<]+<\/title>/i);
    });

    it("should have viewport meta tag in index.html", async () => {
      const indexPath = join(DIST_DIR, "index.html");
      const content = await readFile(indexPath, "utf-8");

      expect(content).toMatch(/<meta[^>]+viewport/i);
    });
  });
});
