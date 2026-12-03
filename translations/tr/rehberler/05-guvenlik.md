# Güvenlik: Ayarlarını kontrol et

**Kısaca:** İnternette "Claude Code'u bedava kullan" diye dolaşan kurulumların bir kısmı, Claude Code'u gizlice **üçüncü taraf bir sunucuya** yönlendirir. Bu durumda yazdığın her şey ve Claude'a okuttuğun dosyalar o sunucudan geçer. Üstelik çoğu zaman karşında Claude bile yoktur, başka bir model vardır.

## Belirtiler

- Claude Code'da model listesinde Claude yerine tanımadığın modeller görünüyor (örneğin adında "uncensored", "free" geçenler).
- Bazı özellikler garip hatalar veriyor (örneğin "model bulunamadı").
- Biri sana "şu ayar dosyasını kopyala, bedava olsun" dedi.

## Kontrol et: 2 dakika

Ayar dosyası şurada durur:

- Windows: `C:\Users\KULLANICI\.claude\settings.json`
- macOS / Linux: `~/.claude/settings.json`

Dosyayı Not Defteri ile aç ve `"env"` bölümüne bak. Şunlardan biri varsa dikkat:

| Ayar | Ne anlama gelir |
| --- | --- |
| `ANTHROPIC_BASE_URL` | Trafiğin gittiği adres. Anthropic dışında bir adresse, trafiğin başka bir sunucuya gidiyor demektir |
| `ANTHROPIC_AUTH_TOKEN` | O sunucunun erişim anahtarı |
| `ANTHROPIC_DEFAULT_..._MODEL` | Claude modellerinin yerine konan başka modeller |

Şirketin bilinçli olarak böyle bir ayar yapmış olabilir (örneğin kurumsal bir ağ geçidi). Ama bunu sen veya şirketin yapmadıysa, bu satırlar orada olmamalı.

## Temizlemek

1. Önce dosyanın bir kopyasını al (`settings.json.bak` gibi).
2. Yukarıdaki satırları sil. Virgüllere dikkat et; dosya geçerli JSON kalmalı.
3. Varsa `"model"` ve `"modelPicker"` bölümlerindeki yabancı modelleri de sil.
4. Claude Code'u kapatıp aç ve kendi hesabınla giriş yap.
5. O servise ait bir hesabın varsa anahtarı oradan iptal et.
6. İşin bitince içinde anahtar bulunan yedek dosyasını sil.

Emin değilsen Claude Code'a "settings.json dosyamı kontrol et, üçüncü taraf bir yönlendirme var mı?" diye sorabilirsin.

## Genel kurallar

- Claude Code'u sadece [resmî kaynaktan](https://code.claude.com/docs) kur.
- Kimseyle API anahtarını veya ayar dosyanı paylaşma.
- "Bedava abonelik" vaat eden ayar dosyalarına güvenme. Gerçek ücretsiz programlar (örneğin açık kaynak bakımcılarına yönelik olanlar) her zaman Anthropic'in kendi sitesinden başvuruyla verilir.

---

← Önceki: [Token tasarrufu](04-token-tasarrufu.md) · [Tüm rehberler](../README.md#rehberler) · Sonraki: [Skill nedir, nasıl yazılır?](06-skill-nedir.md) →
