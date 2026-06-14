import * as fs from 'fs';
import * as path from 'path';

function findFilesSystemWide(dir: string, depth = 0) {
  if (depth > 5) return; // avoid deep recursion
  try {
    const files = fs.readdirSync(dir);
    for (const file of files) {
      const fullPath = path.join(dir, file);
      try {
        const stat = fs.statSync(fullPath);
        if (stat.isDirectory()) {
          if (file !== 'node_modules' && file !== '.git' && file !== 'dist' && file !== 'proc' && file !== 'sys' && file !== 'dev') {
            findFilesSystemWide(fullPath, depth + 1);
          }
        } else {
          if (file.toLowerCase().includes('aravli') || file.toLowerCase().includes('aravali') || file.toLowerCase().includes('logo') || file.toLowerCase().includes('dandiya')) {
            console.log(`[FOUND FILE] ${fullPath} (${(stat.size / 1024).toFixed(1)} KB)`);
          }
        }
      } catch (err) {
        // ignore errors for specific files
      }
    }
  } catch (err) {
    // ignore directory read errors
  }
}

console.log('Searching system-wide for files related to aravli, aravali, logo, dandiya...');
findFilesSystemWide('.');
console.log('Done scanning.');
