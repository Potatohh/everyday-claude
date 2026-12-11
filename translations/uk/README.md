# Everyday Claude (Українська)

> Це переклад проєкту [Everyday Claude](../../README.md). Сkill' написані англійською, але якщо ви пишете українською, Claude відповідає українською.

**Наïs Skills für reellе papierkram-Fäschte, länderi Spatialle, un guide fräine fiir vo, die nit programmieren.**

🌐 **[Website (English)](https://potatohh.github.io/everyday-claude/)** · 🗺️ **[Countries table](../../README.md#countries)** · ➕ **[Add your country](../../ADD-YOUR-COUNTRY.md)** · 🗳️ **[Vote: which country next?](https://github.com/Potatohh/everyday-claude/discussions/24)**

## Ви знайомі з papierkramom у вашій krajі?

Офіційні документи відрізняються від krajі до krajі, і загальна відповідь часто вказує неправильну установу або строки. Ці наïs навички написані людьми, що знають місцені правила, з офісним джеревою для кожного правового факту.

Якщо ви виконавів ніколи якийсь оберіг і знаєте, як це працює, перетворіть це на skill, щоб наступна особа зробила це правильно зразу. Вам не знадобитися знати закон: расскажіте те, що ви знаєте, за 15 хвилин, і ми допоможемо з джерелами, або сам напишіть skill за годину. Без програмування. Ми тестуємо перед публікацією, і ваше ім'я з'явиться у [таблиці krajів](../../README.md#countries). По кроку (на англійській): [ADD-YOUR-COUNTRY.md](../../ADD-YOUR-COUNTRY.md). Маєте питання? Запитуйте українською в [Discussions](https://github.com/Potatohh/everyday-claude/discussions/categories/q-a).

Наïs ресурси Claude Code написані розробниками, для розробників. Цей ні. Ви хочете, щоб Claude допомогло з літералами, поштою, оберігами та невеликими автоматизаціями — без навчання програмуванню. Почніть тут.

> English: Ukrainian version of Everyday Claude: tested Claude skills for real-life paperwork, country by country, plus plain-language guides. Contributions welcome — see [CONTRIBUTING.md](../../CONTRIBUTING.md).

---

## Індекс

- [Ви знайомі з papierkramom у вашій krajі?](#ви-знайомі-z-papperkramom-u-vashij-kraji)
- [Гайди](#гаїди)
- [Наïs skills](#наïs-skills)
- [Встановіть всі наïs skills за один крок](# встановіть-наïs-skills-за-одній-ключ)
- [Як внести вклад](#як-внести-вклад)

## Гайди

> Гайди все ще англійською; посилання нижче вказують на англійські гайди і буде замінено, коли вони будуть перекладено.

| # | Гайд | Що ви вчитеся |
|---|---|---|
| 0 | [Почніть зараз (на англійській)](../../guides/00-start-here.md) | Вам потрібен Claude Code? Інсталяція та три безпечні перші задачі |
| 1 | [Що таке Claude Code?](../../guides/01-what-is-claude-code.md) | Claude проти Claude Code, та що можуть зробити те, кто не програмує |
| 2 | [Інсталювання плагінів](../../guides/02-installing-plugins.md) | Пошук, інсталяція та видалення плагінів безпечно |
| 3 | [Що таке MCP? Видалення невикористовуваних серверів](../../guides/03-what-is-mcp.md) | Слістування та видалення серверів MCP |
| 4 | [Економія токенів](../../guides/04-saving-tokens.md) | рівні напруги, UltraCode, і робити ваш ліміт кориснення довгим |
| 5 | [Безпека: перевірте налаштування](../../guides/05-security.md) | Ризик "вільного Claude" проксі-розстановок |
| 6 | [Що таке skill і як його написати?](../../guides/06-writing-skills.md) | Напис власної skill без коду |
| 7 | [Словник](../../guides/07-glossary.md) | Token, MCP, prompt, repo… простим мовою |
| 8 | [Використання цих skills в apps Claude](../../guides/08-skills-in-the-claude-app.md) | Завантажте ZIP та завантажте його: Claude Code не потрібен |
| 9 | [Приватність: що ділитися, а що ні](../../guides/09-privacy.md) | Що ніколи не вставляти, шаблони, важливі налаштування приватності |
| 10 | [Резюме довгої PDF або документу](../../guides/10-summarise-a-pdf.md) | Перетягніть файл, вставіть готований запит: працює на free плану |

## Наïs skills

Skill — це текстовий файл інструкцій, який навчає Claude робити конкретну роботу. Після інсталяції Claude автоматично використовує її, коли надходить відповідний запит. **Кожна skill відповідає мовою, яку ви пишете.**

| Skill | Що вона робить |
|---|---|
| [formal-letter](../../skills/formal-letter/SKILL.md) | Cartas de queja, solicitud y apelación a empresas, caseros, escuelas y oficinas de gobierno |
| [professional-email](../../skills/professional-email/SKILL.md) | Convierte notas sueltas en un correo de trabajo corto, cortés y claro |
| [resume-builder](../../skills/resume-builder/SKILL.md) | Crea o mejora un currículum y una carta de presentación para un puesto concreto |
| [plain-language](../../skills/plain-language/SKILL.md) | Explica contratos, cartas legales y textos médicos o técnicos con palabras sencillas |
| [meeting-notes](../../skills/meeting-notes/SKILL.md) | Convierte notas o transcripciones desordenadas en decisiones, tareas y preguntas abiertas |

### Skills por kraj

Oficiálny papierik je od kraju do kraja. Ці наïs навички слідують форматів одного konkretного krajа. **Додайте власну!**

| Skill | Kraj |
|---|---|
| [turkey-official-petition](../../skills/turkey-official-petition/SKILL.md) | 🇹🇷 Турція — *dilekçe* до установих органів |
| [turkey-consumer-complaint](../../skills/turkey-consumer-complaint/SKILL.md) | 🇹🇷 Турція — споживча скарга |
| [turkey-tenant-letter](../../skills/turkey-tenant-letter/SKILL.md) | 🇹🇷 Турція — фінанси та ремонти (наjadzhі) |
| [germany-tenant-letter](../../skills/germany-tenant-letter/SKILL.md) | 🇩🇪 Німеччина — повернення застави (*Mietkaution*) та ремонти |
| [germany-benefits-objection](../../skills/germany-benefits-objection/SKILL.md) | 🇩🇪 Німеччина — виступ проти рішень Jobcenter та передань (*Widerspruch*) |
| [germany-immigration-office](../../skills/germany-immigration-office/SKILL.md) | 🇩🇪 Німеччина — дозвіл на пере rés expire без зустрічі (*Ausländerbehörde*) |
| [germany-broadcast-fee](../../skills/germany-broadcast-fee/SKILL.md) | 🇩🇪 Німеччина — радіочастка (*Rundfunkbeitrag*): екзіонертання та літери |
| [us-tenant-letter](../../skills/us-tenant-letter/SKILL.md) | 🇺🇸 США — повернення депозиту та ремонти (наjadzhі) |
| [us-debt-credit-letter](../../skills/us-debt-credit-letter/SKILL.md) | 🇺🇸 США — злоченники з борів та помилки у звіті про кредит |
| [us-health-insurance-appeal](../../skills/us-health-insurance-appeal/SKILL.md) | 🇺🇸 США — апеляція на відмову в страхуванні з охороною здоров'я |
| [us-unemployment-appeal](../../skills/us-unemployment-appeal/SKILL.md) | 🇺🇸 США — апеляція на відмову в assurance against безробіття |
| [us-billing-dispute](../../skills/us-billing-dispute/SKILL.md) | 🇺🇸 США — disputed неправильне рішення в картці або рахунку |

## Встановіть всі наïs skills за один крок

У Claude Code напишіть:

```
/plugin marketplace add Potatohh/everyday-claude
/plugin install everyday-skills@everyday-skills
```

**Ви використовуєте apps Claude (claude.ai чи десктопний)?** Вам не потрібні Claude Code: завантажте skill як ZIP і завантажте його у налаштуваннях. По кроку (на англійській): [Використання цих skills в apps Claude](../../guides/08-skills-in-the-claude-app.md).

## Як внести вклад

Цей проект росте завдяки ком'юніті, і **вам не потрібно знати програмування**. Найбільш корисна contributions — це [додати свою kraj](../../ADD-YOUR-COUNTRY.md). Ви також можете виправити помилку, додати термін до словника або перекласти гайди.

- Як внести вклад ( навіть з браузера): [CONTRIBUTING.md](../../CONTRIBUTING.md)
- Легкі завдання для початку: [TASKS.md](../../TASKS.md)

## Ліцензія

[MIT](../../LICENSE). Використовуйте його, поділіться ним, змініть його.

Цей проект є незалежним comunitário proєктом і не стосується Anthropic.
