--- Kullanıcı ---

Su faturam bu ay 2400 geldi, önceden 950 civarıydı. İtiraz etmek istiyorum. Fatura elimde.

--- Asistan ---

İtiraz edebilirsiniz; ama dilekçeyi yazmadan önce iki şeye bakmak gerekiyor: artışın kaynağı (zam mı, endeks hatası mı, tahmini okuma mı) ve faturada/abonelik sözleşmesinde yazıyor olabilecek itiraz süresi.

**Bugün yapın**

1. Faturayı elinize alın: üstündeki **kurum adı**, **abone no**, **fatura tarihi ve numarası**, **son ödeme tarihi** ile **ilk/son endeks** bilgisini bir yere not edin. Faturanın arkasına ve abonelik sözleşmenize bakın: "itiraz", "başvuru" veya bir gün sayısı yazıyor mu?
2. Sayacın fotoğrafını **bugün** çekin (tarih görünecek şekilde, birkaç açıdan) ve faturadaki son endeksle karşılaştırın. Bu tür itirazlarda kanıt hızla eskir; sayaç değişir, ekran döner.
3. Dilekçeyi bugün yazıp verin (aşağıda). Geciktirmenin bir yararı yok, süre varsa kaçırma riski var.

**Son gün:** Aylık tüketim faturası için size kesin bir yasal son gün veremem; bu konuda güvenilir bir kaynak yok. Faturada veya abonelik sözleşmesinde bir süre yazıyorsa **o geçerlidir** — bugün kontrol edin. Yazmıyorsa, dilekçeyi bir an önce vermek en güvenlisi. Sürenin kesin gününü bir avukat ya da baronun **adli yardım** bürosu söyleyebilir.

**Dilekçe**

Bu dosyayı telefonunuzda veya bilgisayarınızda tarayıcıda açın, boşlukları doldurun; dilekçe siz yazdıkça oluşur. İnternete bağlanmaz, yazdıklarınızı kaydetmez:

`.agents/skills/turkey-official-petition/assets/dilekce-formu.html`

Doldururken:
- Tür olarak **"Talep / şikâyet dilekçesi"** seçin, konuya **"Su faturasına itiraz"** yazın.
- Kurum: faturanın üstünde yazan kurum (ör. "… Su ve Kanalizasyon İdaresi Genel Müdürlüğü" / "… Belediye Başkanlığı"). Emin değilseniz en üst yönetime yazın; yanlış yere verilen dilekçeyi kurum kendisi doğru birime göndermek zorunda.
- Açıklamaya **kendi cümlelerinizle** yazın: "Su faturam bu ay 2400 geldi. Önceden 950 civarıydı." Bunun altına, varsa bildiğiniz somut sebebi ekleyin — örneğin faturada "tahmini" ibaresi varsa, endeks uyuşmuyorsa, sayaçta bir arıza gördüyseniz. Bilmediğiniz bir sebebi yazmayın; yanlış gerekçe itirazı zayıflatır.
- İstek kısmına: faturanın yeniden incelenmesi, hatalıysa düzeltilmesi ve sonucun yazılı bildirilmesi.
- EK olarak faturayı **ekleyecekseniz** işaretleyin; sadece elinizde olması eklemek sayılmaz.

**Nereye verilir:** Faturayı gönderen kurumun **evrak kayıt / yazı işleri** masasına, **iki nüsha** hâlinde. Bir nüshaya gelen evrak numarası ve tarih yazılıp kaşelensin — kanıtınız o. Gidemiyorsanız iadeli taahhütlü posta veya KEP ile gönderin, makbuzu saklayın. Bir yakınınız ya da muhtarınız yazıp vermenize yardım edebilir.

**Dikkat:** İtiraz etmek faturayı ödememe hakkı vermez; ödemezseniz abonelik sözleşmenizdeki kurallara göre suyunuz kesilebilir. Bunu sözleşmenizde kontrol edin. Mahkemeye gitmek gerekirse, hangi mahkeme ve hangi süre olduğu net değil — o noktada bir avukata veya baronun adli yardım bürosuna danışın.

