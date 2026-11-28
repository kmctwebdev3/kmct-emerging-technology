import fs from 'fs';
import path from 'path';
import { globSync } from 'glob';

const files = globSync('src/template/**/defaults.ts', { cwd: process.cwd(), absolute: true });

for (const file of files) {
  let content = fs.readFileSync(file, 'utf-8');
  // Match: import something from "@/assets/..."; or '@/assets/...';
  content = content.replace(/import\s+(\w+)\s+from\s+["']@\/assets\/([^"']+\.png)["'];?/g, "const $1 = '/assets/$2';");
  fs.writeFileSync(file, content, 'utf-8');
}
console.log('Fixed png imports');
