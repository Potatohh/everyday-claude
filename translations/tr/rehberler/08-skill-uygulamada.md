# Skill'leri Claude uygulamasında kullanmak (Claude Code gerekmez)

**Kısaca:** Bu projedeki skill'leri kullanmak için Claude Code'a ihtiyacın yok. Hazır ZIP dosyasını indir, Claude uygulamasının eklentiler sayfasından yükle. Claude, isteğine uyduğunda skill'i kendiliğinden kullanır. Skill başına yaklaşık 2 dakika sürer.

## 1. Skill'i indir

Aşağıdaki bağlantıya tıkla, bilgisayarına bir ZIP dosyası iner. **ZIP'i açma**, olduğu gibi yükleyeceksin.

| Skill | Ne yapar | İndir |
| --- | --- | --- |
| turkey-official-petition | 🇹🇷 Kamu kurumlarına dilekçe | [turkey-official-petition.zip](https://github.com/Potatohh/everyday-claude/releases/latest/download/turkey-official-petition.zip) |
| turkey-consumer-complaint | 🇹🇷 Bozuk ürün ve hizmet: Tüketici Hakem Heyeti | [turkey-consumer-complaint.zip](https://github.com/Potatohh/everyday-claude/releases/latest/download/turkey-consumer-complaint.zip) |
| turkey-tenant-letter | 🇹🇷 Kiracılar: depozito iadesi, tamir | [turkey-tenant-letter.zip](https://github.com/Potatohh/everyday-claude/releases/latest/download/turkey-tenant-letter.zip) |
| germany-tenant-letter | 🇩🇪 Almanya'daki kiracılar: Kaution iadesi, tamir | [germany-tenant-letter.zip](https://github.com/Potatohh/everyday-claude/releases/latest/download/germany-tenant-letter.zip) |
| formal-letter | Şikâyet, iade, tamir ve itiraz mektupları | [formal-letter.zip](https://github.com/Potatohh/everyday-claude/releases/latest/download/formal-letter.zip) |
| professional-email | Dağınık notlar → net, kibar bir iş e-postası | [professional-email.zip](https://github.com/Potatohh/everyday-claude/releases/latest/download/professional-email.zip) |
| resume-builder | İlana uygun CV ve ön yazı | [resume-builder.zip](https://github.com/Potatohh/everyday-claude/releases/latest/download/resume-builder.zip) |
| plain-language | Sözleşme, resmi yazı, tahlil sonucunu sade anlatır | [plain-language.zip](https://github.com/Potatohh/everyday-claude/releases/latest/download/plain-language.zip) |
| meeting-notes | Dağınık notlar → kararlar, görevler, takip mesajı | [meeting-notes.zip](https://github.com/Potatohh/everyday-claude/releases/latest/download/meeting-notes.zip) |
| germany-benefits-objection | 🇩🇪 Almanya: Jobcenter ve yardım kararlarına itiraz | [germany-benefits-objection.zip](https://github.com/Potatohh/everyday-claude/releases/latest/download/germany-benefits-objection.zip) |
| germany-immigration-office | 🇩🇪 Almanya: oturma izni bitiyor, Ausländerbehörde randevusu yok | [germany-immigration-office.zip](https://github.com/Potatohh/everyday-claude/releases/latest/download/germany-immigration-office.zip) |
| germany-broadcast-fee | 🇩🇪 Almanya: GEZ muafiyeti ve yazıları | [germany-broadcast-fee.zip](https://github.com/Potatohh/everyday-claude/releases/latest/download/germany-broadcast-fee.zip) |
| us-tenant-letter | 🇺🇸 ABD'deki kiracılar: depozito iadesi, tamir | [us-tenant-letter.zip](https://github.com/Potatohh/everyday-claude/releases/latest/download/us-tenant-letter.zip) |
| us-debt-credit-letter | 🇺🇸 ABD: borç tahsilatı ve kredi raporu hataları | [us-debt-credit-letter.zip](https://github.com/Potatohh/everyday-claude/releases/latest/download/us-debt-credit-letter.zip) |
| us-health-insurance-appeal | 🇺🇸 ABD: sağlık sigortası reddine itiraz | [us-health-insurance-appeal.zip](https://github.com/Potatohh/everyday-claude/releases/latest/download/us-health-insurance-appeal.zip) |
| us-unemployment-appeal | 🇺🇸 ABD: işsizlik maaşı reddine itiraz | [us-unemployment-appeal.zip](https://github.com/Potatohh/everyday-claude/releases/latest/download/us-unemployment-appeal.zip) |
| us-billing-dispute | 🇺🇸 ABD: kart ve banka çekimlerine itiraz | [us-billing-dispute.zip](https://github.com/Potatohh/everyday-claude/releases/latest/download/us-billing-dispute.zip) |

## 2. Dosya oluşturmayı aç (sadece bir kez)

Skill'ler, Claude'un dosya oluşturup düzenlemesine izin veren bir özelliğe ihtiyaç duyar.

1. [claude.ai](https://claude.ai) adresinde (ya da masaüstü uygulamasında) Claude'u aç.
2. **Settings → Capabilities** (Ayarlar → Yetenekler) bölümüne git.
3. **Code execution and file creation** açık olsun. (Yeni sürümlerde adı **Create and edit files** olabilir.)

**Team ya da Enterprise** planındaysan bu ayarı kurumunun yöneticisi açar. Bulamazsan ona sor.

## 3. Skill'i yükle

1. Eklentiler sayfasını aç ve **Ekle** düğmesine tıkla. Skill'ler bu sayfadan yüklenir (2. rehberdeki Claude Code `/plugin` komutuyla karıştırma). 17 Aralık 2026'da Türkçe arayüzde yol **Keşfet → Eklentileriniz → Ekle** idi; 21 Aralık'ta İngilizce arayüzde sol menüde ayrı bir **Plugins** öğesi vardı. Hangisini görüyorsan onu kullan.
2. Açılan menüde yükleme seçeneğini seç (İngilizce arayüzde adı **Upload plugin**; Türkçe adını henüz doğrulamadık, görürsen bize yaz) ve indirdiğin ZIP dosyasını seç. *Create a plugin* ya da *Add marketplace* değil.
3. Skill **Eklentileriniz** listesinde görünür. Açma/kapama düğmesi varsa **açık** olsun.

Menüler değişebiliyor. Türkçe yol 17 Aralık 2026'daki kendi testimizden. İngilizce adlar ve aşağıdaki ekran görüntüsü, [@alinnagraj1](https://github.com/alinnagraj1)'in 21 Aralık 2026'da web sürümünde (claude.ai) yaptığı kontrolden; bunu kendimiz tekrarlamadık, telefon uygulaması farklı görünebilir.

<img width="1037" height="527" alt="Claude uygulamasında Plugins (Eklentiler) sayfası: Add menüsü açık, en üstte Upload plugin" src="https://github.com/user-attachments/assets/b88c0244-cae0-4a5b-994c-50f037d38306" />

*(Ekran görüntüsü İngilizce arayüzden.)*

İstediğin her skill için tekrarla.

## 4. Kullan

Skill'in adını söylemene gerek yok. Normal şekilde, Türkçe iste:

- "Belediyeye kaldırım için dilekçe yazar mısın?" → **turkey-official-petition**
- "Ev sahibim kombiyi tamir etmiyor, yazılı bildirim yazalım." → **formal-letter**
- "Bu sözleşmede aleyhime bir şey var mı?" → **plain-language**

Anthropic'in yardım sayfasına göre skill'ler ücretsiz plan dahil bütün planlarda var (kendi testimiz Pro planla yapıldı).

## Sorun çıkarsa

| Sorun | Ne yapmalı |
| --- | --- |
| Yükleme başarısız | ZIP'i indirdiğin gibi yükle. Açma, adını değiştirme, başka klasöre koyma. |
| Yükleme yerini bulamıyorum | Önce 2. bölümü kontrol et: dosya oluşturma kapalıysa skill'ler görünmez. Menü adları değişebilir (Aralık 2026'da Türkçe arayüzde **Keşfet → Eklentileriniz → Ekle**, İngilizce arayüzde **Plugins → Add → Upload plugin** idi); güncel adımlar [resmi yardım sayfasında](https://support.claude.com/en/articles/12512180-using-skills-in-claude). |
| Claude skill'i kullanmıyor gibi | Skill **Eklentileriniz** listesinde ve açık mı bak, sonra yeni sohbet başlat. "dilekçe skill'ini kullan" da diyebilirsin. |

> Gizlilik: Skill'ler Claude'a sadece bir işi *nasıl* yapacağını anlatır, verini hiçbir yere göndermez. Yine de hiçbir sohbete şifre, kart numarası ya da T.C. kimlik numarası yapıştırma. Bkz. [gizlilik rehberi](09-gizlilik.md).

## Claude Code mu kullanıyorsun?

Bütün skill'leri iki komutla kurabilirsin: [Eklenti kurma](02-eklenti-kurma.md) rehberine ya da [README](../README.md)'ye bak.

*Resmi yardım sayfasıyla son kontrol: 3 Aralık 2026.*

---

← Önceki: [Terimler sözlüğü](07-sozluk.md) · [Tüm rehberler](../README.md#rehberler) · Sonraki: [Gizlilik: Claude'a neyi verirsin, neyi vermezsin](09-gizlilik.md) →
