import fs from 'fs';
import path from 'path';

const basePath = path.resolve(process.cwd(), 'src/data');

export function readJSON(file: string) {
  const filePath = path.join(basePath, file);
  if (!fs.existsSync(filePath)) return [];
  return JSON.parse(fs.readFileSync(filePath, 'utf8') || '[]');
}

export function writeJSON(file: string, data: any) {
  const filePath = path.join(basePath, file);
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf8');
}
