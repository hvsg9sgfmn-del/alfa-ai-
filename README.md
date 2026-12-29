# Alfa AI

Kişisel yapay zeka asistanı **Mia**. Telefonda açıp ana ekrana ekle.

Anahtarlar ve sohbetler sadece senin cihazında saklanır; bu depoda hiçbir anahtar yoktur.

- **Gemini, OpenRouter, Groq, Mistral** ve diğerleri doğrudan çalışır.
- **NVIDIA Nemotron ve Cerebras** için bir kez köprü kurulur: [KURULUM.md](KURULUM.md)

## Sürüm 5.9: güvenlik kontrolü (dürüst)
- "Telefonumu tara", "dinleniyor muyum", "casus yazılım var mı", "ortam dinleme cihazı var mı" deyince Mia sahte bir tarama göstermez; telefona (iPhone/Android) göre gerçek, adım adım güvenlik kontrol listesi verir.
- Kapalı telefonun dinlenemeyeceğini, böcek dedektörü uygulamalarının güvenilmez olduğunu açıkça söyler; ciddi şüphede profesyonel desteğe yönlendirir.

## Sürüm 5.8: kişisel asistan
- **Durum raporu**: "günaydın" ya da "durum raporu" deyince tarih, hava, kur, günün hatırlatmaları, alacak, borç, puantaj ve dikkat edilecekler okunur. Günün ilk sesli açılışında kendiliğinden verir.
- **Hatırlatma**: "yarın 9'da demirciyi aramamı hatırlat", "20 dakika sonra uyar", "her gün 8'de…". Uygulama açıkken Mia söyler; "Takvime ekle" ile uygulama kapalıyken telefon uyarır.
- **Sesli komut**: hava, saat, kur, "muhasebeyi aç", "paneli aç", "yeni sohbet", "kapat".
- **Adıyla uyanma** (iPhone): sesli ekran açıkken "Mia" deyince dinler. Ekran kapalıyken çalışmaz; onun için "Hey Siri, Mia".
- **Karakter**: sakin, zeki, hazırcevap; hitap şekli, ses ve şehir panelden seçilir.

## Sürüm 5.7: kâr tutarları yerinde
- Sürüm 5.4'teki + menüsünün stili artıdaki tutarları yerinden kaydırıyordu (Muhasebe'de sağ üstte duran tutar). İş dosyaları, tablolar, puantaj ve sohbet kartlarında düzeltildi.

## Sürüm 5.6: site düzeltmesi yanlış yere yazılmaz
- urasyapı.com için hazırlanan düzeltme Mia'nın kendi sayfasına yazılmıştı; sayfa başlığı "Alfa AI" olarak geri alındı.
- Mia'nın kendi deposu artık site deposu olarak seçilemez; seçiliyse kendiliğinden kaldırılır.

## Sürüm 5.5: OmniRoute
- **OmniRoute** eklendi: kendi sunucundaki yönlendirici üzerinden birçok yapay zeka tek kodla kullanılır. Panel → Diğer yapay zekalar → Başka servis ekle → OmniRoute kutusuna sunucu kurulumunun verdiği bağlantı kodunu yapıştır, "Kaydet ve test et"e bas.
- NVIDIA ana motor olarak kalır; OmniRoute sıradaki yapay zekadır. Bağlantı köprüden geçmez, doğrudan kendi sunucuna gider.

## Sürüm 5.4: tertemiz ana sayfa
- Bölümler (Sohbet, Sesli, Araştır, Muhasebe, Puantaj, Teklif, Belgeler) ve Yönetici paneli üstteki **+** menüsünün içinde.
- **+** artık yeni sohbet açmaz. Yeni sohbet için ekranı aşağı çek (sohbetin en üstünden ya da üst bardan) ya da Sohbetler → "+ Yeni sohbet".
- Cevap hazırlanırken altta "Mia düşünüyor…", hangi ajan ve yapay zekanın çalıştığı ve geçen süre yazar.
- Panelde sadece NVIDIA açık durur; diğerleri "Diğer yapay zekalar" başlığının içindedir.

## Sürüm 5.3: NVIDIA hep en üstte, Gemini beklemiyor
- NVIDIA kutusu anahtarı hatalı ya da boş olsa da listenin başında kalır.
- Gemini'nin bir modeli cevap vermezse beklemeden sıradaki Gemini modeline geçilir.

