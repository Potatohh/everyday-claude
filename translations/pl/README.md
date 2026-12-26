# Everyday Claude po polsku

> To jest polskie tłumaczenie projektu [Everyday Claude](../../README.md). Skille są napisane po angielsku, ale jeśli napiszesz po polsku, Claude odpowie po polsku.

**Przetestowane skille dla Claude do codziennych spraw urzędowych, kraj po kraju, oraz proste poradniki dla osób nieprogramujących.**

🇺🇸 **Mieszkasz w USA?** [Formularz listu po angielsku](https://potatohh.github.io/everyday-claude/us/letters/) do firmy windykacyjnej, w sprawie błędu w raporcie kredytowym lub błędnego obciążenia karty kredytowej. Bez instalowania.

🌐 [Strona internetowa (po angielsku)](https://potatohh.github.io/everyday-claude/) · 🗺️ [Tabela krajów](../../README.md#countries) · ➕ [Dodaj swój kraj](../../ADD-YOUR-COUNTRY.md) · 🗳️ [Zagłosuj: który kraj następny?](https://github.com/Potatohh/everyday-claude/discussions/24)

> **Informacja, a nie porada prawna.** Skille pomagają zrozumieć kolejne kroki i napisać pismo; nie zastępują prawnika ani bezpłatnego punktu porad prawnych. Przepisy i kwoty się zmieniają: każdy skill zawiera linki do oficjalnych źródeł, dlatego zawsze sprawdź termin obowiązujący w Twojej sprawie. Żaden skill krajowy nie został jeszcze zweryfikowany przez lokalnego eksperta. Pracujesz z takimi przepisami lub masz to doświadczenie za sobą? [Zweryfikuj skill](../../REVIEWING.md) — umieścimy Twoje imię i nazwisko lub nick w podziękowaniach.

## Znasz realia spraw urzędowych w swoim kraju?

Polska (reklamacja, odwołanie od decyzji, pismo do urzędu lub wynajmującego), Niemcy (*Kündigung*), Hiszpania (*hoja de reclamaciones*), Brazylia (Procon)… Jeśli znasz przebieg takiej sprawy z praktyki, zamień go w skill, aby kolejna osoba zrobiła wszystko poprawnie za pierwszym razem. Nie musisz być prawnikiem: opowiedz, jak to wygląda, w 15 minut, a pomożemy ze źródłami — albo napisz cały skill samodzielnie w około godzinę. Bez kodowania. Przetestujemy go przed publikacją, a Twój nick trafi do [tabeli krajów](../../README.md#countries). Instrukcja krok po kroku (po angielsku): [ADD-YOUR-COUNTRY.md](../../ADD-YOUR-COUNTRY.md). Masz pytania? Napisz w [Discussions](https://github.com/Potatohh/everyday-claude/discussions/categories/q-a).

Większość zasobów dla Claude Code piszą programiści dla programistów. Ten projekt jest inny. Jeśli chcesz, by Claude pomagał Ci w pisaniu pism, e-maili, reklamacji, wniosków i prostych automatyzacji — bez nauki programowania — zacznij tutaj.

> English: Polish version of Everyday Claude: tested Claude skills for real-life paperwork, country by country, plus plain-language guides. Contributions welcome — see [CONTRIBUTING.md](../../CONTRIBUTING.md).

---

## Spis treści

- [Znasz realia spraw urzędowych w swoim kraju?](#znasz-realia-spraw-urzędowych-w-swoim-kraju)
- [Poradniki](#poradniki)
- [Gotowe skille](#gotowe-skille)
- [Zainstaluj wszystkie skille jednym krokiem](#zainstaluj-wszystkie-skille-jednym-krokiem)
- [Używaj w innych narzędziach AI](#używaj-w-innych-narzędziach-ai)
- [Jak pomóc](#jak-pomóc)

## Poradniki

> Poradniki są jeszcze po angielsku; poniższe linki prowadzą do wersji angielskich i zostaną zaktualizowane po ich przetłumaczeniu.

| # | Poradnik | Czego się nauczysz |
|---|---|---|
| 0 | [Zacznij tutaj (po angielsku)](../../guides/00-start-here.md) | Czy potrzebujesz Claude Code? Instalacja, folder ćwiczebny i trzy bezpieczne zadania na start |
| 1 | [Czym jest Claude Code?](../../guides/01-what-is-claude-code.md) | Claude a Claude Code i co osoby nieprogramujące mogą z nim zrobić |
| 2 | [Instalowanie wtyczek (plugins)](../../guides/02-installing-plugins.md) | Bezpieczne wyszukiwanie, instalowanie i usuwanie wtyczek |
| 3 | [Czym jest MCP? Sprzątanie nieużywanych serwerów](../../guides/03-what-is-mcp.md) | Wyświetlanie listy i usuwanie serwerów MCP |
| 4 | [Oszczędzanie tokenów](../../guides/04-saving-tokens.md) | Poziomy wysiłku, UltraCode i jak dłużej korzystać z limitu użycia |
| 5 | [Bezpieczeństwo: sprawdź ustawienia](../../guides/05-security.md) | Ryzyko związane z konfiguracjami proxy typu „darmowy Claude” |
| 6 | [Czym jest skill i jak napisać własny?](../../guides/06-writing-skills.md) | Tworzenie własnego skilla bez programowania |
| 7 | [Słowniczek](../../guides/07-glossary.md) | Token, MCP, prompt, repo… prostym językiem |
| 8 | [Używanie tych skilli w aplikacji Claude](../../guides/08-skills-in-the-claude-app.md) | Pobierz ZIP i prześlij go: Claude Code nie jest wymagany |
| 9 | [Prywatność: co udostępniać, a czego nie](../../guides/09-privacy.md) | Czego nigdy nie wklejać oraz jakie ustawienia prywatności mają znaczenie |
| 10 | [Podsumowywanie długiego pliku PDF lub dokumentu](../../guides/10-summarise-a-pdf.md) | Przeciągnij plik, wklej gotowe polecenie: działa w planie darmowym |
| 11 | [Używanie tych skilli w innych narzędziach AI](../../guides/11-use-with-other-ai-tools.md) | Codex, OpenCode, ZCode, Gemini, Copilot…: instalacja, aktualizacja i usuwanie (po angielsku) |
| 12 | [10 zasad zadawania Claude dobrych pytań](../../guides/12-asking-good-questions.md) | Dziesięć sposobów, by zamienić niejasną prośbę w użyteczną (po angielsku) |

## Gotowe skille

Skill to zwykły plik tekstowy z instrukcjami, który uczy Claude, jak wykonać konkretne zadanie. Po zainstalowaniu Claude sam go wybiera, gdy Twoje zapytanie pasuje. **Każdy skill odpowiada w języku, w którym napiszesz.**

| Skill | Co robi |
|---|---|
| [formal-letter](../../skills/formal-letter/SKILL.md) | Reklamacje, wnioski o zwrot pieniędzy, naprawy i odwołania do firm, wynajmujących, szkół i urzędów, plus co zrobić w razie braku odpowiedzi |
| [professional-email](../../skills/professional-email/SKILL.md) | Zamienia luźne notatki w krótki, uprzejmy i jasny e-mail służbowy |
| [resume-builder](../../skills/resume-builder/SKILL.md) | Tworzy lub poprawia CV i list motywacyjny pod konkretne ogłoszenie, zgodnie z lokalnymi zwyczajami |
| [plain-language](../../skills/plain-language/SKILL.md) | Wyjaśnia umowy, pisma urzędowe i wyniki badań prostym językiem oraz wskazuje terminy i ryzyka |
| [meeting-notes](../../skills/meeting-notes/SKILL.md) | Zamienia chaotyczne notatki lub transkrypcję w decyzje, zadania i wiadomość podsumowującą |

### Skille krajowe

Sprawy urzędowe wyglądają inaczej w każdym kraju. Poniższe skille stosują zasady i format obowiązujący w konkretnym państwie. **Dodaj swój kraj!**

| Skill | Kraj |
|---|---|
| [turkey-official-petition](../../skills/turkey-official-petition/SKILL.md) | 🇹🇷 Turcja — *dilekçe* do instytucji publicznych |
| [turkey-consumer-complaint](../../skills/turkey-consumer-complaint/SKILL.md) | 🇹🇷 Turcja — reklamacje konsumenckie |
| [turkey-tenant-letter](../../skills/turkey-tenant-letter/SKILL.md) | 🇹🇷 Turcja — zwrot kaucji i naprawy (najemcy) |
| [germany-tenant-letter](../../skills/germany-tenant-letter/SKILL.md) | 🇩🇪 Niemcy — zwrot kaucji (*Mietkaution*) i zgłaszanie usterek (*Mängelanzeige*) |
| [germany-benefits-objection](../../skills/germany-benefits-objection/SKILL.md) | 🇩🇪 Niemcy — odwołanie od decyzji Jobcenter, świadczeń i Kindergeld (*Widerspruch* / *Einspruch*) |
| [germany-immigration-office](../../skills/germany-immigration-office/SKILL.md) | 🇩🇪 Niemcy — kończące się zezwolenie na pobyt i brak terminu w *Ausländerbehörde* |
| [germany-broadcast-fee](../../skills/germany-broadcast-fee/SKILL.md) | 🇩🇪 Niemcy — abonament radiowo-telewizyjny (*Rundfunkbeitrag* / „GEZ”): zwolnienie i odwołania |
| [us-tenant-letter](../../skills/us-tenant-letter/SKILL.md) | 🇺🇸 USA — zwrot kaucji i naprawy (najemcy) |
| [us-debt-credit-letter](../../skills/us-debt-credit-letter/SKILL.md) | 🇺🇸 USA — pisma do firm windykacyjnych i błędy w raportach kredytowych |
| [us-health-insurance-appeal](../../skills/us-health-insurance-appeal/SKILL.md) | 🇺🇸 USA — odwołanie od odmowy ubezpieczyciela zdrowotnego |
| [us-unemployment-appeal](../../skills/us-unemployment-appeal/SKILL.md) | 🇺🇸 USA — odwołanie od odmowy zasiłku dla bezrobotnych (UI) |
| [us-billing-dispute](../../skills/us-billing-dispute/SKILL.md) | 🇺🇸 USA — kwestionowanie błędnego obciążenia karty lub konta bankowego |

## Zainstaluj wszystkie skille jednym krokiem

W Claude Code wpisz:

```
/plugin marketplace add Potatohh/everyday-claude
/plugin install everyday-skills@everyday-skills
```

Korzystasz tylko z aplikacji Claude (claude.ai lub aplikacja desktopowa)? Nie potrzebujesz Claude Code: pobierz plik ZIP wybranego skilla (nie rozpakowuj go) i prześlij w **Plugins → Add → Upload plugin** (nazwy w angielskiej aplikacji webowej z grudnia 2026; menu może się różnić). Instrukcja krok po kroku (po angielsku): [Używanie tych skilli w aplikacji Claude](../../guides/08-skills-in-the-claude-app.md).

## Używaj w innych narzędziach AI

Skille to zwykłe pliki tekstowe w otwartym formacie [Agent Skills](https://agentskills.io), więc mogą z nich korzystać także inne narzędzia poza Claude: OpenAI Codex, OpenCode, ZCode, Antigravity CLI, Gemini CLI, Qwen Code, GitHub Copilot, Cursor / Grok Build i inne. W większości przypadków wystarczy skopiować foldery ze skillami do wspólnego katalogu `~/.agents/skills` w swoim katalogu domowym.

- **Przetestowane przez nas (16–17 grudnia 2026, wersje CLI):** dla każdego narzędzia uruchomiliśmy po jednym zapytaniu na każdy z 17 skilli. Antigravity, Amp, Copilot, Kiro i Codex same wybrały właściwy skill w 17 na 17 przypadków; Grok Build w 13 na 13 uruchomionych przed wyczerpaniem darmowego limitu; OpenCode i Goose w 15 na 17, a Cline w 9 na 17 (pozostałe zadziałały po wskazaniu nazwy skilla). Żadna oceniona odpowiedź nie zignorowała w pełni załadowanego skilla; większość pominęła jednak część zasad, a kilka pomyliło zasadę lub dzień tygodnia. Każde zapytanie uruchomiono raz i ocenił je asystent AI opiekuna projektu — nie niezależny recenzent ani prawnik. W niektórych odpowiedziach pominięto zastrzeżenia bezpieczeństwa (np. „to nie jest porada prawna”). Qwen Code również wybierał właściwe skille, ale 7 odpowiedzi przerwał błąd API i nie udało się wykonać testu niezwiązanego zapytania, więc nie jest jeszcze oznaczony jako zweryfikowany. [Pełny log testów](../../evals/runs/2026-12-16-other-tools-compat.md#third-round-all-17-skills-16-and-17-december-2026) (po angielsku).
- **Codex:** sam wybrał właściwy skill w 17 na 17 zapytań i żadnego przy zapytaniu niezwiązanym. Test wykonano na przedpremierowej wersji Codex CLI na Windows ([log](../../evals/runs/2026-12-16-other-tools-compat.md#codex-cli-17-skill-run-17-december-2026), po angielsku).
- **Pozostałe narzędzia:** ich oficjalna dokumentacja wskazuje obsługę tego formatu, ale **działanie nie zostało jeszcze potwierdzone testem**.

Instrukcja instalacji, aktualizacji i usuwania krok po kroku (Windows, Mac, Linux; jeden skill lub wszystkie): [poradnik](../../guides/11-use-with-other-ai-tools.md) (po angielsku). Status każdego narzędzia i linki do dokumentacji: [tabela zgodności](../../COMPATIBILITY.md) (po angielsku). Używasz któregoś z nich? Przetestuj skill i [zgłoś wynik](https://github.com/Potatohh/everyday-claude/issues/new?template=compatibility-report.yml): bez programowania.

## Jak pomóc

Projekt rozwija się dzięki społeczności i **nie wymaga umiejętności programowania**. Najbardziej przydatna pomoc to [zweryfikowanie skilla](../../REVIEWING.md) przez osobę znającą lokalne przepisy albo [dodanie swojego kraju](../../ADD-YOUR-COUNTRY.md). Możesz też poprawić literówkę, dopisać hasło do słowniczka albo przetłumaczyć poradniki.

- Jak pomóc (nawet prosto z przeglądarki): [CONTRIBUTING.md](../../CONTRIBUTING.md)
- Proste zadania na start: [TASKS.md](../../TASKS.md)

## Licencja

[MIT](../../LICENSE). Używaj, udostępniaj i zmieniaj.

To niezależny projekt społecznościowy; nie jest powiązany z firmą Anthropic ani z żadnym z wymienionych wyżej narzędzi AI.
