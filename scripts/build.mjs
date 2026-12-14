import { cp, readFile, readdir, rm, writeFile } from 'node:fs/promises';
import { writeEditorialSite } from './editorial.mjs';

const source = new URL('../public/', import.meta.url);
const output = new URL('../dist/', import.meta.url);
const analytics = '<script src="/directory/analytics.js" defer></script>';
const verificationFiles = new Set(['baidu_verify_Td7bVPrp1b.html']);

await rm(output, { recursive: true, force: true });
await cp(source, output, { recursive: true });
await writeEditorialSite(output);

for (const name of await readdir(output, { recursive: true })) {
  if (!name.endsWith('.html') || verificationFiles.has(name)) continue;
  const file = new URL(name.split('/').map(encodeURIComponent).join('/'), output);
  const html = await readFile(file, 'utf8');
  const head = /<head\b[^>]*>/i;
  if (!head.test(html)) {
    throw new Error(`The page ${name} needs a <head> for the site analytics tag.`);
  }

  let tagged = html.replace(head, `$&\n  ${analytics}`);
  if (name.startsWith('legacy/')) {
    const canonicalPath = name.replace(/index\.html$/, '').replace(/\.html$/, '');
    tagged = tagged.replace(head, `$&\n  <link rel="canonical" href="https://byr.wiki/${canonicalPath}">`);
    tagged = tagged.replace(
      /<\/body>/i,
      '<p style="margin:1rem;text-align:center"><a href="/privacy/">隐私与访问统计</a></p>\n$&',
    );
  }
  await writeFile(file, tagged, 'utf8');
}
