# Katkıda bulunma rehberi

Katkı yapmayı düşündüğün için teşekkürler! **Kod bilmen gerekmiyor.** Bu projedeki her şey düz yazı.

## Ne katkı yapabilirim?

| Katkı | Zorluk | Örnek |
| --- | --- | --- |
| ⭐ **Ülkeni ekle** | Orta (45–90 dk) | Yaşadığın ülkede bir evrak işinin nasıl yapıldığını skill'e dönüştür: [ADD-YOUR-COUNTRY.md (İngilizce)](../../ADD-YOUR-COUNTRY.md). Biz test ederiz, adın [ülke tablosuna](../../README.md#countries) yazılır. |
| Yazım hatası düzeltmek | Çok kolay | Bir rehberde gördüğün yanlış harfi düzelt |
| Sözlüğe terim eklemek | Kolay | [07-sozluk.md](rehberler/07-sozluk.md) tablosuna bir satır ekle |
| Bir rehberi güncellemek | Kolay | Değişen bir menü adını düzelt, bir ipucu ekle |
| Yeni skill eklemek | Orta | İşine yarayan bir skill'i paylaş |
| Yeni rehber yazmak | Orta | Bildiğin bir konuyu sade Türkçeyle anlat |

Başlamak için hazır görevler: [TASKS.md (İngilizce)](../../TASKS.md) ve GitHub'daki `good first issue` etiketli konular.

## GitHub'ı hiç kullanmadıysan: tarayıcıdan katkı

Hiçbir şey kurmadan, sadece tarayıcıyla katkı yapabilirsin:

1. GitHub'da ücretsiz bir hesap aç.
2. Değiştirmek istediğin dosyayı aç ve sağ üstteki **kalem (Edit)** simgesine tıkla.
3. Değişikliğini yap.
4. Sayfanın altında ne değiştirdiğini kısaca yaz ("Sözlüğe 'prompt' terimi eklendi" gibi).
5. **Propose changes** → **Create pull request** butonlarına tıkla.

Bu kadar. GitHub senin için kopyayı (fork) otomatik oluşturur. Değişikliğini inceleyip birleştiririz.

## Yeni skill eklemek

1. `skills/` klasörü altında, adı küçük harfli ve tireli bir klasör aç: `skills/kira-sozlesmesi-kontrol/`
2. İçine bir `SKILL.md` dosyası koy. Format için mevcut skill'lere ve [Skill nedir?](rehberler/06-skill-nedir.md) rehberine bak.
3. `.claude-plugin/plugin.json` dosyasındaki `skills` listesine klasörünü ekle.
4. README'deki skill tablosuna bir satır ekle.

Pull request'te şunları yaz:
- Skill ne işe yarıyor?
- Kendin denedin mi? Bir örnek çıktı paylaşabilir misin?

### Skill kabul kuralları

- **Tek bir iş yapmalı** ve `description` alanında ne zaman kullanılacağı net yazmalı.
- Gerçek bir işte **denenmiş** olmalı.
- Kullanıcıdan kişisel veri toplamamalı, dışarıya veri göndermemeli.
- Hukuk, sağlık, finans gibi konularda "profesyonel tavsiye yerine geçmez" uyarısı içermeli.
- Başka bir projeden alıntıysa kaynağı ve lisansı belirtilmeli.

## Yazım kuralları

- Sade Türkçe, kısa cümleler.
- Okura "sen" diye hitap et.
- İngilizce terimleri ilk geçtiği yerde Türkçe açıklamasıyla yaz: "token (metin birimi)".
- Komutları ve dosya adlarını `kod biçiminde` yaz.

## Davranış kuralları

Herkese saygılı ol. Yeni başlayanların sorusu "basit" diye küçümsenmez. Bu proje tam olarak onlar için var.

Takıldığın bir şey mi var? [Discussions → Q&A](https://github.com/Potatohh/everyday-claude/discussions/categories/q-a) bölümünde sor.
