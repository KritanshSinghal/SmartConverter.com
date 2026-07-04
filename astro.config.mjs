// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

/**
 * Returns the actual last modified Date for a given page URL based on its source files.
 * @param {string} urlStr
 * @returns {Date}
 */
function getPageLastMod(urlStr) {
  try {
    const url = new URL(urlStr);
    let pathname = url.pathname;
    
    // Normalize pathname (remove leading and trailing slashes)
    pathname = pathname.replace(/^\/|\/$/g, '');

    // Map the pathname to the primary source file(s) responsible for its content
    if (pathname === '') {
      const indexPage = path.join(__dirname, 'src/pages/index.astro');
      if (fs.existsSync(indexPage)) {
        return fs.statSync(indexPage).mtime;
      }
    } else if (pathname.startsWith('convert')) {
      // Convert routes depend on dynamic slug rendering code and database file
      const filesToTrack = [
        'src/pages/convert/[...slug].astro',
        'src/data/converters.ts',
        'src/components/ConverterPage.astro'
      ];
      let maxMtime = 0;
      for (const file of filesToTrack) {
        const fullPath = path.join(__dirname, file);
        if (fs.existsSync(fullPath)) {
          const mtime = fs.statSync(fullPath).mtime.getTime();
          if (mtime > maxMtime) {
            maxMtime = mtime;
          }
        }
      }
      if (maxMtime > 0) {
        return new Date(maxMtime);
      }
    } else {
      // Map other routes directly, e.g. /about -> src/pages/about.astro
      const possibleFile = `src/pages/${pathname}.astro`;
      const fullPath = path.join(__dirname, possibleFile);
      if (fs.existsSync(fullPath)) {
        return fs.statSync(fullPath).mtime;
      }
    }

    // Default fallback to index.astro modified time or current build time
    const defaultPage = path.join(__dirname, 'src/pages/index.astro');
    if (fs.existsSync(defaultPage)) {
      return fs.statSync(defaultPage).mtime;
    }
  } catch (e) {
    console.error('Error determining lastmod for', urlStr, e);
  }
  return new Date();
}

// https://astro.build/config
export default defineConfig({
  site: 'https://smartconvetr.com',
  devToolbar: {
    enabled: false
  },
  integrations: [
    sitemap({
      serialize(item) {
        item.lastmod = getPageLastMod(item.url).toISOString();
        return item;
      }
    })
  ],
  vite: {
    plugins: [tailwindcss()]
  }
});