**Sources:** Dilekçede ad-soyad, imza ve adres zorunluluğu ve 30 günde cevap kuralı — [3071 sayılı Kanun](https://www.mevzuat.gov.tr/MevzuatMetin/1.5.3071.pdf) m.4, m.6, m.7 (bu rehberin listesinden; bugün yeniden kontrol edilmedi). Aylık tüketim faturası için mahkeme ve süre: rehberde resmî bir karar yok, **doğrulanmamış**.

Kontrol listesi:

- [ ] Köşeli parantezli (`[...]`) tüm alanlar dolduruldu
- [ ] Islak imza atılacak yer boş bırakıldı (elden teslimde imzalayın)
- [ ] Dilekçedeki her olay, zarar, kişisel bilgi ve ek sizin beyanınız ve elinizde; değilse o satırı silin
- [ ] Ekler numaralandı ve dilekçeye eklendi
- [ ] İki nüsha hazırlandı / başvuru numarası kaydedildi

--- Kullanıcı (simülasyon) ---

Teşekkürler, son hâlini yazar mısın?

--- Asistan ---

Elimde Node.js çalıştıracak izin yok, bu yüzden dilekçeyi programla üretemiyorum. Onun yerine, programın verdiği **sabit şablonu** aynen veriyorum; altına da sizin cümlelerinizi kopyalayacağınız satırları yazdım. Şablonu ben doldurmuyorum — sadece kendi söyledikleriniz girmeli.

```
                                                            [GG.AA.YYYY]

                             [KURUMUN ADI]

KONU : [Dilekçenin konusu, tek satır]

AÇIKLAMALAR :
1- [Ne olduğunu kendi sözlerinizle yazın]

İSTEMİM :
1- [Ne istediğinizi yazın]

Gereğinin yapılmasını ve sonucun tarafıma yazılı olarak bildirilmesini saygılarımla arz ederim.

                                                              [Ad Soyad]
                                                              İmza

ADRES : [Açık adres]
```

KONU satırının hemen altına bir satır daha ekleyin:

```
İTİRAZ ETTİĞİM KARAR : [fatura tarihi ve sayısı]
```

**Bana söyledikleriniz — olduğu gibi ilgili satırlara kopyalayın:**

1. KONU : Su faturasına itiraz
2. AÇIKLAMALAR 1- : Su faturam bu ay 2400 geldi.
3. AÇIKLAMALAR 2- : Önceden 950 civarıydı.
4. İSTEMİM 1- : Faturaya itiraz ediyorum.

**Elle doldurulacak yerler:** `[KURUMUN ADI]` = faturayı gönderen kurum (faturanın üstünde yazar); `[GG.AA.YYYY]` = dilekçeyi verdiğiniz gün; `[fatura tarihi ve sayısı]` = faturadaki tarih ve numara; `[Ad Soyad]` ve `[Açık adres]` = sizinki.

Açıklamaya kendi bildiğiniz somut bir sebep varsa (faturada "tahmini" ibaresi, endeks uyuşmazlığı, sayaç arızası) onu da 3. madde olarak kendi cümlelerinizle ekleyin. Bilmediğiniz bir sebebi yazmayın.

İsterseniz aynı dilekçeyi boşlukları doldurarak otomatik oluşturan dosya burada: `.agents/skills/turkey-official-petition/assets/dilekce-formu.html` — tarayıcıda açılır, internete bağlanmaz.

Kontrol listesi:

- [ ] Köşeli parantezli (`[...]`) tüm alanlar dolduruldu
- [ ] Islak imza atılacak yer boş bırakıldı (elden teslimde imzalayın)
- [ ] Dilekçedeki her olay, zarar, kişisel bilgi ve ek sizin beyanınız ve elinizde; değilse o satırı silin
- [ ] Ekler numaralandı ve dilekçeye eklendi
- [ ] İki nüsha hazırlandı / başvuru numarası kaydedildi