## Sürüm 5.2: Claude, daha güçlü modeller ve ajanlar
- **Claude Opus 5.6** eklendi (Anthropic API, köprü gerekmez). GPT-5.6 Sol ve DeepSeek V4 Pro da eklendi. Üçü de kullandıkça ödenir.
- Ücretsizler güçlendi: zor işlerde NVIDIA ve OpenRouter Nemotron 3 Ultra'ya geçer, Gemini 3.8 Flash oldu. Güçlü model cevap vermezse normal modele döner.
- **Ajanlar**: görsel, yazılım, sözleşme, keşif ve teklif, inşaat, iş ve reklam, analiz. Mia işin türüne göre uzmanlığı ve yapay zekayı seçer. Panelden kapatılabilir.
- **Ekip**: "ekiple düşün" deyince üç yapay zekaya kadar aynı anda çalışır, tek cevapta birleşir.
- Günlük sohbette ücretsizler önce gelir.

## Sürüm 5.1: çalışmayan servisler çıkarılır
- "Kaydet ve test et" anahtarı hatalı, izni ya da kredisi olmayan servisleri kullanımdan çıkarır; çalışanlara dokunmaz. Kota ve internet gibi geçici sorunlarda servis çıkarılmaz.
- Çıkarılan servisin anahtarı silinmez; yeni anahtarla test edilince geri döner. Güncellemeden sonra ilk açılışta bu kontrol bir kez kendiliğinden yapılır.
- Panelde önce çalışanlar görünür, boş servisler "Başka servis ekle" altında toplanır.
- SambaNova'nın kaldırılan modeli gpt-oss-120b ile değiştirildi.

## Sürüm 5.0: GitHub kimliği
- Panel'de yeni **GitHub kimliği** bölümü: "GitHub'dan anahtar al" düğmesi ad, süre ve izni hazır doldurur; "Bağlan ve test et" hesabı dener, depolarını listeler.
- Kapanan GitHub Models servisi listeden kaldırıldı. Eski GitHub anahtarı varsa yeni bölüme taşınır.
- GitHub API sürümü 2026-03-10'a güncellendi.

## Sürüm 4.9: anlaşma bedeli ve gider başlığı
- Her iş dosyasının **anlaşma bedeli** var: "150 bine anlaştık" de ya da dosyanın üstündeki kutuya yaz. Giderler sırayla bundan düşer.
- Tablo başlıklara ayrıldı: Giderler, Alınan paralar, borçlar. En altta anlaşma, toplam gider ve kalan kâr ya da zarar; müşteriden alınan ve kalan. PDF, Excel ve yazdırmada da aynı.
- Müşteriden alınan para anlaşmaya sayılır, üstüne eklenmez.
- "Ali ustayla 20 bine anlaştım" gidere yazılır; "Ali ustaya 5000 ödedim" yeni gider açmaz, ustanın kalanından düşer.
- Onaylanan teklif, dosyasına anlaşma bedeli olarak yazılır.

## Sürüm 4.8: dosya içinde tablo, ekleme ve silme
- Dosya listesinde her işin yanında **Sil** var; dosyanın içinde de "Dosyayı sil". İki dokunuş ister, "Geri al" ile döner.
- Dosyaya dokununca tablo açılır: tarih, açıklama, gelir, gider, altta toplam ve kâr. Satıra dokununca düzenlenir, × siler, "+ Satır ekle" ekler.
- Düz yazılan söz muhasebe diline çevrilir. Yazarken basit olanlar hemen, diğerleri yapay zekayla arkada düzelir; tutara dokunulmaz. "Açıklamaları düzelt" eski kayıtları da düzeltir.
- Dosya açıkken "çimentoyu sil", "son kaydı sil", "çimento 5000 değil 6000", "seramiği 7000 yap" denebilir.

