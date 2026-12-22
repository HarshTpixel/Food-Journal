import fs from 'fs';
import path from 'path';

const HOST = 'food-journal-seo.vercel.app';
const KEY = 'tfj9c8e4b2a1d7f6e5c3b8a9d0e1f2a3';
const KEY_LOCATION = `https://${HOST}/${KEY}.txt`;

async function main() {
  const sitemapPath = path.resolve(process.cwd(), 'public/sitemap.xml');
  const sitemap = fs.readFileSync(sitemapPath, 'utf8');
  const urlList = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]);

  const payload = {
    host: HOST,
    key: KEY,
    keyLocation: KEY_LOCATION,
    urlList,
  };

  console.log(`Submitting ${urlList.length} URLs to IndexNow...`);
  const res = await fetch('https://api.indexnow.org/indexnow', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify(payload),
  });
  console.log(`IndexNow response: ${res.status} ${res.statusText}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
