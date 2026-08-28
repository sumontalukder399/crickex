import fs from 'fs';
import path from 'path';
import { translateToEnglish } from '../src/i18n/LanguageContext';

const walk = (directory: string): string[] => fs.readdirSync(directory, { withFileTypes: true }).flatMap(entry =>
  entry.isDirectory() ? walk(path.join(directory, entry.name)) : [path.join(directory, entry.name)]
);

const residuals = new Set<string>();
for (const file of walk('src').filter(file => /\.tsx?$/.test(file) && !file.includes('LanguageContext'))) {
  const source = fs.readFileSync(file, 'utf8');
  for (const match of source.matchAll(/[\u0980-\u09ff][^\n<>"`{}]*/g)) {
    const original = match[0].trim();
    const translated = translateToEnglish(original);
    if (/[\u0980-\u09ff]/.test(translated)) residuals.add(`${file}: ${original} => ${translated}`);
  }
}

console.log([...residuals].join('\n'));
console.log(`RESIDUAL=${residuals.size}`);
