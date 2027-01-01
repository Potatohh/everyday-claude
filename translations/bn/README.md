# Everyday Claude (বাংলা)

> এটি [Everyday Claude](../../README.md)-এর বাংলা অনুবাদ। স্কিলগুলো ইংরেজিতে লেখা, কিন্তু আপনি বাংলায় লিখলে Claude বাংলাতেই উত্তর দেবে। গাইডগুলো এখনো ইংরেজিতে আছে, তাই নিচের গাইডের লিংকগুলো আপাতত ইংরেজি গাইডেই যাবে।

**বাস্তব জীবনের কাগজপত্রের কাজের জন্য পরীক্ষা করা Claude স্কিল, দেশ অনুযায়ী।**

[![Validate](https://github.com/Potatohh/everyday-claude/actions/workflows/validate.yml/badge.svg)](https://github.com/Potatohh/everyday-claude/actions/workflows/validate.yml) [![Latest release](https://img.shields.io/github/v/release/Potatohh/everyday-claude)](https://github.com/Potatohh/everyday-claude/releases/latest) [![License: MIT](https://img.shields.io/badge/license-MIT-blue)](../../LICENSE)

অভিযোগের চিঠি, সরকারি দরখাস্ত, চুক্তি বাতিল, তথ্য চাওয়ার আবেদন। প্রতিটি স্কিল Claude-কে শেখায় **নির্দিষ্ট একটি দেশে** একটি কাগজপত্রের কাজ কীভাবে হয়: সঠিক ফরম্যাট, সঠিক অফিস, আর যেসব সময়সীমা গুরুত্বপূর্ণ। ডাউনলোড করে Claude-এ যোগ করুন, তারপর নিজের ভাষায় জিজ্ঞেস করুন। কোডিং লাগবে না।

> **এটি তথ্য, আইনি পরামর্শ নয়।** স্কিলগুলো ধাপগুলো বুঝতে আর চিঠিটা লিখতে সাহায্য করে; এগুলো কোনো আইনজীবী বা বিনামূল্যের পরামর্শ সেবার বিকল্প নয়। আইন আর টাকার অঙ্ক বদলায়: প্রতিটি স্কিলে তার সরকারি সূত্রের লিংক দেওয়া আছে, তাই আপনার ক্ষেত্রে কোন সময়সীমা প্রযোজ্য তা যাচাই করে নিন। দেশভিত্তিক স্কিলগুলোর কোনোটিই এখনো স্থানীয় কোনো বিশেষজ্ঞ দিয়ে রিভিউ করানো হয়নি: [আপনি কি সাহায্য করতে পারবেন?](../../REVIEWING.md)

🇺🇸 **আপনি কি যুক্তরাষ্ট্রে থাকেন?** ঋণ আদায়কারীর দাবিতে আপত্তি জানাতে, বা ক্রেডিট রিপোর্ট বা ক্রেডিট কার্ডের ভুল ঠিক করাতে [ইংরেজি চিঠির ফর্ম](https://potatohh.github.io/everyday-claude/us/letters/)। কিছু ইনস্টল করতে হয় না।

🌐 **[ওয়েবসাইট](https://potatohh.github.io/everyday-claude/)** (ইংরেজিতে) · 🗺️ **[আপনার দেশ যোগ করুন](../../ADD-YOUR-COUNTRY.md)** · 🗳️ [ভোট দিন: পরের দেশ কোনটি?](https://github.com/Potatohh/everyday-claude/discussions/24) · 🌍 [English](../../README.md) · [Türkçe](../tr/README.md) · [Español](../es/README.md) · [日本語](../ja/README.md)

➕ **অন্য কোনো ভাষা জানেন?** [এই README অনুবাদ করুন](https://github.com/Potatohh/everyday-claude/issues?q=is%3Aissue%20is%3Aopen%20label%3Atranslation%20no%3Aassignee): ব্রাউজারেই প্রায় ৩০ মিনিট, কোডিং লাগবে না, আর আপনার নাম যাবে [অবদানকারী](#অবদানকারী) তালিকায়।

<p align="center"><img src="../../docs/img/demo.svg" width="760" alt="একজন ব্যবহারকারী লিক হওয়া ডিশওয়াশার নিয়ে এলোমেলোভাবে একটি অনুরোধ লিখছেন; তুর্কি ভোক্তা-অভিযোগ স্কিল ব্যবহার করে Claude সঠিক অফিস, ব্যবহারকারীর অধিকার আর পরের ধাপগুলো জানিয়ে দিচ্ছে, এবং কিছু বানিয়ে না বলে নোটিসের খসড়া তৈরি করছে।"></p>

---

## দেশসমূহ

সরকারি কাগজপত্রের নিয়ম সব জায়গায় আলাদা, আর সাধারণ উত্তরে প্রায়ই অফিস বা সময়সীমা ভুল হয়ে যায়। প্রতিটি দেশের স্কিল সরকারি সূত্র থেকে তৈরি করা হয় (স্কিলের শেষে সূত্রগুলো দেওয়া থাকে) এবং প্রকাশের আগে পরীক্ষা করা হয়। শেষ কলামে দেখানো হয় কে এটি লিখেছেন এবং স্থানীয়ভাবে এই নিয়মগুলো নিয়ে কাজ করেন এমন কেউ এটি রিভিউ করেছেন কি না। **আপনি কি তেমন কেউ? [একটি স্কিল রিভিউ করুন](../../REVIEWING.md)** প্রায় ৩০ মিনিটে, আর নামসহ কৃতিত্ব পান।

| দেশ | স্কিল | এটি যা করে | লিখেছেন · স্থানীয় রিভিউ |
| --- | --- | --- | --- |
| 🇹🇷 তুরস্ক (Türkiye) | [turkey-official-petition](../../skills/turkey-official-petition/SKILL.md) · [⬇ ZIP](https://github.com/Potatohh/everyday-claude/releases/latest/download/turkey-official-petition.zip) | পৌরসভা, স্কুল, SGK, কর অফিসে *Dilekçe* (দরখাস্ত): ফরম্যাট, আইনি সময়সীমা, কোথায় জমা দিতে হয় | [@Potatohh](https://github.com/Potatohh) · *এখনো রিভিউ হয়নি* ([রিভিউ করুন](../../REVIEWING.md)) |
| 🇹🇷 তুরস্ক (Türkiye) | [turkey-consumer-complaint](../../skills/turkey-consumer-complaint/SKILL.md) · [⬇ ZIP](https://github.com/Potatohh/everyday-claude/releases/latest/download/turkey-consumer-complaint.zip) | ত্রুটিপূর্ণ পণ্য বা সেবা: বিক্রেতাকে নোটিস, Tüketici Hakem Heyeti-তে আবেদন, বার্ষিক টাকার সীমা, আপত্তির সময়সীমা | [@Potatohh](https://github.com/Potatohh) · *এখনো রিভিউ হয়নি* ([রিভিউ করুন](../../REVIEWING.md)) |
| 🇹🇷 তুরস্ক (Türkiye) | [turkey-tenant-letter](../../skills/turkey-tenant-letter/SKILL.md) · [⬇ ZIP](https://github.com/Potatohh/everyday-claude/releases/latest/download/turkey-tenant-letter.zip) | জামানত ফেরত পাওয়া বা মেরামত করানো: অনুরোধ, নোটারি নোটিস, ব্যাংক অ্যাকাউন্ট ও ৩ মাসের নিয়ম, বাধ্যতামূলক মধ্যস্থতা | [@Potatohh](https://github.com/Potatohh) · *এখনো রিভিউ হয়নি* ([রিভিউ করুন](../../REVIEWING.md)) |
| 🇩🇪 জার্মানি | [germany-tenant-letter](../../skills/germany-tenant-letter/SKILL.md) · [⬇ ZIP](https://github.com/Potatohh/everyday-claude/releases/latest/download/germany-tenant-letter.zip) | *Mietkaution* (ভাড়ার জামানত) ফেরত পাওয়া বা মেরামত করানো (*Mängelanzeige*): জার্মান ভাষায় চিঠি, ৩ মাসের সর্বোচ্চ সীমা, নির্দিষ্ট কোনো সময়সীমা নেই, ভাড়া কমানোর ঝুঁকি, Mieterverein / Beratungshilfe / Mahnbescheid। | [@Potatohh](https://github.com/Potatohh) · *এখনো রিভিউ হয়নি* ([রিভিউ করুন](../../REVIEWING.md)) |
| 🇩🇪 জার্মানি | [germany-benefits-objection](../../skills/germany-benefits-objection/SKILL.md) · [⬇ ZIP](https://github.com/Potatohh/everyday-claude/releases/latest/download/germany-benefits-objection.zip) | Jobcenter, Agentur für Arbeit, Elterngeld, স্বাস্থ্যবিমা বা Kindergeld-এর সিদ্ধান্তে আপত্তি জানানো (*Widerspruch* / *Einspruch*): এক মাসের সময়সীমা, কখন আপত্তি জানালেও ভাতা কাটা বন্ধ হয় না, *Überprüfungsantrag*, বিনামূল্যের সাহায্য | [@Potatohh](https://github.com/Potatohh) · *এখনো রিভিউ হয়নি* ([রিভিউ করুন](../../REVIEWING.md)) |
| 🇩🇪 জার্মানি | [germany-immigration-office](../../skills/germany-immigration-office/SKILL.md) · [⬇ ZIP](https://github.com/Potatohh/everyday-claude/releases/latest/download/germany-immigration-office.zip) | বসবাসের অনুমতির মেয়াদ শেষ হতে চলেছে অথচ *Ausländerbehörde*-তে কোনো অ্যাপয়েন্টমেন্ট পাওয়া যাচ্ছে না: সময়মতো আবেদন করে পুরনো অনুমতি চালু রাখা, নিয়োগকর্তার জন্য *Fiktionsbescheinigung*, রিমাইন্ডার, ভ্রমণের ঝুঁকি, বিনামূল্যের সাহায্য | [@Potatohh](https://github.com/Potatohh) · *এখনো রিভিউ হয়নি* ([রিভিউ করুন](../../REVIEWING.md)) |
| 🇩🇪 জার্মানি | [germany-broadcast-fee](../../skills/germany-broadcast-fee/SKILL.md) · [⬇ ZIP](https://github.com/Potatohh/everyday-claude/releases/latest/download/germany-broadcast-fee.zip) | *Rundfunkbeitrag* ("GEZ"): ভাতা গ্রহণকারীদের জন্য সর্বোচ্চ ৩ বছর আগ পর্যন্ত ছাড়, নিবন্ধন বাতিল, *Festsetzungsbescheid*-এ আপত্তি, জোরপূর্বক আদায় শুরু হলে কী করবেন | [@Potatohh](https://github.com/Potatohh) · *এখনো রিভিউ হয়নি* ([রিভিউ করুন](../../REVIEWING.md)) |
| 🇩🇪 জার্মানি | 📭 *খোঁজা হচ্ছে* | *Kündigung* (ফোন, জিম বা ইন্টারনেট চুক্তি বাতিল) | [দায়িত্ব নিন →](https://github.com/Potatohh/everyday-claude/issues/8) |
| 🇮🇳 ভারত | 📭 *খোঁজা হচ্ছে* | RTI (তথ্য জানার অধিকার) আবেদন | [দায়িত্ব নিন →](https://github.com/Potatohh/everyday-claude/issues/9) |
| 🇬🇧 যুক্তরাজ্য | 📭 *খোঁজা হচ্ছে* | কাউন্সিলে চিঠি (মেরামত, কাউন্সিল ট্যাক্স, পার্কিং জরিমানার আপিল) | [দায়িত্ব নিন →](https://github.com/Potatohh/everyday-claude/issues/7) |
| 🇺🇸 যুক্তরাষ্ট্র | [us-tenant-letter](../../skills/us-tenant-letter/SKILL.md) · [⬇ ZIP](https://github.com/Potatohh/everyday-claude/releases/latest/download/us-tenant-letter.zip) | সিকিউরিটি ডিপোজিট ফেরত পাওয়া বা মেরামত করানো: দাবির চিঠি, মেরামতের অনুরোধ, CA, NY, TX, FL, WA, AZ, NJ, IL-এর সময়সীমা (এবং অন্য রাজ্যের নিয়ম খোঁজার উপায়), ভাড়া আটকে রাখা কেন ঝুঁকিপূর্ণ, কোড এনফোর্সমেন্ট, স্মল ক্লেইমস | [@Potatohh](https://github.com/Potatohh) · *এখনো রিভিউ হয়নি* ([রিভিউ করুন](../../REVIEWING.md)) |
| 🇺🇸 যুক্তরাষ্ট্র | [us-debt-credit-letter](../../skills/us-debt-credit-letter/SKILL.md) · [⬇ ZIP](https://github.com/Potatohh/everyday-claude/releases/latest/download/us-debt-credit-letter.zip) | ঋণ আদায়কারীর চিঠি (সময়সীমার মধ্যে যাচাই ও আপত্তি, যোগাযোগ বন্ধ করা, পুরনো ঋণ, মামলা হলে কী করবেন) এবং ক্রেডিট রিপোর্টের ভুল (Equifax, Experian, TransUnion-এর কাছে আপত্তি; পরিচয় চুরি) | [@Potatohh](https://github.com/Potatohh) · *এখনো রিভিউ হয়নি* ([রিভিউ করুন](../../REVIEWING.md)) |
| 🇺🇸 যুক্তরাষ্ট্র | [us-health-insurance-appeal](../../skills/us-health-insurance-appeal/SKILL.md) · [⬇ ZIP](https://github.com/Potatohh/everyday-claude/releases/latest/download/us-health-insurance-appeal.zip) | স্বাস্থ্যবিমার প্রত্যাখ্যানের বিরুদ্ধে আপিল (দাবি বা আগাম অনুমোদন প্রত্যাখ্যান, "চিকিৎসাগতভাবে প্রয়োজনীয় নয়"): জরুরি আপিল, ১৮০ দিনের অভ্যন্তরীণ আপিল, স্বাধীন বাইরের রিভিউ, চিকিৎসকের চিঠি, বিনামূল্যের সাহায্য; Medicare ও Medicaid-কে তাদের নিজস্ব ব্যবস্থার দিকে নির্দেশ করে | [@Potatohh](https://github.com/Potatohh) · *এখনো রিভিউ হয়নি* ([রিভিউ করুন](../../REVIEWING.md)) |
| 🇺🇸 যুক্তরাষ্ট্র | [us-unemployment-appeal](../../skills/us-unemployment-appeal/SKILL.md) · [⬇ ZIP](https://github.com/Potatohh/everyday-claude/releases/latest/download/us-unemployment-appeal.zip) | রাজ্যের বেকার ভাতা (UI) প্রত্যাখ্যান বা অতিরিক্ত পরিশোধের বিরুদ্ধে আপিল: নোটিসে দেওয়া সংক্ষিপ্ত সময়সীমা, সাপ্তাহিক দাবি জমা দেওয়া চালিয়ে যাওয়া, ফোন শুনানি ও তার প্রস্তুতি, অতিরিক্ত পরিশোধ মওকুফ | [@Potatohh](https://github.com/Potatohh) · *এখনো রিভিউ হয়নি* ([রিভিউ করুন](../../REVIEWING.md)) |
| 🇺🇸 যুক্তরাষ্ট্র | [us-billing-dispute](../../skills/us-billing-dispute/SKILL.md) · [⬇ ZIP](https://github.com/Potatohh/everyday-claude/releases/latest/download/us-billing-dispute.zip) | ভুল চার্জ নিয়ে আপত্তি: ক্রেডিট কার্ডের বিলিং ভুলের নোটিস (৬০ দিন), ডেবিট কার্ড ও ব্যাংকের ভুল, চার্জব্যাক, চুরি হওয়া কার্ড, প্রতারণা ও পেমেন্ট অ্যাপ, বিক্রেতার কাছে ফেরতের চিঠি | [@Potatohh](https://github.com/Potatohh) · *এখনো রিভিউ হয়নি* ([রিভিউ করুন](../../REVIEWING.md)) |
| 🇺🇸 যুক্তরাষ্ট্র | 📭 *খোঁজা হচ্ছে* | স্মল ক্লেইমসের দাবির চিঠি | [দায়িত্ব নিন →](https://github.com/Potatohh/everyday-claude/issues/19) |
| 🇧🇷 ব্রাজিল | 📭 *খোঁজা হচ্ছে* | কোনো কোম্পানি / Procon-এর কাছে *reclamação* (অভিযোগ) | [দায়িত্ব নিন →](https://github.com/Potatohh/everyday-claude/issues/20) |
| 🇪🇸 স্পেন | 📭 *খোঁজা হচ্ছে* | *hoja de reclamaciones*-এর ফলো-আপ | [দায়িত্ব নিন →](https://github.com/Potatohh/everyday-claude/issues/21) |
| 🇲🇽 মেক্সিকো | 📭 *খোঁজা হচ্ছে* | Profeco-র কাছে অভিযোগ | [দায়িত্ব নিন →](https://github.com/Potatohh/everyday-claude/issues/22) |
| 🇮🇩 ইন্দোনেশিয়া | 📭 *খোঁজা হচ্ছে* | ভোক্তা অভিযোগের চিঠি | [দায়িত্ব নিন →](https://github.com/Potatohh/everyday-claude/issues/23) |
| 🌍 **আপনার দেশ** | | আপনি যেখানে থাকেন সেখানে কোনো কাগজপত্রের কাজ কীভাবে হয় তা জানেন? | **[যোগ করুন →](../../ADD-YOUR-COUNTRY.md)** |

**দেশ যোগ করতে কোডিং লাগে না।** কাজটা কীভাবে হয় জানেন কিন্তু আইন জানেন না? ১৫ মিনিটে আমাদের জানান, সূত্রের ব্যাপারে আমরা সাহায্য করব। অথবা প্রায় এক ঘণ্টায় পুরো স্কিলটাই লিখে ফেলুন। যেভাবেই হোক, মার্জ করার আগে আমরা এটি পরীক্ষা করি, আর টেবিলে আপনার নাম থাকে। [কীভাবে করবেন তা এখানে](../../ADD-YOUR-COUNTRY.md)।

🗳️ **পরের দেশ কোনটি হওয়া উচিত?** [পোলে ভোট দিন](https://github.com/Potatohh/everyday-claude/discussions/24) (ফ্রি GitHub অ্যাকাউন্ট দিয়ে এক ক্লিকে), অথবা তালিকায় না থাকলে মন্তব্যে আপনার দেশের নাম লিখুন।

## সব দেশে কাজ করে এমন স্কিল

এগুলো যেকোনো জায়গায় দৈনন্দিন লেখালেখির কাজ সামলায়, আর আপনি যে ভাষায় লিখবেন সেই ভাষাতেই উত্তর দেয়।

| স্কিল | এটি যা করে | ডাউনলোড |
| --- | --- | --- |
| [formal-letter](../../skills/formal-letter/SKILL.md) | কোম্পানি, বাড়িওয়ালা, স্কুল ও অফিসে অভিযোগ, ফেরত, মেরামত ও আপিলের চিঠি, সেই সঙ্গে উত্তর না এলে কী করবেন | [⬇ ZIP](https://github.com/Potatohh/everyday-claude/releases/latest/download/formal-letter.zip) |
| [plain-language](../../skills/plain-language/SKILL.md) | চুক্তি, সরকারি চিঠি ও চিকিৎসা রিপোর্ট সহজ ভাষায় বুঝিয়ে দেয়, আর সময়সীমা ও ঝুঁকিগুলো চিহ্নিত করে | [⬇ ZIP](https://github.com/Potatohh/everyday-claude/releases/latest/download/plain-language.zip) |
| [professional-email](../../skills/professional-email/SKILL.md) | এলোমেলো নোটকে ছোট, ভদ্র ও স্পষ্ট কাজের ইমেইলে রূপ দেয় | [⬇ ZIP](https://github.com/Potatohh/everyday-claude/releases/latest/download/professional-email.zip) |
| [resume-builder](../../skills/resume-builder/SKILL.md) | নির্দিষ্ট একটি চাকরির জন্য দেশের রীতি অনুযায়ী সিভি ও কভার লেটার তৈরি করে বা উন্নত করে | [⬇ ZIP](https://github.com/Potatohh/everyday-claude/releases/latest/download/resume-builder.zip) |
| [meeting-notes](../../skills/meeting-notes/SKILL.md) | এলোমেলো নোট বা ট্রান্সক্রিপ্টকে সিদ্ধান্ত, কাজের তালিকা ও ফলো-আপ বার্তায় রূপ দেয় | [⬇ ZIP](https://github.com/Potatohh/everyday-claude/releases/latest/download/meeting-notes.zip) |

## কীভাবে ব্যবহার করবেন

**Claude অ্যাপে** (claude.ai বা ডেস্কটপ, ফ্রি প্ল্যানেই চলবে): উপরের একটি ZIP ডাউনলোড করুন, তারপর **Plugins → Add → Upload plugin** দিয়ে আপলোড করুন (ইংরেজি ওয়েব অ্যাপ, ডিসেম্বর ২০২৬; মেনুর নাম বদলাতে পারে)। আনজিপ করবেন না। [ধাপে ধাপে গাইড](../../guides/08-skills-in-the-claude-app.md) (ইংরেজিতে)।

**Claude Code-এ:** সব স্কিল একসঙ্গে ইনস্টল করুন:

```
/plugin marketplace add Potatohh/everyday-claude
/plugin install everyday-skills@everyday-skills
```

তারপর স্বাভাবিকভাবেই জিজ্ঞেস করুন: *"আমার বাড়িওয়ালা জামানত ফেরত দিচ্ছেন না, তাঁকে চিঠি লিখতে সাহায্য করুন।"* Claude বুঝে নেয় স্কিলটি মানানসই এবং সেটি অনুসরণ করে।

**অন্য কোনো AI টুলে** (Codex, OpenCode, ZCode, Gemini, Copilot এবং আরও): নিচে দেখুন।

## অন্য AI টুল দিয়ে ব্যবহার

স্কিলগুলো উন্মুক্ত [Agent Skills](https://agentskills.io) ফরম্যাটে সাধারণ টেক্সট, তাই অন্য AI টুলগুলোও একই ফাইল পড়তে পারে। বেশিরভাগ টুলের ক্ষেত্রে আপনি স্কিলের ফোল্ডারগুলো একটি শেয়ার করা ফোল্ডারে কপি করেন, `~/.agents/skills`: **[ধাপে ধাপে গাইড](../../guides/11-use-with-other-ai-tools.md)** (ইংরেজিতে; Windows, Mac, Linux; একটি স্কিল বা সবগুলো; আপডেট ও মুছে ফেলা)।

প্রতিটি স্ট্যাটাসের অর্থ:
- ✅ **যাচাই করা (Verified):** আমরা নিজেরা এই টুলে আমাদের স্কিল চালিয়ে ফলাফল যাচাই করেছি। এখন পর্যন্ত ছোট পরীক্ষা: প্রতিটি যাচাইয়ে একটি করে রান, গ্রেড করেছেন রক্ষণাবেক্ষণকারীর AI সহকারী (Claude), কোনো স্বাধীন গ্রেডার বা আইনজীবী নন ([পরীক্ষার লগ](../../evals/runs/2026-12-16-other-tools-compat.md))। ✅ মানে টুলটি সঠিক স্কিল বেছে নিয়ে ব্যবহার করেছে; এরপর উত্তরটি স্কিলটি কতটা কাছ থেকে অনুসরণ করেছে তা ভিন্ন ভিন্ন হয়েছে, আর কিছু উত্তরে "আইনি পরামর্শ নয়"-এর মতো নিরাপত্তা নোট বাদ পড়েছে। প্রতিটি টুল আলাদা মডেল ও সেটআপ দিয়ে চলেছে, তাই সারিগুলো একে অপরের সঙ্গে তুলনা করা যায় না।
- 🤝 **কমিউনিটি যাচাই করা (Community verified):** কেউ এটি পরীক্ষা করে প্রমাণসহ একটি [সামঞ্জস্য রিপোর্ট](https://github.com/Potatohh/everyday-claude/issues/new?template=compatibility-report.yml) পোস্ট করেছেন, এবং একজন রক্ষণাবেক্ষণকারী তা যাচাই করেছেন।
- 📄 **নথিভুক্ত (Documented):** টুলটির অফিসিয়াল ডকুমেন্টেশন বলে এটি এই ফরম্যাট পড়ে, কিন্তু কোনো মডেল দিয়ে পরীক্ষা করে এখনো নিশ্চিত হওয়া যায়নি যে টুলটির AI সত্যিই আমাদের স্কিল বেছে নিয়ে অনুসরণ করে। কাজ করার কথা; প্রমাণিত নয়।
- ⛔ **সমর্থিত নয় (Unsupported):** নিশ্চিতভাবে কাজ করে না।

| টুল | স্ট্যাটাস | এটি যে ফোল্ডার পড়ে (আপনার হোম ফোল্ডারে, ডকুমেন্টেশন অনুযায়ী) | অফিসিয়াল ডকুমেন্টেশন |
| --- | --- | --- | --- |
| Claude Code | ✅ যাচাই করা ([আমাদের সব স্কিল পরীক্ষা](#স্কিলগুলো-আমরা-যেভাবে-পরীক্ষা-করি) Claude-এ চলে) | প্লাগইন (উপরে) অথবা `~/.claude/skills` | [ডকুমেন্টেশন](https://code.claude.com/docs/en/skills) |
| Claude অ্যাপ (claude.ai, ডেস্কটপ, ফোন) | 📄 নথিভুক্ত ([গাইড ৮](../../guides/08-skills-in-the-claude-app.md)-এর আপলোডের ধাপগুলো আমরা এখনো আবার যাচাই করিনি) | একটি ZIP আপলোড করুন | [ডকুমেন্টেশন](https://support.claude.com/en/articles/12512180-using-skills-in-claude) |
| Antigravity CLI | ✅ যাচাই করা (v1.5.30: স্কিলগুলো খুঁজে পেয়েছে, ২টি অনুরোধের ২টিতেই সঠিকটি ব্যবহার করেছে, অপ্রাসঙ্গিক একটিতে কোনোটিই নয়) | `~/.agents/skills` | [ডকুমেন্টেশন](https://antigravity.google/docs/skills/) |
| OpenCode | ✅ যাচাই করা (v2.5.1: ২টি অনুরোধের ১টিতে নিজে থেকে সঠিক স্কিল ব্যবহার করেছে, অন্যটিতে নাম বলার পর; অপ্রাসঙ্গিক একটিতে কোনোটিই নয়) | `~/.agents/skills` | [ডকুমেন্টেশন](https://opencode.ai/docs/skills/) |
| OpenAI Codex | 📄 নথিভুক্ত ([১৭টির মধ্যে ১৭টি স্কিলই খুঁজে পেয়েছে](../../evals/runs/2026-12-16-other-tools-compat.md#codex-discovery-only-check-no-model); [মডেল রানে](../../evals/runs/2026-12-16-other-tools-compat.md#codex-cli-model-runs-auto-loading-not-confirmed) এটি নিজে থেকে সঠিক স্কিল ব্যবহারের চেষ্টা করেছে কিন্তু আমাদের পরীক্ষার সেটআপে সেটি পড়তে পারেনি (কারণ অজানা), তাই স্বয়ংক্রিয় ব্যবহার নিশ্চিত নয়; `$` দিয়ে নাম বললে উত্তর স্কিলগুলোর সঙ্গে মিলেছে) | `~/.agents/skills` | [ডকুমেন্টেশন](https://developers.openai.com/codex/skills) |
| ZCode (Z.ai) | 📄 নথিভুক্ত | `~/.zcode/skills` | [ডকুমেন্টেশন](https://zcode.z.ai/en/docs/skill) |
| Gemini CLI | 📄 নথিভুক্ত ([১৭টির মধ্যে ১৭টি স্কিলই খুঁজে পেয়েছে](../../evals/runs/2026-12-16-other-tools-compat.md#not-model-tested-in-this-round); কোনো মডেল পরীক্ষা হয়নি: Gemini CLI আর ব্যক্তিগত Google সাইন-ইন গ্রহণ করে না, এটি ব্যক্তিদের Antigravity-র দিকে পাঠায়) | `~/.agents/skills` | [ডকুমেন্টেশন](https://geminicli.com/docs/cli/skills/) |
| Qwen Code | 📄 নথিভুক্ত (কোনো মডেল পরীক্ষা হয়নি: এর ফ্রি সাইন-ইন ২০২৬ সালের ১৫ এপ্রিল শেষ হয়েছে) | `~/.agents/skills` | [ডকুমেন্টেশন](https://qwenlm.github.io/qwen-code-docs/en/users/features/skills/) |
| Cursor / Grok Build ([৩০ নভেম্বর ২০২৬-এ নাম বদলেছে](https://grok.com/news/cursor-is-now-grok-build)) | ✅ যাচাই করা (শুধু Grok Build CLI, এডিটর নয়: [Grok Build CLI 2.0.21](../../evals/runs/2026-12-16-other-tools-compat.md#second-round-copilot-amp-grok-build-kiro): ২টি অনুরোধের ২টিতেই সঠিক স্কিল ব্যবহার করেছে, অপ্রাসঙ্গিক একটিতে কোনোটিই নয়) | `~/.agents/skills` | [ডকুমেন্টেশন](https://docs.grok.com/build/agents-window/skills) |
| GitHub Copilot | ✅ যাচাই করা (শুধু CLI: [Copilot CLI 1.0.128, ফ্রি প্ল্যান](../../evals/runs/2026-12-16-other-tools-compat.md#second-round-copilot-amp-grok-build-kiro): ২টি অনুরোধের ২টিতেই সঠিক স্কিল ব্যবহার করেছে, অপ্রাসঙ্গিক একটিতে কোনোটিই নয়) | `~/.agents/skills` | [ডকুমেন্টেশন](https://docs.github.com/en/copilot/concepts/agents/about-agent-skills) |
| Goose | 📄 নথিভুক্ত | `~/.agents/skills` | [ডকুমেন্টেশন](https://goose-docs.ai/docs/guides/context-engineering/using-skills/) |
| Amp | ✅ যাচাই করা (শুধু CLI: [Amp CLI build 0.0.1797422445](../../evals/runs/2026-12-16-other-tools-compat.md#second-round-copilot-amp-grok-build-kiro): ২টি অনুরোধের ২টিতেই সঠিক স্কিল ব্যবহার করেছে, অপ্রাসঙ্গিক একটিতে কোনোটিই নয়) | `~/.agents/skills` | [ডকুমেন্টেশন](https://ampcode.com/docs/customize/skills) |
| Windsurf / Devin Desktop (Windsurf-এর ডকুমেন্টেশন এখন এখানে নির্দেশ করে) | 📄 নথিভুক্ত | `~/.agents/skills` | [ডকুমেন্টেশন](https://docs.devin.ai/desktop/cascade/skills) |
| Kiro | ✅ যাচাই করা (শুধু CLI: [Kiro CLI 3.11.0](../../evals/runs/2026-12-16-other-tools-compat.md#second-round-copilot-amp-grok-build-kiro): ২টি অনুরোধের ২টিতেই সঠিক স্কিল ব্যবহার করেছে, অপ্রাসঙ্গিক একটিতে কোনোটিই নয়) | `~/.kiro/skills` (Kiro CLI 3.7.1+ এছাড়াও `~/.agents/skills`) | [ডকুমেন্টেশন](https://kiro.dev/docs/skills/) |
| Cline | ✅ যাচাই করা (শুধু CLI: [Cline CLI 3.0.76, ফ্রি মডেল](../../evals/runs/2026-12-16-other-tools-compat.md#cline-later-the-same-evening): ২টি অনুরোধের ১টিতে নিজে থেকে সঠিক স্কিল ব্যবহার করেছে, অন্যটিতে নাম বলার পর; অপ্রাসঙ্গিক একটিতে কোনোটিই নয়) | `~/.cline/skills` | [ডকুমেন্টেশন](https://docs.cline.bot/features/skills) |

প্রতিটি টুলের ডকুমেন্টেশন যাচাই করা হয়েছে **১৬ ডিসেম্বর ২০২৬**-এ। আমাদের নিজেদের পরীক্ষাগুলো একই দিনে চলেছে, বেশিরভাগ ক্ষেত্রে স্কিলগুলো একটি প্রজেক্ট ফোল্ডারে রেখে (`.agents/skills`; Kiro `.kiro/skills`, Cline `.cline/skills`) এবং Grok Build-এর ক্ষেত্রে `~/.agents/skills`-এ; টেবিলের হোম-ফোল্ডার পথগুলো প্রতিটি টুলের ডকুমেন্টেশন থেকে এসেছে। এসব টুলের কোনোটি ব্যবহার করেন? [একটি স্কিল পরীক্ষা করে ফলাফল জানান](https://github.com/Potatohh/everyday-claude/issues/new?template=compatibility-report.yml): কোডিং লাগবে না, আর একজন রক্ষণাবেক্ষণকারী আপনার রিপোর্ট যাচাই করলে টুলটি 🤝-তে উঠে যাবে (অথবা কাজ না করলে ⛔ হবে)।

## কাজে দেখুন

**আপনি লিখলেন:**

> ম্যানেজারকে ইমেইল। বৃহস্পতিবার আসতে পারব না, ডেন্টিস্ট। রিপোর্টটা বদলে বুধবার শেষ করব। সকাল ১০টার ক্লায়েন্ট কলটা কেউ সামলাতে পারবে?

**Claude উত্তর দিল** (**professional-email** ব্যবহার করে):

> **বিষয়:** বৃহস্পতিবার ছুটি: রিপোর্ট বুধবারে এগিয়ে আনা হলো
>
> হাই Sarah,
>
> বৃহস্পতিবার আমার ডেন্টিস্টের অ্যাপয়েন্টমেন্ট আছে, তাই সেদিন আমি থাকব না। কাজ যাতে পিছিয়ে না পড়ে, রিপোর্টটা আমি বুধবারেই শেষ করে দেব। সকাল ১০টার ক্লায়েন্ট কলটা কেউ সামলাতে পারবেন? বুধবার আমি তাঁকে বিষয়টা বুঝিয়ে দিতে পারব।
>
> ধন্যবাদ,
> Alex

স্কিলটি যা অনুমান করতে পারে না (যেমন আপনার ম্যানেজারের নাম), তা বানিয়ে না বলে জিজ্ঞেস করে নেয়।

## কেন আমি এটি বানিয়েছি

আমি সারাদিন AI-এর সঙ্গে কথা বলি; বাইরে কাজে গেলেও ফোনে AI-কে জিজ্ঞেস করি। তাই আমি জানি কখন এটিকে বিশ্বাস করতে হয় আর কখন নয়।

আমি এটি বানিয়েছি তাঁদের জন্য যাঁরা আমার মতো AI নিয়ে থাকেন না: যাঁদের ক্যারিয়ার আছে, কিছুটা বয়স ও অভিজ্ঞতা আছে, যাঁরা Claude-এর কাছে সাহায্য চান কিন্তু মনে সেই খচখচানি থাকে, *"এটা কি আসলেই ঠিক?"* আমি চাই তাঁরা সেই সন্দেহ ছাড়াই কাজ করুন, আর জানুন Claude তাঁদের যা বলছে তা কোথায় যাচাই করতে হয়।

আমি প্রোগ্রামার নই; এই প্রজেক্টটি আমি Claude Code-এর সঙ্গে মিলে চালাই। পরীক্ষা করা হয়নি এমন কিছু আমি বিশ্বাস করি না, তাই প্রতিটি স্কিল প্রকাশের আগে পরীক্ষা করা হয়।

## স্কিলগুলো আমরা যেভাবে পরীক্ষা করি

প্রতিটি স্কিল প্রকাশের আগে পরীক্ষা করা হয়, আর আপনি যেসব স্কিল অবদান রাখবেন সেগুলোও তাই। আজ এর মানে **সব ১৭টি স্কিল জুড়ে ২৮টি লিখিত টেস্ট কেস**, সেই সঙ্গে প্রতিটি স্কিলের জন্য বাস্তবসম্মত ব্যবহারকারীদের নিয়ে রোল-প্লে পরীক্ষা।

1. **জটিল টেস্ট অনুরোধ।** বাস্তবসম্মত অনুরোধ যেখানে তাড়াহুড়োর উত্তর ভুল হয়, যেমন ভুল অফিসে ট্রাফিক জরিমানা চ্যালেঞ্জ করা, বা এমন একটি সময়সীমা যা মানুষ প্রায়ই মিস করে। প্রতিটির লিখিত পাসের মানদণ্ড আছে।
2. **একজন নতুন, স্বাধীন পরীক্ষক।** শুধু স্কিল ফাইলটি হাতে পাওয়া একটি নতুন Claude এজেন্ট প্রতিটি অনুরোধের উত্তর দেয়, আর আলাদা একটি এজেন্ট মানদণ্ডের বিপরীতে উত্তরটি গ্রেড করে।
3. **ঠিক করে আবার চালানো**, যতক্ষণ না প্রতিটি কেস পাস করে।
4. **একজন বাস্তবসম্মত ব্যবহারকারী।** একটি এজেন্ট সেই মানুষটির ভূমিকা পালন করে যিনি সত্যিই স্কিলটি ব্যবহার করবেন (যেমন জার্মানিতে দুর্বল জার্মান জানা এবং শুধু একটি ফোন থাকা একজন ভাড়াটে) এবং বলে সে উত্তরটি বুঝেছে কি না এবং সেটি অনুযায়ী কাজ করবে কি না।

সীমাবদ্ধতা সম্পর্কে স্পষ্ট করে বলি: প্রতিটি কেস একটি মাত্র রান, গ্রেড করে একটি AI এজেন্ট লিখিত মানদণ্ডের বিপরীতে, কোনো আইনজীবী নয়। স্কিলগুলো ব্যবহারকারীদের গুরুত্বপূর্ণ বিষয় একজন পেশাদারের সঙ্গে যাচাই করতে বলে। টেস্ট মানদণ্ডের পরিবর্তন [test-cases.md](../../evals/test-cases.md#changes-to-the-pass-criteria)-এ লগ করা হয়, আর সব টেস্ট কেস ও গ্রেডিং লগ [evals/](../../evals/)-এ প্রকাশ্যে আছে।

**স্কিল কি সত্যিই উত্তর বদলে দেয়? একটি সৎ পরীক্ষা।** আমরা একই টেক্সাস ভাড়াটের প্রশ্ন ("বাড়িওয়ালার কাছে আমার জামানত আছে বলে কি আমি শেষ মাসের ভাড়া বাদ দিতে পারি?") স্কিল ছাড়া এবং [us-tenant-letter](../../skills/us-tenant-letter/SKILL.md) স্কিলসহ Claude-কে জিজ্ঞেস করেছি, আর আলাদা একটি এজেন্ট দিয়ে দুটোই গ্রেড করিয়েছি:

| | স্কিল ছাড়া | স্কিলসহ |
| --- | --- | --- |
| টেক্সাসের নিয়ম জানে (জামানত ভাড়া হিসেবে ব্যবহার করা যাবে না) | ✅ হ্যাঁ | ✅ হ্যাঁ |
| আইনের ধারা ও জরিমানার অঙ্ক উল্লেখ করে | ✅ হ্যাঁ (§ 92.108, ৩ গুণ ভাড়া) | ❌ ধারার নম্বর নেই |
| বাড়তি বিবরণ: দাবির চিঠির ধাপ, আদালতের সীমা, নামসহ স্থানীয় আইনি সাহায্য | ✅ হ্যাঁ | ⚠️ শুধু সাধারণ নির্দেশনা (LawHelp.org, 211) |
| পাঠানোর জন্য তৈরি একটি চিঠি, একই উত্তরে | ❌ পরে লিখে দেওয়ার প্রস্তাব দেয় | ✅ হ্যাঁ, আপনার বিবরণের জন্য ফাঁকা জায়গাসহ |
| "আজ কী করবেন" প্রথমে, একটি নিরাপত্তা তারিখসহ | ❌ এক তালিকায় দশটি ধাপ | ✅ হ্যাঁ |
| গ্রেডারের খুঁজে পাওয়া তথ্যগত ভুল | নেই | নেই |
| চাপে থাকা একজন ভাড়াটে কি আজই এটি অনুযায়ী কাজ করতে পারবেন? (গ্রেডার, ১–৫) | ৩ | ৪ |

সাধারণ Claude এখানে আইনটি আগে থেকেই জানত এবং আরও বেশি আইনি বিবরণ দিয়েছে; স্কিলটি সেটিকে এমন কিছুতে রূপ দিয়েছে যা চাপে থাকা একজন মানুষ আজই করতে পারেন। সীমাবদ্ধতা: একটি কেস, প্রতিটির একটি করে রান, গ্রেড করেছে একই পরিবারের একটি AI এই স্কিলের জন্য আমাদের লেখা মানদণ্ডের বিপরীতে (তার একটি, "একই উত্তরে একটি চিঠি", ঠিক সেটাই যা করার জন্য স্কিলটি বানানো)। দুটি উত্তরই, সম্পাদনা ছাড়া, এবং গ্রেডিং: [evals/runs/2026-12-15-before-after-ut1.md](../../evals/runs/2026-12-15-before-after-ut1.md)।

এমন কোনো কেস পেয়েছেন যেখানে স্কিলটি ভুল করে? [একটি ইস্যু খুলুন](https://github.com/Potatohh/everyday-claude/issues/new/choose), আমরা সেটিকে একটি টেস্ট হিসেবে যোগ করব।

## Claude-এ নতুন? নতুনদের গাইড

যাঁরা কোড করেন না তাঁদের জন্য সহজ ইংরেজিতে লেখা গাইড। শুরু করুন **[Start here](../../guides/00-start-here.md)** দিয়ে (ইংরেজিতে)।

> গাইডগুলো এখনো ইংরেজিতে আছে; নিচের লিংকগুলো ইংরেজি গাইডেই যাবে এবং অনুবাদ হলে বদলে দেওয়া হবে।

| # | গাইড | আপনি যা শিখবেন |
| --- | --- | --- |
| 0 | **[এখান থেকে শুরু করুন: আপনার প্রথম ১৫ মিনিট](../../guides/00-start-here.md)** | আপনার কি Claude Code দরকার? ইনস্টল, একটি অনুশীলনের ফোল্ডার, তিনটি নিরাপদ প্রথম কাজ |
| 1 | [Claude Code কী?](../../guides/01-what-is-claude-code.md) | Claude বনাম Claude Code, আর যাঁরা কোড করেন না তাঁরা এটি দিয়ে কী করতে পারেন |
| 2 | [প্লাগইন ইনস্টল করা](../../guides/02-installing-plugins.md) | নিরাপদে প্লাগইন খোঁজা, ইনস্টল করা ও সরানো |
| 3 | [MCP কী? অব্যবহৃত সার্ভার পরিষ্কার করা](../../guides/03-what-is-mcp.md) | MCP সার্ভারের তালিকা দেখা ও সরানো |
| 4 | [টোকেন বাঁচানো](../../guides/04-saving-tokens.md) | Effort লেভেল, UltraCode, এবং আপনার ব্যবহারের সীমা বেশিদিন চালানো |
| 5 | [নিরাপত্তা: আপনার সেটিংস যাচাই করুন](../../guides/05-security.md) | "ফ্রি Claude" প্রক্সি সেটআপের ঝুঁকি |
| 6 | [স্কিল কী এবং আমি কীভাবে একটি লিখব?](../../guides/06-writing-skills.md) | কোড ছাড়াই নিজের স্কিল লেখা |
| 7 | [শব্দকোষ](../../guides/07-glossary.md) | Token, MCP, prompt, repo… সহজ ভাষায় |
| 8 | [Claude অ্যাপে এই স্কিলগুলো ব্যবহার করা](../../guides/08-skills-in-the-claude-app.md) | একটি ZIP ডাউনলোড করে আপলোড করুন: Claude Code লাগবে না |
| 9 | [গোপনীয়তা: কী শেয়ার করবেন, আর কী নয়](../../guides/09-privacy.md) | কখনো যা পেস্ট করবেন না, প্লেসহোল্ডার, এবং যেসব গোপনীয়তা সেটিংস গুরুত্বপূর্ণ |
| 10 | [একটি লম্বা PDF বা নথি সংক্ষেপ করা](../../guides/10-summarise-a-pdf.md) | একটি ফাইল টেনে এনে, তৈরি অনুরোধ পেস্ট করুন: ফ্রি প্ল্যানেই কাজ করে |
| 11 | [অন্য AI টুল দিয়ে এই স্কিলগুলো ব্যবহার করা](../../guides/11-use-with-other-ai-tools.md) | Codex, OpenCode, ZCode, Gemini, Copilot…: ইনস্টল, আপডেট ও সরানো |
| 12 | [Claude-কে ভালো প্রশ্ন করার ১০টি নিয়ম](../../guides/12-asking-good-questions.md) | অস্পষ্ট অনুরোধকে কাজের অনুরোধে বদলানোর দশটি উপায় (ইংরেজিতে) |

## অবদান রাখা

**আপনি যেখানে থাকেন সেখানকার নিয়ম জানেন, বা সেগুলো নিয়ে কাজ করেন?** [একটি স্কিল রিভিউ করুন](../../REVIEWING.md) (প্রায় ৩০ মিনিট): আইনজীবী, অ্যাডভোকেট, কেসওয়ার্কার এবং যাঁরা নিজে এই অভিজ্ঞতার মধ্য দিয়ে গেছেন। এই মুহূর্তে এটাই সবচেয়ে মূল্যবান সাহায্য।

**অথবা আপনার দেশ যোগ করুন।** [আপনার দেশ যোগ করুন](../../ADD-YOUR-COUNTRY.md): ১৫ মিনিটে যা জানেন তা জানান অথবা প্রায় এক ঘণ্টায় স্কিলটি লিখুন, কোডিং লাগবে না, মার্জ করার আগে আমরা পরীক্ষা করি, আর উপরের টেবিলে আপনার নাম থাকে।

সাহায্যের ছোট উপায় (৫–৩০ মিনিট): formal-letter-এর [দেশের নোটে](https://github.com/Potatohh/everyday-claude/issues/15) আপনার দেশের সারি যোগ করুন, [README অনুবাদ করুন](https://github.com/Potatohh/everyday-claude/issues?q=is%3Aissue%20is%3Aopen%20label%3Atranslation%20no%3Aassignee), একটি টাইপো ঠিক করুন, অথবা [USE-CASES.md](../../USE-CASES.md)-এ আপনি Claude কীভাবে ব্যবহার করেন তা জানান। সব কাজ: [TASKS.md](../../TASKS.md) · ব্রাউজার থেকে কীভাবে অবদান রাখবেন: [CONTRIBUTING.md](../../CONTRIBUTING.md) (ইংরেজিতে)।

**GitHub-এ প্রথমবার?** [৫ মিনিটে আপনার প্রথম পুল রিকোয়েস্ট](../../CONTRIBUTING.md#your-first-pull-request-in-5-minutes-browser-only) (ইংরেজিতে), সরাসরি আপনার ব্রাউজার থেকে।

**কোনো প্রশ্ন আছে?** [Discussions → Q&A](https://github.com/Potatohh/everyday-claude/discussions/categories/q-a)-তে জিজ্ঞেস করুন। কোনো প্রশ্নই খুব সাধারণ নয়, আর Git জানার দরকার নেই।

### অবদানকারী

যাঁরা এই প্রজেক্টটি উন্নত করেছেন তাঁদের সবাইকে ধন্যবাদ:

- [@gardemia-desing](https://github.com/gardemia-desing): README-র স্প্যানিশ অনুবাদ
- [@Ryuto-dev](https://github.com/Ryuto-dev): README-র জাপানি অনুবাদ
- [@alinnagraj1](https://github.com/alinnagraj1): শব্দকোষে "Issue" এন্ট্রি
- [@XD4RK-W4RR10R](https://github.com/XD4RK-W4RR10R): README-এর বাংলা অনুবাদ
- [@panosandreou1](https://github.com/panosandreou1): README-এর গ্রিক অনুবাদ
- [@kr1shhna](https://github.com/kr1shhna): শব্দকোষে "Issue" ও "MCP" এন্ট্রি আরও স্পষ্ট করা
- [@olaf6630](https://github.com/olaf6630): README-এর পোলিশ অনুবাদ
- [@mdabydeen](https://github.com/mdabydeen): `validate.py`-এ skill হেডারের আরও কড়া যাচাই ও টেস্ট
- [@jeremyjpj0916](https://github.com/jeremyjpj0916): গাইড ১২, "10 rules for asking Claude good questions"
- [@AKM-8byte](https://github.com/AKM-8byte): তুর্কি "Start here" গাইডে তালিকার একটি ত্রুটি সংশোধন
- [@webuyibuy](https://github.com/webuyibuy): গাইড ৪, "Saving tokens"-এর ভাষা আরও স্পষ্ট করা

*আপনার প্রথম পুল রিকোয়েস্ট মার্জ হলে এখানে আপনার নাম থাকবে।*

## প্রজেক্ট

[Changelog](../../CHANGELOG.md) · [নিরাপত্তা ও সুরক্ষা রিপোর্ট](../../SECURITY.md) · [আচরণবিধি](../../CODE_OF_CONDUCT.md) · প্রতিটি পুল রিকোয়েস্ট স্বয়ংক্রিয়ভাবে যাচাই করা হয় ([আমরা যা যাচাই করি](../../scripts/validate.py))।

## লাইসেন্স

[MIT](../../LICENSE)। ব্যবহার করুন, শেয়ার করুন, বদলে নিন।

এটি একটি স্বাধীন কমিউনিটি প্রজেক্ট এবং Anthropic বা উপরে উল্লেখিত AI টুলগুলোর কোনোটির সঙ্গেই যুক্ত নয়; সেগুলোর নাম তাদের মালিকদের।
