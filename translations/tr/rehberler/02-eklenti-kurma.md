# Eklenti (plugin) kurma

**Kısaca:** Eklenti, Claude Code'a yeni yetenekler (skill), komutlar veya araçlar ekleyen hazır bir pakettir. Telefonuna uygulama yüklemek gibi düşünebilirsin.

## Eklentiler nereden gelir?

Eklentiler "marketplace" (pazar yeri) denen listelerde durur:

- **Resmî liste:** Anthropic'in kendi pazar yeri (`claude-plugins-official`). Claude Code'da hazır gelir.
- **Topluluk listeleri:** GitHub'daki herhangi bir repo kendi pazar yerini yayınlayabilir. Bu repo da öyle.

## Kurulum: iki yol

### 1. Claude Code içinden (en kolayı)

**Claude masaüstü uygulamasını mı kullanıyorsun?** Aşağıdaki `/plugin` menüsü terminal sürümü içindir. **Code** sekmesinde mesaj kutusunun yanındaki **+** düğmesine tıkla ve **Add plugins** ya da **Plugins → Browse plugins** seçeneğini seç (veya **Manage plugins**; kaldırmak için de bu). Türkçe arayüzde adlar farklı olabilir. Burada sadece zaten ekli olan pazar yerlerindeki eklentiler görünür. Buradan yeni bir pazar yeri eklemenin resmî bir yolunu bulamadık; bu yüzden bu projenin skill'leri için ZIP dosyalarını yükle ([rehber 8](08-skill-uygulamada.md)).

**Terminal sürümünde** şunu yaz:

```
/plugin
```

Açılan menüden pazar yerlerine göz atabilir, eklenti kurabilir veya kaldırabilirsin.

Belirli bir eklentiyi kurmak için önce pazar yerini bir kez ekle, sonra eklentiyi adıyla kur (`eklenti-adı@pazar-yeri-adı`). Örneğin bu projenin kendi eklentisi (mektup, e-posta ve evrak işleri için skill'ler ekler):

```
/plugin marketplace add Potatohh/everyday-claude
/plugin install everyday-skills@everyday-skills
```

Resmî pazar yeri zaten ekli olduğu için oradaki eklentilerde sadece ikinci satır yeter: `/plugin install EKLENTI_ADI@claude-plugins-official` (`EKLENTI_ADI` yerine eklentinin gerçek adını yaz). Her eklenti aynı şekilde kurulur.

### 2. Terminalden

**Terminal**, tıklamak yerine komut yazdığın bir penceredir.

1. **Terminali aç.** Windows: `Win + X` tuşlarına bas, **Windows PowerShell** veya **Terminal**'i seç. Mac: `Cmd + Boşluk` tuşlarına bas, `Terminal` yazıp Enter'a bas. Linux: uygulamalarında "Terminal"i ara.
2. **Claude Code'un terminal sürümünü kur** (henüz kurmadıysan). Bu ayrı bir kurulumdur: masaüstü uygulaması `claude` komutunu eklemez. Masaüstündeki gibi bu da ücretsiz plana dahil değildir. Resmî [yeni başlayanlar için terminal rehberini](https://code.claude.com/docs/en/terminal-guide) (İngilizce) izle. Sonra yeni bir terminal penceresi aç. "command not found" veya "tanınmıyor" gibi bir hata görürsen aynı rehberde sorun giderme bölümü var.

Sadece güvendiğin bir kaynaktan gelen komutları yapıştır. Bir komutun ne yaptığını bilmiyorsan önce sor.

Bundan sonra aynı işlemler `claude plugin` komutuyla da yapılır:

```
claude plugin marketplace add Potatohh/everyday-claude
claude plugin install everyday-skills@everyday-skills
claude plugin list
```

Son satır, kurulu eklentilerini listeler.

## Hangi eklentileri kurmalıyım?

**Az ama öz.** Her eklenti, her oturumda Claude'a kendini tanıtır; bu da küçük de olsa token harcar. Birbirine benzeyen eklentileri (örneğin birden fazla "geliştirme metodolojisi" paketi) birlikte kurmak hem token yer hem de Claude'un kafasını karıştırabilir.

Kurmadan önce kendine sor:
- Bu eklentiyi gerçekten kullanacak mıyım?
- Kim yapmış? Repo güncel mi, çok kişi kullanıyor mu?
- Kopyası değil, orijinali mi? (Popüler repoların birebir kopyaları sık görülür.)

## Kaldırmak

Claude Code'daki `/plugin` menüsünden veya terminalde:

```
claude plugin uninstall EKLENTI_ADI
```

---

← Önceki: [Claude Code nedir, ne işe yarar?](01-claude-code-nedir.md) · [Tüm rehberler](../README.md#rehberler) · Sonraki: [MCP nedir? Gereksizleri nasıl temizlerim?](03-mcp-nedir.md) →