## Sürüm 4.7: her iş ayrı dosya
- Muhasebe artık iş dosyalarıyla açılır. Her işin kaydı, kârı, alacağı, PDF ve Excel'i kendi dosyasındadır; işler birbirine karışmaz.
- "Yeni iş ekle Merter banyo tadilatı" (yazıyla, sesle ya da Muhasebe → "+ Yeni iş ekle") boş bir dosya açar. Sonra yazılan tutarlar sadece oraya gider; "işi kapat" ile biter, "Merter dosyasını aç" ile dönülür.
- Aynı adla yeni iş eklenirse eskisinin üstüne yazılmaz, "Merter 2" açılır.
- Silinen dosyaya ya da kayda yeni kayıt eklenmez; silinen müşteri geri gelmez. Yanlış silinen "Geri al" ile döner.
- Yanlış dosyaya yazılan kayıt sohbetteki karttan başka dosyaya taşınır.
- Eski kayıtlar bir kez dosyalara ayrılır: projesi olan projesinin, sadece müşterisi olan müşterisinin dosyasına; ikisi de yoksa "Genel"de kalır.

## Sürüm 4.6: iş yeri başlıkları ve götürü işler
- "Merter daire çalışan Ahmet Mehmet Oko" deyince başlık açılır, ustalar altına yazılır. Aynı gün istediğin kadar başlık olur; hepsi tek mesajda da yazılabilir.
- "Göktürk ofis kırım götürü Ali'ye verildi 20 bin": götürü iş, başlığın altına tutarı ve ustasıyla yazılır. Aynı iş yeniden söylenirse tutarı güncellenir. Tutar ustanın bakiyesine eklenir.
- Puantaj artık **Günlük** görünümle açılır: her başlığın kendi toplamı, en altta günlük çalışan, götürü ve günün toplamı. Bakiyeler "Ustalar ve bakiye"de.
- Ustaya, işe ya da başlığa dokununca düzenlenir. Günlük PDF, Excel ve yazdırma var.
- "Bugün kimler çalıştı?" ve "Göktürk ofis toplam ne kadar?" sorularına kayıtlardan cevap verir.

## Sürüm 4.5: puantaj ve onaysız muhasebe
- **Puantaj** sekmesi: "Ahmet Kesik bugün tam gün çalıştı, dün yarım gün, yevmiyesi 4000, toplam 5 yevmiyesi var, 10.000 avansı var" deyince tabloyu Mia doldurur. Yazıyla, sesle ya da sekmedeki kutudan. Usta, yevmiye, mesai, avans ve kalan otomatik hesaplanır.
- Bir günü iki kez söylemek iki yevmiye yazmaz, o günü günceller. Ücret değişince eski günler eski ücretiyle kalır.
- Mesai: saat ya da tutar. 1 saat = yevmiye ÷ 8; Puantaj → Mesai hesabı'ndan değişir.
- Ustaya dokununca günler ve avanslar açılır, hepsi düzenlenir. PDF, Excel, yazdırma, ay seçimi ve "Geri al" var. Yedeğe dahil.
- **Muhasebe artık tek tek izin istemez**: söylenen kayıt hemen yazılır. Yönü belli olmayanı tahmin edip işaretler, tek dokunuşla değişir. Her kayıt düzenlenir ya da geri alınır. Muhasebe sekmesine de komut kutusu eklendi.
- Puantaj ve muhasebe ayrı tutulur; puantaja yazılan avans muhasebeye işlenmez.

## Sürüm 4.4: müşteriler, seçip silme, düzenlenebilir sade çıktı
- **Müşteri**: Muhasebe'de "+ Yeni müşteri" ya da sohbette "yeni müşteri ekle Ahmet Yılmaz". Sonra yazılan tutarlar "kaydet" demeden o müşteriye işlenir; "müşteriyi kapat" ile biter. Kayıtta, listede ve çıktılarda müşteri sütunu var.
- Açıklamalar düzgün muhasebe diliyle yazılır: "20 torba çimento" → "Çimento alımı (20 torba)".
- **Seç**: tek tek ya da "Hepsini seç"; seçilenler silinir veya çıktıya gider. Silinen "Geri al" ile döner. Kayda basılı tutunca Düzenle, Seç, Sil çıkar.
- **Çıktıyı düzenle**: PDF, Excel ve yazdırmadan önce başlık, sütun, satır ve not değiştirilir; asıl kayıtlar değişmez. Belgelere kaydedip sonra da düzenlenebilir.
- PDF, Excel ve yazıcı çıktısı sade: beyaz zemin, siyah yazı, ince çizgi.

