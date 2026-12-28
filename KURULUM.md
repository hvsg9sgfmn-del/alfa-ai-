# Köprü kurulumu (NVIDIA Nemotron ve Cerebras için)

NVIDIA Nemotron ve Cerebras, telefondaki uygulamadan doğrudan bağlanmaya izin vermiyor. Araya ücretsiz bir Cloudflare köprüsü koyarsın. Bir kez kurulur, telefondan yapılabilir, yaklaşık 5 dakika sürer.

Köprü anahtarlarını saklamaz ve kayıt tutmaz. Yalnızca senin Alfa AI adresinden (hvsg9sgfmn-del.github.io) gelen istekleri kabul eder.

## Kolay yol: GitHub'dan kur (kod kopyalamak yok)
1. https://dash.cloudflare.com/sign-up adresinde ücretsiz hesap aç, e-postanı onayla.
2. **Workers & Pages** → **Create application** → **Import a repository** yanındaki **Get started**.
3. GitHub'ı bağla. İzin ekranında **Only select repositories** → `alfa-ai-` seç.
4. `alfa-ai-` deposunu seç. Proje adı kutusuna `mia-kopru` yaz (başka ad yazma). Diğer kutulara dokunma, **Save and Deploy**'a bas.
5. Bitince `https://mia-kopru.….workers.dev` adresini kopyala, aşağıdaki "Adresi Alfa AI'ya yapıştır" adımına geç.

Köprü kodu depoda güncellenince Cloudflare kendiliğinden yeniler.

---

# Elle kurulum (kolay yol olmazsa)

## 1. Köprü kodunu kopyala
Alfa AI'yı aç → **Panel** → **Köprü** bölümü → **Köprü kodunu kopyala**.

(Kopyalanmazsa kod yeni sekmede açılır; tamamını seç ve kopyala. Kod bu depodaki `worker.js` dosyasıdır.)

## 2. Cloudflare hesabı aç
1. https://dash.cloudflare.com/sign-up adresine git.
2. E-posta ve şifreyle ücretsiz hesap aç, e-postana gelen onayı tamamla.

## 3. Köprüyü oluştur
1. Cloudflare panelinde soldaki menüden **Workers & Pages**'e gir. (Bazı hesaplarda **Compute (Workers)** → **Workers & Pages** olarak geçer.)
2. **Create** (Oluştur) düğmesine bas → **Start with Hello World!** seç.
3. Ad olarak `mia-kopru` yaz → **Deploy**'a bas.
4. Açılan sayfada **Edit code**'a bas.
5. Editördeki kodun **tamamını sil**, 1. adımda kopyaladığın kodu yapıştır.
6. Sağ üstteki **Deploy**'a bas.

## 4. Adresi Alfa AI'ya yapıştır
1. Cloudflare köprünün adresini gösterir. Adres `https://mia-kopru.KULLANICIADIN.workers.dev` şeklindedir. Bu adresi kopyala.
2. Alfa AI → **Panel** → **Köprü adresi** kutusuna yapıştır.
3. **Köprüyü test et**'e bas. "Köprü çalışıyor ✓" yazmalı.
4. Yukarıdaki **Kaydet ve test et**'e bas. Nemotron ve Cerebras'ın yanında "çalışıyor" yazmalı.

## Sorun çıkarsa
- **"Köprüye ulaşılamadı"**: Adresi eksiksiz yapıştırdığından ve 3.6. adımda Deploy'a bastığından emin ol.
- **"Bu servis köprüde tanımlı değil"**: Panelde kendi eklediğin bir servisi köprüden geçirmek istiyorsan, Cloudflare'de köprü kodunu aç. `IZINLI_SERVISLER` listesine o servisin alan adını ekle (örnek: `'api.ornek.com',`) ve Deploy'a bas.
- **"anahtar kabul edilmedi"**: Bu köprüyle ilgili değil. Servisin sitesinden yeni bir anahtar al ve baştan yapıştır.
- Uygulamayı başka bir adreste yayınlarsan, o adresi köprü kodundaki `IZINLI_ADRESLER` listesine ekle.

Cloudflare'in ücretsiz planı günde 100.000 isteğe kadar yeterlidir.
