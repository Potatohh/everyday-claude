# Uzun bir PDF'i ya da belgeyi özetletmek

**Kısaca:** Dosyanı bir Claude sohbetine sürükle, aşağıdaki hazır isteklerden birini kopyala, Enter'a bas. Ücretsiz planda çalışır. Claude Code ya da kurulum gerekmez.

Gerekenler: bir Claude hesabı ([claude.ai](https://claude.ai), masaüstü ya da mobil uygulama) ve özetletmek istediğin dosya.

Elinde sadece kâğıt mektup mu var? Telefonunla her sayfanın net bir fotoğrafını çek. Dosya yerine fotoğrafları yükleyeceksin.

## 3 adım

### Adım 1: Yeni bir sohbet aç

[claude.ai](https://claude.ai) adresine git ve giriş yap. Hesabın yok mu? **Sign up** (Kaydol) düğmesine tıkla ve e-posta adresini kullan. Ücretsiz.

Altta mesaj kutusu olan boş bir sohbet sayfası açılır.

### Adım 2: Dosyanı ekle

**Bir** yolu seç:

- Dosyayı bilgisayarından **sürükle** ve mesaj kutusunun üzerine bırak, **ya da**
- Mesaj kutusunun yanındaki **+** düğmesine tıkla ve dosya ekleme seçeneğini seç (menüde İngilizce **Add files or photos** gibi bir yazı görebilirsin), **ya da**
- Telefonda: **+** simgesine dokun, dosyayı seç ya da sayfanın fotoğrafını çek.

Dosyanın adı mesaj kutusunun üstünde görünene kadar bekle. Görününce yüklenmiş demektir.

### Adım 3: Bir isteği kopyala, yapıştır, Enter'a bas

İstediğine uyan isteği seç. Aynen kopyala, mesaj kutusuna yapıştır ve **Enter**'a bas (telefonda ok düğmesine dokun).

**"Ne yazdığını söyle yeter"**

```
Bu belgeyi 5 kısa madde hâlinde özetle. Basit kelimeler kullan. Sonra tek cümleyle neyle ilgili olduğunu söyle.
```

**"Benim ne yapmam gerekiyor?"** (mektuplar, sözleşmeler, resmi yazılar)

```
Bu belgeyi oku ve bana şunları söyle: 1) ne yapmam gerekiyor, 2) son tarih ne, 3) ne kadar tutuyor, 4) hiçbir şey yapmazsam ne olur. Basit kelimeler kullan. Belgede yazmayan bir şey varsa tahmin etme, "belirtilmemiş" yaz.
```

**"Vaktim yok, sadece önemli kısım"**

```
Bu belgedeki en önemli 3 şey ne? Her biri tek cümle olsun.
```

**"Okul ya da iş için lazım"**

```
Bu belgeyi bir öğrenci için tek sayfada özetle. Başlıklar kullan. Her başlığın altına bilgiyi bulduğun sayfa numarasını yaz.
```

Bu kadar. Cevabı oku.

## Devam soruları sor

Sohbet dosyanı hatırlar. Bir insanla konuşur gibi sormaya devam edebilirsin:

- "2. maddeyi daha basit anlat."
- "Bu tam olarak nerede yazıyor? Sayfa numarasını ver."
- "Burada benim aleyhime olabilecek bir şey var mı?"
- "Özeti İngilizceye çevir." (ya da başka bir dile)
- "Daha kısa yap."

## Güvenmeden önce kontrol et

Claude genellikle doğru söyler ama hata yapabilir. Önemli konularda (para, sağlık, hukuk, son tarihler):

1. Sor: **"Bunu söyleyen cümleyi aynen göster."**
2. O cümleyi kendi dosyanda bul ve kendin oku.
3. Hukuki ya da tıbbi kararlar için yine de bir uzmana danış. Özet bir başlangıçtır, tavsiye değildir.

## Bunları yükleme

Yüklemeden önce kendine sor: *"Bunu bir yabancı okusa sorun olur mu?"* Olursa önce gizli kısımları çıkar ya da hiç yükleme.

- TC kimlik ya da pasaport numarası, banka kartı numarası, şifreler
- Paylaşma iznin olmayan başka insanların özel bilgileri

Banka ya da fatura yazılarında çoğu zaman hesap numaran yazar. Yüklemeden önce onu kapat (ya da fotoğraftan kırp).

> **Dolandırıcılığa dikkat.** Yazı senden bir bağlantıya tıklamanı, bir numarayı aramanı ya da para ödemeni istiyorsa, sırf Claude özetledi diye yapma. Kurumu, resmi web sitesindeki numaradan kendin ara.

Daha fazlası: [gizlilik rehberi](09-gizlilik.md).

## Bir şey ters giderse

| Sorun | Ne yapmalı |
| --- | --- |
| "Uploaded file is too large" (dosya çok büyük) | PDF en fazla 1.000 sayfa olabilir, çok büyük dosyalar da kabul edilmez. Daha büyük dosyayı parçalara böl ya da sadece lazım olan bölümleri yükle. |
| Claude PDF'teki grafikleri ya da resimleri görmüyor | 100 sayfadan uzun PDF'lerde Claude sadece yazıyı okur, resimleri okumaz. Grafikli sayfaları ayrı, küçük bir PDF (100 sayfadan az) olarak yükle. |
| Cevap çok uzun ya da çok zor | Yaz: "Daha kısa ve daha basit kelimelerle lütfen." |
| Dosyayı okuyamadığını söylüyor | PDF okunması zor bir tarama (kâğıdın resmi) olabilir. Her sayfanın net bir fotoğrafını çek, fotoğrafları yükle. |
| Belgede olmayan bir bilgi uydurdu | Yeni sohbet aç, dosyayı tekrar yükle ve ekle: "Sadece belgede yazanları kullan." |
| Çok dosyam var | Tek sohbette en fazla 20 dosya ekleyebilirsin. Bir klasörde onlarca dosya varsa Claude Code daha iyi: [Buradan başla](00-buradan-basla.md). |

> **Daha iyi çalışsın mı istiyorsun?** Ücretsiz **plain-language** skill'ini ekle (Claude'a tek bir işi öğreten küçük bir ek dosya). Claude'a sözleşmeleri, resmi yazıları ve tahlil sonuçlarını adım adım açıklamayı, son tarihleri ve riskleri göstermeyi öğretir. Bkz. [rehber 8](08-skill-uygulamada.md).

*Resmi yardım sayfasıyla ([Upload files to Claude](https://support.claude.com/en/articles/8241126-upload-files-to-claude)) son kontrol: 3 Aralık 2026.*

---

← Önceki: [Gizlilik: Claude'a neyi verirsin, neyi vermezsin](09-gizlilik.md) · [Tüm rehberler](../README.md#rehberler) · Sonraki: [Claude'a iyi soru sormanın 10 kuralı](12-iyi-soru-sorma.md) →