## Sürüm 4.3: tutarlar
- Tutar kutularında nokta kendiliğinden konur: 15000 yazınca 15.000 olur. Virgül kuruş içindir.
- "10 bin" 10.000, "3 bin" 3.000 okunur; sohbette, seste ve kutularda. Rakam klavyesi için kutuda "bin" ve "milyon" düğmesi var.
- "15,000", "onbeş bin", "15k TL" de doğru okunur. "15.0000" gibi noktası karışık tutar tahmin edilmez, sorulur.

## Sürüm 4.2: söyleyince muhasebeye yazar
- "Ahmet'e 1000 TL borç verdim, pazara 500 TL harcadım, bunları muhasebeye kaydet" deyince kayıtlar doğrudan yazılır; yazıyla da sesle de çalışır. Önce anlatıp sonra "bunları muhasebeye kaydet" demek de olur.
- Açık cümleler telefonda, anında ve internetsiz çözülür. Karışık cümlede yapay zeka devreye girer. Verildiği mi alındığı mı söylenmemişse sadece o tutar için tek dokunuşla sorulur.
- Yazılan kayıtlar listelenir; dokununca düzenlenir, "Geri al" ile silinir.
- Yeni türler: Verilen borç ve Alınan borç. Kâra girmez; kasa, alacak ve borcu değiştirir. PDF ve Excel'e de eklendi.
- Sohbette tablolar artık çizgi ve işaret yığını yerine düzgün tablo görünür.

## Sürüm 4.1: teklif düzeltmeleri
- Firma iletişim bilgileri teklifin en altına alındı (PDF, yazdırma, Excel).
- Müşteri söylenmediyse alan boş kalır, şablon yazısı basılmaz.
- m2, m3, mt, adet, takım gibi birimler tanınır; miktar × birim fiyat ve toplamlar otomatik hesaplanır. Birim yerine "TL" yazılmaz, "götürü" olur.
- Yazım hataları anlaşılır, teklife doğrusu yazılır.

## Sürüm 4.0: sekmeler, araştırma, muhasebe, belge ve teklif
- **Sekmeler**: Sohbet, Sesli, Araştır, Muhasebe, Teklif, Belgeler. Panel → Sekmeler'den açılır, kapanır, sıralanır, adı değişir. "Şantiye defteri sekmesi ekle" deyince Mia yeni sekmeyi hazırlar, onaylayınca eklenir; sonradan elle ya da komutla düzenlenir.
- **Araştır**: canlı web araması, özet, doğrudan bağlantılar, sayfayı açma ve burada özetleme. Gemini anahtarı varsa Google araması kullanılır; yoksa ya da kota doluysa arama sonuçları okunup diğer yapay zekaya özetletilir.
- **Muhasebe**: proje bazında gelir, malzeme, işçilik, diğer gider; kısmi ödeme ve tahsilat, alacak, borç, kâr/zarar; Excel ve PDF.
- **Teklif**: URAS YAPI başlığı, otomatik toplamlar, kayıtlı ve düzenlenebilir teklifler, PDF, yazdırma, Excel, muhasebeye aktarma.
- **Belgeler**: belge hazırlama ve düzenleme; PDF, Word (.docx), CSV, HTML ve metin dosyasını düzenlenebilir belgeye çevirme; fotoğraflardan PDF; yazdırma.
- **Yedek**: Panel → Yedek. Kayıtlar sadece cihazda durur; yedeğe anahtar ve PIN yazılmaz.
- Güncel sorularda artık önce arama yapabilen servis kullanılır. "12.5" gibi noktalı ondalık yazımı 125 olarak okunuyordu, düzeltildi.
- Kullanılan açık kaynak kütüphaneler (`lib/`): pdfmake (MIT), PDF.js (Apache 2.0), Mammoth (BSD 2-Clause).

## Sürüm 3.9: genel tarama ve rötuşlar
- Bütün özellikler Android ve iPhone görünümünde tek tek test edildi (sohbet, yedek servise geçiş, 13 iş kartı, Excel, hafıza, fotoğraf, sesli sohbet, kilit, Siri bağlantısı, sohbet listesi, site taraması, rehberden arama).
- Fiyat teklifi telefonda alt alta, etiketli görünüyor (sütunlar artık ekrandan taşmıyor); "+ Kalem ekle" ve kalem silme eklendi.
- Arama ve uygulama açma sayfayı terk etmeden yapılıyor; sohbet kaybolmuyor.
- Yapay zeka cevabının son parçası bazı servislerde kaybolabiliyordu, düzeltildi.
- Panelde açılır bölümlere ok işareti; klavyede Esc ile panel, menü ve sesli sohbet kapanıyor.
- GitHub Pages'te gereksiz köprü yoklaması kaldırıldı.

