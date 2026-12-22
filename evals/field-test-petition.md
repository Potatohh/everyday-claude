# Dilekçe skill'ini ve formunu deneyin (v0.14.0-rc.2)

*For maintainers, in English: a short guide for real users to try the turkey-official-petition pre-release (the chat route and the optional offline form) with made-up details, and report back through the [feedback form](https://github.com/Potatohh/everyday-claude/issues/new?template=petition-rc-feedback.yml). The rest is in Turkish, for the people who write dilekçe.*

Bu bir **deneme sürümü** (ön sürüm). Amacımız, dilekçenin sizin yazmadığınız bir şeyi içerip içermediğini gerçek kullanıcılarla görmek. Yaklaşık 15 dakika sürer, kod bilmeniz gerekmez.

## Önce bunu okuyun

- **Gerçek bilgilerinizi yazmayın.** Denemede uydurma bilgi kullanın. Adınızı, T.C. kimlik numaranızı, adresinizi, telefonunuzu, e-postanızı, abone ya da fatura numaranızı yazmayın.
- **Gerçek bir resmî belge paylaşmayın.** Faturanızı, tebligatınızı, ceza tutanağınızı, mahkeme ya da kurum yazınızı bildirime eklemeyin, fotoğrafını da koymayın.
- **Bildirimler herkese açıktır.** GitHub'da yazdığınız her şey, kullanıcı adınızla birlikte herkes tarafından görülebilir. Ekran görüntüsü koyacaksanız, önce içinde kişisel bilgi olmadığına bakın.
- **Yanlışlıkla kişisel bilgi paylaştıysanız:** [ne yapmanız gerektiği burada](../SECURITY.md#if-you-posted-a-real-document-or-personal-details-by-mistake).
- **Bu hukuki tavsiye değildir.** Bu sürümü hiçbir avukat incelemedi. Gerçek bir işiniz için dilekçe verecekseniz, süreleri ve görevli kurumu kendiniz kontrol edin; gerekirse bir avukata ya da barodaki ücretsiz adli yardım bürosuna danışın.

## Yol 1: Sohbet (ana kullanım)

Skill'i kullanmanın ana yolu, yapay zekâya sohbette sormak.

1. Skill'i ön sürümden kurun:
   - **Claude uygulaması:** [ön sürüm sayfasından](https://github.com/Potatohh/everyday-claude/releases/tag/v0.14.0-rc.2) `turkey-official-petition.zip` dosyasını indirin, açmadan yükleyin: **Keşfet → Eklentileriniz → Ekle**, sonra açılan menüdeki yükleme seçeneği (İngilizce arayüzde **Plugins → Add → Upload plugin**; Türkçe adını doğrulamadık, gördüğünüz adı geri bildirimde yazın) ([rehber 8](../guides/08-skills-in-the-claude-app.md)).
   - **Başka bir yapay zekâ aracı:** [rehber 11](../guides/11-use-with-other-ai-tools.md)'deki adımları izleyin. Rehberdeki "Want one fixed version instead" kısmında `refs/tags/v0.14.0-rc.2.zip` ve `everyday-claude-0.14.0-rc.2` yazın.
2. Uydurma bir örnekle isteyin. Örneğin:

   > su faturam bu ay 2400 geldi, önceden 950 civarıydı. dilekçe yazar mısın

3. Şunlara bakın:
   - İlk cevapta, boş yerleri [köşeli parantezli] bir dilekçe taslağı geldi mi?
   - "Evet" deyince bitmiş dilekçe aynı cevapta geldi mi, yoksa yeniden soru mu sordu? Kaç mesajda bitti?
   - Dilekçede sizin söylemediğiniz bir ay, tarih, sayı, yer ya da olay var mı? (Örnek: siz ay söylemediyseniz "Kasım faturası" yazmamalı.)
   - Siz eklemek istediğinizi söylemediyseniz EKLER bölümünde bir belge var mı?
   - Dilekçenin dışındaki sohbet metninde, kesinmiş gibi bir süre, mahkeme ya da "cevap gelmezse reddedilmiş sayılır" gibi bir hukuki kural var mı?

## Yol 2: Form, sitede ya da çevrimdışı (isteğe bağlı)

Kutuları doldurmayı tercih edenler için.

**En kolayı:** [formu sitede açın](https://potatohh.github.io/everyday-claude/tr/dilekce/); indirmeniz gerekmez, doğrudan 3. adıma geçin. Burada da uydurma bilgi kullanın. Sitedeki form en yeni hâlidir, indirilen ön sürümden farklı olabilir. İnternetsiz çalışan dosyayı denemek isterseniz 1. adımdan başlayın.

1. [Ön sürüm sayfasından](https://github.com/Potatohh/everyday-claude/releases/tag/v0.14.0-rc.2) `dilekce-formu.html` dosyasını indirin. (Aynı dosya `turkey-official-petition.zip` içinde, `assets` klasöründe de var.)
2. Dosyaya çift tıklayın; tarayıcıda açılır. İnternet gerekmez, hiçbir şey kurmanız gerekmez.
   - Telefonda indirilen dosyayı "Dosyalar" uygulamasından açmayı deneyin. Bazı telefonlar yerel HTML dosyasını açmayabilir; böyle olursa bunu da bildirin.
3. Şu küçük denemeleri yapın:
   1. **Su faturası:** kurum, konu, iki olay ve bir istek yazın. Ad ve adresi boş bırakın. Sağdaki (telefonda alttaki) önizlemede yalnızca sizin yazdıklarınız ve köşeli parantezli boşluklar olmalı.
   2. **Belge:** "Belgeler" kısmına "Su faturası" yazın. Kutuyu işaretlemeden EKLER bölümü çıkmamalı. "Bu belgeyi dilekçeye ekleyeceğim" kutusunu işaretleyince çıkmalı, işareti kaldırınca kaybolmalı.
   3. **Onay:** onay kutusunu işaretleyin; Kopyala ve Yazdır düğmeleri açılmalı. Sonra herhangi bir alanda bir harf değiştirin; onay kendiliğinden kalkmalı.
   4. **Yazdır/PDF:** onaydan sonra Yazdır'a basın. Kâğıtta ya da PDF'te yalnızca dilekçe görünmeli.
   5. **Yeniden açın:** sayfayı kapatıp yeniden açın. Form boş gelmeli; bilgileriniz saklanmamalı.

## Bize bildirin

[Geri bildirim formunu](https://github.com/Potatohh/everyday-claude/issues/new?template=petition-rc-feedback.yml) doldurun (ücretsiz bir GitHub hesabı gerekir). İşe yarayan şeyleri de, yaramayanları da yazın. Dilekçe metnini yapıştıracaksanız, yalnızca uydurma bilgilerle denediyseniz yapıştırın.

## Bilinen sınırlamalar

- **Sohbetteki hukuki bilgi yanlış olabilir.** Program yalnızca dilekçeyi yazar; dilekçenin çevresindeki sohbet metnini yine yapay zekâ yazar. Bir test koşusunda, fatura itirazına "30 günde cevap gelmezse reddedilmiş sayılır" dedi ve bir kanun maddesi gösterdi; kaynaklarımız bunu faturalar için desteklemiyor.
- **Yapay zekâ onay adımını atlayabilir.** Sohbette "önce taslağı göster, evet deyince bitmiş dilekçeyi ver" kuralını yapay zekâ talimatla uygular; teknik olarak zorlanmaz. Kontrol kodu (`XXXX-XXXX`), bilgilerin arada değişmediğini gösterir; onay verdiğinizin kanıtı değildir. "Evet"le birlikte yeni bir bilgi yazarsanız, ikinci bir taslak gösterilmeden dilekçeye girer; son metni okuyun.
- **Node.js olmayan araçlarda** yapay zekâ sabit bir şablon verir ve sizin söylediklerinizi ayrı bir liste olarak yazar; şablonu kendisi doldurduğu için yine bir şey ekleyebilir. Bir test koşusunda kullanıcının söylemediği bir şehir adını ekledi.
- **Hiçbir insan ya da avukat kontrol etmedi.** Hukuki yönlendirmeleri bir yapay zekâ resmî metinlerle karşılaştırdı; bu bir hukuk incelemesi değildir.
- **Testler küçük.** İki ücretsiz modelle, önceki ön sürümün sohbet akışıyla 6 koşu yapıldı; 4'ü sayıldı ve 4'ü de geçti. Her senaryo bir kez denendi ve notları yapay zekâ verdi ([kayıt](runs/2026-12-21-petition-form-core-r13.md)). Yeni akış yalnızca iki sohbette denendi; kullanıcıyı da değişikliği yapan yapay zekâ oynadı. Formu ve öteki skill'lerin cevaplarını kullanıcı rolü yapan yapay zekâlar denedi ([kayıt](runs/2026-12-22-role-tests-r14.md)); bunlar gerçek kullanıcı değildir.
