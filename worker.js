// Alfa AI köprüsü (Cloudflare Worker)
// Görevi: tarayıcının doğrudan bağlanamadığı yapay zeka servislerine (NVIDIA Nemotron,
// Cerebras vb.) Mia'nın isteğini iletmek ve web sitesi kontrolü için sayfa getirmek.
// Anahtar saklamaz, kayıt tutmaz. Kurulum: KURULUM.md

// Köprüyü yalnızca bu adreslerden açılan uygulama kullanabilir.
const IZINLI_ADRESLER = [
  'https://hvsg9sgfmn-del.github.io',
];

// İsteklerin iletilebileceği yapay zeka servisleri.
// Panelde kendi eklediğin bir servis varsa adresini buraya ekle (örn. 'api.ornek.com').
const IZINLI_SERVISLER = [
  'integrate.api.nvidia.com',
  'api.cerebras.ai',
  'api.groq.com',
  'openrouter.ai',
  'api.mistral.ai',
  'router.huggingface.co',
  'api.sambanova.ai',
  'api.cohere.ai',
  'api.cohere.com',
  'models.github.ai',
  'routellm.abacus.ai',
  'generativelanguage.googleapis.com',
  'api.openai.com',
  'api.deepseek.com',
  'api.together.xyz',
  'vincen.space',
  'pollinations.ai',
];

const SAYFA_SINIRI = 3_000_000; // web sitesi kontrolünde en fazla 3 MB

function cors(origin) {
  return {
    'Access-Control-Allow-Origin': origin || '*',
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization, x-goog-api-key',
    'Access-Control-Expose-Headers': 'x-mia-status, x-mia-ms',
    'Access-Control-Max-Age': '86400',
    'Vary': 'Origin',
  };
}

const servisIzinli = host =>
  IZINLI_SERVISLER.some(s => host === s || host.endsWith('.' + s));

const yerelAdres = host =>
  /^(localhost|0\.0\.0\.0|127\.|10\.|192\.168\.|169\.254\.|172\.(1[6-9]|2\d|3[01])\.|\[?::1\]?$|.*\.local$|.*\.internal$)/i.test(host);

function cevap(govde, durum, origin, ek = {}) {
  return new Response(govde, { status: durum, headers: { ...cors(origin), 'Content-Type': 'text/plain; charset=utf-8', ...ek } });
}

export default {
  async fetch(request) {
    const url = new URL(request.url);
    const origin = request.headers.get('Origin') || '';
    const izinli = !origin || IZINLI_ADRESLER.includes(origin) || /^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(origin);
    if (!izinli) return cevap('Bu köprü sadece Alfa AI içindir.', 403, 'null');

    if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers: cors(origin) });

    const yol = url.pathname.replace(/\/+$/, '');

    // Köprü çalışıyor mu?
    if (yol.endsWith('/ping') || (yol === '' && request.method === 'GET' && !url.searchParams.has('u'))) {
      return cevap('mia-kopru', 200, origin);
    }

    const hedefYazi = url.searchParams.get('u') || '';
    let hedef;
    try { hedef = new URL(hedefYazi); } catch { return cevap('Geçersiz adres', 400, origin); }
    if (!/^https?:$/.test(hedef.protocol) || yerelAdres(hedef.hostname)) return cevap('Bu adrese izin yok', 400, origin);

    // Web sitesi kontrolü: sayfayı getir
    if (yol.endsWith('/site')) {
      if (request.method !== 'GET') return cevap('Sadece GET', 405, origin);
      const t0 = Date.now();
      try {
        const r = await fetch(hedef.href, {
          redirect: 'follow',
          headers: { 'User-Agent': 'Mozilla/5.0 (compatible; MiaSiteKontrol/1.0)', 'Accept': 'text/html,*/*' },
        });
        const ms = Date.now() - t0;
        const metin = (await r.text()).slice(0, SAYFA_SINIRI);
        return cevap(metin, 200, origin, { 'x-mia-status': String(r.status), 'x-mia-ms': String(ms) });
      } catch (e) {
        return cevap('Sayfa açılamadı: ' + e.message, 502, origin);
      }
    }

    // Yapay zeka isteğini ilet
    if (request.method !== 'POST') return cevap('Sadece POST', 405, origin);
    if (hedef.protocol !== 'https:' || !servisIzinli(hedef.hostname)) {
      return cevap('Bu servis köprüde tanımlı değil: ' + hedef.hostname + ' (worker.js içindeki IZINLI_SERVISLER listesine ekle)', 403, origin);
    }
    const basliklar = new Headers();
    for (const h of ['content-type', 'authorization', 'x-goog-api-key', 'accept']) {
      const v = request.headers.get(h);
      if (v) basliklar.set(h, v);
    }
    try {
      const r = await fetch(hedef.href, { method: 'POST', headers: basliklar, body: await request.arrayBuffer() });
      const h = new Headers(cors(origin));
      const ct = r.headers.get('content-type');
      if (ct) h.set('Content-Type', ct);
      h.set('Cache-Control', 'no-store');
      return new Response(r.body, { status: r.status, headers: h });
    } catch (e) {
      return cevap('Servise ulaşılamadı: ' + e.message, 502, origin);
    }
  },
};