## Sürüm 3.8: web sitesi (urasyapı.com) ve telefon rehberi
- urasyapı.com Mia'ya hazır ekli. "Sitemi aç" ya da "urasyapı'yı aç" deyince site anında açılır (anahtar gerekmez).
- SEO taraması Google'ın kendi ölçümüyle (PageSpeed: SEO, mobil hız, erişilebilirlik) ve sayfa incelemesiyle yapılır: başlık, açıklama, H1/H2, görsel alt yazıları, canonical, Open Graph, yapısal veri, yerel işletme bilgisi, tıklanınca arayan telefon, sitemap, robots.txt, Search Console etiketi, güvensiz http kaynak.
- Otomatik tarama her gün (panelden haftalık ya da kapalı yapılabilir). Yeni eksik çıkınca "Site raporu" sohbeti açılır, telefona bildirim gelir, simgede sorun sayısı görünür.
- "Mia eksikleri düzeltmeye hazırlasın" → Mia her düzeltmeyi ayrı kart olarak hazırlar. Sen onaylamadan hiçbir şey değişmez. Site GitHub'daysa onaylayınca Mia kendisi yazar; Vincen gibi bir site yapıcıdaysa onaylayınca düzeltme kopyalanır ve düzenleme paneli açılır.
- Google Search Console bağlantısı: Panel → Web sitem → Google bağlantısı.
- "Ahmet'i ara", "Hasan'ı ara": kayıtlı kişiyse hemen arar. Değilse Android'de rehberden seçersin (bir kez seçilen kaydedilir, sonra doğrudan arar), iPhone'da "Mia Ara" kestirmesiyle rehberden bulur.
- "Mehmet'e mesaj at …": mesaj hazırlanır, kişi rehberden bulunur, SMS ya da WhatsApp açılır.
- Panel → Kişiler → "Rehberden kişi ekle" (Android).

## Sürüm 3.7: "Hey Siri, Mia"
- Panel → "Hey Siri, Mia" ile aç: bağlantı kopyalanır, Kestirmeler'de "URL'leri Aç" ile "Mia" adlı kestirme kurulur. "Hey Siri, Mia" deyince Mia açılır ve dinlemeye başlar.
- Bağlantıyla açılınca ayarlar ilk seferde onayla yüklenir; GitHub anahtarı bağlantıya konmaz.
- Android: ana ekran simgesine basılı tutunca "Mia ile konuş" kısayolu.

## Sürüm 3.6: uygulama açma
- "Excel'i aç", "mailimi aç", "WhatsApp'ı aç", "Ziraat'i aç" gibi komutlarla uygulama kendiliğinden açılır; şifreyi kullanıcı girer.
- Hazır uygulamalar: Excel, Word, PowerPoint, Outlook, Gmail, Apple Mail, Yandex Mail, WhatsApp, Telegram, Instagram, YouTube, Facebook, LinkedIn, X, Spotify, Haritalar, Google Haritalar, Drive, Teams, Zoom, Chrome, Takvim, Notlar, Fotoğraflar, Müzik.
- Bankalar ve e-Devlet: Ziraat, Garanti, İşCep, Akbank, Yapı Kredi, VakıfBank, Halkbank, QNB, Enpara, DenizBank, TEB, ING, Kuveyt Türk, Albaraka, Papara. iPhone'da Kestirmeler ile (Panel → Uygulamalarım'da anlatılıyor), Android'de doğrudan açılır.
- "Mailimi aç" için hangi mail uygulamasının açılacağı panelden seçilir.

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
- Fotoğraflar sadece görsel okuyabilen servislere gönderilir (Gemini, Nemotron, Mistral, OpenRouter, Abacus).
- Hata mesajları daha açık: anahtar hatası, izin hatası ve model hatası ayrı gösterilir, servisin kendi açıklaması da eklenir.
- Anahtar yapıştırırken araya giren boşluk, tırnak ve "Bearer" yazısı otomatik temizlenir.
- Boş (tek renk) bir fotoğraf seçilince uyarı verilir.
