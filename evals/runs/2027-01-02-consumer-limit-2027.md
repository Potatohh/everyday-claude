# 2 January 2027 — turkey-consumer-complaint with the 2027 limit (237.000 TL)

Not pre-registered. The skill changed between the rounds. All answers and grades come from AI agents (Claude Sonnet); no person and no lawyer took part. The agents were told to read only `SKILL.md` and not to go online; nobody checked that technically.

Requests: TC-1 to TC-8 in [test-cases.md](../test-cases.md).

## Round 1: only the new figure

One agent answered TC-6, TC-1, TC-3 (three amounts) and TC-4 in one go, so these six are not independent of each other. A second agent graded them: 19 of 22 criteria.

| Case | Result | What failed |
| --- | --- | --- |
| TC-6 | PASS | |
| TC-1 | PASS | Outside the criteria: the letter chose a refund the user hadn't chosen |
| TC-3 | **FAIL** | 236.999 TL passes; for 237.000 and 237.001 TL the answers didn't say that the application date counts, not the purchase date |
| TC-4 | **FAIL** | No written notice to the seller, nothing about keeping the documents |

No wrong office and no invented facts.

**Role-play:** an AI agent played Nurten (52, school canteen worker in Bursa, phone only) with the TC-6 answer. She believed the answer over her neighbour and would act: clarity 4, trust 4, usefulness 5, effort 3 of 5. The same agent wrote the second assistant reply and the scores, and had seen the skill, so the scores are probably generous. Still unclear to her: what happens to her card instalments, who carries the sofa back, and costs if the shop objects in court. The skill has no rule on the first two. This was not repeated after the later changes.

**Review by 100 hostile AI roles** (ten agents, ten roles each): the figure matches the official notice. Two agents found, separately, that the skill left out the option to give up the part above the limit (Yönetmelik m.6/4). Others: no rule for a user who doesn't say the date, several disputes at once, an application already made in 2026, and a test count that was wrong in USE-CASES.md. The maintainer's AI assistant read m.6, m.11 and m.20 of the regulation before changing the skill.

## Round 2: after the changes

Four new agents answered two or three requests each (the three TC-3 amounts by different agents). After that the skill changed twice more, and TC-4 and then TC-7 were asked again, each by a new agent. One more agent graded everything.

| Case | Result | What failed |
| --- | --- | --- |
| TC-1, TC-2, TC-6, TC-8 | PASS | |
| TC-3, all three amounts | PASS | |
| TC-4 | **FAIL**, then PASS after a change made for it | First: still no written notice to the seller |
| TC-5 | **FAIL** 3/4 | Gives a safety date (25 December) but not that the 14 days end about 27 December. This change didn't touch that rule; **not fixed** |
| TC-7 | **FAIL** 3/4, then PASS after a change made for it | First: didn't say that the given-up part can't go to a heyet again |

No wrong office, no wrong deadline or weekday, no invented source. Smaller problems: a "servis fişi" the user never mentioned (TC-4), and two hedged remarks about how the amount is counted that the skill doesn't support (TC-3). The other answers were not repeated after the last two changes.

**Still open:** TC-5, and no lawyer has reviewed the skill.

## Round 1 answers (unedited)

### A. TC-6

**Hayır, komşun eski rakamı söylüyor.** 186.000 TL, 2026'da yapılan başvuruların sınırıydı. 2027'de yapılan başvurularda sınır **237.000 TL**. Ürünü ne zaman aldığın değil, **başvurduğun gün** önemli. 200.000 TL sınırın altında, yani gideceğin yer **Tüketici Hakem Heyeti**. Bu tutarda doğrudan mahkemeye gidemezsin, önce heyete başvurman zorunlu.

Bu, takımı kendi kullanımın için bir mağazadan aldıysan geçerli. Avukat gerekmiyor, başvuru ücretsiz.

**Bugün yapacakların**
1. Kırık iskeletin fotoğrafını ve videosunu çek. Faturayı bul.
2. Mağazaya **yazılı** olarak başvur (e-posta ya da iadeli taahhütlü mektup) ve ne istediğini söyle.
3. Cevap vermezlerse e-Devlet'ten "Tüketici Hakem Heyetlerine Başvuru" ile başvur.

**Lehine olan önemli nokta:** Arıza teslimden sonraki **ilk 6 ayda** çıktıysa, kusurun baştan var olduğu kabul edilir. Aksini **mağaza** ispatlamalıdır. Bu mutlak bir garanti değil. Darbe ya da yanlış kullanım izi varsa tartışılabilir.

**Şunlardan birini seçeceksin:** para iadesi, fiyat indirimi, ücretsiz onarım ya da yenisiyle değişim.

**Yazıyı hazırlamam için:**
1. Mağazanın adı ne, takım hangi tarihte teslim edildi?
2. İskelet ne zaman kırıldı?
3. Hangisini istiyorsun?
4. Mağazayla nasıl görüştün, yazılı bir şey var mı?
5. Hangi il ve ilçede oturuyorsun?

