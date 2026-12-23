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

**Windows'ta:** Dosya Gezgini'ni aç, adres çubuğuna tıkla, `%USERPROFILE%\.claude` yapıştır ve Enter'a bas. `settings.json` dosyasına (sadece `settings` diye görünebilir) sağ tıkla, **Birlikte aç → Not Defteri**'ni seç. Sadece bakmak istiyorsan kaydetmeden kapat.

**Mac veya Linux'ta:** `.claude` gizli bir klasördür. Dosyayı düz metin düzenleyiciyle aç.

`"env"` bölümüne bak. Şunlardan biri varsa dikkat:

| Ayar | Ne anlama gelir |
| --- | --- |
| `ANTHROPIC_BASE_URL` | Trafiğin gittiği adres. Anthropic dışında bir adresse, trafiğin başka bir sunucuya gidiyor demektir |
| `ANTHROPIC_AUTH_TOKEN` | O sunucunun erişim anahtarı |
| `ANTHROPIC_DEFAULT_..._MODEL` | Claude modellerinin yerine konan başka modeller |

Şirketin bilinçli olarak böyle bir ayar yapmış olabilir (örneğin kurumsal bir ağ geçidi). Ama bunu sen veya şirketin yapmadıysa, bu satırlar orada olmamalı.

### Dosya yoksa ya da içinde bir şey çıkmadıysa

Bu iyi bir işaret, ama **güvende olduğunu kanıtlamaz**. Aynı ayarlar şuralarda da olabilir:

- **Proje klasöründe:** Claude Code'da açtığın klasörün içindeki `.claude` klasöründe `settings.json` ve `settings.local.json` dosyalarına bak.
- **Bilgisayarının ortam değişkenlerinde** (programların açılırken okuduğu ayarlar). Aşağıdaki kontrole bak.
- **Masaüstü uygulamasının kendi ayarlarında:** Claude hesabınla giriş yaptıysan Code sekmesi kendiliğinden Anthropic'in adresini kullanır. Ama uygulama başka bir sağlayıcıyla çalışacak şekilde de ayarlanabilir ("third-party inference"). Bunu görüyorsan ve sen ayarlamadıysan yardım iste.
- **İşvereninin ayarlarında**, iş bilgisayarı kullanıyorsan.

**Ortam değişkenini kontrol et.** Terminali aç: Windows'ta `Win + X` tuşlarına basıp **Windows PowerShell** veya **Terminal**'i seç; Mac'te `Cmd + Boşluk` tuşlarına bas, `Terminal` yazıp Enter'a bas. Hiçbir şey kurman gerekmez. Sistemine uyan satırı yapıştır ve Enter'a bas.

Windows:

```powershell
$env:ANTHROPIC_BASE_URL
```

Mac veya Linux:

```bash
echo $ANTHROPIC_BASE_URL
```

Boş cevap, orada ayarlı olmadığını gösterir. `https://api.anthropic.com` Anthropic'in kendi adresidir.

**Başka bir adres mi çıktı?** İş bilgisayarındaysan bilgi işlem birimine sor; bilerek ayarlanmış olabilir. Değilse kaldırılana kadar Claude Code'u kullanma:

- **Windows:** Başlat menüsünde "ortam değişkenleri" diye ara, **Hesabınız için ortam değişkenlerini düzenleyin**'i aç, varsa `ANTHROPIC_BASE_URL` ve `ANTHROPIC_AUTH_TOKEN` satırlarını sil. Sonra bilgisayarı yeniden başlat ve tekrar kontrol et.
- **Mac veya Linux:** genellikle `~/.zshrc` veya `~/.bashrc` gibi gizli bir dosyadaki bir satırdır. Nasıl düzenleyeceğinden emin değilsen güvendiğin birinden yardım iste.

Yardım mı lazım? [Discussions → Q&A](https://github.com/Potatohh/everyday-claude/discussions/categories/q-a) bölümünde sor (Türkçe yazabilirsin). Orası herkese açık: **dosyayı, adresi veya anahtarı asla paylaşma** ve kimseye bilgisayarına uzaktan erişim verme.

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
