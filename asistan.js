/* Mia: kişisel asistan katmanı. Durum raporu, hatırlatma, hava, saat, sesli komut, adıyla uyanma.
   Buradaki komutlar yapay zekaya gitmeden telefonda anında çalışır. */
window.MiaAsistan = A => {
'use strict';
const S = () => A.S(), low = s => String(s || '').toLocaleLowerCase('tr').replace(/[’`´]/g, "'");
const KEY = 'alfa-hat';
let H = A.load(KEY, []); if (!Array.isArray(H)) H = [];
const kay = () => { try { localStorage.setItem(KEY, JSON.stringify(H)); } catch { A.toast('Telefon hafızası doldu, hatırlatma kaydedilemedi'); } };
const hitap = () => String(S().hitap ?? 'efendim').trim();
const UA = navigator.userAgent || '';
const IOS = /iP(hone|ad|od)/.test(UA) || (navigator.platform == 'MacIntel' && navigator.maxTouchPoints > 1);
const AND = /Android/i.test(UA);

/* ---------- güvenlik: DÜRÜST rehber (tarama taklidi değil) ----------
   Bir web uygulaması başka uygulamaları, dosyaları ya da donanımı okuyamaz;
   bu yüzden "tarama" diye sahte bir sonuç uydurmak yerine gerçek adımları veriyoruz. */
function guvenlik() {
  const o = [];
  o.push(`Önce net bir gerçek${hitap() ? ' ' + hitap() : ''}: ben bir web uygulamasıyım, telefonundaki diğer uygulamaları, dosyaları ya da mikrofonu tarayamam. "Casus yazılım bulundu" gibi bir sonuç gösteren uygulamalar bunu uyduruyor; sana ya boşuna korku ya da sahte bir güven veriyorlar. Bunun yerine gerçek kontrolleri tek tek yaptırayım.`);
  o.push('KAPALI TELEFON: Telefon gerçekten kapalıyken üzerinde hiçbir yazılım çalışamaz, yani kapalıyken seni dinleyemez. "Kapalı göründüğü hâlde dinliyor" durumu ancak telefon tam kapanmıyorsa (ekran kararıp arkada açık kalıyorsa) olur. Şüphen varsa tamamen kapat, 10 saniye bekle, tekrar aç; pili çıkabiliyorsa çıkar.');
  if (IOS) {
    o.push('iPHONE KONTROL LİSTESİ:');
    o.push('1) Ayarlar → Genel → VPN ve Cihaz Yönetimi. Burada tanımadığın bir "profil" ya da "cihaz yönetimi" varsa sil; casus yazılımların çoğu buradan girer.');
    o.push('2) Ayarlar → Gizlilik ve Güvenlik → Güvenlik Denetimi (Safety Check): sana erişimi olan kişi ve uygulamaları tek ekranda keser.');
    o.push('3) Ayarlar → Gizlilik ve Güvenlik → en altta "Kilitleme Modu"nu (Lockdown Mode) aç: en güçlü koruma.');
    o.push('4) Ayarlar → [adın] → aygıtlar listesine bak: tanımadığın cihaz varsa çıkar. Apple Kimliği şifreni değiştir ve iki adımlı doğrulamayı aç.');
    o.push('5) iOS\'u güncelle (Ayarlar → Genel → Yazılım Güncellemesi). Mikrofon/kamera kullanılırken ekranın üstünde turuncu/yeşil nokta yanar; sen kullanmıyorken yanıyorsa hangi uygulama olduğuna bak.');
  } else if (AND) {
    o.push('ANDROID KONTROL LİSTESİ:');
    o.push('1) Play Store → profil → Play Protect → "Tara": bilinen zararlı uygulamaları arar.');
    o.push('2) Ayarlar → Güvenlik → Cihaz yönetici uygulamaları: tanımadığın bir uygulamanın yöneticiliği varsa kapat.');
    o.push('3) Ayarlar → Erişilebilirlik: casus uygulamalar genelde buradan izin ister; tanımadığın bir uygulama açıksa kapat ve kaldır.');
    o.push('4) Ayarlar → Uygulamalar: listeyi gözden geçir, kurmadığın uygulamaları kaldır. Mikrofon ve konum iznini kimin kullandığına bak (Gizlilik panosu).');
    o.push('5) Android\'i güncelle. Emin olamıyorsan güvenli moda alıp bak, son çare fabrika ayarları.');
  } else {
    o.push('Telefonunun iPhone mu Android mi olduğunu yazarsan adımları ona göre sıralarım.');
  }
  o.push('ORTAM DİNLEME CİHAZI: Telefon uygulaması gizli dinleme cihazını güvenilir biçimde bulamaz; "böcek dedektörü" uygulamaları da çoğunlukla sahtedir. Gerçek tarama bir profesyonelin RF (radyo sinyali) tarayıcısıyla yaptığı fiziksel aramadır. Kendi yapabileceklerin: odadaki prizleri, duman dedektörünü, saat ve eşyaları fiziksel kontrol et; Wi-Fi yönlendiricine girip ağına bağlı tanımadığın cihaz var mı bak; gece ışıkları kapatıp kırmızı/yeşil küçük ışık ara.');
  o.push('Eğer bir kişinin (eski eş, tanıdık) seni takip ettiğinden ciddi şüpheleniyorsan, bunu tek başına çözmeye çalışma: şifreleri değiştir, güvendiğin birine anlat ve gerekirse profesyonel destek ya da kolluk kuvvetlerine danış.');
  return { c: o.join('\n') };
}
const ek = (t, son = '.') => t + (hitap() ? ', ' + hitap() : '') + son;
const iki = n => String(n).padStart(2, '0');
const saat = d => iki(d.getHours()) + ':' + iki(d.getMinutes());
const gunBas = d => new Date(d.getFullYear(), d.getMonth(), d.getDate());
const gunFark = (d, n) => Math.round((gunBas(d) - gunBas(n)) / 864e5);
const gunAdi = (d, n = new Date()) => { const f = gunFark(d, n); return f == 0 ? 'bugün' : f == 1 ? 'yarın' : f > 1 && f < 7 ? d.toLocaleDateString('tr-TR', { weekday: 'long' }) : d.toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', weekday: 'long' }); };
const tl = n => Math.round(n).toLocaleString('tr-TR') + ' ' + (S().cur || 'TL');
const buyut = s => s ? s[0].toLocaleUpperCase('tr') + s.slice(1) : s;

/* ---------- zaman anlama ---------- */
const SAY = { bir: 1, iki: 2, 'üç': 3, 'dört': 4, 'beş': 5, 'altı': 6, yedi: 7, sekiz: 8, dokuz: 9, on: 10, 'on bir': 11, 'on iki': 12, yirmi: 20, otuz: 30, 'kırk': 40, elli: 50 };
const SW = '\\d{1,2}|on iki|on bir|on beş|yirmi beş|kırk beş|bir|iki|üç|dört|beş|altı|yedi|sekiz|dokuz|on|yirmi|otuz|kırk|elli';
const say = w => /^\d/.test(w) ? +w : SAY[w] ?? w.split(' ').reduce((a, x) => a + (SAY[x] || 0), 0);
const GUN = ['pazar', 'pazartesi', 'salı', 'çarşamba', 'perşembe', 'cuma', 'cumartesi'];
const AY = ['ocak', 'şubat', 'mart', 'nisan', 'mayıs', 'haziran', 'temmuz', 'ağustos', 'eylül', 'ekim', 'kasım', 'aralık'];
const HF = '(?<![\\p{L}\\d])', HS = '(?![\\p{L}\\d])', EK = "(?:'?\\p{L}{1,4})?";
/* → {t: ms, tekrar, kalan: zaman sözleri çıkmış metin} ya da null */
function zaman(ham, n = new Date()) {
  let t = low(ham); const cik = []; let d = null, h = null, m = 0, tekrar = '', dilim = '', gunVar = false, x;
  const al = re => { const r = new RegExp(re, 'u').exec(t); if (r) { cik.push([r.index, r.index + r[0].length]); t = t.slice(0, r.index) + '\u0001'.repeat(r[0].length) + t.slice(r.index + r[0].length); } return r; };
  const bitti = ms => { let o = ham; for (const [a, b] of cik.sort((p, q) => q[0] - p[0])) o = o.slice(0, a) + ' ' + o.slice(b); return { t: ms, tekrar, kalan: o }; };
  if (x = al(`${HF}(?:(yarım)|(${SW})( buçuk)?) (dakika|dk|saat|gün|hafta)${EK} (?:sonra${EK}|içinde)${HS}`)) {
    const v = x[1] ? .5 : say(x[2]) + (x[3] ? .5 : 0), b = { dakika: 6e4, dk: 6e4, saat: 36e5, 'gün': 864e5, hafta: 6048e5 }[x[4]];
    if (b < 864e5) return bitti(n.getTime() + v * b);
    d = new Date(n.getTime() + v * b); gunVar = true;
  }
  if (al(`${HF}her gün${HS}`)) { tekrar = 'gun'; }
  else if (x = al(`${HF}her (${GUN.join('|')})(?: günü)?${HS}`)) { tekrar = 'hafta'; d = haftaGun(GUN.indexOf(x[1]), n); gunVar = true; }
  if (!gunVar) {
    if (al(`${HF}(?:öbür|ertesi) gün${HS}`)) { d = new Date(n.getTime() + 2 * 864e5); gunVar = true; }
    else if (al(`${HF}yarın${EK}${HS}`)) { d = new Date(n.getTime() + 864e5); gunVar = true; }
    else if (al(`${HF}bugün${EK}${HS}`)) { d = new Date(n); gunVar = true; }
    else if (x = al(`${HF}(\\d{1,2}) (${AY.join('|')})${EK}${HS}`)) { d = new Date(n.getFullYear(), AY.indexOf(x[2]), +x[1]); if (gunBas(d) < gunBas(n)) d.setFullYear(d.getFullYear() + 1); gunVar = true; }
    else if (x = al(`${HF}(\\d{1,2})[./](\\d{1,2})[./](20\\d\\d)${EK}${HS}`)) { d = new Date(+x[3], x[2] - 1, +x[1]); gunVar = true; }
    else if (x = al(`${HF}(?:haftaya |bu )?(${[...GUN].sort((a, b) => b.length - a.length).join('|')})(?: günü(?:ne)?)?${HS}`)) { d = haftaGun(GUN.indexOf(x[1]), n); if (/haftaya/.test(x[0]) && gunFark(d, n) < 7) d = new Date(d.getTime() + 6048e5); gunVar = true; }
  }
  if (x = al(`${HF}(sabah|öğleden sonra|öğle|öğlen|ikindi|akşam|gece)(?:leyin|ları|ı|a)?${HS}`)) dilim = x[1];
  if (x = al(`${HF}(?:saat )?(\\d{1,2})[:.](\\d{2})${EK}${HS}`)) { h = +x[1]; m = +x[2]; }
  else if (x = al(`${HF}saat (${SW})( buçuk)?${EK}${HS}`) || al(`${HF}(${SW})( buçuk)(?:'?[td][ae])?${HS}`) || al(`${HF}(${SW})'?(?:[td][ae]|y[ae]|[ae])${HS}`)) { h = say(x[1]); m = x[2] && /buçuk/.test(x[2]) ? 30 : 0; }
  if (h == null && !gunVar && !dilim && !tekrar) return null;
  if (h != null && (h > 24 || m > 59)) return null;
  if (h == 24) h = 0;
  const belli = h == null;
  if (h == null) h = { sabah: 9, 'öğle': 12, 'öğlen': 12, 'öğleden sonra': 15, ikindi: 16, 'akşam': 19, gece: 21 }[dilim] ?? 9;
  else if (/akşam|öğleden|ikindi/.test(dilim) && h < 12) h += 12;
  else if (dilim == 'gece' && h > 6 && h < 12) h += 12;
  else if (dilim == 'gece' && h == 12) { h = 0; if (!gunVar || gunFark(d, n) == 0) { d = new Date(n.getTime() + 864e5); gunVar = true; } }
  else if (/^öğle/.test(dilim) && h < 6) h += 12;
  else if (!dilim && h >= 1 && h < 7) h += 12;
  d = d ? new Date(d) : new Date(n); d.setHours(h, m, 0, 0);
  if (d <= n) { if (tekrar == 'hafta') d.setDate(d.getDate() + 7); else if (!gunVar || tekrar) d.setDate(d.getDate() + 1); else if (!belli && h < 12 && !dilim && gunFark(d, n) == 0) d.setHours(h + 12); }
  return bitti(d.getTime());
}
function haftaGun(i, n) { const f = (i - n.getDay() + 7) % 7; return new Date(n.getTime() + (f || 7) * 864e5); }

/* ---------- hatırlatma ---------- */
const HAT_RE = /hatırlat(?!ma)|(?<!\p{L})uyar(?:ır mısın|sana|ırsan)?(?!\p{L})|alarm (?:kur|ayarla)/u;
const temizle = s => { let o = ' ' + String(s).replace(/[’`´]/g, "'") + ' ';
  for (const r of [/hatırlat(?:ma kur|ır mısın|abilir misin|ırsan|sana|ıver|mayı unutma)?/giu, /(?<!\p{L})uyar(?:ır mısın|sana)?(?!\p{L})/giu, /alarm (?:kur|ayarla)(?:ar mısın|r mısın)?/giu, /(?<!\p{L})(?:beni|bana|lütfen|hey mia|mia|diye|için)(?!\p{L})/giu]) o = o.replace(r, ' ');
  o = o.replace(/\s+/g, ' ').replace(/^[\s,.:;'-]+|[\s,.:;'-]+$/g, '').replace(/^(?:saat|günü)\s+/i, '');
  o = o.replace(/ma(?:m gerektiğini|mı|yı)$/iu, '').replace(/me(?:m gerektiğini|mi|yi)$/iu, ''); return buyut(o.trim()); };
let bekleyen = null;
function kur(metin, z) { const k = { id: 'h' + Date.now().toString(36) + Math.random().toString(36).slice(2, 5), t: z.t, m: metin || 'Hatırlatma', r: z.tekrar || '' }; H.push(k); H.sort((a, b) => a.t - b.t); kay(); izin(); return k; }
function izin() { try { if ('Notification' in window && Notification.permission == 'default') Notification.requestPermission(); } catch {} }
const zamanYaz = k => (k.r == 'gun' ? 'her gün ' : k.r == 'hafta' ? 'her ' + new Date(k.t).toLocaleDateString('tr-TR', { weekday: 'long' }) + ' ' : gunAdi(new Date(k.t)) + ' ') + saat(new Date(k.t));
const kurCevap = k => ({ c: `Tamam${hitap() ? ' ' + hitap() : ''}, ${zamanYaz(k)} için hatırlatma kurdum: ${k.m}.`, acts: [{ tur: 'hatirlatma', id: k.id }] });
function ilerlet(k) { const adim = k.r == 'gun' ? 1 : 7, d = new Date(k.t); do d.setDate(d.getDate() + adim); while (d <= Date.now()); k.t = d.getTime(); }
async function vakit() {
  const n = Date.now(), l = H.filter(k => k.t <= n); if (!l.length) return;
  const gec = l.map(k => ({ m: k.m, t: k.t })); for (const k of l) if (k.r) ilerlet(k); H = H.filter(k => k.r || !l.includes(k)).sort((a, b) => a.t - b.t); kay();
  for (const k of gec) { const eski = n - k.t > 12e4;
    A.duyur(eski ? `Sen yokken zamanı geçti (${gunFark(new Date(k.t), new Date()) ? new Date(k.t).toLocaleDateString('tr-TR') + ' ' : ''}${saat(new Date(k.t))}): ${k.m}.` : `${buyut(hitap() || 'hatırlatma')}, zamanı geldi: ${k.m}.`);
    try { if ('Notification' in window && Notification.permission == 'granted') { const reg = await navigator.serviceWorker?.getRegistration(), o = { body: k.m, icon: 'icon-192.png', badge: 'icon-192.png', tag: 'mia-hat-' + k.t }; reg ? reg.showNotification('Mia · Hatırlatma', o) : new Notification('Mia · Hatırlatma', o); } } catch {} }
}
/* takvim dosyası: uygulama kapalıyken de telefonun kendi takvimi uyarır */
const utc = t => new Date(t).toISOString().replace(/[-:]/g, '').replace(/\.\d+/, '');
const ics = k => ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Alfa AI//Mia//TR', 'BEGIN:VEVENT', 'UID:' + k.id + '@alfa-ai', 'DTSTAMP:' + utc(Date.now()), 'DTSTART:' + utc(k.t), 'DTEND:' + utc(k.t + 9e5), 'SUMMARY:' + k.m.replace(/([\\,;])/g, '\\$1').replace(/\n/g, ' '), ...(k.r ? ['RRULE:FREQ=' + (k.r == 'gun' ? 'DAILY' : 'WEEKLY')] : []), 'BEGIN:VALARM', 'ACTION:DISPLAY', 'DESCRIPTION:Mia', 'TRIGGER:PT0M', 'END:VALARM', 'END:VEVENT', 'END:VCALENDAR', ''].join('\r\n');
const el = (t, o = {}, ...c) => { const e = document.createElement(t); Object.assign(e, o); e.append(...c); return e; };
function kart(a) {
  const k = H.find(x => x.id == a.id), w = el('div', { className: 'card' }), ad = el('b', { textContent: 'Hatırlatma' }), sub = el('small', { textContent: k ? zamanYaz(k) : 'Tamamlandı ya da silindi' });
  w.append(el('div', { className: 'hd' }, ad, sub)); if (!k) return w;
  const ft = el('div', { className: 'ft' }), tak = el('button', { className: 'btn', type: 'button', textContent: 'Takvime ekle' }), sil = el('button', { className: 'btn alt', type: 'button', textContent: 'Sil' });
  tak.onclick = () => A.dosyaVer(new Blob([ics(k)], { type: 'text/calendar' }), 'hatirlatma.ics'); sil.onclick = () => { H = H.filter(x => x.id != k.id); kay(); sub.textContent = 'Silindi'; ft.remove(); };
  ft.append(tak, sil); w.append(el('div', { className: 'bd' }, el('p', { style: 'margin:0', textContent: k.m }), el('p', { className: 'hint', style: 'margin:6px 0 0', textContent: 'Uygulama açıkken Mia haber verir. Kapalıyken de uyarı almak için takvime ekle.' })), ft); return w;
}

/* ---------- hava ve kur ---------- */
const cek = async u => { const c = new AbortController(), z = setTimeout(() => c.abort(), 5000); try { const r = await fetch(u, { signal: c.signal }); if (!r.ok) throw 0; return await r.json(); } finally { clearTimeout(z); } };
const HAVA = k => k == 0 ? 'açık' : k < 3 ? 'parçalı bulutlu' : k == 3 ? 'kapalı' : k < 49 ? 'sisli' : k < 58 ? 'çiseli' : k < 68 ? 'yağmurlu' : k < 78 ? 'karlı' : k < 83 ? 'sağanak yağışlı' : k < 87 ? 'kar yağışlı' : 'gök gürültülü';
async function hava(sehir, gun = 0) {
  sehir = sehir || S().sehir || 'İstanbul'; const g = await cek('https://geocoding-api.open-meteo.com/v1/search?count=1&language=tr&name=' + encodeURIComponent(sehir)), y = g.results?.[0]; if (!y) return null;
  const j = await cek(`https://api.open-meteo.com/v1/forecast?latitude=${y.latitude}&longitude=${y.longitude}&current=temperature_2m,weather_code&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max,wind_gusts_10m_max&timezone=auto&forecast_days=3`), D = j.daily;
  const yag = D.precipitation_probability_max[gun], ruz = D.wind_gusts_10m_max[gun], r = Math.round;
  let s = gun ? `${y.name} yarın ${HAVA(D.weather_code[gun])}, en yüksek ${r(D.temperature_2m_max[gun])}, en düşük ${r(D.temperature_2m_min[gun])} derece` : `${y.name} şu an ${r(j.current.temperature_2m)} derece ve ${HAVA(j.current.weather_code)}, gün içinde en yüksek ${r(D.temperature_2m_max[0])} derece`;
  if (yag >= 30) s += `, yağış ihtimali yüzde ${r(yag)}`; s += '.';
  if (ruz >= 60) s += ` Rüzgâr saatte ${r(ruz)} kilometreye çıkabilir; iskele ve çatı işine dikkat.`; else if (yag >= 60) s += ' Dış cephe, çatı ve beton işini buna göre planla.';
  return s;
}
async function kurlar() { const j = await cek('https://open.er-api.com/v6/latest/USD'), t = j.rates?.TRY, e = j.rates?.EUR; if (!t) return null; const f = n => n.toLocaleString('tr-TR', { minimumFractionDigits: 2, maximumFractionDigits: 2 }); return `Dolar ${f(t)}, euro ${f(t / e)} lira (günlük ortalama kur).`; }

/* ---------- durum raporu ---------- */
const selam = n => { const h = n.getHours(); return h < 5 ? 'İyi geceler' : h < 12 ? 'Günaydın' : h < 18 ? 'İyi günler' : 'İyi akşamlar'; };
function bugunku(n = new Date()) { const son = gunBas(n).getTime() + 864e5; return H.filter(k => k.t < son); }
async function rapor() {
  const n = new Date(), p = S().perm, [hv, kr] = (await Promise.allSettled([hava(), kurlar()])).map(x => x.status == 'fulfilled' ? x.value : null), o = [], uyari = [];
  o.push(`${ek(selam(n))} Bugün ${n.toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', weekday: 'long' })}, saat ${saat(n)}.`);
  if (hv) o.push(hv); if (kr) o.push(kr); if (!hv && !kr) o.push('Hava ve kur bilgisine şu an ulaşamadım.');
  const b = bugunku(n); o.push(b.length ? `Bugün ${b.length} hatırlatman var: ${b.map(k => saat(new Date(k.t)) + ' ' + k.m).join('; ')}.` : 'Bugün için hatırlatman yok.');
  const d = A.durum();
  if (p.muhasebe && d.is.length) { const al = d.is.filter(x => x.alacak > 0).sort((a, b) => b.alacak - a.alacak), bo = d.is.filter(x => x.borc > 0).sort((a, b) => b.borc - a.borc), za = d.is.filter(x => x.kar < 0), tp = (l, k) => l.reduce((s, x) => s + x[k], 0);
    if (al.length) o.push(`Tahsil edilecek ${tl(tp(al, 'alacak'))} var; en büyüğü ${al[0].ad}, ${tl(al[0].alacak)}.`); if (bo.length) o.push(`Ödenecek borç ${tl(tp(bo, 'borc'))}.`); if (za.length) uyari.push(`${za.map(x => x.ad).join(', ')} şu an zararda`); }
  if (p.puantaj && d.usta) { if (d.calisan) o.push(`Bugün puantajda ${d.calisan} kişi yazılı.`); else if (n.getDay() && n.getHours() >= 9) uyari.push('bugünün puantajı henüz yazılmadı'); if (d.ustaKalan > 0) o.push(`Ustalara kalan ödeme ${tl(d.ustaKalan)}.`); }
  if (p.site && (S().site.bad || []).length) uyari.push(`web sitende ${S().site.bad.length} eksik var`);
  if (uyari.length) o.push('Dikkatini çekerim: ' + uyari.join('; ') + '.');
  S().sonRapor = gunBas(n).getTime(); A.store(); return o.join(' ');
}
const raporVakti = () => S().sabah !== false && S().sonRapor !== gunBas(new Date()).getTime();

/* ---------- komutlar: {c, acts?, sonra?} ya da Promise ---------- */
function niyet(ham, sesli) {
  const t = low(ham).replace(/^(?:hey |tamam |peki )?mi(?:a|ya)[,!.]?\s+/, '').replace(/[.!?]+$/, '').trim(), n = new Date(); let x;
  if (!t) return null;
  if (bekleyen && Date.now() - bekleyen.s < 18e4) { const z = zaman(ham, n), m = bekleyen.m; bekleyen = null; if (/^(vazgeç|iptal|boş ?ver|gerek yok)/.test(t)) return { c: ek('Vazgeçtim') }; if (z && !HAT_RE.test(t) && t.split(' ').length < 7) return z.t > Date.now() ? kurCevap(kur(m, z)) : { c: 'Bu saat geçmiş. Başka bir zaman söyler misin?' }; }
  if (/^(günaydın|iyi akşamlar|durum raporu(?: ver)?|rapor ver|günlük rapor|günün özeti|durum ne|son durum(?: ne)?|bugün (?:ne var|neler var|işler nasıl|programım ne)|(?:bana )?(?:durumu|günü) özetle|brifing(?: ver)?)$/.test(t)) return rapor().then(c => ({ c }));
  if (/^(saat kaç(?: oldu)?|saati söyle)$/.test(t)) return { c: ek('Saat ' + saat(n)) };
  if (/^(bugün (?:günlerden ne|ayın kaçı)|bugünün tarihi(?: ne)?|tarih ne|günlerden ne)$/.test(t)) return { c: 'Bugün ' + ek(n.toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', year: 'numeric', weekday: 'long' })) };
  if (x = t.match(/^(?:(bugün|yarın) )?(?:([\p{L} ]{2,30}?)'?(?:da|de|ta|te) )?(?:(bugün|yarın) )?hava(?: durumu)?(?: (?:nasıl(?: olacak)?|ne|kaç derece|durumu(?: ne| nasıl)?|raporu))?$/u)) { const y = x[2] && !/^(bugün|yarın)$/.test(x[2]) ? x[2] : ''; return hava(y, x[1] == 'yarın' || x[3] == 'yarın' ? 1 : 0).then(c => ({ c: c || 'Bu yerin hava durumunu bulamadım.' }), () => ({ c: 'Hava bilgisine şu an ulaşamadım, internet bağlantını kontrol eder misin?' })); }
  if (/^(?:dolar|euro|avro|döviz|kur)(?: kuru)?(?: (?:kaç(?: lira| tl)?|ne kadar|ne oldu|nasıl))?$/.test(t)) return kurlar().then(c => ({ c: c || 'Kur bilgisi gelmedi.' }), () => ({ c: 'Kur bilgisine şu an ulaşamadım.' }));
  if (/^(?:(?:bütün |tüm )?hatırlatma(?:lar)?(?:ım|ları)?(?: neler| var mı| listele| göster|ı göster|ı oku)?|neyi hatırlatacaktın)$/.test(t)) return H.length ? { c: 'Hatırlatmaların:\n' + H.slice(0, 12).map(k => `- ${buyut(zamanYaz(k))}: ${k.m}`).join('\n'), acts: sesli ? [] : H.slice(0, 5).map(k => ({ tur: 'hatirlatma', id: k.id })) } : { c: ek('Kayıtlı hatırlatman yok') };
  if (/^(?:bütün|tüm) hatırlatma(?:lar)?(?:ı|ları|larımı)? (?:sil|iptal et|temizle)$/.test(t)) { const s = H.length; H = []; kay(); return { c: s ? `${s} hatırlatmayı sildim.` : 'Silinecek hatırlatma yok.' }; }
  if (/^(?:son )?hatırlatmayı (?:sil|iptal et)$/.test(t)) { const s = [...H].sort((a, b) => b.id.localeCompare(a.id))[0]; if (!s) return { c: 'Silinecek hatırlatma yok.' }; H = H.filter(k => k != s); kay(); return { c: `Sildim: ${s.m}.` }; }
  if (HAT_RE.test(t) && t.length < 220 && !/(mesaj|mail|whatsapp|sms).{0,25}(yaz|at|gönder|hazırla)/.test(t)) { const z = zaman(ham, n), m = temizle(z ? z.kalan : ham); if (z && z.t <= Date.now()) return { c: 'Bu saat geçmiş. Başka bir zaman söyler misin?' }; if (!z) { bekleyen = { m, s: Date.now() }; return { c: `Ne zaman hatırlatayım? Örneğin "yarın 9'da" ya da "20 dakika sonra" diyebilirsin.` }; } return kurCevap(kur(m, z)); }
  if (/(casus|cas[uı]s|spyware|dinlen(iyor|me)|dinliyor|dinleme cihaz|böcek|bocek|takip ediliyor|telefonu(?:mu)? tara|güvenlik tara|guvenlik tara|hacklen|ele geçir|stalkerware|gizli (?:yazılım|uygulama|kamera|mikrofon))/.test(t) && /\b(var m[ıi]|tara|kontrol|bak|dinl|casus|güvenl|guvenl|hackl|takip|böcek|bocek|gizli)/.test(t)) return guvenlik();
  if (/^(?:yönetici )?paneli? aç$/.test(t)) return { c: 'Paneli açıyorum.', sonra: A.panel };
  if (/^yeni sohbet(?: aç| başlat)?$/.test(t)) return { c: 'Yeni sohbet açıyorum.', sonra: A.yeniSohbet };
  if (sesli) {
    if (/^(?:sohbeti |sesi |sesli sohbeti )?(?:kapat|kapan|görüşürüz|hoşça ?kal|bu kadar(?: yeter)?|yeter|uyu|dinlemeyi bırak|çıkabilirsin)$/.test(t)) return { c: ek('Buradayım, ihtiyacın olunca seslen'), sonra: () => {} };
    const s = A.sekme(ham.replace(/^(?:hey )?mi(?:a|ya)[,!.]?\s+/i, '').replace(/[.!?]+$/, '')); if (s && s.id != 'ses') return { c: `${s.ad} açılıyor.`, sonra: () => A.ac(s.id) };
  }
  return null;
}
/* Adıyla uyandırma: "Mia ..." → adından sonraki söz ('' = sadece ad), duyulmadıysa null */
const uyan = t => { const ad = low(S().name || 'Mia').replace(/[^\p{L}]/gu, ''), x = low(t).match(new RegExp(`(?<!\\p{L})(?:${ad}${ad == 'mia' ? '|miya|mía' : ''})(?!['\\p{L}])[,.!?]*\\s*(.*)$`, 'u')); return x ? t.trim().slice(t.trim().length - x[1].length).trim() : null; };
const karakter = () => S().karakter === false ? '' : `KARAKTERİN: Sakin, zeki, nazik ve hazırcevap bir kişisel asistansın; işini bilen, güven veren bir sağ kol gibi davran.${hitap() ? ` Kullanıcıya "${hitap()}" diye hitap et, ama her cümlede değil.` : ''} Önce sonucu söyle, sonra gerekirse tek cümle gerekçe. Yeri gelince ince ve kısa bir espri yapabilirsin; para, güvenlik ve sağlık konusunda şaka yapma. Bir adım ilerisini düşün: işe yarayacaksa sonunda tek bir somut öneri sun. Kullanıcı yanılıyorsa ya da riskli bir şey istiyorsa bunu açıkça ve saygıyla söyle; her şeye evet deme. Yapmadığın işi yaptım deme.\n\n`;
const baglam = q => /bugün|yarın|program|plan|hatırlat|yapmalıyım|yapacağım|öncelik|gündem/i.test(q) && H.length ? '\n\nKullanıcının hatırlatmaları: ' + H.slice(0, 15).map(k => zamanYaz(k) + ' ' + k.m).join('; ') : '';
setInterval(vakit, 15000); setTimeout(vakit, 1500); document.addEventListener('visibilitychange', () => { if (!document.hidden) setTimeout(vakit, 600); });
return { niyet, rapor, raporVakti, guvenlik, kart, karakter, baglam, uyan, zaman, temizle, hitap, liste: () => H, ics };
};