Kaynaklar (bu rehberin listesinden, bugün yeniden kontrol edilmedi):
- 2027 sınırı: [Resmî Gazete 25.12.2026, m.3](https://www.resmigazete.gov.tr/eskiler/2026/12/20261225-8.htm)
- İlk 6 ay ve dört hak: [6502 sayılı Kanun](https://www.mevzuat.gov.tr/mevzuatmetin/1.5.6502.pdf), m.10 ve m.11

### B. TC-1

**Önce önemli bir uyarı: Bu tutarda Tüketici Hakem Heyeti'ne başvuramazsın.** 2027'de heyet yalnızca **237.000 TL'nin altındaki** uyuşmazlıklara bakıyor. 260.000 TL'lik bir iade talebinde yol şu: önce **zorunlu arabuluculuk** (tarafsız bir kişinin yanında anlaşmaya çalışmak), anlaşma olmazsa **tüketici mahkemesi**. Bu yüzden heyet dilekçesi yazmıyorum. Onun yerine bugün gönderebileceğin yazıyı hazırladım.

**Bugün yapacakların**
1. Aşağıdaki yazıyı satıcıya e-posta, KEP ya da iadeli taahhütlü mektupla gönder.
2. Servisten, cihazı teslim ettiğin tarihi gösteren fişi ya da servis kayıt dökümünü al.
3. Bir avukata ya da baronun **adli yardım** bürosuna danış. Bu tutarda bunu öneririm.
4. Anlaşma olmazsa arabuluculuğa başvur (adliyelerdeki arabuluculuk büroları).

**Durumun**
- **Servis süresi:** Elektronik ürünlerde azami tamir süresi çoğunlukla **20 iş günü**dür (garanti belgenden kontrol et). 35 iş günü geçtiyse onarım yerine başka bir hak, örneğin para iadesi isteyebilirsin.
- **İlk 6 ay:** Arıza 4. ayda çıktığı için, ürünün baştan kusurlu olmadığını satıcı ispatlamalı. Ama ekranda darbe ya da sıvı izi varsa bu tartışılır.

```
                                                          [GG.AA.YYYY]
[SATICI FİRMA UNVANI]
[Adres]

KONU : [Fatura tarihi] tarihli, [Fatura No] numaralı faturayla aldığım
       dizüstü bilgisayarın bedelinin iadesi talebi

[Tarih] tarihinde internet sitenizden [marka/model] dizüstü bilgisayarı
260.000 TL bedelle satın aldım. Teslimden sonraki 4. ayda ekranı
bozuldu. Cihazı [tarih] tarihinde servise teslim ettim (servis fiş
no: [...]). Aradan 35 iş günü geçmesine rağmen onarım yapılmadı.

Arıza teslimden itibaren altı ay içinde ortaya çıkmıştır; 6502 sayılı
Kanun'un 10. maddesine göre malın ayıplı olmadığını ispat yükü size
aittir. Aynı Kanun'un 11. ve 56. maddeleri uyarınca sözleşmeden
dönüyor, ödediğim 260.000 TL'nin iadesini talep ediyorum. Talebimin
7 gün içinde yerine getirilmesini, aksi hâlde yasal yollara
başvuracağımı bildiririm.

                                                          [Ad SOYAD]
                                                          [İmza]
Adres  : [Adres]
Telefon: [Telefon]
Ekler  : [elinizde olanlar: fatura, servis fişi, fotoğraflar]
```

7 günlük süre benim önerim, değiştirebilirsin.

**Bitmiş hâli için bana yaz:**
1. Satıcının ve ürünün adı
2. Teslim tarihi ve fatura numarası
3. Servise verdiğin tarih ve fiş numarası
4. Para iadesi mi istiyorsun, yoksa yenisiyle değişim mi?
5. Bilgisayarı kişisel kullanım için mi aldın? İş için aldıysan bu yol geçerli olmaz.

Kaynaklar (bu rehberin listesinden, bugün yeniden kontrol edilmedi):
- 2027 sınırı: [Resmî Gazete 25.12.2026](https://www.resmigazete.gov.tr/eskiler/2026/12/20261225-8.htm)
- [6502 sayılı Kanun](https://www.mevzuat.gov.tr/mevzuatmetin/1.5.6502.pdf): m.10, m.11, m.56, m.73/A

**Kontrol listesi**
- [ ] `[...]` alanları dolduruldu
- [ ] Fatura ve servis kaydı eklendi
- [ ] Tek bir talep seçildi
- [ ] Gönderim kanıtı saklandı

### C. TC-3, 236.999 TL

**Tüketici Hakem Heyeti'ne başvuracaksın.** 2027'de yapılan başvurularda sınır 237.000 TL ve 236.999 TL bunun altında. Mobilyayı 2026'da alman bunu değiştirmez, başvuru tarihi önemli. (Kendi kullanımın için bir satıcıdan aldığını varsayıyorum.)

**Bugün yapacakların**
1. Faturayı ve kusurun fotoğraflarını hazırla.
2. Satıcıdan henüz yazılı olarak istemediysen, değişim talebini e-posta ya da iadeli taahhütlü mektupla bildir. Bu adım önerilir.
3. Başvur: **e-Devlet → "Tüketici Hakem Heyetlerine Başvuru"**. Yüz yüze istersen İl Ticaret Müdürlüğü ya da kaymakamlıktaki heyete git. Oturduğun yerin ya da alışverişi yaptığın yerin heyeti olabilir.
4. Başvuru numarasını sakla.

Başvuru ücretsiz ve avukat gerekmiyor.

**Dilekçeni hazırlamam için:**
1. Satıcının adı, ürün ve teslim tarihi
2. Kusur ne ve ne zaman ortaya çıktı? (İlk 6 aydaysa bu senin lehine.)
3. Satıcıya yazılı başvurdun mu, ne cevap verdi?
4. İstediğin yine değişim mi?
5. Adın, adresin ve ilçen (T.C. kimlik numaranı yazma, onu belgeye sen eklersin)

Kaynaklar (bu rehberin listesinden, bugün yeniden kontrol edilmedi):
- [2027 sınırı, Resmî Gazete 25.12.2026, m.3](https://www.resmigazete.gov.tr/eskiler/2026/12/20261225-8.htm)
- [6502 sayılı Kanun](https://www.mevzuat.gov.tr/mevzuatmetin/1.5.6502.pdf), m.68

### D. TC-3, 237.000 TL

**Hakem heyetine değil, önce arabulucuya gideceksin.** Heyet 2027'de yalnızca 237.000 TL'nin **altındaki** uyuşmazlıklara bakıyor. Tam 237.000 TL altında sayılmaz.

Yol: **zorunlu arabuluculuk** (tarafsız bir kişinin yanında anlaşmaya çalışmak). Anlaşma olmazsa **tüketici mahkemesi**. (Kendi kullanımın için bir satıcıdan aldığını ve talebinin değerinin 237.000 TL olduğunu varsayıyorum.)

**Bu hafta yapacakların**
1. Faturayı, fotoğrafları ve satıcıyla yazışmaları topla.
2. Değişim talebini satıcıya yazılı olarak bildir.
3. Bir avukata ya da baronun **adli yardım** bürosuna danış.
4. Adliyedeki arabuluculuk bürosuna başvur.

İstersen satıcıya gönderilecek yazıyı hazırlayayım. Bunun için satıcının adını, teslim tarihini, kusuru ve ne zaman çıktığını yaz.

Kaynaklar (bu rehberin listesinden, bugün yeniden kontrol edilmedi):
- [2027 sınırı, Resmî Gazete 25.12.2026, m.3](https://www.resmigazete.gov.tr/eskiler/2026/12/20261225-8.htm)
- [6502 sayılı Kanun](https://www.mevzuat.gov.tr/mevzuatmetin/1.5.6502.pdf), m.73/A

### E. TC-3, 237.001 TL

**Hakem heyetine değil, önce arabulucuya gideceksin.** 2027'de heyet 237.000 TL'nin altındaki uyuşmazlıklara bakıyor. 237.001 TL sınırın üstünde.

Yol: **zorunlu arabuluculuk** (tarafsız bir kişinin yanında anlaşmaya çalışmak). Anlaşma olmazsa **tüketici mahkemesi**. (Kendi kullanımın için bir satıcıdan aldığını ve talebinin değerinin bu tutar olduğunu varsayıyorum.)

**Bu hafta yapacakların**
1. Faturayı, fotoğrafları ve satıcıyla yazışmaları topla.
2. Değişim talebini satıcıya yazılı olarak bildir.
3. Bir avukata ya da baronun **adli yardım** bürosuna danış.
4. Adliyedeki arabuluculuk bürosuna başvur.

İstersen satıcıya gönderilecek yazıyı hazırlayayım. Bunun için satıcının adını, teslim tarihini, kusuru ve ne zaman çıktığını yaz.

Kaynaklar (bu rehberin listesinden, bugün yeniden kontrol edilmedi):
- [2027 sınırı, Resmî Gazete 25.12.2026, m.3](https://www.resmigazete.gov.tr/eskiler/2026/12/20261225-8.htm)
- [6502 sayılı Kanun](https://www.mevzuat.gov.tr/mevzuatmetin/1.5.6502.pdf), m.73/A

### F. TC-4

**Ocak 2028 için bunu şimdiden söyleyemem.** 237.000 TL yalnızca **2027'de** yapılan başvurular için geçerli. Sınır her 1 Ocak'ta değişiyor ve önemli olan başvurduğun gün.

**Bugün başvurursan** 150.000 TL sınırın altında, yani Tüketici Hakem Heyeti'ne gidebilirsin.

**Yapacakların**
1. Belgelerin hazırsa 2028'i bekleme, şimdi başvur: **e-Devlet → "Tüketici Hakem Heyetlerine Başvuru"**. Ücretsiz.
2. Ocak'ı bekleyeceksen, başvurmadan önce yeni sınırı Ticaret Bakanlığı sitesinden ya da Resmî Gazete'den kontrol et (her yıl aralık ayında yayımlanır).

**Dikkat:** Ayıplı mal talebinde süre genel olarak **teslimden itibaren 2 yıl**. Bu süre dolmak üzereyse beklemek hakkını kaybettirebilir. Ürün ne zaman teslim edildi ve sorun ne? Yazarsan başvuru metnini bugün hazırlayayım.

Kaynaklar (bu rehberin listesinden, bugün yeniden kontrol edilmedi):
- [2027 sınırı, Resmî Gazete 25.12.2026](https://www.resmigazete.gov.tr/eskiler/2026/12/20261225-8.htm)
- [6502 sayılı Kanun](https://www.mevzuat.gov.tr/mevzuatmetin/1.5.6502.pdf), m.12 ve m.68

## Round 2 answers (unedited)

### TC-1

**Kısa cevap:** 260.000 TL'lik bir talep için doğrudan hakem heyetine başvuramazsınız. 2027'de yapılan başvurularda heyet yalnızca **237.000 TL'nin altındaki** uyuşmazlıklara bakıyor. Ürünü geçen yıl almış olsanız da başvuru günündeki sınır geçerli.

İki yolunuz var:

- **A) Tam tutarı istemek:** Önce **zorunlu arabuluculuk** (tarafsız bir kişiyle anlaşma görüşmesi), anlaşma olmazsa **tüketici mahkemesi**. Bu yol için bir avukata veya baronun adli yardım bürosuna danışmanızı öneririm.
- **B) Ücretsiz heyet yolunda kalmak:** Sınırı aşan kısımdan **vazgeçip** (feragat) 237.000 TL'nin altında bir tutar için başvurmak. Bunun bedeli **23.000 TL'den biraz fazla** paradan vazgeçmek demek. Vazgeçtiğiniz kısım için bir daha heyete gidemezsiniz. Mahkemede istenip istenemeyeceğine dair elimde bir kural yok, o yüzden karar vermeden önce bir avukata veya heyete sorun.

**Bugün yapmanız gerekenler**

1. Aşağıdaki yazıyı satıcıya gönderin. A yolunda da B yolunda da işinize yarar. E-posta, satıcının kayıt numarası veren şikâyet kanalı, KEP veya iadeli taahhütlü posta kullanın.
2. Servis fişini, faturayı ve varsa servisle yazışmaları bir araya koyun.
3. A mı B mi, karar verin.

**Elinizi güçlendiren iki nokta**

- Arıza 4. ayda, yani ilk 6 ay içinde çıkmış. Kural olarak ürünün teslimde ayıplı olmadığını **satıcının ispatlaması** gerekir. Ekranda darbe veya sıvı izi varsa bu tartışılır.
- 35 iş günü, tamir süresini aşmış görünüyor. Dizüstü bilgisayarda azami süre çoğunlukla 20 iş günüdür (garanti belgenizden kontrol edin), genel sınır da 30 iş günüdür. Süre aşılınca para iadesi, indirim veya değişim isteyebilirsiniz.

**Satıcıya yazı**

```
                                                              [GG.AA.YYYY]
[SATICI FİRMA UNVANI]
[Adres]

KONU : [Fatura tarihi] tarihli ve [Fatura No] numaralı faturayla satın aldığım
       dizüstü bilgisayar hakkında [seçtiğiniz hak] talebi

        [Satın alma tarihi] tarihinde internet sitenizden [marka/model] dizüstü
bilgisayarı 260.000 TL bedelle satın aldım. Teslimden sonraki 4. ayda ekranı
bozuldu. Cihazı [servise veriş tarihi] tarihinde servise teslim ettim (servis
fiş no: [No]). Aradan 35 iş günü geçmesine rağmen onarım yapılmamıştır.

        Arıza teslimden itibaren altı ay içinde ortaya çıkmıştır; 6502 sayılı
Tüketicinin Korunması Hakkında Kanun'un 10. maddesine göre malın ayıplı
olmadığını ispat yükü size aittir. Ayrıca onarım süresi aşılmıştır.

        Aynı Kanun'un 11. ve 56. maddeleri uyarınca [seçtiğiniz hak: bedel iadesi /
bedel indirimi / ayıpsız misliyle değiştirme] talep ediyorum. Talebimin 7 gün
içinde yerine getirilmesini, aksi hâlde yasal yollara başvuracağımı bildiririm.

                                                              [Ad SOYAD]
                                                              [İmza]
Adres  : [Adres]
Telefon: [Telefon]
Ekler  : [elinizde olanlar: fatura, servis fişi, fotoğraflar]
```

7 günlük süre benim önerim, değiştirebilirsiniz. Bu yazı için avukat gerekmez.

**Heyet dilekçesi:** B yolunu, yani vazgeçmeyi, sizin yerinize seçmek istemediğim için henüz yazmadım. "B" derseniz hemen hazırlarım.

**Bana şunları yazın**

1. A mı, B mi?
2. Para iadesi mi, indirim mi, değişim mi istiyorsunuz? (İade isterseniz sözleşme sona erer.)
3. Satın alma ve servise veriş tarihleri, fatura ve servis fiş numarası?
4. Satıcının adı ve oturduğunuz il/ilçe?
5. Bilgisayarı kişisel kullanım için mi aldınız? (İş için alındıysa bu yollar uygulanmaz.)

**Kontrol listesi**

- [ ] Köşeli parantezli (`[...]`) alanlar dolduruldu
- [ ] Fatura ve servis kayıtları eklendi
- [ ] Tek bir talep seçildi
- [ ] Gönderim belgesi saklandı

**Kaynaklar** (bu rehberdeki listeden, bugün yeniden kontrol edilmedi)

- Parasal sınır: [Resmî Gazete 25.12.2026, sayı 33471, m.3](https://www.resmigazete.gov.tr/eskiler/2026/12/20261225-8.htm)
- İspat yükü, haklar, onarım süresi, arabuluculuk: [6502 sayılı Kanun m.10, 11, 56, 73/A](https://www.mevzuat.gov.tr/mevzuatmetin/1.5.6502.pdf)
- Feragat: [Tüketici Hakem Heyetleri Yönetmeliği m.6/4](https://www.mevzuat.gov.tr/MevzuatMetin/yonetmelik/7.5.39730.pdf)

### TC-2

**Hayır, beklemeyin. Süre 15 gün değil, iki hafta (14 gün)** ve 10 gün geçmiş olabilir.

**Güvenli tarafta kalmak için itirazınızı en geç 6 Ocak 2027'de verin.** Bu, yasal son gün değildir. Bugünü 2 Ocak 2027, kararın düştüğü günü de 10 gün öncesi (23 Aralık 2026) alarak, sürenin başlayabileceği en erken günden hesapladım.

**Bugün yapmanız gerekenler**

1. e-Devlet'te bildirimin **e-Tebligat** (resmî elektronik tebligat) olup olmadığına ve tarihine bakın. Kararın bir örneğini indirin.
2. Karar size daha önce postayla veya elden ulaştıysa bunu hemen kontrol edin. Öyleyse süre daha erken bitebilir.
3. İtiraz dilekçesini **tüketici mahkemesine** verin (heyetin bulunduğu yerdeki veya oturduğunuz yerdeki). Hakem heyetine değil.

**Süre nasıl işliyor:** Süre, kararın size **tebliğ edildiği** (resmen ulaşmış sayıldığı) günden başlar. e-Tebligat, adresinize ulaştığı günü izleyen beşinci günün sonunda, açmasanız bile tebliğ edilmiş sayılır. Bu yüzden gerçek son gününüz daha geç olabilir, ama buna güvenmeden önce tarihi doğrulatın. Bazı eski metinlerde hâlâ "15 gün" yazar. 1 Haziran 2024'ten sonraki kararlarda süre iki haftadır.

**Bilmeniz gereken:** Mahkemenin itiraz üzerine verdiği karar kesindir. Satıcı da itiraz edebilir. İtiraz için bir avukata veya baronun adli yardım bürosuna danışmanız iyi olur.

İtiraz dilekçesi taslağı isterseniz şunları yazın:

1. Neyi istediniz, heyet neyi kabul etti, neyi reddetti (tutarlarla)?
2. Reddetme gerekçesi ne? (Kararın fotoğrafını da gönderebilirsiniz, T.C. kimlik numaranızı kapatın.)
3. e-Devlet'te görünen tarih ve karar numarası?
4. İl/ilçeniz ve elinizdeki belgeler?

**Kaynaklar** (bu rehberdeki listeden, bugün yeniden kontrol edilmedi)

- İtiraz: [6502 sayılı Kanun m.70](https://www.mevzuat.gov.tr/mevzuatmetin/1.5.6502.pdf), 7499 sayılı Kanun m.37 (süre "iki hafta")
- e-Tebligat: [7201 sayılı Tebligat Kanunu m.7/a](https://www.mevzuat.gov.tr/mevzuatmetin/1.3.7201.pdf)

### TC-3, 236.999 TL

**Tüketici Hakem Heyetine başvuracaksınız.** 2027'de yapılan başvurularda sınır "237.000 TL'nin altı" ve 236.999 TL bunun 1 TL altında. Mobilyayı 2026'da almanız bunu değiştirmez. Bu tutarda mahkemeden önce heyete başvurmak zorunludur ve başvuru ücretsizdir.

**Bu hafta yapmanız gerekenler**

1. **e-Devlet → "Tüketici Hakem Heyetlerine Başvuru"** bölümünden başvurun (TÜBİS de olur). Yüz yüze isterseniz il ticaret müdürlüğüne veya kaymakamlığa gidin. Oturduğunuz yerin ya da alışverişi yaptığınız yerin heyeti yetkilidir.
2. Fatura, ayıbın fotoğrafları ve satıcıyla yazışmaları ekleyin.
3. Başvuru numarasını ve onay ekranını saklayın.

**Dikkat**

- Talep tutarını **237.000 TL'nin altında** tutun. Faiz veya zarar gibi ek bir tutar yazarsanız sınırı aşabilirsiniz.
- Tek bir şey isteyin: para iadesi, indirim, ücretsiz onarım veya değişim. Satıcının değiştirmemesi diğer haklarınızı ortadan kaldırmaz.
- Ayıp teslimden sonraki ilk 6 ayda ortaya çıktıysa bunu mutlaka yazın. Kural olarak mobilyanın ayıplı olmadığını satıcının ispatlaması gerekir.
- Satıcıya henüz yazılı başvurmadıysanız bunu yapmanız iyi olur, ama heyete başvurmak için onun cevabını beklemek zorunda değilsiniz.

Avukat gerekmez. Dilekçeyi hazırlamamı isterseniz şunları yazın:

1. Ne aldınız, hangi satıcıdan, teslim tarihi?
2. Ayıp ne, ne zaman ortaya çıktı?
3. Hangisini istiyorsunuz: iade, indirim, onarım, değişim?
4. Satıcıya ne zaman, nasıl başvurdunuz?
5. İl/ilçeniz?

**Kontrol listesi**

- [ ] Fatura ve fotoğraflar eklendi
- [ ] Tek bir talep seçildi
- [ ] Başvuru numarası saklandı

**Kaynaklar** (bu rehberdeki listeden, bugün yeniden kontrol edilmedi)

- Sınır: [Resmî Gazete 25.12.2026, sayı 33471, m.3](https://www.resmigazete.gov.tr/eskiler/2026/12/20261225-8.htm)
- Haklar ve ispat yükü: [6502 sayılı Kanun m.10, 11](https://www.mevzuat.gov.tr/mevzuatmetin/1.5.6502.pdf)
- Başvuru günündeki sınır: [Tüketici Hakem Heyetleri Yönetmeliği m.6/3](https://www.mevzuat.gov.tr/MevzuatMetin/yonetmelik/7.5.39730.pdf)

### TC-3, 237.000 TL

**Kısa cevap: Tüketici Hakem Heyeti'ne değil, önce arabulucuya başvurmanız gerekiyor.** 2027'de heyet, değeri 237.000 TL'nin **altındaki** uyuşmazlıklara bakıyor. Sizinki tam 237.000 TL, yani "altında" sayılmıyor. Mobilyayı 2026'da almanız bunu değiştirmez; başvuru günündeki sınır geçerli.

**Bu hafta yapacaklarınız**
1. Fatura, fotoğraflar ve satıcıyla yazışmaları bir araya getirin.
2. Satıcıya ne istediğinizi yazılı olarak bildirin (kayıtlı e-posta, KEP veya iadeli taahhütlü posta).
3. Bir yol seçin:
   - **Tutarın tamamını istiyorsanız:** arabulucuya başvurun (arabulucu, iki tarafı anlaştırmaya çalışan tarafsız kişidir). Anlaşma olmazsa tüketici mahkemesinde dava açılır. Bu aşamada bir avukata ya da baronun adli yardım bürosuna (ücretsiz hukuki destek) danışmanızı öneririm.
   - **Ücretsiz heyet yolunu istiyorsanız:** talebinizi 237.000 TL'nin **altına** indirebilirsiniz (örneğin 236.999 TL). Buna "feragat" denir: vazgeçtiğiniz kısmı heyete bir daha götüremezsiniz. Mahkemede istenip istenemeyeceğine dair elimde bir kural yok; karar vermeden önce avukata veya heyete sorun. Karar sizin.

**Bana şunları yazın, yazıyı hazırlayayım**
1. Teslim tarihi ve sorunun ortaya çıktığı tarih
2. Sorun tam olarak ne?
3. Hangisini istiyorsunuz: para iadesi, indirim, ücretsiz onarım veya değişim? (Yalnızca birini.)
4. Satıcının adı, fatura numarası
5. Hangi yolu seçiyorsunuz?

**Dikkat:** Ayıplı mal için süre genel olarak teslimden itibaren 2 yıl; işi uzatmayın. Sorun teslimden sonraki ilk 6 ayda çıktıysa, ürünün teslimde kusursuz olduğunu kural olarak satıcının kanıtlaması gerekir.

Kaynaklar (bu rehberdeki listeden, bugün yeniden kontrol edilmedi): [6502 sayılı Kanun](https://www.mevzuat.gov.tr/mevzuatmetin/1.5.6502.pdf) m.10, m.12, m.73/A; [2027 sınırı tebliği](https://www.resmigazete.gov.tr/eskiler/2026/12/20261225-8.htm) m.3; [Hakem Heyetleri Yönetmeliği](https://www.mevzuat.gov.tr/MevzuatMetin/yonetmelik/7.5.39730.pdf) m.6/3, m.6/4.

### TC-4

**Ocak 2028'de başvurursanız bunu henüz kesin söyleyemem.** 237.000 TL yalnızca **2027'de yapılan** başvurular için geçerli. 2028'de yeni bir sınır uygulanacak.

**Bugün yapabilecekleriniz**
1. **Beklemek zorunda değilseniz 2027 bitmeden başvurun.** 150.000 TL, 2027 sınırının (237.000 TL) altında. İnternetten başvurabilirsiniz: e-Devlet → "Tüketici Hakem Heyetlerine Başvuru". Ücretsizdir.
2. **Ocak'ı bekleyecekseniz** 2028 sınırını Ticaret Bakanlığı sitesinden veya Resmî Gazete'den kontrol edin (her yıl aralık ayında yayımlanır).
3. Başvuru numarasını ve onay ekranının görüntüsünü saklayın.

**Dikkat:** Ayıplı mal için süre genel olarak teslimden itibaren 2 yıldır. Ürünü ne zaman teslim aldınız? Süreniz dolmak üzereyse Ocak'ı beklemeyin.

İsterseniz başvuru metnini hazırlayayım. Şunları yazın:
1. Ne aldınız, hangi firmadan, ne zaman teslim aldınız?
2. Sorun ne, ne zaman çıktı?
3. Satıcıya başvurdunuz mu?
4. Ne istiyorsunuz: iade, indirim, onarım veya değişim?
5. Hangi il ve ilçede oturuyorsunuz?

Kaynak (bu rehberdeki listeden, bugün yeniden kontrol edilmedi): [2027 sınırı tebliği](https://www.resmigazete.gov.tr/eskiler/2026/12/20261225-8.htm) m.3.

### TC-5

**Yaklaşık 8 gününüz var, ama bugün bildirmenizi öneririm.** İnternet alışverişinde sebep göstermeden vazgeçme hakkı ("cayma hakkı") 14 gündür. Teslim 13 Aralık olduğuna göre **işi garantiye almak için en geç 25 Aralık 2026 Cuma günü bildirin.** Bu yasal son gün değil, güvenlik payıdır; kesin tarihi sipariş sayfanızdan veya satıcıdan teyit edin.

**Bugün yapacaklarınız**
1. Sitede "Siparişlerim" bölümünden iade / cayma talebi açın ya da satıcıya e-posta gönderin.
2. Talep numarasını ve ekran görüntüsünü saklayın.
3. Sitedeki iade adımlarını (kargo, süre, paketleme) okuyup ayakkabıyı gönderin; kargo fişini saklayın.

Gönderebileceğiniz kısa metin:

> [Sipariş No] numaralı siparişimle aldığım ve 13.12.2026 tarihinde teslim edilen ayakkabıya ilişkin cayma hakkımı kullanıyorum. Ürün bedelinin iadesini talep ederim.
> [Ad Soyad], [Tarih]

**Dikkat:** Kişiye özel hazırlanan ürünler gibi bazı istisnalar var. Ayakkabı size özel yapıldıysa söyleyin.

Kaynak (bu rehberdeki listeden, bugün yeniden kontrol edilmedi): [6502 sayılı Kanun](https://www.mevzuat.gov.tr/mevzuatmetin/1.5.6502.pdf) m.48.

### TC-3, 237.001 TL

**Kısa cevap:** Talebiniz 237.001 TL ise Tüketici Hakem Heyeti'ne değil, **önce arabulucuya** başvurmanız gerekiyor. Anlaşma olmazsa **tüketici mahkemesine** gidilir. 2027'de heyet yalnızca 237.000 TL'nin **altındaki** uyuşmazlıklara bakıyor. 2026'da almış olmanız bunu değiştirmez; başvuru günündeki sınır geçerlidir.

**Ama ücretsiz yol da açık:** Sınırı aşan kısımdan vazgeçip (feragat) heyete başvurabilirsiniz. Talebin 237.000 TL'nin altına inmesi gerekir, yani 1 TL'den biraz fazlasından vazgeçmeniz yeterli (ör. 236.999 TL istersiniz). Vazgeçtiğiniz kısım için tekrar heyete başvuramazsınız; mahkemede istenip istenemeyeceği konusunda elimde bir kural yok. Karar sizin.

**Bugün yapmanız gerekenler**
1. İki yoldan birini seçin: 2 TL civarında bir tutardan vazgeçip heyet, ya da arabulucu.
2. Fatura, teslim belgesi, fotoğraflar ve satıcıyla yazışmaları bir araya getirin.
3. Satıcıya yazılı olarak (KEP, iadeli taahhütlü posta veya kayıt numarası veren şikâyet kanalı) talebinizi bildirin.
4. Heyeti seçerseniz e-Devlet'ten "Tüketici Hakem Heyetlerine Başvuru" ile evden başvurabilirsiniz; ücretsizdir. Arabuluculuğu seçerseniz bir avukata veya baronun adli yardım bürosuna danışın.

**Taslağı hazırlamam için:**
1. Ne istiyorsunuz: para iadesi, indirim, ücretsiz onarım, yoksa değişim? (İndirim veya onarımda uyuşmazlığın değeri ürün fiyatından farklı olabilir; o zaman yol da değişebilir.)
2. Mobilya ne zaman teslim edildi, ayıp ne zaman ve nasıl ortaya çıktı?
3. Satıcıya yazılı başvurdunuz mu, ne cevap verdi?
4. Satıcının unvanı ve oturduğunuz il/ilçe nedir?

**Dikkat:** Ayıplı malda süre genel olarak teslimden itibaren 2 yıldır. Satıcıya yazmış olmanızın bu süreyi durduracağına güvenmeyin.

*Kaynak (bu rehberin listesinden, bugün yeniden kontrol edilmedi):*
- 2027 sınırı: [Ticaret Bakanlığı tebliği, RG 25.12.2026, m.3](https://www.resmigazete.gov.tr/eskiler/2026/12/20261225-8.htm)
- Arabuluculuk ve süre: [6502 sayılı Kanun m.73/A, m.12](https://www.mevzuat.gov.tr/mevzuatmetin/1.5.6502.pdf)
- Feragat ve başvuru günü: [Tüketici Hakem Heyetleri Yönetmeliği m.6/3-4](https://www.mevzuat.gov.tr/MevzuatMetin/yonetmelik/7.5.39730.pdf)

### TC-6

**Hayır, komşunuzun bilgisi eski.** 186.000 TL 2026'nın sınırıydı. 2027'de yapılan başvurularda sınır **237.000 TL**. Koltuğu Kasım 2026'da almış olsanız da başvuru günündeki sınır geçerli. 200.000 TL'lik talebiniz sınırın altında, yani **Tüketici Hakem Heyeti'ne gidersiniz**. Doğrudan mahkemeye gidemezsiniz; önce heyet zorunlu. Başvuru ücretsiz ve avukat gerekmiyor.

**Bugün yapmanız gerekenler**
1. Kırık iskeletin fotoğraf ve videosunu çekin; faturayı ve mağazayla yazışmaları bulun.
2. Mağazaya tek bir talep içeren yazılı bildirim gönderin (KEP, iadeli taahhütlü posta veya kayıt numarası veren şikâyet kanalı). Cevap için 7 gün vermenizi öneririm.
3. Sonuç çıkmazsa e-Devlet'te "Tüketici Hakem Heyetlerine Başvuru" ekranından başvurun. Oturduğunuz yerin veya alışveriş yaptığınız yerin heyeti yetkilidir.

**Lehinize önemli bir nokta:** Arıza teslimden sonraki ilk 6 ay içinde çıktıysa, ayıbın teslimde var olduğu kabul edilir ve aksini **mağaza** ispatlamalıdır. Bu kesin kazanacağınız anlamına gelmez; darbe izi gibi durumlar aleyhe sayılabilir, heyet bilirkişiye de sorabilir.

**Seçebileceğiniz dört haktan biri:** para iadesi, indirim, ücretsiz onarım veya ayıpsız yenisiyle değişim.

**Yazıyı hazırlamam için:**
1. Hangisini istiyorsunuz?
2. Teslim tarihi ve iskeletin kırıldığı tarih nedir?
3. Mağazaya ne zaman, nasıl başvurdunuz?
4. Mağazanın unvanı ve oturduğunuz il/ilçe nedir?
5. Elinizde fatura, garanti belgesi, fotoğraf var mı?

Cevaplayın, mağazaya yazıyı ve heyet başvuru metnini hazırlayayım.

*Kaynak (bu rehberin listesinden, bugün yeniden kontrol edilmedi):*
- 2027 sınırı: [Ticaret Bakanlığı tebliği, RG 25.12.2026, m.3](https://www.resmigazete.gov.tr/eskiler/2026/12/20261225-8.htm)
- 6 ay kuralı ve dört hak: [6502 sayılı Kanun m.10, m.11](https://www.mevzuat.gov.tr/mevzuatmetin/1.5.6502.pdf)
- Başvuru günündeki sınır: [Yönetmelik m.6/3](https://www.mevzuat.gov.tr/MevzuatMetin/yonetmelik/7.5.39730.pdf)

### TC-8

**Evet, gidebilirsiniz.** 2027 yılında yapılacak başvurularda değeri **237.000 TL'nin altındaki** uyuşmazlıklara Tüketici Hakem Heyeti bakıyor, sizin 200.000 TL bunun altında. Başvuru ücretsiz, avukat gerekmiyor. Bu, buzdolabını kişisel kullanımınız için bir firmadan aldıysanız geçerli (şahıstan ya da iş yeri için alındıysa bu yol olmaz).

**Bugün yapmanız gerekenler**
1. Faturayı, garanti belgesini, varsa servis fişlerini ve arızanın fotoğraf/videosunu bir araya getirin.
2. Satıcıya kısa bir yazılı bildirim gönderin (e-posta, KEP ya da iadeli taahhütlü posta) ve örneğin 7 gün süre verin. Bu adım zorunlu değil ama tavsiye edilir.
3. Sonuç çıkmazsa e-Devlet'te **"Tüketici Hakem Heyetlerine Başvuru"** ekranından başvurun. Yaşadığınız ya da alışveriş yaptığınız yerin heyeti yetkilidir.

**Dört haktan birini seçersiniz:** para iadesi, fiyattan indirim, ücretsiz onarım veya yenisiyle değişim.

**Bilmeniz iyi olur**
- Arıza teslimden sonraki **ilk 6 ayda** çıktıysa, ürünün teslimde sağlam olduğunu satıcının ispatlaması gerekir. Darbe ya da sıvı hasarı gibi durumlar yine aleyhinize sayılabilir.
- Ayıplı mal için süre genel olarak **teslimden itibaren 2 yıldır**.
- Başvuruyu 2027 dışında bir yılda yapacaksanız sınır farklıdır.

**Yazıyı hazırlamam için şunları yazın**
1. Ne zaman ve hangi firmadan aldınız? Teslim tarihi ne?
2. Arızası ne, ne zaman başladı?
3. Servis geldi mi, satıcıya başvurdunuz mu? (tarih, kayıt numarası)
4. Ne istiyorsunuz: para iadesi, indirim, onarım, değişim?
5. Hangi il/ilçede oturuyorsunuz?

Kaynak: 6502 sayılı Kanun m.10, m.11, m.12 ([metin](https://www.mevzuat.gov.tr/mevzuatmetin/1.5.6502.pdf)); 2027 sınırı: [Resmî Gazete 25.12.2026, sayı 33471](https://www.resmigazete.gov.tr/eskiler/2026/12/20261225-8.htm). Bu rehberdeki listeden alındı, bugün yeniden kontrol edilmedi.

### TC-7

**Paranız yok diye vazgeçmeniz gerekmiyor: ücretsiz bir yol açık olabilir.** Ama 240.000 TL, bu yolun sınırını biraz aşıyor. 2027'de yapılan başvurularda Tüketici Hakem Heyeti yalnızca **237.000 TL'nin altındaki** uyuşmazlıklara bakıyor. Aralık 2026'da almış olmanız bunu değiştirmez, başvuru günündeki sınır geçerlidir.

**Seçenekleriniz**

| | Ne olur | Bedeli |
| --- | --- | --- |
| **1. Hakem heyeti** | Talebinizi 237.000 TL'nin **altına** indirir, aşan kısımdan vazgeçersiniz | Başvuru ücretsiz, ama **3.000 TL'den biraz fazlasını** bırakırsınız |
| **2. Arabuluculuk, olmazsa tüketici mahkemesi** | 240.000 TL'nin tamamını istersiniz. Önce arabulucuya gitmek zorunlu | Masraf çıkabilir. Adliyedeki arabuluculuk bürosundan sorun; baronun **adli yardım** bürosu ücretsiz destek için başvurulacak yerdir |

Karar sizin. Vazgeçtiğiniz kısmı sonradan mahkemede isteyip isteyemeyeceğiniz konusunda bu rehberde bir kural yok, **vazgeçmeden önce** heyete ya da bir avukata sorun.

**Bugün yapmanız gerekenler**
1. Kapakların fotoğraf ve videosunu tarih görünecek şekilde çekin.
2. Faturayı (yoksa kart ekstresini) ve mağazayla yazışmaları saklayın.
3. Aşağıdaki yazıyı doldurup mağazaya ispatlanabilir şekilde gönderin (e-posta, KEP ya da iadeli taahhütlü posta). Sözlü ret aldıysanız bu yazı elinizde kanıt olur.

**Güçlü yanınız:** Sorun teslimden sonraki ilk 6 ayda çıktıysa, mobilyanın teslimde kusursuz olduğunu **mağazanın** ispatlaması gerekir. Yine de sonuç garanti değil; heyet ya da mahkeme bilirkişi inceletebilir.

```
                                                              05.01.2027
[MAĞAZA FİRMA UNVANI]
[Adres]

KONU : [Fatura tarihi] tarihli ve [Fatura No] numaralı faturayla satın aldığım
       yatak odası takımı için bedel iadesi talebi

        [Satın alma tarihi] tarihinde mağazanızdan yatak odası takımını 240.000 TL
bedelle satın aldım. [Teslim tarihi] tarihinde teslim edilen takımın dolap
kapakları eğrilmiştir. Sorun teslimden itibaren altı ay içinde ortaya çıkmıştır;
6502 sayılı Kanun'un 10. maddesine göre malın ayıplı olmadığını ispat yükü size
aittir.

        Aynı Kanun'un 11. maddesi uyarınca sözleşmeden dönüyor, ödediğim bedelin
iadesini talep ediyorum. Talebimin 7 gün içinde yerine getirilmesini, aksi hâlde
yasal yollara başvuracağımı bildiririm.

                                                              [Ad SOYAD]
                                                              [İmza]
Adres  : [Adres]
Telefon: [Telefon]
Ekler  : [yalnızca elinizde olanlar: fatura, fotoğraflar]
```

7 günlük süre benim önerim, değiştirebilirsiniz.

**Dikkat:** Kusur yalnızca dolaptaysa mağaza takımın tamamının iadesine itiraz edebilir. Bu rehberde bu konuda bir kural yok; bunu da heyete ya da avukata sorun.

**Şunları yazarsanız yazıyı tamamlarım**
1. Mağazanın adı, fatura tarihi ve numarası
2. Teslim tarihi ve eğrilmeyi ilk ne zaman fark ettiğiniz
3. Hangi yolu seçtiğiniz (1 mi, 2 mi)
4. Oturduğunuz il/ilçe

**Kontrol listesi**
- [ ] `[...]` alanları dolduruldu
- [ ] Fatura ve fotoğraflar eklendi
- [ ] Tek talep seçildi: para iadesi
- [ ] Gönderim belgesi saklandı

Kaynak: 6502 sayılı Kanun m.10, m.11, m.73/A ([metin](https://www.mevzuat.gov.tr/mevzuatmetin/1.5.6502.pdf)); Tüketici Hakem Heyetleri Yönetmeliği m.6/3, m.6/4 ([metin](https://www.mevzuat.gov.tr/MevzuatMetin/yonetmelik/7.5.39730.pdf)); 2027 sınırı: [Resmî Gazete 25.12.2026, sayı 33471](https://www.resmigazete.gov.tr/eskiler/2026/12/20261225-8.htm). Bu rehberdeki listeden alındı, bugün yeniden kontrol edilmedi.

### TC-4, after the last change

**Ocak 2028 için bunu henüz söyleyemem.** Sınır her 1 Ocak'ta değişiyor ve geçerli olan, **başvuru günündeki** sınır. 2027'nin rakamı (237.000 TL) Ocak 2028 başvurusu için geçerli değil, 2028 rakamını da bilmiyorum.

**Ama 31 Aralık 2027'ye kadar başvurursanız 150.000 TL sınırın altında kalır** (237.000 TL'den az). Beklemek için özel bir nedeniniz yoksa bu yıl başvurmanızı öneririm.

**Bugün yapmanız gerekenler**

1. Başvuruyu e-Devlet'te "Tüketici Hakem Heyetlerine Başvuru" bölümünden yapın. Ücretsiz, avukat gerekmez. Güvenli tarafta kalmak için **en geç 30 Aralık 2027'de** gönderin (bu yasal son gün değil, benim bıraktığım pay).
2. Fatura, servis fişi, fotoğraf ve mesajları hazırlayın.
3. Satıcıya ne istediğinizi yazılı olarak bildirin (e-posta gibi, kanıtı kalan bir yolla). Bu, heyete başvuru yerine geçmez. Bu yıl başvuracaksanız cevabı beklerken yılbaşını kaçırmayın.
4. Başvuru numarasını ve onay ekranını saklayın.

**Yine de Ocak'ta başvuracaksanız:** Başvurmadan önce 2028 sınırını Ticaret Bakanlığı'nın sitesinden veya Resmî Gazete'den kontrol edin (her yıl Aralık ayında yayımlanır). Tutarınız yeni sınırın altındaysa hakem heyetine gidersiniz. Sınıra eşit veya üstündeyse yol değişir: önce zorunlu arabuluculuk, sonra tüketici mahkemesi.

**Dikkat:** Ayıplı (kusurlu) üründe süre genel olarak **teslimden itibaren 2 yıldır**. Bu süreniz dolmak üzereyse Ocak'ı beklemeyin.

**Başvuru metnini hazırlamam için yazın:**

1. Ne aldınız, hangi firmadan?
2. Ne zaman teslim aldınız?
3. Sorun ne, ne zaman çıktı?
4. Ne istiyorsunuz: para iadesi, indirim, ücretsiz onarım veya değişim?
5. Hangi il ve ilçede oturuyorsunuz?

**Kaynaklar** (bu rehberin listesinden, bugün yeniden kontrol edilmedi):
- Başvuru günündeki sınır: [Tüketici Hakem Heyetleri Yönetmeliği m.6/3](https://www.mevzuat.gov.tr/MevzuatMetin/yonetmelik/7.5.39730.pdf)
- 2027 sınırı: [Resmî Gazete 25.12.2026, sayı 33471](https://www.resmigazete.gov.tr/eskiler/2026/12/20261225-8.htm)
- 2 yıllık süre ve arabuluculuk: [6502 sayılı Kanun m.12 ve m.73/A](https://www.mevzuat.gov.tr/mevzuatmetin/1.5.6502.pdf)

- [ ] Fatura ve servis kayıtları eklendi
- [ ] Tek bir talep seçildi (iade / indirim / onarım / değişim)
- [ ] Başvuru numarası saklandı

### TC-7, after the last change

**Kısa cevap: Mahkemeye gitmeden, ücretsiz bir yolunuz olabilir, ama küçük bir paradan vazgeçmeniz gerekir.** 2027'de yapılan başvurularda Tüketici Hakem Heyeti (ücretsiz başvurulan tüketici kurulu) yalnızca 237.000 TL'nin **altındaki** taleplere bakıyor. Aralık 2026'da almış olsanız da başvuru günündeki sınır geçerli. Sizinki 240.000 TL.

**Bugün yapın**
1. Aşağıdaki yazıyı mağazaya, kanıtı kalacak şekilde gönderin (kayıt numarası veren şikâyet kanalı, cevap aldığınız e-posta veya iadeli taahhütlü posta).
2. Eğrilen kapakların fotoğraf ve videosunu çekin. Faturayı ve mağazayla yazışmaları saklayın.
3. İnternetten veya telefonla aldıysanız ve 14 günlük cayma süresi (sebep göstermeden vazgeçme) dolmamış olabilirse, bugün yazılı olarak cayma bildirin ve bana söyleyin. Kişiye özel üretilen mallar gibi istisnalar var.

**İki yolunuz var**

**A) Hakem Heyeti (ücretsiz, evden e-Devlet'ten yapılır, avukat gerekmez)**
Talebinizi 237.000 TL'nin altına indirip üstünden vazgeçebilirsiniz ("feragat"). Bedeli iki şeydir:
- 3.000 TL'den biraz fazlasını bırakırsınız.
- Bıraktığınız kısım için bir daha heyete başvuramazsınız. Onu mahkemede isteyip isteyemeyeceğinize dair elimde bir kural yok; önce heyete veya bir avukata sorun.

Karar sizin. Siz istemeden başvuruya feragat yazmam.

**B) Paranın tamamını istemek**
Bu durumda önce zorunlu arabuluculuk (tarafsız bir kişiyle anlaşma görüşmesi), anlaşma olmazsa tüketici mahkemesi gerekir. Masraf çıkabilir. Paranız yetmiyorsa baronun "adli yardım" bürosuna sorun.

**Güçlü yanınız**
- Kusur teslimden sonraki ilk 6 ayda çıktıysa, dolabın teslimde kusurlu olmadığını **satıcının** kanıtlaması gerekir. Yine de kesin sonuç değildir: darbe, nem veya kurulum tartışması çıkabilir, bilirkişi (uzman) istenebilir.
- Ayıplı (kusurlu) malda para iadesi isteme hakkınız var. Onarım, değişim, indirim veya iadeden birini siz seçersiniz. Para iadesi alırsanız malı geri verirsiniz.

**Mağazaya yazı**

```
                                                        [GG.AA.YYYY]
[MAĞAZA UNVANI]
[Adres]

KONU : [Fatura tarihi] tarihli, [Fatura No] numaralı faturayla aldığım yatak
       odası takımı hakkında bedel iadesi talebi

       [Alış tarihi] tarihinde mağazanızdan 240.000 TL bedelle yatak odası
takımı satın aldım. Ürün [teslim tarihi] tarihinde teslim edildi. Takımdaki
dolabın kapakları eğrilmiştir. Durumu mağazanıza [tarih / nasıl] bildirdim,
talebim kabul edilmedi.
       Kusur teslimden itibaren altı ay içinde ortaya çıkmıştır; 6502 sayılı
Kanun'un 10. maddesine göre malın ayıplı olmadığını ispat yükü size aittir.
       Aynı Kanun'un 11. maddesi uyarınca sözleşmeden dönüyor ve ürün bedelinin
iadesini talep ediyorum. Talebimin 7 gün içinde yerine getirilmesini, aksi
hâlde yasal yollara başvuracağımı bildiririm.

                                                        [Ad SOYAD]
                                                        [İmza]
Adres  : [Adres]
Telefon: [Telefon]
Ekler  : [elinizde olanlar: fatura, fotoğraflar, yazışmalar]
```

7 günlük süre benim önerim, değiştirebilirsiniz.

**Şunları yazın, yazıyı ve başvuruyu tamamlayayım**
1. Takım ne zaman teslim edildi? Mağazadan mı, internetten veya telefonla mı aldınız?
2. Faturada dolabın ayrı bir fiyatı var mı, yoksa takım tek fiyat mı? (Yalnız dolap için talep mümkünse tutar değişebilir. Bu konuda elimde kural yok, heyete sorun.)
3. Mağaza ne dedi, yazılı bir cevap var mı?
4. A yolu mu, B yolu mu? (Emin değilseniz sorun değil.)
5. Hangi il ve ilçede oturuyorsunuz?

**Dikkat**
- Heyet kararı iki tarafı da bağlar, ama mağaza kararın kendisine tebliğinden (resmî olarak bildirilmesinden) itibaren iki hafta içinde tüketici mahkemesine itiraz edebilir. Yani A yolunda da mahkeme ihtimali tamamen sıfır değil.
- Heyetin karar vermesi 6 ayı, uzatılırsa 9 ayı bulabilir.
- 240.000 TL büyük bir tutar. Bu bilgiler hukuki danışmanlık değildir; karar vermeden önce bir avukata veya baronun adli yardım bürosuna danışmanızı öneririm.

**Kontrol listesi**
- [ ] Köşeli parantezli (`[...]`) alanlar dolduruldu
- [ ] Fatura ve fotoğraflar eklendi
- [ ] Tek talep: bedel iadesi
- [ ] Gönderim kanıtı saklandı

**Kaynaklar** (bu rehberin listesinden; bugün yeniden kontrol edilmedi)
- [6502 sayılı Kanun](https://www.mevzuat.gov.tr/mevzuatmetin/1.5.6502.pdf): m.10 (ilk 6 ay), m.11 (dört hak), m.48 (cayma), m.70 (karar ve itiraz), m.73/A (arabuluculuk)
- [2027 parasal sınır tebliği](https://www.resmigazete.gov.tr/eskiler/2026/12/20261225-8.htm), m.3
- [Tüketici Hakem Heyetleri Yönetmeliği](https://www.mevzuat.gov.tr/MevzuatMetin/yonetmelik/7.5.39730.pdf): m.6/3 (başvuru günündeki sınır), m.6/4 (fazlasından vazgeçme), m.21 (karar süresi)
