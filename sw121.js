/* v121 leve: monta cada asset dos pedacos ja publicados no
   repositorio, so quando o aplicativo pede, uma vez so, e guarda
   pronto no aparelho. A abertura nao baixa asset nenhum. */
var GROUPS121 = [["g0_0.txt", "g0_1.txt"], ["g1_0.txt"], ["g2_0.txt"], ["g3_0.txt", "g3_1.txt", "g3_2.txt", "g3_3.txt", "g3_4.txt", "g3_5.txt"], ["g4_0.txt", "g4_1.txt", "g4_2.txt", "g4_3.txt", "g4_4.txt", "g4_5.txt", "g4_6.txt"], ["g5_0.txt", "g5_1.txt", "g5_2.txt", "g5_3.txt", "g5_4.txt", "g5_5.txt"], ["g6_0.txt"], ["g0_0.txt", "g0_1.txt"], ["g7_0.txt", "g7_1.txt"], ["g1_0.txt"], ["g8_0.txt"], ["g0_0.txt", "g0_1.txt"], ["g3_0.txt", "g3_1.txt", "g3_2.txt", "g3_3.txt", "g3_4.txt", "g3_5.txt"], ["g1_0.txt"], ["g1_0.txt"], ["g8_0.txt"], ["g2_0.txt"], ["g7_0.txt", "g7_1.txt"], ["g4_0.txt", "g4_1.txt", "g4_2.txt", "g4_3.txt", "g4_4.txt", "g4_5.txt", "g4_6.txt"], ["g9_0.txt"], ["g9_0.txt"], ["g10_0.txt"], ["g11_0.txt"], ["g12_0.txt", "g12_1.txt"], ["g5_0.txt", "g5_1.txt", "g5_2.txt", "g5_3.txt", "g5_4.txt", "g5_5.txt"], ["g13_0.txt"], ["g13_0.txt"], ["g14_0.txt"], ["g15_0.txt"], ["h99_29_0.txt", "h99_29_1.txt"], ["h99_30_0.txt", "h99_30_1.txt"], ["h94_31_0.txt"], ["h99_32_0.txt", "h99_32_1.txt", "h99_32_2.txt", "h99_32_3.txt", "h99_32_4.txt", "h99_32_5.txt", "h99_32_6.txt", "h99_32_7.txt"], ["g20_0.txt"], ["g21_0.txt"], ["g22_0.txt"], ["g23_0.txt"], ["g24_0.txt"], ["g25_0.txt"], ["g26_0.txt"], ["g27_0.txt"], ["g28_0.txt"], ["g29_0.txt"], ["g30_0.txt"], ["g31_0.txt"], ["g32_0.txt"], ["g33_0.txt"], ["g34_0.txt"], ["g35_0.txt"], ["g36_0.txt"], ["g37_0.txt"], ["g38_0.txt"], ["g39_0.txt"], ["g40_0.txt"], ["g41_0.txt"], ["g42_0.txt"], ["g43_0.txt"], ["g44_0.txt"], ["g45_0.txt"], ["g46_0.txt"], ["g47_0.txt"], ["g48_0.txt"], ["g49_0.txt"], ["g50_0.txt"], ["g51_0.txt"], ["g52_0.txt"], ["g53_0.txt"], ["g54_0.txt"], ["g55_0.txt"], ["g56_0.txt"], ["g57_0.txt"], ["g58_0.txt"], ["g59_0.txt"], ["g60_0.txt"], ["g61_0.txt"], ["g61_0.txt"], ["g60_0.txt"], ["g62_0.txt"], ["g63_0.txt"], ["g64_0.txt"], ["g62_0.txt"], ["g65_0.txt"], ["g66_0.txt"], ["g63_0.txt"], ["g67_0.txt"], ["g68_0.txt"]];
var TYPES121 = ["application/octet-stream", "image/jpeg", "image/jpeg", "application/octet-stream", "application/octet-stream", "application/octet-stream", "application/javascript", "application/octet-stream", "application/octet-stream", "image/jpeg", "image/jpeg", "application/octet-stream", "application/octet-stream", "image/jpeg", "image/jpeg", "image/jpeg", "image/jpeg", "application/octet-stream", "application/octet-stream", "image/jpeg", "image/jpeg", "image/jpeg", "image/jpeg", "application/octet-stream", "application/octet-stream", "image/jpeg", "image/jpeg", "image/jpeg", "image/jpeg", "image/jpeg", "image/jpeg", "image/jpeg", "application/octet-stream", "application/octet-stream", "application/octet-stream", "application/octet-stream", "application/octet-stream", "application/octet-stream", "application/octet-stream", "application/octet-stream", "application/octet-stream", "application/octet-stream", "application/octet-stream", "application/octet-stream", "application/octet-stream", "application/octet-stream", "application/octet-stream", "application/octet-stream", "application/octet-stream", "application/octet-stream", "application/octet-stream", "application/octet-stream", "application/octet-stream", "application/octet-stream", "application/octet-stream", "application/octet-stream", "application/octet-stream", "application/octet-stream", "application/octet-stream", "application/octet-stream", "application/octet-stream", "application/octet-stream", "application/octet-stream", "application/octet-stream", "application/octet-stream", "application/octet-stream", "application/octet-stream", "application/octet-stream", "application/octet-stream", "application/octet-stream", "application/octet-stream", "application/octet-stream", "application/octet-stream", "application/octet-stream", "image/jpeg", "image/jpeg", "application/octet-stream", "image/jpeg", "image/jpeg", "application/octet-stream", "image/jpeg", "image/jpeg", "application/octet-stream", "image/jpeg", "image/jpeg", "application/octet-stream"];
self.addEventListener("install", function (e) { self.skipWaiting(); });
self.addEventListener("activate", function (e) {
  e.waitUntil(self.clients.claim());
});
function bytes121(b64) {
  var bin = atob(b64), out = new Uint8Array(bin.length);
  for (var i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
}
self.addEventListener("fetch", function (e) {
  var url = new URL(e.request.url);
  var m = url.pathname.match(/\/a121\/(\d+)/);
  if (!m || url.origin !== self.location.origin) return;
  var i = Number(m[1]);
  if (!GROUPS121[i]) return;
  e.respondWith((async function () {
    var cache = await caches.open("a121-v1");
    var key = new URL("a121/" + i, self.registration.scope).href;
    var hit = await cache.match(key);
    if (hit) return hit;
    var parts = await Promise.all(GROUPS121[i].map(async function (f) {
      var r = await fetch(new URL(f, self.registration.scope).href);
      if (!r.ok) throw new Error("http " + r.status + " " + f);
      return (await r.text()).trim();
    }));
    var resp = new Response(bytes121(parts.join("")), {
      headers: { "Content-Type": TYPES121[i], "Cache-Control": "public, max-age=31536000, immutable" }
    });
    cache.put(key, resp.clone()).catch(function () {});
    return resp;
  })());
});
