import https from 'https';
import { SEED_POSTS } from '../data/seedPosts.js';

const check = (url) =>
  new Promise((resolve) => {
    https
      .get(url, { timeout: 15000 }, (res) => {
        resolve({ ok: res.statusCode === 200 });
        res.resume();
      })
      .on('error', () => resolve({ ok: false }));
  });

let bad = 0;
for (const p of SEED_POSTS) {
  const { ok } = await check(p.image);
  if (!ok) {
    bad++;
    console.log('FAIL:', p.title, p.image);
  }
}
console.log(bad === 0 ? `All ${SEED_POSTS.length} images OK` : `${bad} failed`);
