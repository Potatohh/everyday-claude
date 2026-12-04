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

## İlk pull request'in 5 dakikada (sadece tarayıcı)

GitHub'ı hiç kullanmadıysan bütün süreç bu kadar. Program kurmak, Git ya da komut satırı yok.

**Önce 5 dakikalık bir görev seç:** [TASKS.md'deki 5 dakikalık görevler (İngilizce)](../../TASKS.md#5-minute-tasks) tek bir dosyada bir iki satırı değiştirir ve tam olarak nereyi değiştireceğini söyler. Görevler İngilizce yazılı, ama yorumlarını ve PR açıklamanı Türkçe yazabilirsin. Görevin issue'suna "I'm on it" yaz; 7 gün içinde PR gelmezse görev başkalarına tekrar açılır.

1. GitHub'a **giriş yap** (ücretsiz hesap yeterli).
2. Görevin söylediği **dosyayı aç**, örneğin [guides/07-glossary.md](../../guides/07-glossary.md).
3. Dosyanın sağ üstündeki **kalem simgesine** (✏️, "Edit this file") tıkla. GitHub önce kendi kopyanı oluşturmanı ister (mesaj *"You need to fork this repository"* gibi bir şeydir). Yeşil **Fork this repository** düğmesine tıkla. Bu normal ve güvenli.
4. Metin kutusunda **değişikliğini yap**. Etrafındaki satırların biçimini kopyala (tablo satırıysa `|` işaretlerini koru).
5. Yeşil **Commit changes…** düğmesine tıkla. Açılan kutuya `Add "artifact" to the glossary` gibi kısa bir başlık yaz, sonra **Propose changes**'a tıkla.
6. Sonraki sayfada **Create pull request**'e, ondan sonraki sayfada yine **Create pull request**'e tıkla.

Bitti. Buna pull request (PR) denir: inceleyebileceğimiz bir değişiklik önerisi.

**Sonra ne olur:** Genelde birkaç gün içinde cevap veririz. Değiştirilecek bir şey varsa sade bir dille anlatırız. Birleştirildiğinde adın [katkıcılar listesine](../../README.md#contributors) ve reponun katkıcılar sayfasına eklenir.

Ekranın bu adımlardan farklı görünüyorsa ya da takıldıysan sorun değil: GitHub düğmelerini zaman zaman değiştirir. Görevin issue'suna yorum yaz ya da [Discussions → Q&A](https://github.com/Potatohh/everyday-claude/discussions/categories/q-a)'da sor; kaçıncı adımda olduğunu söyle. Türkçe yazabilirsin.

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
