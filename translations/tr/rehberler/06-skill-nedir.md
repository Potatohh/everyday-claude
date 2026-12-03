# Skill nedir, nasıl yazılır?

**Kısaca:** Skill, Claude'a "bu tür bir iş gelince şöyle yap" diye anlatan bir talimat dosyasıdır. Kod değil, düz yazıdır. Yani **kod bilmeden skill yazabilirsin.**

## Skill neye benzer?

Her skill bir klasördür. İçinde en az bir `SKILL.md` dosyası bulunur:

```
dilekce-yazici/
└── SKILL.md
```

`SKILL.md` dosyası iki bölümden oluşur:

```markdown
---
name: dilekce-yazici
description: Resmî kurumlara dilekçe yazar. Kullanıcı dilekçe, başvuru yazısı veya resmî talep yazısı istediğinde kullan.
---

# Dilekçe yazıcı

(Buraya Claude'a adım adım talimatlar yazılır.)
```

- **Üst kısım** (`---` arası): Skill'in adı ve **ne zaman kullanılacağı**. Claude, skill'i kullanıp kullanmayacağına bu açıklamaya bakarak karar verir. Bu yüzden açıklama net olmalı.
- **Alt kısım:** Claude'a talimatlar. Bir stajyere iş anlatır gibi yaz.

## İyi bir skill yazmanın 5 kuralı

1. **Tek bir iş yapsın.** "Her şeyi yazan skill" işe yaramaz.
2. **Açıklama "ne zaman" sorusunu cevaplasın.** "Kullanıcı X istediğinde kullan."
3. **Adım adım yaz.** Önce ne sorulacak, sonra ne üretilecek, en son neye dikkat edilecek.
4. **Örnek ver.** İyi bir çıktı örneği, uzun açıklamalardan daha etkilidir.
5. **Kendin dene.** Skill'i kurup gerçek bir işte kullanmadan paylaşma.

## Skill'i nasıl kullanırım?

**Claude Code'da:** Klasörü şuraya koy:

- Windows: `C:\Users\KULLANICI\.claude\skills\`
- macOS / Linux: `~/.claude/skills/`

Ya da bu repodaki tüm skill'leri tek seferde kur:

```
/plugin marketplace add Potatohh/everyday-claude
/plugin install everyday-skills@everyday-skills
```

**claude.ai'de:** Skill klasörünü zip dosyası yapıp uygulamanın ayarlarındaki skill bölümünden yükleyebilirsin (menü adları sürüme göre değişebilir).

## Kendi skill'ini paylaş

İşine yarayan bir skill yazdıysan bu repoya ekle. Nasıl yapılacağı [KATKI.md](../KATKI.md) dosyasında anlatılıyor.

---

← Önceki: [Güvenlik: Ayarlarını kontrol et](05-guvenlik.md) · [Tüm rehberler](../README.md#rehberler) · Sonraki: [Terimler sözlüğü](07-sozluk.md) →
