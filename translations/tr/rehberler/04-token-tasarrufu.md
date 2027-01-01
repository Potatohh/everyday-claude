# Token tasarrufu

**Kısaca:** Token, Claude'un okuduğu ve yazdığı metnin ölçü birimidir. Kabaca bir kelime 1-3 token eder. Aboneliğindeki kullanım limiti, harcadığın token'a göre dolar.

## Token'ı en çok ne harcar?

| Ne | Neden | Ne yapmalı |
| --- | --- | --- |
| Çok uzun sohbetler | Claude her mesajda önceki konuşmanın tamamını tekrar okur | Konu değişince yeni oturum aç |
| Büyük dosyaları okutmak | Dosya büyüdükçe harcadığı token artar | Sadece gereken sayfaları paylaş. Claude Code'da "sadece şu bölümü oku" da diyebilirsin |
| Yüksek "effort" seviyesi | Claude cevap vermeden önce daha uzun düşünür | Basit işler için düşük tut |
| UltraCode modu | İşi aynı anda çalışan birçok yardımcı ajana böler | Sadece büyük işlerde aç |
| Çok sayıda eklenti ve MCP | Her biri her oturumda kendini tanıtır | Kullanmadıklarını kaldır |

## Effort (çaba) seviyesi

Claude Code'da `/effort` komutuyla Claude'un ne kadar derin düşüneceğini seçersin. Basit sorular ve kısa işler için düşük seviye yeterli; zor bir problemde yükseltebilirsin.

## UltraCode nedir?

UltraCode, büyük işleri planlayıp **birden fazla yardımcı ajana aynı anda dağıtan** bir moddur. Örneğin bir isteği "anla → değiştir → kontrol et" aşamalarına ayırır ve her aşamada birkaç ajan çalıştırır.

- **Daha fazla token harcar**, çünkü her ajan ayrı token tüketir.
- Adı benzese de Claude Ultra aboneliğiyle ilgisi yoktur.
- Açmak: `/effort ultracode` · Kapatmak: `/effort ultracode off`
- Kod yazmıyorsan genelde ihtiyacın olmaz.

Ayrıntı: [resmî doküman](https://code.claude.com/docs/en/workflows)

---

← Önceki: [MCP nedir? Gereksizleri nasıl temizlerim?](03-mcp-nedir.md) · [Tüm rehberler](../README.md#rehberler) · Sonraki: [Güvenlik: Ayarlarını kontrol et](05-guvenlik.md) →
