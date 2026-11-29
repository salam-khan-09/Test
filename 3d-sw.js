/* AH Habib — 3D ভিউ অফলাইন সার্ভিস ওয়ার্কার।  সাইটে রাখো: 3d-sw.js (index.html এর পাশে)
   শুধু /3d- দিয়ে শুরু হওয়া পেজ নিয়ে কাজ করে; মূল অ্যাপে কোনো প্রভাব নেই।
   সেভ করা কপি সাথে সাথে খোলে, আর ইন্টারনেট থাকলে পেছনে নতুন কপি নামিয়ে রাখে
   (আপডেট করা ফাইল পরের বার খুললে দেখা যায়)। */
const CACHE = 'ah-3d-v1';

self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));

/* /3d-human ও /3d-human.html — দুটোই একই কপি */
function keyFor(request){
  const u = new URL(request.url);
  let p = u.pathname;
  if (request.mode === 'navigate' && !/\/$|\.[a-z0-9]+$/i.test(p)) p += '.html';
  return u.origin + p;
}

async function download(request, key, cache){
  const res = await fetch(request.url, { cache:'no-cache' });
  if (!res.ok) return res;
  const body = await res.blob();
  const type = res.headers.get('Content-Type') || '';
  const copy = new Response(body, { status:200, headers:{ 'Content-Type':type } });
  // ফাইল না থাকলে সাইট মূল অ্যাপ ফেরত দিতে পারে — সেটা 3D হিসেবে সেভ করা হবে না
  if (!(type.includes('text/html') && (await body.text()).includes('id="bnav"'))) await cache.put(key, copy.clone());
  return copy;
}

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || !req.url.startsWith(self.registration.scope)) return;
  const key = keyFor(req);
  const cacheP = caches.open(CACHE);
  const hitP = cacheP.then(c => c.match(key));
  const netP = Promise.all([cacheP, hitP]).then(([c]) => download(req, key, c));
  e.waitUntil(netP.catch(() => {}));
  e.respondWith(hitP.then(hit => hit || netP.catch(() => new Response(
    '<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><body style="font-family:sans-serif;background:#08176a;color:#fff;text-align:center;padding:60px 20px"><h2>এই 3D ভিউটি এখনো সেভ করা হয়নি</h2><p>একবার ইন্টারনেট চালু করে খুলুন, তারপর অফলাইনেও দেখা যাবে।</p></body>',
    { status:503, headers:{ 'Content-Type':'text/html; charset=utf-8' } }))));
});
