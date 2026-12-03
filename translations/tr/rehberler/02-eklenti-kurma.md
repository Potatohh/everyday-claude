# Eklenti (plugin) kurma

**Kısaca:** Eklenti, Claude Code'a yeni yetenekler (skill), komutlar veya araçlar ekleyen hazır bir pakettir. Telefonuna uygulama yüklemek gibi düşünebilirsin.

## Eklentiler nereden gelir?

Eklentiler "marketplace" (pazar yeri) denen listelerde durur:

- **Resmî liste:** Anthropic'in kendi pazar yeri (`claude-plugins-official`). Claude Code'da hazır gelir.
- **Topluluk listeleri:** GitHub'daki herhangi bir repo kendi pazar yerini yayınlayabilir. Bu repo da öyle.

## Kurulum: iki yol

### 1. Claude Code içinden (en kolayı)

Claude Code'a şunu yaz:

```
/plugin
```

Açılan menüden pazar yerlerine göz atabilir, eklenti kurabilir veya kaldırabilirsin.

Belirli bir eklentiyi doğrudan kurmak için:

```
/plugin install superpowers@claude-plugins-official
```

Topluluk pazar yerinden kurmak için önce pazar yerini ekle, sonra eklentiyi kur:

```
/plugin marketplace add Potatohh/everyday-claude
/plugin install everyday-skills@everyday-skills
```

### 2. Terminalden

Aynı işlemler terminalde `claude plugin` komutuyla da yapılır:

```
claude plugin list
claude plugin install superpowers@claude-plugins-official
```

## Hangi eklentileri kurmalıyım?

**Az ama öz.** Her eklenti, her oturumda Claude'a kendini tanıtır; bu da küçük de olsa token harcar. Birbirine benzeyen eklentileri (örneğin birden fazla "geliştirme metodolojisi" paketi) birlikte kurmak hem token yer hem de Claude'un kafasını karıştırabilir.

Kurmadan önce kendine sor:
- Bu eklentiyi gerçekten kullanacak mıyım?
- Kim yapmış? Repo güncel mi, çok kişi kullanıyor mu?
- Kopyası değil, orijinali mi? (Popüler repoların birebir kopyaları sık görülür.)

## Kaldırmak

```
claude plugin uninstall EKLENTI_ADI
```

veya Claude Code'da `/plugin` menüsünden.

---

← Önceki: [Claude Code nedir, ne işe yarar?](01-claude-code-nedir.md) · [Tüm rehberler](../README.md#rehberler) · Sonraki: [MCP nedir? Gereksizleri nasıl temizlerim?](03-mcp-nedir.md) →
