# Gizlilik: Claude'a neyi verirsin, neyi vermezsin

**Kısaca:** Claude, gerçek belgelerini (sözleşme, mektup, CV) görünce en çok işe yarar ve bunu paylaşmanda sorun yok. Sadece kimsenin görmesine gerek olmayan birkaç şeyi çıkar (şifre, kart numarası, kimlik numarası) ve sohbetlerine ne olacağını belirleyen ayarları bil.

## Bunları asla yapıştırma

Hiçbir skill'in ya da işin bunlara ihtiyacı yok:

| Paylaşma | Neden |
| --- | --- |
| Şifre, PIN, tek kullanımlık kod (SMS kodu) | Claude'un senin için yaptığı hiçbir iş bunlara ihtiyaç duymaz |
| Kartın ya da hesabın tam numarası | İade mektubu için bile gerekmez: "sonu 1234 ile biten kart" yeterli |
| T.C. kimlik, pasaport numarası | `[T.C. KİMLİK NO]` yaz, en sonda kendin doldur |
| Giriş bilgileri, API anahtarları | Yanlışlıkla yapıştırdıysan hemen değiştir |

## Gerekmeyeni çıkar: yer tutucu kullan

Claude'un ihtiyaç duyduğu bilgileri (tarihler, tutarlar, ne olduğu) bırak, gerisini değiştir:

> ~~Ahmet Yılmaz, TC 12345678901, Atatürk Cad. No:5, Kadıköy~~
> **[ADIM SOYADIM], [T.C. KİMLİK NO], [ADRESİM]**

Claude dilekçeyi ya da mektubu yer tutucularla yazar, sen göndermeden önce doldurursun. Bu projedeki skill'ler buna göre yapıldı: kişisel bilgi uydurmamaları ve neyi doldurman gerektiğini söylemeleri istenir. Testlerimizde yine de bazen senin vermediğin küçük bir bilgi eklediler (örneğin nerede oturduğun); göndermeden önce her satırı oku.

**Fotoğraf ve taramalar:** Bir belgenin fotoğrafını yüklemeden önce gerekmeyen kimlik numaralarını, barkodları ve imzaları kırp ya da kapat.

**Başkalarının bilgileri:** Toplantı notları, grup sohbetleri ve tahlil sonuçları çoğu zaman başka insanların bilgilerini de içerir. Sadece işin gerektirdiğini paylaş, ad ya da baş harf kullan.

## Bilmeye değer ayarlar (Claude uygulaması: Free, Pro, Max)

| Ayar | Ne yapar | Nerede |
| --- | --- | --- |
| **Model Improvement** | Açıkken sohbetlerin gelecekteki Claude modellerini geliştirmek için kullanılabilir (kimliksizleştirilerek 5 yıla kadar saklanır). İstemiyorsan kapat. | [Gizlilik ayarları](https://claude.ai/settings/data-privacy-controls) |
| **Gizli (incognito) sohbet** | Bu sohbetler, Model Improvement açık olsa bile Claude'u geliştirmek için kullanılmaz. Hassas, tek seferlik sorular için iyi. Geçmişinde görünmez, ama hemen silinmez: genellikle 30 gün, bazen daha uzun saklanır. İş veya okul hesabında (Team, Enterprise) kuruluşunun yöneticileri (Owner) bu sohbetleri dışa aktarılan verilerde görebilir. | Web'de: yeni bir sohbet aç (bir projenin içinde değilken) ve sağ üstteki hayalet simgesine tıkla ([resmî yardım, İngilizce](https://support.claude.com/en/articles/12260368-use-incognito-chats)). Telefon uygulamasını kontrol etmedik |
| **Sohbeti silmek** | Geçmişinden hemen, Anthropic'in sistemlerinden 30 gün içinde silinir. | Sohbetin menüsü |

İnsanların beklemediği iki şey:

- **Başparmak yukarı/aşağı (beğen/beğenme) bütün sohbeti** geri bildirim olarak gönderir ve 5 yıla kadar saklanır. Hassas bir şey içeren sohbeti puanlama.
- **İş hesapları (Team, Enterprise) farklı çalışır:** kurumunun sözleşmesi ve yöneticileri karar verir. Neyi paylaşabileceğin konusunda işvereninin kurallarına uy.

Ayrıntılar zamanla değişebilir. Resmi kaynak: [Anthropic gizlilik merkezi](https://privacy.claude.com).

## Claude Code'da: neyi göreceğini sen seçersin

Claude Code, içinde açtığın klasördeki dosyaları okuyabilir.

- **Bir proje klasöründe aç**, bütün Belgeler ya da Masaüstü klasöründe değil.
- **Şifre ve anahtar dosyalarını** o klasörün dışında tut.
- **Bağlantılar** (Gmail, Drive…) bağlı oldukları sürece Claude'un o hesapları okumasına izin verir. Sadece kullandıklarını bağla, kullanmadıklarını kaldır. Bkz. [MCP nedir?](03-mcp-nedir.md)

## Yapıştırmadan önce hızlı kontrol

1. İçinde şifre, kart numarası ya da kimlik numarası var mı? → Çıkar.
2. Claude'un gerçek ad ve adreslere ihtiyacı var mı? → Genelde yok. Yer tutucu kullan.
3. Başka birini mi ilgilendiriyor? → Sadece işin gerektirdiğini paylaş.
4. Çok mu hassas? → Gizli sohbet kullan ve puanlama.

*Anthropic gizlilik merkeziyle son kontrol: 3 Aralık 2026. Gizli sohbet: resmî yardım sayfası, 23 Aralık 2026.*

---

← Önceki: [Skill'leri Claude uygulamasında kullanmak (Claude Code gerekmez)](08-skill-uygulamada.md) · [Tüm rehberler](../README.md#rehberler) · Sonraki: [Uzun bir PDF'i ya da belgeyi özetletmek](10-pdf-ozetleme.md) →
