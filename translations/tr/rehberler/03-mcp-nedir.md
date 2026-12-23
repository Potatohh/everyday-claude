# MCP nedir? Gereksizleri nasıl temizlerim?

**Kısaca:** MCP (Model Context Protocol), Claude'u dış programlara ve servislere bağlayan bir "fiş"tir. Gmail, Google Drive, bir veritabanı veya bir masaüstü uygulaması MCP sunucusu üzerinden Claude'a bağlanabilir.

## MCP token harcar mı?

Biraz. Her MCP sunucusu, Claude'a "bende şu araçlar var" diye bir liste verir. Güncel Claude Code sürümleri bu araçların ayrıntılarını **sadece gerektiğinde** yükler, bu yüzden tek bir MCP'nin maliyeti genelde küçüktür. Ama:

- **Bozuk MCP'ler** her açılışta bağlanmaya çalışıp hata verir ve oturumu yavaşlatır.
- **Kullanmadığın MCP'ler** boşuna yer kaplar ve Claude'un yanlış aracı seçme ihtimalini artırır.

## Hangi MCP'lerin kurulu olduğunu gör

Terminalde ([nasıl açılır, önce ne kurulur?](02-eklenti-kurma.md#2-terminalden)):

```
claude mcp list
```

Çıktıda her sunucunun yanında durumu yazar:

- `✔ Connected` → çalışıyor
- `✘ Failed to connect` → bozuk, büyük ihtimalle kaldırılabilir

## Kaldırmak

```
claude mcp remove SUNUCU_ADI
```

Örnek:

```
claude mcp remove ida-pro-mcp
```

Merak etme, kaldırdığın bir MCP'yi istediğin zaman `claude mcp add` ile geri ekleyebilirsin.

## Uygulama bağlantıları (connector) ayrıdır

Claude masaüstü uygulamasında veya claude.ai'de bağladığın Gmail, Google Drive gibi servisler (connector) `claude mcp list` listesinde görünmeyebilir. Onları uygulamanın **Ayarlar → Bağlantılar (Connectors)** bölümünden yönetirsin.

---

← Önceki: [Eklenti (plugin) kurma](02-eklenti-kurma.md) · [Tüm rehberler](../README.md#rehberler) · Sonraki: [Token tasarrufu](04-token-tasarrufu.md) →
