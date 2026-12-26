# Buradan başla: ilk 15 dakikan

**Kısaca:** Önce Claude Code'a gerçekten ihtiyacın var mı, ona karar ver. Çoğu kişinin yok. Varsa Claude masaüstü uygulamasını kur, bir deneme klasörü oluştur ve üç güvenli ilk görevi dene.

## 1. Claude Code'a ihtiyacın var mı?

| Ne yapmak istiyorsun | Ne kullanmalı | Plan |
| --- | --- | --- |
| Soru sormak, dilekçe/mektup/e-posta yazmak, yapıştırdığın ya da yüklediğin bir belgeyi anlamak | **Claude uygulaması** (claude.ai, masaüstü ya da telefon). Bu projenin skill'lerini [8. rehberle](08-skill-uygulamada.md) ekle | Ücretsiz plan yeter |
| **Bilgisayarındaki dosya ve klasörlerle** çalışmak: düzenlemek, adlandırmak, çok sayıda PDF'i özetlemek, tablo temizlemek, basit bir web sayfası yapmak | **Claude Code** | Ücretli plan gerekir |

Emin değil misin? Claude uygulamasıyla başla. Claude Code'u sonra da ekleyebilirsin.

## 2. Claude Code'u kur (kolay yol: masaüstü uygulaması)

Terminale gerek yok. Claude masaüstü uygulamasının içinde Claude Code da var.

1. Uygulamayı [resmi sayfadan](https://code.claude.com/docs/en/overview) indir (**Desktop app** sekmesini seç): macOS, Windows ya da Windows ARM. Sadece Anthropic'in kendi sitesinden indir.
2. Kur, aç ve Claude hesabınla giriş yap. Claude Code için **ücretli abonelik** gerekir.
3. Üstteki **Code** sekmesine tıkla.

## 3. Bir deneme klasörü oluştur

Claude Code, seçtiğin **tek bir klasörün** içinde çalışır ve oradaki dosyaları okuyup değiştirebilir. İçinde önemli bir şey olmayan bir klasörle başla:

1. Yeni bir klasör oluştur, örneğin `Belgeler\claude-deneme`.
2. İçine zararsız birkaç dosya **kopyala**: birkaç PDF, birkaç fotoğraf, bir tablo. Taşıma, kopyala; asılları güvende kalsın.
3. Code sekmesinde, mesaj kutusunun altındaki klasör düğmesiyle bu klasörü seç.

Asla bütün Belgeler ya da Masaüstü klasörünü seçme. Bkz. [gizlilik rehberi](09-gizlilik.md).

## 4. Sana ne kadar soracağını seç

Klasör düğmesinin yanında **mod** seçici var. Yeni başlıyorsan şunlardan birini seç:

- **Manual:** Claude her dosya değişikliğinden ya da komuttan önce sorar, her adımı sen onaylarsın. Öğrenirken en iyisi.
- **Plan:** Claude sadece bakar ve plan önerir, hiçbir şeyi değiştirmez. "Sen olsan ne yapardın?" için iyi.

Claude izin istediğinde ne yapmak istediğini oku. Anlamazsan sor: "Bu ne yapacak?"

## 5. Üç güvenli ilk görev

Bunları mesaj kutusuna yaz ve Enter'a bas:

1. **Etrafa bak:** "Bu klasörde hangi dosyalar var? Her birini bir cümleyle anlat."
2. **Özetle:** "Bu klasördeki her PDF'i 3 maddeyle özetle ve özetleri ozetler.md adlı bir dosyaya kaydet."
3. **Düzenle:** "Bu klasördeki fotoğraflar için tarihlerine göre daha iyi adlar öner. Önce listeyi göster, ben 'evet' demeden hiçbir şeyin adını değiştirme."

Üçüncü görevdeki alışkanlığa dikkat: **önce plan iste, sonra onayla.** Hataların çoğunu bu tek alışkanlık önler.

## 6. Bu projenin skill'lerini ekle

**Masaüstü uygulamasında** (yukarıdaki adımları izlediysen): istediğin skill'leri ZIP dosyası olarak yükle. Adım adım: [rehber 8](08-skill-uygulamada.md).

**Claude Code'un terminal sürümünde** ise bütün skill'leri birden kurmak için şu iki satırı yaz:

```
/plugin marketplace add Potatohh/everyday-claude
/plugin install everyday-skills@everyday-skills
```

## Sırada ne var?

- [Claude Code nedir?](01-claude-code-nedir.md): başka neler yapabilir, üç güvenlik kuralı
- [Gizlilik](09-gizlilik.md): neyi paylaşırsın, neyi paylaşmazsın
- [Token tasarrufu](04-token-tasarrufu.md): kullanım limitini idareli kullan
- Ücretsiz resmi kurslar (İngilizce): [Claude Academy](https://academy.claude.com/), *Claude Code 101* dahil
- Takıldın mı? [Discussions → Q&A](https://github.com/Potatohh/everyday-claude/discussions/categories/q-a) bölümünde Türkçe sor. Hiçbir soru "basit" değil.

*Resmi dokümanlarla son kontrol: 3 Aralık 2026.*

---

[Tüm rehberler](../README.md#rehberler) · Sonraki: [Claude Code nedir, ne işe yarar?](01-claude-code-nedir.md) →
