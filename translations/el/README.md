# Everyday Claude στα ελληνικά

> Αυτή είναι η ελληνική μετάφραση του [Everyday Claude](../../README.md). Τα skills είναι γραμμένα στα αγγλικά, αλλά αν γράψεις στα ελληνικά, το Claude απαντά στα ελληνικά.
>
> **Μη επίσημη μετάφραση.** Σε περίπτωση διαφοράς ισχύει το αγγλικό κείμενο.

**Δοκιμασμένα Claude skills για γραφειοκρατικές υποθέσεις της καθημερινής ζωής, χώρα προς χώρα.**

[![Validate](https://github.com/Potatohh/everyday-claude/actions/workflows/validate.yml/badge.svg)](https://github.com/Potatohh/everyday-claude/actions/workflows/validate.yml) [![Latest release](https://img.shields.io/github/v/release/Potatohh/everyday-claude)](https://github.com/Potatohh/everyday-claude/releases/latest) [![License: MIT](https://img.shields.io/badge/license-MIT-blue)](../../LICENSE)

Επιστολές παραπόνου, επίσημες αιτήσεις, ακυρώσεις συμβολαίων, αιτήματα πληροφοριών. Κάθε skill διδάσκει στο Claude πώς γίνεται ένα συγκεκριμένο γραφειοκρατικό θέμα **σε μια συγκεκριμένη χώρα**: τη σωστή μορφή, το σωστό γραφείο, τις προθεσμίες που μετράνε. Το κατεβάζεις, το προσθέτεις στο Claude και ρωτάς με δικά σου λόγια. Χωρίς προγραμματισμό.

> **Μόνο πληροφορίες, όχι νομική συμβουλή.** Τα skills σε βοηθούν να καταλάβεις τα βήματα και να γράψεις την επιστολή· δεν αντικαθιστούν δικηγόρο ή μια δωρεάν υπηρεσία νομικών συμβουλών. Οι νόμοι και τα ποσά αλλάζουν: κάθε skill παραπέμπει στις επίσημες πηγές του, οπότε έλεγξε την προθεσμία που ισχύει για σένα. Κανένα από τα skills για χώρες δεν έχει ακόμα ελεγχθεί από τοπικό ειδικό: [μπορείς να βοηθήσεις;](../../REVIEWING.md)

🌐 [Ιστοσελίδα (στα αγγλικά)](https://potatohh.github.io/everyday-claude/) · 🗺️ [Πίνακας χωρών](../../README.md#countries) · ➕ [Πρόσθεσε τη χώρα σου](../../ADD-YOUR-COUNTRY.md) · 🗳️ [Ψηφοφορία: ποια χώρα έρχεται μετά;](https://github.com/Potatohh/everyday-claude/discussions/24)

<p align="center"><img src="../../docs/img/demo.svg" width="760" alt="Ένας χρήστης γράφει ένα μπερδεμένο αίτημα για ένα διαρρέον πλυντήριο πιάτων· με το τουρκικό skill καταναλωτικών διαμαρτυριών, το Claude ονομάζει το σωστό γραφείο, τα δικαιώματα του χρήστη και τα επόμενα βήματα, και συντάσσει την ειδοποίηση χωρίς να εφευρίσκει τίποτα."></p>

---

## Χώρες

Η γραφειοκρατία είναι διαφορετική σε κάθε χώρα, και μια γενική απάντηση συχνά βγάζει λάθος γραφείο ή λάθος προθεσμία. Κάθε skill για χώρα γράφεται με βάση επίσημες πηγές (αναφέρονται στο τέλος του skill) και δοκιμάζεται πριν κυκλοφορήσει. Η τελευταία στήλη δείχνει ποιος το έγραψε και αν κάποιος που δουλεύει με αυτούς τους κανόνες στην περιοχή το έχει ήδη ελέγξει. **Εσύ το κάνεις; [Έλεγξε ένα skill](../../REVIEWING.md)** σε περίπου 30 λεπτά και θα αναφερθείς με το όνομά σου.

| Χώρα | Skill | Τι κάνει | Γράφτηκε από · τοπικός έλεγχος |
| --- | --- | --- | --- |
| 🇹🇷 Τουρκία | [turkey-official-petition](../../skills/turkey-official-petition/SKILL.md) · [⬇ ZIP](https://github.com/Potatohh/everyday-claude/releases/latest/download/turkey-official-petition.zip) | *Dilekçe* προς δήμους, σχολεία, SGK, εφορίες: μορφή, νόμιμες προθεσμίες, πού υποβάλλεται | [@Potatohh](https://github.com/Potatohh) · *δεν έχει ακόμα ελεγχθεί* ([έλεγξέ το](../../REVIEWING.md)) |
| 🇹🇷 Τουρκία | [turkey-consumer-complaint](../../skills/turkey-consumer-complaint/SKILL.md) · [⬇ ZIP](https://github.com/Potatohh/everyday-claude/releases/latest/download/turkey-consumer-complaint.zip) | Ελαττωματικό προϊόν ή υπηρεσία: ειδοποίηση προς τον πωλητή, αίτηση στην Tüketici Hakem Heyeti, ετήσιο χρηματικό όριο, προθεσμία ένστασης | [@Potatohh](https://github.com/Potatohh) · *δεν έχει ακόμα ελεγχθεί* ([έλεγξέ το](../../REVIEWING.md)) |
| 🇹🇷 Τουρκία | [turkey-tenant-letter](../../skills/turkey-tenant-letter/SKILL.md) · [⬇ ZIP](https://github.com/Potatohh/everyday-claude/releases/latest/download/turkey-tenant-letter.zip) | Επιστροφή της εγγύησης ή επισκευή: αίτημα, συμβολαιογραφική ειδοποίηση, κανόνες τραπεζικού λογαριασμού και των 3 μηνών, υποχρεωτική διαμεσολάβηση | [@Potatohh](https://github.com/Potatohh) · *δεν έχει ακόμα ελεγχθεί* ([έλεγξέ το](../../REVIEWING.md)) |
| 🇩🇪 Γερμανία | [germany-tenant-letter](../../skills/germany-tenant-letter/SKILL.md) · [⬇ ZIP](https://github.com/Potatohh/everyday-claude/releases/latest/download/germany-tenant-letter.zip) | Επιστροφή της *Mietkaution* ή επισκευή (*Mängelanzeige*): γερμανικές επιστολές, όριο 3 μηνών, χωρίς σταθερή προθεσμία, κίνδυνοι μείωσης ενοικίου, Mieterverein / Beratungshilfe / Mahnbescheid | [@Potatohh](https://github.com/Potatohh) · *δεν έχει ακόμα ελεγχθεί* ([έλεγξέ το](../../REVIEWING.md)) |
| 🇩🇪 Γερμανία | [germany-benefits-objection](../../skills/germany-benefits-objection/SKILL.md) · [⬇ ZIP](https://github.com/Potatohh/everyday-claude/releases/latest/download/germany-benefits-objection.zip) | Ένσταση σε απόφαση Jobcenter, Agentur für Arbeit, Elterngeld, ασφάλισης υγείας ή Kindergeld (*Widerspruch* / *Einspruch*): προθεσμία ενός μηνός, πότε η ένσταση δεν σταματά μια περικοπή, *Überprüfungsantrag*, δωρεάν βοήθεια | [@Potatohh](https://github.com/Potatohh) · *δεν έχει ακόμα ελεγχθεί* ([έλεγξέ το](../../REVIEWING.md)) |
| 🇩🇪 Γερμανία | [germany-immigration-office](../../skills/germany-immigration-office/SKILL.md) · [⬇ ZIP](https://github.com/Potatohh/everyday-claude/releases/latest/download/germany-immigration-office.zip) | Η άδεια διαμονής πρόκειται να λήξει και δεν υπάρχει ραντεβού στο *Ausländerbehörde*: αίτηση εγκαίρως ώστε η παλιά άδεια να συνεχίζει να μετράει, *Fiktionsbescheinigung* για τον εργοδότη, υπενθυμίσεις, κίνδυνοι ταξιδιού, δωρεάν βοήθεια | [@Potatohh](https://github.com/Potatohh) · *δεν έχει ακόμα ελεγχθεί* ([έλεγξέ το](../../REVIEWING.md)) |
| 🇩🇪 Γερμανία | [germany-broadcast-fee](../../skills/germany-broadcast-fee/SKILL.md) · [⬇ ZIP](https://github.com/Potatohh/everyday-claude/releases/latest/download/germany-broadcast-fee.zip) | Το *Rundfunkbeitrag* («GEZ»): απαλλαγή έως 3 χρόνια πίσω για δικαιούχους επιδομάτων, διαγραφή, ένσταση σε *Festsetzungsbescheid*, τι να κάνεις όταν ξεκινήσει η είσπραξη | [@Potatohh](https://github.com/Potatohh) · *δεν έχει ακόμα ελεγχθεί* ([έλεγξέ το](../../REVIEWING.md)) |
| 🇩🇪 Γερμανία | 📭 *Ζητείται* | *Kündigung* (ακύρωση συμβολαίου τηλεφώνου, γυμναστηρίου ή internet) | [Ανάλαβε το →](https://github.com/Potatohh/everyday-claude/issues/8) |
| 🇮🇳 Ινδία | 📭 *Ζητείται* | Αίτηση RTI (Right to Information) | [Ανάλαβε το →](https://github.com/Potatohh/everyday-claude/issues/9) |
| 🇬🇧 Ηνωμένο Βασίλειο | 📭 *Ζητείται* | Επιστολή προς δημοτικό συμβούλιο (επισκευές, δημοτικός φόρος, ένσταση για πρόστιμο στάθμευσης) | [Ανάλαβε το →](https://github.com/Potatohh/everyday-claude/issues/7) |
| 🇺🇸 ΗΠΑ | [us-tenant-letter](../../skills/us-tenant-letter/SKILL.md) · [⬇ ZIP](https://github.com/Potatohh/everyday-claude/releases/latest/download/us-tenant-letter.zip) | Επιστροφή εγγύησης ή επισκευές: επιστολή ζήτησης, αίτημα επισκευής, προθεσμίες για CA, NY, TX, FL, WA, AZ, NJ, IL (και πώς βρίσκεις τις άλλες πολιτείες), γιατί η παρακράτηση ενοικίου είναι επικίνδυνη, επιβολή κανονισμών, small claims | [@Potatohh](https://github.com/Potatohh) · *δεν έχει ακόμα ελεγχθεί* ([έλεγξέ το](../../REVIEWING.md)) |
| 🇺🇸 ΗΠΑ | [us-debt-credit-letter](../../skills/us-debt-credit-letter/SKILL.md) · [⬇ ZIP](https://github.com/Potatohh/everyday-claude/releases/latest/download/us-debt-credit-letter.zip) | Επιστολές εταιρειών είσπραξης οφειλών (επικύρωση και αμφισβήτηση εντός προθεσμίας, διακοπή επικοινωνίας, παλιά χρέη, τι να κάνεις αν σε μηνύσουν) και λάθη στο πιστωτικό ιστορικό (διαφωνίες με Equifax, Experian, TransUnion· κλοπή ταυτότητας) | [@Potatohh](https://github.com/Potatohh) · *δεν έχει ακόμα ελεγχθεί* ([έλεγξέ το](../../REVIEWING.md)) |
| 🇺🇸 ΗΠΑ | [us-health-insurance-appeal](../../skills/us-health-insurance-appeal/SKILL.md) · [⬇ ZIP](https://github.com/Potatohh/everyday-claude/releases/latest/download/us-health-insurance-appeal.zip) | Ένσταση σε άρνηση ασφάλισης υγείας (απορριφθείσα αποζημίωση ή προέγκριση, «δεν είναι ιατρικά αναγκαίο»): επείγουσες ενστάσεις, εσωτερική ένσταση 180 ημερών, ανεξάρτητη εξωτερική αξιολόγηση, επιστολή γιατρού, δωρεάν βοήθεια· τα Medicare και Medicaid παραπέμπονται στα δικά τους συστήματα | [@Potatohh](https://github.com/Potatohh) · *δεν έχει ακόμα ελεγχθεί* ([έλεγξέ το](../../REVIEWING.md)) |
| 🇺🇸 ΗΠΑ | [us-unemployment-appeal](../../skills/us-unemployment-appeal/SKILL.md) · [⬇ ZIP](https://github.com/Potatohh/everyday-claude/releases/latest/download/us-unemployment-appeal.zip) | Ένσταση σε άρνηση ανεργιακού επιδόματος (UI) ή σε υπερπληρωμή: η σύντομη προθεσμία που αναγράφεται στην ειδοποίηση, συνέχιση των εβδομαδιαίων αιτήσεων, τηλεφωνική ακρόαση και πώς να προετοιμαστείς, απαλλαγές από υπερπληρωμές | [@Potatohh](https://github.com/Potatohh) · *δεν έχει ακόμα ελεγχθεί* ([έλεγξέ το](../../REVIEWING.md)) |
| 🇺🇸 ΗΠΑ | [us-billing-dispute](../../skills/us-billing-dispute/SKILL.md) · [⬇ ZIP](https://github.com/Potatohh/everyday-claude/releases/latest/download/us-billing-dispute.zip) | Αμφισβήτηση λανθασμένης χρέωσης: ειδοποίηση λάθους χρέωσης πιστωτικής κάρτας (60 ημέρες), λάθη χρεωστικής κάρτας και τράπεζας, chargebacks, κλεμμένες κάρτες, απάτες και εφαρμογές πληρωμών, επιστολή επιστροφής χρημάτων προς τον έμπορο | [@Potatohh](https://github.com/Potatohh) · *δεν έχει ακόμα ελεγχθεί* ([έλεγξέ το](../../REVIEWING.md)) |
| 🇺🇸 ΗΠΑ | 📭 *Ζητείται* | Επιστολή ζήτησης για small claims | [Ανάλαβε το →](https://github.com/Potatohh/everyday-claude/issues/19) |
| 🇧🇷 Βραζιλία | 📭 *Ζητείται* | *reclamação* προς εταιρεία / Procon | [Ανάλαβε το →](https://github.com/Potatohh/everyday-claude/issues/20) |
| 🇪🇸 Ισπανία | 📭 *Ζητείται* | Συνέχεια για *hoja de reclamaciones* | [Ανάλαβε το →](https://github.com/Potatohh/everyday-claude/issues/21) |
| 🇲🇽 Μεξικό | 📭 *Ζητείται* | Καταγγελία στο Profeco | [Ανάλαβε το →](https://github.com/Potatohh/everyday-claude/issues/22) |
| 🇮🇩 Ινδονησία | 📭 *Ζητείται* | Επιστολή καταγγελίας καταναλωτή | [Ανάλαβε το →](https://github.com/Potatohh/everyday-claude/issues/23) |
| 🌍 **Η χώρα σου** | | Ξέρεις πώς λειτουργεί μια γραφειοκρατική διαδικασία εκεί που ζεις; | **[Πρόσθεσέ το →](../../ADD-YOUR-COUNTRY.md)** |

**Η προσθήκη χώρας δεν θέλει προγραμματισμό.** Ξέρεις πώς λειτουργεί, αλλά όχι τον νόμο; Πες μας σε 15 λεπτά και θα σε βοηθήσουμε με τις πηγές. Ή γράψε ολόκληρο το skill σε περίπου μία ώρα. Και στις δύο περιπτώσεις το δοκιμάζουμε πριν το συγχωνεύσουμε, και το όνομά σου μπαίνει στον πίνακα. [Δες πώς.](../../ADD-YOUR-COUNTRY.md)

🗳️ **Ποια χώρα να έρθει μετά;** [Ψήφισε στη δημοσκόπηση](https://github.com/Potatohh/everyday-claude/discussions/24) (με ένα κλικ, με δωρεάν λογαριασμό GitHub), ή γράψε τη χώρα σου στα σχόλια αν δεν υπάρχει στη λίστα.

## Skills για κάθε χώρα

Αυτά καλύπτουν καθημερινή γραφή οπουδήποτε, και απαντούν στη γλώσσα στην οποία γράφεις.

| Skill | Τι κάνει | Λήψη |
| --- | --- | --- |
| [formal-letter](../../skills/formal-letter/SKILL.md) | Επιστολές παραπόνου, επιστροφής χρημάτων, επισκευής και ένστασης προς εταιρείες, ιδιοκτήτες, σχολεία και γραφεία, καθώς και τι να κάνεις αν δεν έρθει απάντηση | [⬇ ZIP](https://github.com/Potatohh/everyday-claude/releases/latest/download/formal-letter.zip) |
| [plain-language](../../skills/plain-language/SKILL.md) | Εξηγεί συμβόλαια, επίσημες επιστολές και ιατρικές εκθέσεις με απλά λόγια, και επισημαίνει προθεσμίες και κινδύνους | [⬇ ZIP](https://github.com/Potatohh/everyday-claude/releases/latest/download/plain-language.zip) |
| [professional-email](../../skills/professional-email/SKILL.md) | Μετατρέπει σημειώσεις σε ένα σύντομο, ευγενικό και σαφές επαγγελματικό email | [⬇ ZIP](https://github.com/Potatohh/everyday-claude/releases/latest/download/professional-email.zip) |
| [resume-builder](../../skills/resume-builder/SKILL.md) | Φτιάχνει ή βελτιώνει βιογραφικό και συνοδευτικό γράμμα για συγκεκριμένη θέση, με τις συνήθειες της κάθε χώρας | [⬇ ZIP](https://github.com/Potatohh/everyday-claude/releases/latest/download/resume-builder.zip) |
| [meeting-notes](../../skills/meeting-notes/SKILL.md) | Μετατρέπει ακατάστατες σημειώσεις ή μεταγραφές σε αποφάσεις, εργασίες και μήνυμα παρακολούθησης | [⬇ ZIP](https://github.com/Potatohh/everyday-claude/releases/latest/download/meeting-notes.zip) |

## Πώς να τα χρησιμοποιήσεις

**Στην εφαρμογή Claude** (claude.ai, desktop ή κινητό· η σελίδα βοήθειας της Anthropic λέει ότι τα skills λειτουργούν και στο δωρεάν πλάνο, ενώ το δικό μας τεστ έγινε με πλάνο Pro): κατέβασε ένα ZIP από τη λίστα παραπάνω και ανέβασέ το στο **Customize → Skills**. Αν δεν το βρεις: στο τεστ μας στις 17 Δεκεμβρίου 2026, η τουρκική διεπαφή το έδειχνε στο *Keşfet → Eklentileriniz → Ekle* (πιθανώς Discover → your plugins → Add στα αγγλικά· δεν είδαμε τις αγγλικές ετικέτες). Μην το αποσυμπιέσεις. [Οδηγός βήμα-βήμα](../../guides/08-skills-in-the-claude-app.md).

**Στο Claude Code:** εγκατάστησε όλα τα skills μαζί:

```
/plugin marketplace add Potatohh/everyday-claude
/plugin install everyday-skills@everyday-skills
```

Μετά ρώτα απλά: *«Ο ιδιοκτήτης δεν μου επιστρέφει την εγγύηση, βοήθησέ με να του γράψω.»* Το Claude καταλαβαίνει ότι ταιριάζει ένα skill και το ακολουθεί.

**Σε άλλο εργαλείο AI** (Codex, OpenCode, ZCode, Gemini, Copilot και άλλα): δες παρακάτω.

## Χρήση με άλλα εργαλεία AI

Τα skills είναι απλό κείμενο στην ανοιχτή μορφή [Agent Skills](https://agentskills.io), οπότε άλλα εργαλεία AI μπορούν να διαβάσουν τα ίδια αρχεία. Για τα περισσότερα εργαλεία αντιγράφεις τους φακέλους των skills σε έναν κοινό φάκελο, τον `~/.agents/skills`: **[οδηγός βήμα-βήμα](../../guides/11-use-with-other-ai-tools.md)** (Windows, Mac, Linux· ένα skill ή όλα· ενημέρωση και αφαίρεση).

Τι σημαίνει κάθε κατάσταση:
- ✅ **Verified:** τρέξαμε τα skills μας σε αυτό το εργαλείο και ελέγξαμε το αποτέλεσμα. Δοκιμάστηκε με ένα αίτημα ανά skill (έως 17), μία εκτέλεση το καθένα, βαθμολογήθηκε από τον βοηθό AI του συντηρητή (Claude), όχι από ανεξάρτητο βαθμολογητή ή δικηγόρο ([αρχείο δοκιμών](../../evals/runs/2026-12-16-other-tools-compat.md)). Το ✅ σημαίνει ότι το εργαλείο διάλεξε και χρησιμοποίησε το σωστό skill· το πόσο πιστά ακολούθησε μετά την απάντηση ποικίλλε, και μερικές απαντήσεις παρέλειψαν σημειώσεις όπως «δεν είναι νομική συμβουλή». Κάθε εργαλείο έτρεξε με διαφορετικό μοντέλο και ρύθμιση, οπότε οι γραμμές δεν συγκρίνονται μεταξύ τους.
- 🤝 **Community verified:** κάποιος το δοκίμασε και έστειλε [αναφορά συμβατότητας](https://github.com/Potatohh/everyday-claude/issues/new?template=compatibility-report.yml) με αποδείξεις, και ένας συντηρητής την έλεγξε.
- 🔶 **Partly tested:** ένα skill δοκιμάστηκε στο εργαλείο, αλλά όχι αρκετά για να θεωρηθεί verified (η γραμμή λέει τι ελέγχθηκε και τι όχι).
- 📄 **Documented:** οι επίσημες οδηγίες του εργαλείου λένε ότι διαβάζει αυτή τη μορφή, αλλά καμία δοκιμή με μοντέλο δεν έχει επιβεβαιώσει ακόμα ότι η AI του εργαλείου πράγματι επιλέγει και ακολουθεί τα skills μας. Πρέπει να δουλεύει· δεν έχει αποδειχθεί.
- ⛔ **Unsupported:** επιβεβαιώθηκε ότι δεν λειτουργεί.

| Εργαλείο | Κατάσταση | Φάκελος που διαβάζει (στον αρχικό φάκελο, σύμφωνα με τις οδηγίες) | Επίσημες οδηγίες |
| --- | --- | --- | --- |
| Claude Code | ✅ Verified ([όλα τα τεστ skills](../../README.md#how-we-test-the-skills) έτρεξαν στο Claude) | plugin (παραπάνω) ή `~/.claude/skills` | [οδηγίες](https://code.claude.com/docs/en/skills) |
| Εφαρμογή Claude (claude.ai, desktop, κινητό) | 🔶 Partly tested: στις 17 Δεκεμβρίου 2026 δύο ανεβασμένα skills εμφανίστηκαν ως ενεργά· το skill ανεργίας χρησιμοποιήθηκε μόνο του, αλλά για αίτημα βιογραφικού το Claude χρησιμοποίησε το δικό του εργαλείο εγγράφων αντί για το skill βιογραφικού (μία εκτέλεση το καθένα, χωρίς έλεγχο άσχετου αιτήματος· ένα λάθος: έδωσε την 22η ως Δευτέρα, ενώ ήταν Τρίτη· [αρχείο](../../evals/runs/2026-12-17-cv-and-deadline-rules.md#claude-app-claudeai-17-december-2026)). Βήματα ανεβάσματος: [οδηγός 8](../../guides/08-skills-in-the-claude-app.md) | ανέβασμα ZIP | [οδηγίες](https://support.claude.com/en/articles/12512180-using-skills-in-claude) |
| Antigravity CLI | ✅ Verified (CLI v1.5.30: [χρησιμοποίησε το σωστό skill μόνο του σε 17 από 17 αιτήματα](../../evals/runs/2026-12-16-other-tools-compat.md#third-round-all-17-skills-16-and-17-december-2026), κανένα για άσχετο σε προηγούμενο γύρο) | `~/.agents/skills` | [οδηγίες](https://antigravity.google/docs/skills/) |
| OpenCode | ✅ Verified (v2.5.1, δωρεάν μοντέλο: [το σωστό skill μόνο του σε 15 από 17 αιτήματα](../../evals/runs/2026-12-16-other-tools-compat.md#third-round-all-17-skills-16-and-17-december-2026), τα άλλα 2 όταν αναφέρθηκαν με όνομα· κανένα για άσχετο σε προηγούμενο γύρο) | `~/.agents/skills` | [οδηγίες](https://opencode.ai/docs/skills/) |
| OpenAI Codex | ✅ Verified (μόνο CLI: [Codex CLI 0.167.0-alpha, προκυκλοφοριακή έκδοση, σε Windows](../../evals/runs/2026-12-16-other-tools-compat.md#codex-cli-17-skill-run-17-december-2026): σωστό skill μόνο του σε 17 από 17 αιτήματα, κανένα για άσχετο· [μια προηγούμενη δοκιμή](../../evals/runs/2026-12-16-other-tools-compat.md#codex-cli-model-runs-auto-loading-not-confirmed) δεν μπόρεσε να διαβάσει τα αρχεία, πιθανότατα λόγω της ρύθμισης του τεστ) | `~/.agents/skills` | [οδηγίες](https://developers.openai.com/codex/skills) |
| ZCode (Z.ai) | 📄 Documented | `~/.zcode/skills` | [οδηγίες](https://zcode.z.ai/en/docs/skill) |
| Gemini CLI | 📄 Documented ([βρήκε 17 από 17 skills](../../evals/runs/2026-12-16-other-tools-compat.md#not-model-tested-in-this-round)· σε [ημιτελή εκτέλεση](../../evals/runs/2026-12-16-other-tools-compat.md#third-round-all-17-skills-16-and-17-december-2026) με δωρεάν κλειδί Gemini API χρησιμοποίησε το σωστό skill μόνο του σε 14 από 15 αιτήματα· χωρίς βαθμολόγηση και χωρίς έλεγχο άσχετου αιτήματος. Το Gemini CLI δεν δέχεται πια προσωπική σύνδεση Google) | `~/.agents/skills` | [οδηγίες](https://geminicli.com/docs/cli/skills/) |
| Qwen Code | 📄 Documented (μερικώς δοκιμασμένο: σε [εκτέλεση με δωρεάν κλειδί Gemini API](../../evals/runs/2026-12-16-other-tools-compat.md#third-round-all-17-skills-16-and-17-december-2026), το Qwen Code 0.30.3 φόρτωσε το σωστό skill μόνο του στην πρώτη εκτέλεση κάθε αιτήματος, αλλά 7 απαντήσεις σταμάτησαν με σφάλμα API, ένα αρχείο πρώτης εκτέλεσης δεν κρατήθηκε, και ο έλεγχος άσχετου αιτήματος δεν έτρεξε. Η δική του δωρεάν σύνδεση έληξε στις 15 Απριλίου 2026) | `~/.agents/skills` | [οδηγίες](https://qwenlm.github.io/qwen-code-docs/en/users/features/skills/) |
| Cursor / Grok Build ([μετονομάστηκε στις 30 Νοεμβρίου 2026](https://grok.com/news/cursor-is-now-grok-build)) | ✅ Verified (μόνο Grok Build CLI, όχι ο editor: [Grok Build CLI 2.0.21](../../evals/runs/2026-12-16-other-tools-compat.md#third-round-all-17-skills-16-and-17-december-2026): σωστό skill μόνο του σε 13 από 13 αιτήματα που έτρεξαν (το δωρεάν όριο χρήσης σταμάτησε τα 4), κανένα για άσχετο σε προηγούμενο γύρο) | `~/.agents/skills` | [οδηγίες](https://docs.grok.com/build/agents-window/skills) |
| GitHub Copilot | ✅ Verified (μόνο CLI: [Copilot CLI 1.0.128, δωρεάν πλάνο](../../evals/runs/2026-12-16-other-tools-compat.md#third-round-all-17-skills-16-and-17-december-2026): σωστό skill μόνο του σε 17 από 17 αιτήματα, κανένα για άσχετο σε προηγούμενο γύρο) | `~/.agents/skills` | [οδηγίες](https://docs.github.com/en/copilot/concepts/agents/about-agent-skills) |
| Goose | ✅ Verified (μόνο CLI: [Goose 1.63.0 με δωρεάν κλειδί Gemini API](../../evals/runs/2026-12-16-other-tools-compat.md#third-round-all-17-skills-16-and-17-december-2026): σωστό skill μόνο του σε 15 από 17 αιτήματα, τα άλλα 2 όταν αναφέρθηκαν· κανένα για άσχετο) | `~/.agents/skills` | [οδηγίες](https://goose-docs.ai/docs/guides/context-engineering/using-skills/) |
| Amp | ✅ Verified (μόνο CLI: [Amp CLI build 0.0.1797422445](../../evals/runs/2026-12-16-other-tools-compat.md#third-round-all-17-skills-16-and-17-december-2026): σωστό skill μόνο του σε 17 από 17 αιτήματα, κανένα για άσχετο σε προηγούμενο γύρο) | `~/.agents/skills` | [οδηγίες](https://ampcode.com/docs/customize/skills) |
| Windsurf / Devin Desktop (οι οδηγίες του Windsurf πλέον παραπέμπουν εδώ) | 📄 Documented | `~/.agents/skills` | [οδηγίες](https://docs.devin.ai/desktop/cascade/skills) |
| Kiro | ✅ Verified (μόνο CLI: [Kiro CLI 3.11.0](../../evals/runs/2026-12-16-other-tools-compat.md#third-round-all-17-skills-16-and-17-december-2026): σωστό skill μόνο του σε 17 από 17 αιτήματα, κανένα για άσχετο σε προηγούμενο γύρο) | `~/.kiro/skills` (το Kiro CLI 3.7.1+ διαβάζει επίσης το `~/.agents/skills`) | [οδηγίες](https://kiro.dev/docs/skills/) |
| Cline | ✅ Verified (μόνο CLI: [Cline CLI 3.0.76, δωρεάν μοντέλο](../../evals/runs/2026-12-16-other-tools-compat.md#third-round-all-17-skills-16-and-17-december-2026): σωστό skill μόνο του σε 9 από 17 αιτήματα, τα άλλα 8 όταν αναφέρθηκαν με όνομα· κανένα για άσχετο σε προηγούμενο γύρο) | `~/.cline/skills` | [οδηγίες](https://docs.cline.bot/features/skills) |

Οι οδηγίες κάθε εργαλείου ελέγχθηκαν στις **16 Δεκεμβρίου 2026**. Τα δικά μας τεστ έγιναν στις 16 και 17 Δεκεμβρίου, κυρίως με τα skills σε φάκελο έργου (`.agents/skills`· Kiro `.kiro/skills`, Cline `.cline/skills`) και για το Grok Build στο `~/.agents/skills`· οι διαδρομές στον αρχικό φάκελο του πίνακα προέρχονται από τις οδηγίες κάθε εργαλείου. Χρησιμοποιείς κάποιο από αυτά; [Δοκίμασε ένα skill και στείλε αναφορά](https://github.com/Potatohh/everyday-claude/issues/new?template=compatibility-report.yml): χωρίς προγραμματισμό, και μόλις ένας συντηρητής την ελέγξει, το εργαλείο περνά στο 🤝 (ή στο ⛔ αν δεν λειτουργεί).

## Δες το σε δράση

**Γράφεις:**

> email to my manager. cant come thurs, dentist. will finish report wed instead. can someone cover the 10am client call

**Το Claude απαντά** (με το **professional-email**):

> **Subject:** Out on Thursday: report moved to Wednesday
>
> Hi Sarah,
>
> I have a dentist appointment on Thursday, so I won't be in that day. To keep things on track, I'll finish the report on Wednesday instead. Could someone cover the 10am client call? I'm happy to brief them on Wednesday.
>
> Thanks,
> Alex

Το skill ρωτάει για ό,τι δεν μπορεί να μαντέψει (π.χ. το όνομα του διευθυντή σου) αντί να το εφευρίσκει.

## Γιατί το έφτιαξα

Περνάω όλη μέρα μιλώντας με AI· ακόμα και όταν βγαίνω για ψώνια, ρωτάω πράγματα στο κινητό. Γι' αυτό ξέρω πότε να του εμπιστεύομαι και πότε όχι.

Το έφτιαξα για ανθρώπους που δεν ζουν με την AI όπως εγώ: ανθρώπους με καριέρα και χρόνια πίσω τους, που ζητούν βοήθεια από το Claude αλλά έχουν εκείνη την επίμονη αμφιβολία, *«είναι αυτό σωστό;»*. Θέλω να δουλεύουν χωρίς αυτή την αμφιβολία, και να ξέρουν πού να ελέγξουν όσα τους λέει το Claude.

Δεν είμαι προγραμματιστής· το έργο το κάνω μαζί με το Claude Code. Δεν εμπιστεύομαι τίποτα που δεν έχει δοκιμαστεί, γι' αυτό κάθε skill δοκιμάζεται πριν κυκλοφορήσει.

## Πώς δοκιμάζουμε τα skills

Κάθε skill δοκιμάζεται πριν κυκλοφορήσει, και το ίδιο ισχύει για κάθε skill που προτείνει κάποιος άλλος. Σήμερα αυτό σημαίνει **28 γραπτές περιπτώσεις δοκιμής που καλύπτουν και τα 17 skills**, συν δοκιμές με ρόλους και ρεαλιστικούς χρήστες για κάθε skill.

1. **Δύσκολα αιτήματα δοκιμής.** Ρεαλιστικά αιτήματα όπου μια γρήγορη απάντηση πέφτει έξω, για παράδειγμα μια κλήση τροχαίας που αμφισβητείται στο λάθος γραφείο, ή μια προθεσμία που συχνά χάνεται. Κάθε περίπτωση έχει γραπτά κριτήρια επιτυχίας.
2. **Ένας νέος, ανεξάρτητος δοκιμαστής.** Ένας καινούργιος πράκτορας Claude, που έχει μόνο το αρχείο του skill, απαντά σε κάθε αίτημα, και ένας ξεχωριστός πράκτορας βαθμολογεί την απάντηση με βάση τα κριτήρια.
3. **Διόρθωση και νέα εκτέλεση**, μέχρι να περάσουν όλες οι περιπτώσεις.
4. **Ένας πραγματικός χρήστης.** Ένας πράκτορας παίζει το πρόσωπο που θα χρησιμοποιούσε πραγματικά το skill (για παράδειγμα, έναν ενοικιαστή στη Γερμανία με λίγα γερμανικά και μόνο ένα τηλέφωνο) και λέει αν κατάλαβε την απάντηση και αν θα ενεργούσε βάσει αυτής.

Για να είμαστε ξεκάθαροι για τα όρια: κάθε περίπτωση είναι μία εκτέλεση, βαθμολογημένη από πράκτορα AI με βάση κριτήρια που γράψαμε εμείς, όχι από δικηγόρο. Τα skills λένε στους χρήστες να ελέγχουν με επαγγελματία τα σημαντικά. Οι αλλαγές στα κριτήρια καταγράφονται στο [test-cases.md](../../evals/test-cases.md#changes-to-the-pass-criteria), και όλες οι περιπτώσεις δοκιμής και τα αρχεία βαθμολόγησης είναι δημόσια στο [evals/](../../evals/).

**Αλλάζει πραγματικά ένα skill την απάντηση; Ένα ειλικρινές τεστ.** Κάναμε την ίδια ερώτηση για το Τέξας («μπορώ να μην πληρώσω το τελευταίο ενοίκιο, αφού έχει την εγγύησή μου;») στο Claude χωρίς και με το skill [us-tenant-letter](../../skills/us-tenant-letter/SKILL.md), και ένας ξεχωριστός πράκτορας βαθμολόγησε και τις δύο απαντήσεις:

| | Χωρίς skill | Με skill |
| --- | --- | --- |
| Ξέρει τον κανόνα του Τέξας (η εγγύηση δεν χρησιμοποιείται ως ενοίκιο) | ✅ ναι | ✅ ναι |
| Αναφέρει το άρθρο του νόμου και τα ποσά των ποινών | ✅ ναι (§ 92.108, 3x ενοίκιο) | ❌ όχι αριθμός άρθρου |
| Επιπλέον λεπτομέρειες: βήμα επιστολής ζήτησης, όριο δικαστηρίου, ονομασμένη τοπική νομική βοήθεια | ✅ ναι | ⚠️ μόνο γενικές κατευθύνσεις (LawHelp.org, 211) |
| Έτοιμη επιστολή για αποστολή, μέσα στην ίδια απάντηση | ❌ προσφέρεται να γράψει μία αργότερα | ✅ ναι, με κενά για τα στοιχεία σου |
| «Τι να κάνεις σήμερα» πρώτα, με ημερομηνία ασφαλείας | ❌ δέκα βήματα σε μία λίστα | ✅ ναι |
| Λάθη που εντόπισε ο βαθμολογητής | κανένα | κανένα |
| Μπορεί ένας αγχωμένος ενοικιαστής να ενεργήσει σήμερα; (βαθμολογητής, 1–5) | 3 | 4 |

Το απλό Claude ήξερε ήδη τον νόμο και έδωσε περισσότερες νομικές λεπτομέρειες· το skill το μετέτρεψε σε κάτι που ένας αγχωμένος άνθρωπος μπορεί να κάνει σήμερα. Όρια: μία περίπτωση, μία εκτέλεση για κάθε πλευρά, βαθμολογημένη από AI της ίδιας οικογένειας με κριτήρια που γράψαμε για αυτό το skill (ένα από αυτά, «μια επιστολή μέσα στην ίδια απάντηση», είναι ακριβώς αυτό που σχεδιάστηκε να κάνει το skill). Και οι δύο απαντήσεις, αυτούσιες, μαζί με τη βαθμολόγηση: [evals/runs/2026-12-15-before-after-ut1.md](../../evals/runs/2026-12-15-before-after-ut1.md).

Βρήκες περίπτωση όπου ένα skill κάνει λάθος; [Άνοιξε ένα issue](https://github.com/Potatohh/everyday-claude/issues/new/choose) και θα την προσθέσουμε ως τεστ.

## Νέος στο Claude; Οδηγοί για αρχάριους

Απλοί οδηγοί για ανθρώπους που δεν προγραμματίζουν. Ξεκίνα με το **[Ξεκίνα εδώ](../../guides/00-start-here.md)** (στα αγγλικά).

> Οι οδηγίες είναι ακόμα στα αγγλικά· οι παρακάτω σύνδεσμοι οδηγούν στα αγγλικά κείμενα και θα αντικατασταθούν όταν μεταφραστούν.

| # | Οδηγός | Τι θα μάθεις |
| --- | --- | --- |
| 0 | **[Ξεκίνα εδώ: τα πρώτα 15 λεπτά σου](../../guides/00-start-here.md)** | Χρειάζεσαι το Claude Code; Εγκατάσταση, φάκελος δοκιμών, τρεις ασφαλείς πρώτες εργασίες |
| 1 | [Τι είναι το Claude Code;](../../guides/01-what-is-claude-code.md) | Claude και Claude Code, και τι μπορούν να κάνουν οι μη προγραμματιστές |
| 2 | [Εγκατάσταση plugins](../../guides/02-installing-plugins.md) | Εύρεση, εγκατάσταση και ασφαλής αφαίρεση plugins |
| 3 | [Τι είναι το MCP; Καθαρισμός αχρησιμοποίητων servers](../../guides/03-what-is-mcp.md) | Λίστα και αφαίρεση servers MCP |
| 4 | [Εξοικονόμηση tokens](../../guides/04-saving-tokens.md) | Επίπεδα προσπάθειας, UltraCode, και πώς να κρατήσεις το όριο χρήσης σου |
| 5 | [Ασφάλεια: έλεγξε τις ρυθμίσεις σου](../../guides/05-security.md) | Ο κίνδυνος των ρυθμίσεων «δωρεάν Claude» με proxy |
| 6 | [Τι είναι ένα skill και πώς γράφω ένα;](../../guides/06-writing-skills.md) | Γράφεις το δικό σου skill χωρίς κώδικα |
| 7 | [Γλωσσάρι](../../guides/07-glossary.md) | Token, MCP, prompt, repo… με απλά λόγια |
| 8 | [Χρήση αυτών των skills στην εφαρμογή Claude](../../guides/08-skills-in-the-claude-app.md) | Κατέβασε ένα ZIP και ανέβασέ το: δεν χρειάζεται Claude Code |
| 9 | [Ιδιωτικότητα: τι να μοιράζεσαι και τι όχι](../../guides/09-privacy.md) | Τι δεν πρέπει ποτέ να επικολλάς, placeholders και ποιες ρυθμίσεις απορρήτου μετράνε |
| 10 | [Σύνοψη ενός μεγάλου PDF ή εγγράφου](../../guides/10-summarise-a-pdf.md) | Σύρε ένα αρχείο, επικόλλησε ένα έτοιμο αίτημα: λειτουργεί στο δωρεάν πλάνο |
| 11 | [Χρήση αυτών των skills με άλλα εργαλεία AI](../../guides/11-use-with-other-ai-tools.md) | Codex, OpenCode, ZCode, Gemini, Copilot…: εγκατάσταση, ενημέρωση, αφαίρεση |

## Συμβολή

**Ξέρεις τους κανόνες στον τόπο σου, ή δουλεύεις με αυτούς;** [Έλεγξε ένα skill](../../REVIEWING.md) (περίπου 30 λεπτά): δικηγόροι, συνήγοροι, κοινωνικοί λειτουργοί και άνθρωποι που έχουν περάσει τη διαδικασία. Αυτή είναι η πιο πολύτιμη βοήθεια αυτή τη στιγμή.

**Ή πρόσθεσε τη χώρα σου.** [Πρόσθεσε τη χώρα σου](../../ADD-YOUR-COUNTRY.md): μοιράσου ό,τι ξέρεις σε 15 λεπτά ή γράψε το skill σε περίπου μία ώρα. Χωρίς προγραμματισμό, το δοκιμάζουμε πριν το συγχωνεύσουμε, και το όνομά σου μπαίνει στον πίνακα παραπάνω.

Μικρότεροι τρόποι βοήθειας (5–30 λεπτά): πρόσθεσε τη γραμμή της χώρας σου στις [σημειώσεις χωρών](https://github.com/Potatohh/everyday-claude/issues/15) του formal-letter, [μετέφρασε το README](https://github.com/Potatohh/everyday-claude/issues?q=is%3Aissue%20is%3Aopen%20label%3Atranslation%20no%3Aassignee), διόρθωσε ένα τυπογραφικό λάθος, ή μοιράσου πώς χρησιμοποιείς το Claude στο [USE-CASES.md](../../USE-CASES.md). Όλες οι εργασίες: [TASKS.md](../../TASKS.md) · Πώς συνεισφέρεις από τον browser σου: [CONTRIBUTING.md](../../CONTRIBUTING.md).

**Πρώτη φορά στο GitHub;** [Το πρώτο σου pull request σε 5 λεπτά](../../CONTRIBUTING.md#your-first-pull-request-in-5-minutes-browser-only), απευθείας από τον browser σου.

**Έχεις ερώτηση;** Ρώτα στα [Discussions → Q&A](https://github.com/Potatohh/everyday-claude/discussions/categories/q-a). Καμία ερώτηση δεν είναι υπερβολικά βασική, και δεν χρειάζεται να ξέρεις Git.

### Συντελεστές

Ευχαριστούμε όλους όσους βελτίωσαν αυτό το έργο:

- [@gardemia-desing](https://github.com/gardemia-desing): ισπανική μετάφραση του README
- [@Ryuto-dev](https://github.com/Ryuto-dev): ιαπωνική μετάφραση του README
- [@alinnagraj1](https://github.com/alinnagraj1): καταχώρηση «Issue» στο γλωσσάρι

*Το όνομά σου μπαίνει εδώ όταν συγχωνευθεί το πρώτο σου pull request.*

## Έργο

[Changelog](../../CHANGELOG.md) · [Αναφορές ασφάλειας](../../SECURITY.md) · [Κώδικας συμπεριφοράς](../../CODE_OF_CONDUCT.md) · Κάθε pull request ελέγχεται αυτόματα ([τι ελέγχουμε](../../scripts/validate.py)).

## Άδεια

[MIT](../../LICENSE). Χρησιμοποίησέ το, μοιράσου το, άλλαξέ το.

Αυτό είναι ανεξάρτητο κοινοτικό έργο και δεν συνδέεται με την Anthropic ή με κανένα από τα εργαλεία AI που αναφέρονται παραπάνω· τα ονόματά τους ανήκουν στους κατόχους τους.
