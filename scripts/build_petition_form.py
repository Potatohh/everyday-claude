"""Build the petition form: one HTML file with the JavaScript core embedded, in two copies.

    skills/turkey-official-petition/assets/dilekce-formu.html   the offline file people download
    docs/tr/dilekce/index.html                                  the same form as a page of the website

    python scripts/build_petition_form.py           write both files
    python scripts/build_petition_form.py --check   fail if either file is not what the build would write

The website page differs only by WEB_EDITS below: what it says about the internet, the trial
notice, and the links. The form and the program inside it are the same.

The form must work when opened straight from disk (file://), so it can't load petition.js or any
JSON file at run time; the core is copied in at the marker instead. Edit the source files, not the
built HTML. No dependencies.
"""
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SOURCE = ROOT / "scripts" / "petition_form" / "form.src.html"
CORE = ROOT / "skills" / "turkey-official-petition" / "scripts" / "petition.js"
OUTPUT = ROOT / "skills" / "turkey-official-petition" / "assets" / "dilekce-formu.html"
WEB_OUTPUT = ROOT / "docs" / "tr" / "dilekce" / "index.html"
MARKER = "/*@@PETITION_CORE@@*/"

LICENSE_URL = "https://github.com/Potatohh/everyday-claude/blob/main/LICENSE"
FEEDBACK = "https://github.com/Potatohh/everyday-claude/issues/new?template=petition-rc-feedback.yml"
# (text in the form source, text on the website). Each source text must appear exactly once.
WEB_EDITS = [
    ('<title>Dilekçe hazırlama formu</title>\n',
     '<title>Dilekçe hazırlama formu (deneme sürümü) · Everyday Claude</title>\n'
     '<meta name="description" content="Kutuları doldurun, dilekçeniz siz yazdıkça oluşsun. Ücretsiz, üyelik yok; yazdıklarınız cihazınızda kalır. Deneme sürümü.">\n'
     '<!-- A trial that no lawyer has reviewed: people open it from our links, not from a search engine. -->\n'
     '<meta name="robots" content="noindex">\n'),
    ('<header>\n  <h1>Dilekçe hazırlama formu</h1>',
     '<header>\n  <p><a href="../" target="_blank" rel="noopener">Everyday Claude</a></p>\n  <h1>Dilekçe hazırlama formu <small>(deneme sürümü)</small></h1>'),
    ('<p><strong>Bu sayfa internete bağlanmaz.</strong> Yazdıklarınız hiçbir yere gönderilmez ve kaydedilmez; sayfayı kapatınca silinir. Kopyaladığınız metin panoda, kaydettiğiniz PDF cihazda kalır; ortak cihazda silin.</p>',
     '<p><strong>Bu resmî bir devlet sitesi değildir ve dilekçenizi hiçbir kuruma göndermez.</strong> Yazdırıp imzalar, kuruma siz verirsiniz.</p>\n'
     '    <p><strong>Bu bir deneme sürümüdür; bu formu henüz hiçbir avukat incelemedi.</strong> Hukuki notları yapay zekâ resmî metinlerle karşılaştırdı. Denerken uydurma bilgi yazın. Gerçek bir işiniz için kullanırsanız imzalamadan önce her satırı ve süreyi kendiniz kontrol edin.</p>\n'
     '    <p><strong>Bu sayfa yazdıklarınızı göndermez ve kaydetmez;</strong> kapatınca veya yenileyince silinir.</p>\n'
     '    <details><summary>Gizlilik ayrıntıları</summary><p>Tarayıcınızın çeviri özelliği veya eklentileri ayrıca çalışabilir. Kopyaladığınız metin panoda, kaydettiğiniz PDF cihazda kalır; ortak cihazda silin. Sayfa GitHub üzerinden açılır; GitHub ziyaretçilerin IP adresini kaydeder.</p></details>\n'
     '    <p><strong>WhatsApp veya Instagram içinden açtıysanız,</strong> yazmaya başlamadan önce sayfayı Chrome veya Safari\'de açın; yazdırma orada çalışmayabilir. Bitirmeden sayfadan ayrılmayın: telefonda başka uygulamaya geçmek bile yazdıklarınızı silebilir.</p>'),
    ('<p>everyday-claude · turkey-official-petition · MIT lisansı. Bu form bir avukat tarafından incelenmedi.</p>',
     '<p>Everyday Claude bağımsız bir topluluk projesidir; Anthropic ile bağlantısı yoktur. Formu doldururken yapay zekâ çalışmaz. '
     '<a href="' + LICENSE_URL + '" target="_blank" rel="noopener noreferrer">MIT lisansı</a>, © 2026 everyday-claude contributors.</p>\n'
     '  <p>Denediniz mi? <a href="' + FEEDBACK + '" target="_blank" rel="noopener noreferrer">Ne işe yaradı, ne yaramadı, yazın</a> '
     '(ücretsiz GitHub hesabı gerekir; yazdıklarınız herkese açık olur, gerçek bilgi yazmayın). '
     'Hesabınız yoksa ve bu sayfayı size biri gönderdiyse, düşüncenizi ona anlatabilirsiniz.</p>\n'
     '  <p>Bu sayfa formun en yeni hâlidir; indirilen ön sürümden farklı olabilir.</p>'),
]


def build():
    source = SOURCE.read_text(encoding="utf-8").replace("\r\n", "\n")
    core = CORE.read_text(encoding="utf-8").replace("\r\n", "\n").rstrip("\n")
    if source.count(MARKER) != 1:
        raise SystemExit(f"{SOURCE.name}: the marker {MARKER} must appear exactly once")
    if "</script" in core.lower() or "<!--" in core:
        raise SystemExit("petition.js contains '</script' or '<!--', which would break the embedded copy")
    return source.replace(MARKER, core)


def build_web():
    html = build()
    for old, new in WEB_EDITS:
        if html.count(old) != 1:
            raise SystemExit(f"{SOURCE.name}: this text must appear exactly once for the website copy: {old[:60]!r}")
        html = html.replace(old, new)
    return html


def main():
    outputs = [(OUTPUT, build()), (WEB_OUTPUT, build_web())]
    if "--check" in sys.argv[1:]:
        stale = [p for p, html in outputs if not p.exists() or p.read_text(encoding="utf-8") != html]
        for p in stale:
            print(f"{p.relative_to(ROOT).as_posix()} is out of date: run python scripts/build_petition_form.py")
        if stale:
            sys.exit(1)
        print("both copies of the petition form are up to date")
        return
    for p, html in outputs:
        p.parent.mkdir(parents=True, exist_ok=True)
        with open(p, "w", encoding="utf-8", newline="\n") as f:
            f.write(html)
        print(f"wrote {p.relative_to(ROOT).as_posix()} ({len(html.encode('utf-8'))} bytes)")


if __name__ == "__main__":
    main()
