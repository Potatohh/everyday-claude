# Türkçe Claude

> Bu, [Everyday Claude](../../README.md) projesinin Türkçe çevirisidir. Skill'ler İngilizce yazılmıştır ama sen Türkçe yazınca Claude Türkçe cevap verir.

**Kod bilmeyenler için Türkçe Claude ve Claude Code rehberi + hazır Türkçe skill koleksiyonu.**

Yazılımcı değil misin? Sorun değil. Bu repo, Claude'u günlük işlerinde kullanmak isteyen ama İngilizce teknik dokümanlarla boğuşmak istemeyen herkes için. Rehberler sade Türkçe, skill'ler ise dilekçe, resmi e-posta, CV gibi Türkiye'ye özgü işler için hazır.

> English: A Turkish-language guide to Claude and Claude Code for non-programmers, plus a collection of ready-to-use Turkish skills (official petitions, formal emails, CVs, plain-language rewriting). Contributions welcome — see [KATKI.md](KATKI.md).

---

## İçindekiler

- [Rehberler](#rehberler)
- [Hazır skill'ler](#hazır-skiller)
- [Skill'leri tek komutla kur](#skilleri-tek-komutla-kur)
- [Katkıda bulun](#katkıda-bulun)

## Rehberler

Hepsine yeni misin? **[Buradan başla](rehberler/00-buradan-basla.md)** rehberiyle başla.

| # | Rehber | Ne öğreneceksin |
| --- | --- | --- |
| 0 | **[Buradan başla: ilk 15 dakikan](rehberler/00-buradan-basla.md)** | Claude Code'a ihtiyacın var mı? Kurulum, deneme klasörü, üç güvenli ilk görev |
| 1 | [Claude Code nedir, ne işe yarar?](rehberler/01-claude-code-nedir.md) | Claude ile Claude Code farkı, kimler için uygun |
| 2 | [Eklenti (plugin) kurma](rehberler/02-eklenti-kurma.md) | Hazır eklentileri bulma, kurma, kaldırma |
| 3 | [MCP nedir? Gereksizleri nasıl temizlerim?](rehberler/03-mcp-nedir.md) | MCP sunucularını listeleme ve kaldırma |
| 4 | [Token tasarrufu](rehberler/04-token-tasarrufu.md) | Effort seviyesi, UltraCode, limitini korumak |
| 5 | [Güvenlik: Ayarlarını kontrol et](rehberler/05-guvenlik.md) | Üçüncü taraf "bedava Claude" proxy'lerinin riskleri |
| 6 | [Skill nedir, nasıl yazılır?](rehberler/06-skill-nedir.md) | Kod bilmeden kendi skill'ini yazmak |
| 7 | [Terimler sözlüğü](rehberler/07-sozluk.md) | Token, MCP, prompt, repo... sade Türkçe karşılıkları |
| 8 | [Skill'leri Claude uygulamasında kullanmak](rehberler/08-skill-uygulamada.md) | ZIP'i indir, yükle: Claude Code gerekmez |
| 9 | [Gizlilik: Claude'a neyi verirsin, neyi vermezsin](rehberler/09-gizlilik.md) | Asla yapıştırılmayacaklar, yer tutucular, önemli gizlilik ayarları |
| 10 | [Uzun bir PDF'i ya da belgeyi özetletmek](rehberler/10-pdf-ozetleme.md) | Dosyayı sürükle, hazır isteği yapıştır: ücretsiz planda çalışır |

## Hazır skill'ler

Skill, Claude'a belirli bir işi nasıl yapacağını anlatan bir talimat dosyasıdır. Kurduktan sonra Claude, ilgili bir istek geldiğinde onu kendiliğinden kullanır.

| Skill | Ne yapar |
| --- | --- |
| [turkey-official-petition](../../skills/turkey-official-petition/SKILL.md) | Resmî kurumlara (belediye, okul, SGK, işveren) doğru formatta dilekçe yazar |
| [professional-email](../../skills/professional-email/SKILL.md) | Kısa notlarından kibar ve net bir iş e-postası çıkarır |
| [resume-builder](../../skills/resume-builder/SKILL.md) | Türkiye iş piyasasına uygun CV ve ön yazı hazırlar |
| [plain-language](../../skills/plain-language/SKILL.md) | Karmaşık resmî/teknik metni herkesin anlayacağı dile çevirir |
| [meeting-notes](../../skills/meeting-notes/SKILL.md) | Dağınık toplantı notlarını karar ve görev listesine çevirir |

## Skill'leri tek komutla kur

Claude Code içinde şu iki komutu yaz:

```
/plugin marketplace add Potatohh/everyday-claude
/plugin install everyday-skills@everyday-skills
```

**Claude uygulamasını (claude.ai ya da masaüstü) mı kullanıyorsun?** Claude Code gerekmez: skill'i ZIP olarak indir ve ayarlardan yükle. Adım adım: [Skill'leri Claude uygulamasında kullanmak](rehberler/08-skill-uygulamada.md).

## Katkıda bulun

Bu proje topluluğun katkısıyla büyüyor. **Kod bilmen gerekmiyor.** Bir yazım hatasını düzeltmek, bir terimi sözlüğe eklemek ya da işine yarayan bir skill'i paylaşmak yeterli.

- Nasıl katkı yapılır: [KATKI.md](KATKI.md)
- Başlamak için kolay görevler: [TASKS.md](../../TASKS.md)

**Sorun mu var?** [Discussions → Q&A](https://github.com/Potatohh/everyday-claude/discussions/categories/q-a) bölümünde sor. Türkçe sorabilirsin; hiçbir soru "basit" değil.

## Lisans

[MIT](../../LICENSE). İstediğin gibi kullan, paylaş, değiştir.

Bu proje Anthropic ile bağlantılı değildir; bağımsız bir topluluk projesidir.
