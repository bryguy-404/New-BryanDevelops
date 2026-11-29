// Tells Bing (and other IndexNow search engines) which pages changed.
// Usage: npm run indexnow            -> submits every URL in the live sitemap
//        npm run indexnow -- <url>…  -> submits only the URLs given
const host = 'bryandevelops.com';
const key = '1b2faa38a79d0a2d582746fb64d379fd'; // public by design: served at https://bryandevelops.com/<key>.txt

let urlList = process.argv.slice(2);
if (urlList.length === 0) {
  const xml = await (await fetch(`https://${host}/sitemap.xml`)).text();
  urlList = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(match => match[1]);
}
if (urlList.length === 0) throw new Error('No URLs to submit');

const response = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host, key, keyLocation: `https://${host}/${key}.txt`, urlList }),
});
console.log(`IndexNow: HTTP ${response.status} for ${urlList.length} URL(s)`);
if (!response.ok) {
  console.error(await response.text());
  process.exit(1);
}
