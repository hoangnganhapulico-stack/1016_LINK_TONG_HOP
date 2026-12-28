/* Học Checklist Contest - lấy mạng trước, mạng yếu quá 4 giây hoặc mất mạng thì mở bản đã lưu. © Hoàng Ngân - Kohnan Store 1016 */
var CACHE = "hoc-contest-v1";
self.addEventListener("install", function (e) { self.skipWaiting(); e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(["./", "../../08_TRO_LY_DIEU_HANH/kohnan_logo.png", "../../08_TRO_LY_DIEU_HANH/kohnan_mascot.png"]); })); });
self.addEventListener("activate", function (e) {
  e.waitUntil(caches.keys().then(function (ks) { return Promise.all(ks.filter(function (k) { return /^hoc-contest-/.test(k) && k !== CACHE; }).map(function (k) { return caches.delete(k); })); }).then(function () { return self.clients.claim(); }));
});
self.addEventListener("fetch", function (e) {
  var r = e.request, u = new URL(r.url);
  if (r.method !== "GET" || (u.origin !== self.location.origin && !/^fonts\./.test(u.hostname))) return;
  e.respondWith(caches.match(r, { ignoreSearch: true, ignoreVary: true }).then(function (cu) {
    var mang = fetch(r).then(function (res) { if (res && res.ok) { var c = res.clone(); caches.open(CACHE).then(function (ca) { ca.put(r, c); }); } return res; });
    if (!cu) return mang;
    return Promise.race([mang.catch(function () { return cu; }), new Promise(function (ok) { setTimeout(function () { ok(cu); }, 4000); })]);
  }));
});
