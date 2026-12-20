# Alfa AI

Kişisel yapay zeka asistanı **Mia**. Telefonda açıp ana ekrana ekle.

Anahtarlar ve sohbetler sadece senin cihazında saklanır; bu depoda hiçbir anahtar yoktur.

- **Gemini, OpenRouter, Groq, Mistral** ve diğerleri doğrudan çalışır.
- **NVIDIA Nemotron ve Cerebras** için bir kez köprü kurulur: [KURULUM.md](KURULUM.md)

## Sürüm 3.5: akıcı sesli sohbet
- Eller serbest: sesli sohbet açılınca hemen dinler, konuşman bitince kendisi gönderir, cevabı okuyunca yine kendisi dinlemeye geçer. Butona basmak gerekmez.
- Cevap gelirken cümle cümle konuşmaya başlar (beklemeden).
- Mia konuşurken küreye dokunursan sözünü keser ve seni dinler; dinlerken dokunursan hemen gönderir.
- Sesli sohbette Mia kısa ve doğal konuşur (madde, başlık, link okumaz).
- Kapatınca, uygulamadan çıkınca ya da ekran kilitlenince mikrofon ve ses tamamen durur.
- 3 kez sessizlik olursa dinlemeyi bırakır, dokununca devam eder.
- Telefonda varsa daha doğal (Gelişmiş/Premium) Türkçe ses seçilir.

## Sürüm 3.3
- Anahtar gerektirmeyen "Ücretsiz yedek" servis eklendi; diğer servislerin hepsi çalışmazsa Mia yine cevap verir (fotoğraf dahil).
- Gemini daha kısa düşünür, Gemini için bekleme süresi 50 saniye.

## Sürüm 3.1
- Gemini yoğun olduğunda ("high demand") otomatik olarak Gemini 3.5 Flash-Lite ve diğer yedek modellere geçer.
- Cevap takılırsa (25 sn hiç cevap yok ya da 30 sn duraklama) sıradaki servise geçer; "düşünüyor"da kalmaz.
- Yanlış kutuya yapıştırılan anahtarı tanır ve söyler (ör. OpenRouter kutusunda Groq anahtarı).

## Sürüm 3 (Aralık 2026)
- Gemini'nin varsayılan modeli `gemini-3.5-flash` oldu (`gemini-2.5-flash` kapatıldı). Eski ayar otomatik güncellenir; model bulunamazsa yenisi denenir.
- Köprü bölümü panelde görünür hale geldi: köprü kodunu kopyalama, köprüyü test etme.
- Cloudflare köprüsü (`worker.js`) ve adım adım kurulum (`KURULUM.md`) eklendi.
- Köprü kurulmamışsa Nemotron ve Cerebras atlanır, gereksiz hata gösterilmez.
- Fotoğraflar sadece görsel okuyabilen servislere gönderilir (Gemini, Nemotron, Mistral, OpenRouter, GitHub, Abacus).
- Hata mesajları daha açık: anahtar hatası, izin hatası ve model hatası ayrı gösterilir, servisin kendi açıklaması da eklenir.
- Anahtar yapıştırırken araya giren boşluk, tırnak ve "Bearer" yazısı otomatik temizlenir.
- Boş (tek renk) bir fotoğraf seçilince uyarı verilir.
