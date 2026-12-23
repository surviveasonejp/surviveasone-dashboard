# Canada, Russia, Other Regions (LatAm / Australia / Africa) and Cross-Country Rankings — domestic LLM development capacity (state as of Dec 2026)

> Method note: In this session almost every primary host (hai.stanford.edu, epoch.ai, artificialanalysis.ai, pm.gc.ca, top500.org mirrors, novayagazeta.eu, intellinews.com, carnegieendowment.org, etc.) was unreachable for direct page fetches. All findings below come from web-search result summaries of the linked pages. Figures marked **[secondary]** were relayed by third-party sites and could not be checked against the primary document; treat them as needing verification before publication. Where sources conflict, both values are given.

---

## A1. Canada — Cohere, institutes, sovereign compute, talent

### Takeaway
Canada has exactly one commercially scaled frontier-adjacent LLM developer (Cohere), which in 2026 became much larger (merger with Germany's Aleph Alpha, a Series E at ~US$25bn with the federal government as shareholder, open-weight Command A+). Canada's strengths are capital, research talent and state backing; its weaknesses are that Cohere's models sit well below the US/China frontier on public leaderboards, compute is largely rented from US-linked neoclouds, and researcher retention is a declared concern.

### Cited Findings
**Cohere — funding / valuation / IPO**
- Aug 2025: raised an oversubscribed US$500M at a US$6.8bn valuation (AMD, Nvidia, Salesforce among investors); Sept 2025: extension to ~US$7bn valuation — [TechCrunch Aug 2025](https://techcrunch.com/2025/08/14/cohere-hits-a-6-8b-valuation-as-investors-amd-nvidia-and-salesforce-double-down); [TechCrunch Sept 2025](https://techcrunch.com/2025/09/24/cohere-hits-7b-valuation-a-month-after-its-last-raise-partners-with-amd/)
- ~US$240M ARR for 2025 per an investor memo; reported growth path ~US$62M ARR end-2024 → ~US$150M Oct 2025 → US$240M (latter path unverified) — [TechCrunch Feb 13 2026](https://www.techcrunch.com/2026/02/13/coheres-240m-year-sets-stage-for-ipo/); [Wikipedia: Cohere](https://en.wikipedia.org/wiki/Cohere)
- Oct 29 2026: first close of a Series E targeting up to C$7bn, at a post-money valuation of C$35.7bn (≈US$25.5bn); Bloomberg had earlier reported US$20.5bn pre-money. Government of Canada and Nvidia joined as investors **[secondary for the valuation numbers]** — [AI Magazine](https://aimagazine.com/news/cohere-hits-us-25bn-as-canada-nvidia-fund-sovereign-ai); [citybiz](https://www.citybiz.co/article/926713/cohere-targets-up-to-ca7-billion-in-series-e-funding/); [PM of Canada news release Oct 29 2026](https://www.pm.gc.ca/en/news/news-releases/2026/10/29/canada-announces-landmark-investment-cohere-scale-secure-sovereign-ai)
- The federal government took an equity stake in Cohere (announced Oct 29 2026), framed as scaling "secure, sovereign AI"; BNN Bloomberg: "Canadian taxpayers now own a part of Cohere" — [PM of Canada](https://www.pm.gc.ca/en/news/news-releases/2026/10/29/canada-announces-landmark-investment-cohere-scale-secure-sovereign-ai); [BNN Bloomberg Nov 1 2026](https://bnnbloomberg.ca/business/artificial-intelligence/2026/11/01/canadian-taxpayers-now-own-a-part-of-cohere-ai-what-that-means-for-digital-sovereignty)
- IPO: no filing, date, venue or size announced; CEO Aidan Gomez has said an IPO may come "soon" but timing is uncertain. One source reports 165% YoY ARR growth at end-Q3 2026 (unverified, single source) — [TechCrunch Feb 2026](https://www.techcrunch.com/2026/02/13/coheres-240m-year-sets-stage-for-ipo/); [FourWeekMBA](https://fourweekmba.com/ai-cohere-revenue-doubled-3-years-running-ipo-timing-uncertain/)

**Cohere — Aleph Alpha merger**
- Plan announced Apr 24 2026; definitive merger agreement signed Sept 16 2026; combined company keeps the Cohere name with HQs in Toronto and Berlin, Heidelberg as research hub; combination valued ~US$20bn (€17.34bn) at announcement; still subject to regulatory approval. Schwarz Group (Lidl owner) investing €500M (Wikipedia says US$600M — conflict). Aleph Alpha's last public accounts showed <€1M revenue (2023) — [TechCrunch Apr 25 2026](https://techcrunch.com/2026/04/25/why-cohere-is-merging-with-aleph-alpha/); [Reuters via Euronext](https://live.euronext.com/en/financial-news/cohere-aleph-alpha-combine-target-enterprise-ai-market); [Trending Topics](https://www.trendingtopics.eu/cohere-and-aleph-alpha-seal-trans-atlantic-a-i-merger/); [Wikipedia: Cohere](https://en.wikipedia.org/wiki/Cohere)

**Cohere — models**
- Command A+ released May 20 2026: 218B-parameter sparse mixture-of-experts (25B active), Apache 2.0 open weights, runs on as few as two H100 GPUs (W4A4 quantisation), 48 languages, 128K context; consolidates Command A, A Reasoning, A Vision, A Translate — [Cohere docs](https://docs.cohere.com/docs/command-a-plus); [MarkTechPost May 21 2026](https://www.marktechpost.com/2026/05/21/cohere-releases-command-a-a-218b-sparse-moe-model-for-agentic-workflows-that-runs-on-as-few-as-two-h100-gpus/)
- Other products: Rerank 4, Model Vault (VPC-isolated hosting), North agentic platform — [Sacra](https://sacra.com/c/cohere/); [Futurum](https://futurumgroup.com/insights/coheres-multilingual-sovereign-ai-moat-ahead-of-a-2026-ipo/)
- LMArena: Cohere Command A at ~1331–1354 Elo vs ~1530–1550 for the top models (Dec 2026 aggregator snapshots; aggregators disagree) **[secondary]** — [noometry](https://noometry.com/benchmarks/arena-text); [metatext](https://metatext.io/benchmarks/lmarena-elo)

**Compute strategy**
- Canadian Sovereign AI Compute Strategy: C$2bn from Budget 2024 — [OECD.AI policy navigator](https://oecd.ai/en/dashboards/policy-initiatives/canadian-sovereign-ai-compute-strategy)
- Dec 2024 / finalised Mar 2025: C$240M to Cohere, the first award under the up-to-C$700M AI Compute Challenge, toward a ~C$725M project buying capacity from a CoreWeave-built data centre in Cambridge, Ontario — [Government of Canada, Mar 2025](https://www.canada.ca/en/innovation-science-economic-development/news/2025/03/government-of-canada-finalizes-investment-to-support-canadian-born-ai-leader-cohere.html); [The Logic](https://thelogic.co/news/exclusive/cohere-ai-data-center-coreweave/)
- Jan 15–Feb 15 2026: call for proposals for sovereign AI data centres >100 MW; May 2026: government advanced a large-scale project in British Columbia with TELUS — [ISED](https://ised-isde.canada.ca/site/ised/en/enabling-large-scale-sovereign-ai-data-centres); [Government of Canada, May 2026](https://www.canada.ca/en/innovation-science-economic-development/news/2026/05/government-of-canada-and-telus-advance-work-to-build-sovereign-ai-infrastructure.html)
- Apr 15 2026: applications opened for the AI Sovereign Compute Infrastructure Program (C$705M, a Canada-owned public supercomputer), plus C$95M for a secure computing facility — [Government of Canada, Apr 2026](https://www.canada.ca/en/innovation-science-economic-development/news/2026/04/canada-launches-national-initiative-to-build-large-scale-ai-supercomputing-capacity.html); [Question Period note](https://search.open.canada.ca/qpnotes/record/ic,AIDI-2026-QP-00004)
- June 2026: Bell's sovereign AI alliance — Cohere models offered via Buzz HPC cloud on Hypertec hardware in an expanded Bell data centre in Merritt, B.C. — [The Logic](https://thelogic.co/news/bell-sovereign-ai-alliance-cohere-compute/); [CTV News](https://www.ctvnews.ca/business/article/bell-cohere-sign-deal-to-operate-models-using-bell-ai-fabric-infrastructure/)
- Cohere is reported to "lean on neocloud providers for compute" in its Series E plan (low-quality source) — [cryptobriefing](https://cryptobriefing.com/cohere-series-e-neocloud-ai-infrastructure/)

**National strategy and talent**
- "AI for All" national AI strategy launched June 4 2026: CIFAR AI Chairs to expand from ~130 to ~200; +C$700M for the Compute Access Fund (SMEs); C$500M Canadian Tech Growth Fund; ~C$130M commercialisation via the national institutes (Mila, Vector, Amii). Totals vary by source (">C$2bn new" vs ">C$2.8bn newly named") — [Baker McKenzie, June 2026](https://www.bakermckenzie.com/en/insight/publications/2026/06/canada-federal-government-releases-refreshed-national-ai-strategy); [ISED strategy PDF](https://ised-isde.canada.ca/site/ised/sites/default/files/documents/1001_01_26_ai_strategy_draft_june_4_en-125pm.pdf); [Northern Signal](https://northernsignal.ca/atlas/canadian-ai-for-all-strategy2026)
- Jan 21 2026 (Canadian Press): CIFAR, Mila, Vector and Amii warned Ottawa that funding to recruit new AI chairs would lapse after Mar 31 2026; 126 CIFAR AI chairs at 17 universities in six provinces; chairs are "the target of recruiting efforts by foreign institutions and companies with financially generous offers" — [CP24 / Canadian Press](https://www.cp24.com/news/canada/2026/01/21/experts-warn-canada-risks-losing-top-researchers-in-global-war-for-ai-talent/)
- Private AI investment in Canada in 2025: US$4.28bn (AI Index 2026) **[secondary]** — [litslink](https://litslink.com/ai-map); [i10x](https://i10x.ai/news/data/ai-country-compare)
- Observer (ex-Tortoise) Global AI Index Dec 2025: Canada 8th of ~93–94 countries — [Taiwan News](https://www.taiwannews.com.tw/news/6261005)

### Inferences
- Canada clearly has the capacity to *keep* developing domestic LLMs: one well-capitalised developer with growing revenue, state equity, and a ~C$2bn+ compute programme. But the capacity is concentrated in a single firm, and that firm is now a Canada–Germany entity positioned as an enterprise/sovereign-deployment vendor rather than a frontier-capability contender.
- "Sovereign" is partial: Cohere's flagship training capacity is a CoreWeave (US) facility on Canadian soil with Nvidia chips; the Canada-owned supercomputer was still at application stage in 2026.
- The June 2026 strategy appears to have answered the January chair-funding warning (130 → ~200 chairs), but there is no outcome data yet.

### Gaps
- Exact size of the federal equity stake in Cohere and the amount raised at first close: not visible in search summaries (pm.gc.ca unreachable).
- No verified Artificial Analysis Intelligence Index score for Command A+.
- No 2026 quantitative data on Canadian AI researcher emigration; no 2026 Epoch/AI Index "notable models" count for Canada found.
- Status of supercomputer (SCIP) selection and >100 MW data-centre awards unconfirmed.
- Mila/Vector/Amii did not turn up 2026 foundation-model releases; no evidence found either way.

---

## A2. Russia — YandexGPT/Alice AI, GigaChat, T-Bank; sanctions, compute, talent

### Takeaway
Russia sustains continuous domestic LLM releases from two firms able to train from scratch (Sber and Yandex), plus fine-tuners on Chinese open weights (T-Bank, and at least one Yandex flagship). It does this on pre-2022 Nvidia stock, shrinking grey imports, Chinese chips/weights and heavy self-funding — and in 2026 its compute base was physically hit by Ukrainian drone strikes. The trend is persistence at a widening distance from the frontier, not catch-up.

### Cited Findings
**Models (2025–2026)**
- Sber presented GigaChat 4 and GigaChat 4 37B at AI Journey, late Nov 2026; flagship reported at 708B parameters; up to 1M-token context; the 37B variant runs on 1–2 GPUs for on-prem deployment — [Vedomosti Nov 26 2026](https://www.vedomosti.ru/technology/news/2026/11/26/1415693-novie-modeli); [kod.ru](https://kod.ru/suverennyi-ii-sber-yandex)
- July 2026: Sber open-sourced GigaChat 3.5 Ultra under MIT licence (secondary source) — [kod.ru](https://kod.ru/suverennyi-ii-sber-yandex)
- GigaChat is trained from scratch; Yandex's flagship Alice AI model was initialised from Qwen3-235B weights according to Yandex's own Dec 2025 technical report — [Habr](https://habr.com/en/articles/1015782)
- Sept 2026: Yandex reportedly published Alice AI Foundation, 80B parameters, trained from scratch, Apache 2.0 (blog-level source; partly conflicts with the Qwen-initialised flagship above — likely different models) — [ecomhub](https://ecomhub.ru/ai-week-september-21-27-2026-openai-yandex-gigachat-alibaba-meta-ai-agents/)
- Sber and Yandex publicly disagree on what counts as sovereign: Gref claimed only Sber builds a fully domestic model; Yandex rejected that — [kod.ru](https://kod.ru/suverennyi-ii-sber-yandex)
- T-Bank's T-Pro 2.0 is built on open Qwen3 32B (free on Hugging Face); MTS (MWS AI) released Cotype Pro 3 / Light 3 (27B / 9B) on July 15 2026 (dates/params not confirmed by press releases) — [chimitdorzhi.tech](https://chimitdorzhi.tech/blog/rossiyskiy-ai-stack-2026/); [Habr / MTS](https://habr.com/ru/companies/ru_mts/articles/1121824/)
- "Two players for the whole Russian AI market" — training LLMs from scratch is feasible only for Yandex and Sber — [Habr, CIPR-2026 review](https://habr.com/ru/articles/1039834/)
- A 2025 study found high "hard censorship" rates in GigaChat and YandexGPT — [RFE/RL](https://www.rferl.org/a/deepseek-russian-ai-sber-yandex-kandinsky-censorship/33305704.html)

**Compute and sanctions**
- Nvidia A100/H100/H200/B200 have been embargoed for Russia since 2022 — [Habr](https://habr.com/en/articles/980614)
- Parallel-import GPU supply fell "from thousands of servers in 2024 to dozens in 2026"; whole Russian AI GPU accelerator market in 2025 ≈ RUB 62.7bn (~US$700M, T1 estimate); combined 2026 GPU budget of Sber, Yandex, T-Technologies, MTS AI, VK estimated at US$1.5–2.5bn; in Mar 2026 Sber and Yandex asked the state for RUB 400–450bn (press offices declined comment) — [ComNews May 14 2026](https://www.comnews.ru/content/245257/2026-05-14/2026-w20/1008/vychislitelnyy-tupik-pochemu-rossiyskiy-ii-ostaetsya-bez-moschnostey)
- Industry estimates: Sber and Yandex together hold on the order of "a couple of tens of thousands" of Nvidia accelerators; Yandex claims the largest cluster (10,000+ GPUs) — [Habr](https://habr.com/ru/articles/1039834/); [it-institute.ru](https://it-institute.ru/ai-razrabotka/data-ml-platformy-rossiya-2026/)
- Sber's Christofari Neo relies on 700+ Nvidia A100s bought pre-sanctions (low-authority source) — [Lead the Shift](https://leadtheshift.org/articles/countries-russia-russia-ceo-edition.html)
- Feb 2026: Sber decided to invest at least RUB 500bn in a third AI supercomputer; warned financial metrics will worsen over three years due to model-development investment — [Vedomosti, Sber Investor Day 2026](https://sberinvestorday.vedomosti.ru/)
- Yandex supercomputers Chervonenkis, Galushkin, Lyapunov; Galushkin ranked 115th on TOP500 in Nov 2025 — [gpthub](https://gpthub.net/articles/russkie-nejroseti)
- May 2026: Sber CEO German Gref said Sber hopes to run GigaChat on Chinese-made chips — [Reuters via Yahoo](https://finance.yahoo.com/sectors/technology/articles/sberbank-seeks-chinese-chips-power-073711567.html)
- Sber's AI head: Russia will struggle to match leaders in compute, and the gap is likely to grow — [Reuters via Yahoo](https://www.yahoo.com/news/while-us-china-compete-ai-101255361.html)
- Russian cloud GPU consumption +507% YoY in H1 2026; Nvidia A4000 the most-used GPU among surveyed firms — [Novaya Gazeta Europe, July 19 2026](https://novayagazeta.eu/articles/2026/07/19/osobennosti-natsionalnogo-gigachata)
- Authorities and the AI commission working group are discussing exemptions letting organisations buy foreign GPUs for domestic models (Forbes Russia, via Habr) — [Habr](https://habr.com/ru/articles/1122072/)
- Oct 2026: Ukrainian drone strikes hit Sber and Yandex data centres; facilities hit were ~11% of Russia's data-centre capacity; reportedly 3 of Yandex's 6 data centres and 3 of its 6 supercomputers were hit; Yandex restored 97% of affected cloud data, 3% lost; Russia faces an annual shortfall of up to 300 MW of new DC capacity; underground DCs under discussion (~40% costlier); Putin ordered new DCs in Sakha and Kemerovo (Nov 25) — [Moscow Times Nov 11 2026](https://www.themoscowtimes.com/2026/11/11/russias-ai-ambitions-take-a-hit-with-ukrainian-data-center-strikes-a94108); [Moscow Times Oct 19 2026](https://www.themoscowtimes.com/2026/10/19/from-banking-to-taxis-ukraines-data-center-strikes-disrupt-everyday-life-in-russia-a94020); [NV](https://english.nv.ua/business/after-ukrainian-strikes-putin-pushes-to-build-new-data-centers-in-russia-s-far-east-50662738.html)
- Putin extended the national AI strategy to 2036 (alert-level source) — [aiweekly](https://aiweekly.co/alerts/putin-extends-russia-ai-strategy-to-2036-amid-chip-drone-hits)
- Sber offers GigaChat to Global South states — [Reuters via Yahoo](https://finance.yahoo.com/sectors/technology/articles/russias-sberbank-offers-ai-model-103301461.html)

**Talent**
- Digital ministry head said ~100,000 IT specialists left in 2022; The Bell's sources said several key members of Yandex's LLM team went to OpenAI (older reporting) — [Euro Prospects](https://europrospects.eu/sovereign-ai-russias-military-technology-and-the-war-in-ukraine/); [bne IntelliNews](https://www.intellinews.com/sanctions-isolate-russia-s-tech-sector-but-market-consolidation-fuels-profits-368665/)
- Yandex's international arm (incl. its former AI cloud business) was split off as Nebius Group, now a non-Russian company — [Wikipedia: Nebius Group](https://en.wikipedia.org/wiki/Nebius_Group)

### Inferences
- Russia's continuation mechanism under export controls = (1) pre-2022 Nvidia inventory, (2) grey/parallel imports (now drying up), (3) Chinese open weights (Qwen) as initialisation or base, (4) hoped-for Chinese accelerators, (5) balance-sheet funding by a state bank (Sber) and a search monopoly (Yandex), (6) efficiency-oriented model variants (37B on 1–2 GPUs).
- Russia is thus a "persistent but constrained" developer: release cadence is real (GigaChat 3.5 → 4 within 2026), but dependence on Chinese weights/chips undercuts the "domestic" claim, and a ~20–30k accelerator national stock is roughly the size of a single mid-size Western cluster.
- The 2026 data-centre strikes add a physical-security constraint no other country in this survey faces.

### Gaps
- No independent benchmark (LMArena / Artificial Analysis) positions for GigaChat 4 or Alice AI were found; they are generally absent from Western leaderboards.
- GPU counts are industry estimates, not disclosed figures. The "708B parameters" figure for GigaChat 4 comes from one outlet.
- No 2026 quantitative data on AI-researcher emigration; the 100k figure is 2022 and covers all IT.
- Private AI investment for Russia is not reported in the AI Index excerpts found.
- Novaya Gazeta, Meduza, Kommersant full texts could not be read.

---

## A3. Brazil / Latin America, Australia, Africa — are these sustained efforts?

### Takeaway
Brazil is the only country in this group with a sustained, repeatedly-shipping domestic LLM developer (Maritaca AI: Sabiá-4 in 2026) backed by a funded national plan (R$23bn to 2028). LatamGPT (Chile) shipped in Feb 2026 but is a ~US$10M-scale, Llama-derived regional project; Australia's Matilda is a small private effort in beta and Kangaroo LLM appears stalled; African efforts are small-language-model scale (InkubaLM 0.4B) with seed-level funding.

### Cited Findings
**Brazil**
- PBIA final version (published June 16 by MCTI): ~R$23bn through 2028 (MCTI note of Dec 22 2026: R$23.03bn) across compute infrastructure, talent, public-service AI, business innovation, governance — [MCTI, Dec 2026](https://www.gov.br/mcti/pt-br/acompanhe-o-mcti/noticias/2026/12/pbia-inteligencia-artificial-verde-amarela-para-um-brasil-soberano); [PBIA document](https://www.gov.br/mcti/pt-br/acompanhe-o-mcti/transformacaodigital/plano-brasileiro-de-inteligencia-artificial-pbia-_vf.pdf)
- Compute: LNCC received ~R$100M from PBIA to modernise Santos Dumont; a new AI supercomputer (~R$1bn via FNDCT) is planned at ~7.2 thousand petaflops aiming at the world top 10; no delivery schedule confirmed — [Agência Gov, Dec 2026](https://agenciagov.ebc.com.br/noticias/202612/pbia-inteligencia-artificial-verde-amarela-para-um-brasil-soberano)
- PBIA-supported Portuguese LLMs named by the government: SoberanIA, AmazonIA, Juru, Maritaca AI's Sabiá — [Agência Gov](https://agenciagov.ebc.com.br/noticias/202612/pbia-inteligencia-artificial-verde-amarela-para-um-brasil-soberano)
- Critique: the Aug 20 2026 announcement was an execution package of ~R$2.5bn, not a new plan (Substack analysis, non-official) — [Substack](https://mspoetar.substack.com/p/o-brasil-ampliou-seu-plano-de-soberania)
- Maritaca AI: Sabiá-4 and Sabiazinho-4 technical report on arXiv, Mar 2026; later Sabiá-4 Thinking (reasoning model for Brazilian Portuguese). Self-run benchmarks: full suite costs ~R$206 on Sabiá vs R$449 on GPT-5.4 — [arXiv 2603.10213](https://arxiv.org/abs/2603.10213); [Alura](https://www.alura.com.br/noticias/maritaca-ai-lanca-sabia-4-thinking-modelo-raciocinio-brasileiro); [Canaltech](https://canaltech.com.br/inteligencia-artificial/ia-brasileira-lanca-modelo-poderoso-para-bater-de-frente-com-chatgpt-e-gemini/)
- Maritaca's Thiago Laitz: "specialising an open model is almost always cheaper, but it leaves us dependent" — [Alura](https://www.alura.com.br/artigos/especializar-um-modelo-aberto-thiago-laitz-do-sabia)

**LatamGPT (Chile, CENIA)**
- Launched Feb 10 2026 with President Boric; open-source; development began ~2023 at CENIA — [Marca Chile](https://www.marcachile.cl/en/america-latina-ya-cuenta-con-su-primer-modelo-de-inteligencia-artificial/); [EU OSOR](https://interoperable-europe.ec.europa.eu/collection/open-source-observatory-osor/news/chile-launches-open-source-ai-model-latam-gpt); [Dawn/AFP](https://www.dawn.com/news/1972511)
- Specs conflict: most sources say 50B parameters; bne IntelliNews says 70B built on Meta's Llama 3.1. Compute: initial training on AWS; a University of Tarapacá supercomputer of US$4.5–10M (commonly: US$10M, 12 nodes × 8 Nvidia H200) for later versions — [bne IntelliNews](https://www.intellinews.com/chile-launches-latam-gpt-in-push-for-regional-ai-sovereignty-425563/); [CO/AI](https://getcoai.com/news/chile-develops-latam-gpt-a-50b-parameter-ai-model-for-latin-america/)
- Tech Policy Press frames it as navigating "the gap between regional aspiration and market realities" — [Tech Policy Press](https://www.techpolicy.press/latamgpt-navigates-the-gap-between-regional-aspiration-and-market-realities)

**Australia**
- Maincode (Melbourne) announced Matilda Aug 2025; trained partly on public-domain data (e.g. Project Gutenberg) despite "sovereign Australian data" marketing; dropped the "sovereign" label; no plan to release weights — [ACS Information Age](https://ia.acs.org.au/article/2025/maincode-debuts-matilda-ai-after-ditching--sovereign--label.html)
- July 30 2026: Matilda chat model and coding agent opened for wider beta — [Cyber Daily](https://www.cyberdaily.au/digital-transformation/13980-melbourne-startup-maincode-announces-widespread-access-of-matilda-artificial-intelligence-coding-agent)
- Kangaroo LLM (announced Sept 2024 as "first home-grown, open-source LLM"): no detailed update since; as of Aug 2025 not a trained, benchmarked or released model — [ACS Information Age](https://ia.acs.org.au/article/2025/maincode-debuts-matilda-ai-after-ditching--sovereign--label.html); [MarkTechPost Aug 2025](https://www.marktechpost.com/2025/08/28/australias-large-language-model-landscape-technical-assessment/)
- Sovereign Australia AI (Simon Kriss, Troy Nielson) set up an A$10M copyright fund to license training data — [Business News Australia](https://www.businessnewsaustralia.com/articles/sovereign-australia-ai-copyright-fund-to-train-models.html); [Forbes Australia](https://www.forbes.com.au/covers/entrepreneurs/not-bogan-ai-inside-the-push-to-build-a-sovereign-australian-brain/)

**Africa**
- InkubaLM (Lelapa AI, South Africa, Aug 2024): 0.4B parameters, trained from scratch on 2.4B tokens, five languages (Swahili, Yoruba, isiXhosa, Hausa, isiZulu); compute credits from Microsoft AI4Good — [arXiv 2408.17024](https://arxiv.org/abs/2408.17024); [Hugging Face](https://huggingface.co/lelapa/InkubaLM-0.4B)
- Lelapa AI total disclosed funding ≈ US$2.5M (2023 seed; Mozilla Ventures, Atlantica Ventures, angels incl. Jeff Dean); no new 2026 round found; on Dec 18 2026 it was one of 11 startups picked (from 1,250+) for the Askya AI Growth programme — [Tracxn](https://tracxn.com/d/companies/lelapa-ai/__9srW_PDa-AS9Sts08WDTsnbZyzLI3Zqcj68wOcbuptE); [iAfrica](https://iafrica.com/lelapa-ai-and-hasab-ai-among-11-african-startups-picked-for-askya-ai-growth-programme/)
- 2025: Buzuzu-Mavi Challenge (Lelapa + Zindi) shrank InkubaLM by 75% — [Africanews](https://www.africanews.com/2025/05/31/african-ai-talent-shrinks-continents-first-multilingual-language-model-by-75)
- South Africa's Draft National AI Policy 2026 was withdrawn on Apr 26 2026 after AI-hallucinated citations were found in it — [Wikipedia](https://en.wikipedia.org/wiki/Draft_South_Africa_National_Artificial_Intelligence_(AI)_Policy_2026)
- Observer Global AI Index (Dec 2025): Egypt, South Africa and Ghana lead Africa — [Ecofin Agency](https://www.ecofinagency.com/news-digital/0912-51218-egypt-south-africa-and-ghana-lead-africa-in-global-ai-competitiveness-the-observer)

### Inferences
- Tiering within this group: Brazil (sustained, state-funded, a company on its 4th model generation) > Chile/LatamGPT (shipped once, public-good project, fine-tune scale) > Australia (private beta, weak state support) > Africa (small-language-model research, grant/credit-funded).
- None of these has compute or capital within two orders of magnitude of Cohere, let alone US/China labs; their viability rests on language/locale specialisation and price, not general capability.
- Whether Sabiá-4 is trained from scratch or adapted from an open base was not established here; the Laitz quote suggests Maritaca is conscious of the dependency trade-off.

### Gaps
- No Maritaca funding/valuation figures; no independent Sabiá-4 benchmark.
- No 2026 status found for Kangaroo LLM, Nigeria's N-ATLAS, Egypt's national LLM, Cassava/Nvidia African AI factory, or Amazônia IA specifics.
- LatamGPT: no post-launch usage or v2 data; parameter count and base model conflict across sources.
- PBIA disbursement to date (vs R$23bn headline) not found.

---

## B1. Notable AI models by country (Stanford AI Index / Epoch AI)

### Takeaway
Outside the US and China, only South Korea reaches a meaningful count of "notable" models in 2025 (8); every other country is at 0–1 per year by Epoch's criteria, with the UK inflated/deflated by how Google DeepMind is attributed.

### Cited Findings
| Country | Notable models 2025 (AI Index 2026 / Epoch) | 2026 YTD (Epoch via blog) | Note |
|---|---|---|---|
| USA (benchmark) | 59 (AI Index) / 64 (Epoch page) / "50" in several press reports | 49 | conflict |
| China (benchmark) | 35 / "30" in press | 29 | conflict |
| South Korea | 8 | 5 | 3rd worldwide |
| France | 1 (Mistral OCR) | n/a | 3 "large-scale" since Jan 2025 |
| United Kingdom | 1 in AI Index chart (SPAR3D); 11 since Jan 2025 in another Epoch cut | n/a | 60 of 63 Google DeepMind models filed under US |
| Singapore | n/a | 1 | |
| Canada, Russia, Germany, Israel, Brazil, Australia, Africa | no figure found | n/a | |

- US 59, China 35, South Korea 8 (AI Index 2026) — [MIT CSAIL on X](https://x.com/MIT_CSAIL/status/2100978236259746257)
- US 64, China 35, South Korea 8 (Epoch-based page) — [aiadoption.org](https://aiadoption.org/data/notable-ai-models-by-country/)
- Several outlets instead report US 50, China 30 (China doubling from 15) — [SiliconANGLE Apr 13 2026](https://siliconangle.com/2026/04/13/stanford-hais-2026-ai-index-reveals-china-u-s-now-neck-neck-race-global-dominance/); [The Next Web](https://thenextweb.com/news/stanford-ai-index-2026-china-us-performance-gap)
- France 1 notable (Mistral OCR, Mar 2025) despite Mistral releasing 26 models in 20 months; UK 11; DeepMind attribution note; chart runs to Sept 8 2026 **[secondary]** — [Second Talent](https://www.secondtalent.com/resources/countries-that-build-the-most-ai-models/)
- 2026 YTD: US 49, China 29, South Korea 5, Singapore 1 **[secondary]** — [Uvik](https://uvik.net/blog/top-countries-in-ai-development/)
- Industry produced >90% of notable frontier models in 2025; US–China top-model performance gap 2.7% — [Stanford HAI 2026 AI Index](https://hai.stanford.edu/ai-index/2026-ai-index-report)

### Inferences
- "Notable model" counts under-represent countries whose labs ship many product models that Epoch does not flag (Mistral, Cohere), so this metric alone would rank Korea far above France/Canada, which other metrics do not support.

### Gaps
- Could not open the AI Index 2026 chapter 1 or Epoch's database to resolve the 59/64/50 discrepancy or obtain the full country list (Canada, Israel, Germany, India, UAE etc.).

---

## B2. Private AI investment by country (AI Index 2026, calendar 2025)

### Takeaway
Excluding the US and China, five countries cluster at US$4–6bn of private AI investment in 2025 — UK, France, Canada, India, Germany — i.e. each about 1.5–2% of the US figure.

### Cited Findings
| Rank (ex-US/China) | Country | 2025 private AI investment (US$bn) |
|---|---|---|
| benchmark | USA | 285.9 |
| benchmark | China | 12.4 |
| 1 | United Kingdom | 5.90 |
| 2 | France | 4.36 |
| 3 | Canada | 4.28 |
| 4 | India | 4.09 |
| 5 | Germany | 3.89 |

- US $285.9bn, 23.1× China's $12.4bn; report cautions private data understates China because state guidance funds are excluded; California alone $218bn — [Stanford HAI 2026 AI Index](https://hai.stanford.edu/ai-index/2026-ai-index-report); [Quartz](https://qz.com/stanfords-big-ai-report-is-out-heres-what-to-know)
- UK 5.90, France 4.36, Canada 4.28, India 4.09, Germany 3.89 **[secondary; consistent across several sites]** — [litslink](https://litslink.com/ai-map); [i10x](https://i10x.ai/news/data/ai-country-compare); [Quantumrun](https://www.quantumrun.com/consulting/ai-investment-by-country/)

### Inferences
- A single round can move a country's ranking: Cohere's 2026 Series E (target up to C$7bn) alone exceeds Canada's entire 2025 total, so the 2026 figures (AI Index 2027) will likely reorder ranks 1–5.

### Gaps
- Ranks 6+ (Israel, South Korea, UAE, Singapore, Sweden, etc.) and cumulative 2013–2025 totals not retrieved. No Russia figure.

---

## B3. AI compute capacity / supercomputers by country

### Takeaway
Compute is the most concentrated dimension: the US holds roughly 72–75% of tracked AI compute, China ~10–15%, the entire EU ~5%; no other single country exceeds ~2–3%. Only ~32–34 countries host any public-cloud AI compute at all.

### Cited Findings
- Epoch AI GPU-cluster data (May 2025): US ≈ three-quarters of global GPU cluster performance, China ≈ 15%; dataset covers an estimated 10–20% of global capacity (Mar 2025) — [Epoch AI](https://epoch.ai/data-insights/ai-supercomputers-performance-share-by-country); [arXiv 2504.16026](https://arxiv.org/pdf/2504.16026)
- Epoch AI chip-import data (cumulative since 2022, mid-2026): US 72.2%, China 9.6%, EU 5.1%, Malaysia 2.4%, India 1.6%, Japan 1.6%, rest of world 7.5%; US share of *new* compute rose from 60% (2024) to 78% (H1 2026) **[secondary]** — [Dealroom](https://dealroom.co/news/167570-us-holds-72-of-global-ai-compute-eu-trails-at-5/); [OfficeChai](https://officechai.com/ai/the-uss-share-of-new-compute-has-risen-from-60-in-2024-to-78-in-first-half-of-2026/)
- TOP500, Nov 2026 (68th list, released Nov 16 2026 at SC26): China's LineShine No. 1 at 2.198 EF; only 27 new systems (5.4%), the lowest turnover ever, as new hardware goes to AI data centres rather than listed HPC; entry threshold 2.857 PF — [TOP500](https://top500.org/); [HPCwire](https://www.hpcwire.com/2026/11/16/no-change-at-the-top-of-top500-lineshine-still-no-1/); [Tom's Hardware](https://www.tomshardware.com/tech-industry/supercomputers/china-retains-fastest-supercomputer-in-the-world-crown-as-ai-data-centers-soak-up-new-hardware-top500-records-fewest-new-systems-in-33-years)
- TOP500 Nov 2026 by country **[secondary]**: US 163 systems (~7,400 PF aggregate), Germany 47, Japan 46, China 18 (~2,357 PF); Japan, Italy, Germany each ~1,500 PF; 47 countries have ≥1 system — [mappr](https://www.mappr.co/?p=101101)
- Oxford (Hawkins, Lehdonvirta, Wu) "compute sovereignty" census: only 32–34 countries (count varies by report) host public AI compute; only the US, China and a handful of European countries qualify as compute-sovereign under the authors' definition — [ITPro](https://www.itpro.com/infrastructure/ai-infrastructure-global-divide); [Deloitte TMT Predictions 2026](https://www.deloitte.com/us/en/insights/industry/technology/technology-media-and-telecom-predictions/2026/tech-sovereignty.html)
- Tony Blair Institute: Omdia audit of 55 countries on 25 compute indicators ("State of Compute Access"); Jan 2026 paper argues no country can be fully self-sufficient in AI — [TBI State of Compute Access](https://www.institute.global/insights/tech-and-digitalisation/state-of-compute-access-how-to-bridge-the-new-digital-divide); [TBI Sovereignty in the Age of AI](https://institute.global/insights/tech-and-digitalisation/sovereignty-in-the-age-of-ai-strategic-choices-structural-dependencies)
- Country-specific datapoints from Part A: Russia's Sber+Yandex ≈ "a couple of tens of thousands" of Nvidia accelerators — [Habr](https://habr.com/ru/articles/1039834/); Brazil's planned AI supercomputer ~7.2 thousand PF — [Agência Gov](https://agenciagov.ebc.com.br/noticias/202612/pbia-inteligencia-artificial-verde-amarela-para-um-brasil-soberano); Canada's C$705M public supercomputer at application stage — [Government of Canada](https://www.canada.ca/en/innovation-science-economic-development/news/2026/04/canada-launches-national-initiative-to-build-large-scale-ai-supercomputing-capacity.html)

### Inferences
- TOP500 is an increasingly poor proxy for AI capacity (China under-reports, AI clusters don't submit). Epoch's chip-import shares are the best available cross-country proxy but lump the EU together and do not single out Canada, Korea, UK, UAE, Saudi Arabia.
- Location of compute ≠ control: Malaysia's 2.4% is largely foreign-owned capacity, which matters for "sovereign" model-development capability.

### Gaps
- No per-country breakdown for individual EU states, UK, Canada, South Korea, Gulf states from Epoch (pages unreachable). TOP500 country shares for Canada/Russia/Brazil/Australia Nov 2026 not retrieved. TBI audit date/rankings unverified.

---

## B4. Global indices and talent

### Takeaway
Composite indices agree on the leading group outside the US/China/Japan — Singapore, UK, South Korea, France, Israel, Canada, Germany, UAE, India — but disagree on order depending on whether scale (Stanford: India 3rd) or intensity (Observer: Singapore 3rd) is weighted. No "Tortoise 2026" edition was found; the index is now the Observer Global AI Index (latest: Dec 4 2025).

### Cited Findings
**Observer (formerly Tortoise) Global AI Index — Dec 4 2025, 93–94 countries**
| Rank | Country | Score (where reported) |
|---|---|---|
| 1 | USA (benchmark) | 100 |
| 2 | China (benchmark) | — |
| 3 | Singapore | 40 |
| 4 | United Kingdom | — |
| 5 | South Korea | 36 |
| 6 | France | 35 |
| 7 | Israel | — |
| 8 | Canada | — |
| 9 | Germany | — |
| 10 | UAE | — |
| 11–20 | Japan, Switzerland, Netherlands, Saudi Arabia, Finland, Taiwan (16), India (17; score 21), Denmark, Sweden, Norway | |
- Ranking list — [Taiwan News](https://www.taiwannews.com.tw/news/6261005); [Taipei Times Dec 9 2025](https://www.taipeitimes.com/News/front/archives/2025/12/09/2003848558); scores **[secondary]** — [Second Talent](https://www.secondtalent.com/resources/countries-leading-ai-development/). A lower-reliability page gives a different order (Canada 5th) — [Truehost](https://truehost.co.ke/which-country-is-no-1-in-ai-2026/)
- Tortoise 2024 edition (for comparison; 83 countries, 122 indicators): US 100, China 54, Singapore 32, UK 30, France 28 — [lovemoney](https://www.lovemoney.com/gallerylist/387823/the-worlds-ai-superpowers-ranked)

**Stanford HAI Global AI Vibrancy Tool**
- 2025 edition (published Nov 24 2025, data through 2024): US 78.6, China 36.95, India 21.59 (3rd), South Korea 17.24 (4th), UK 16.64 (5th) **[single secondary source]** — [AffairsCloud](https://affairscloud.com/stanfords-global-ai-vibrancy-tool-2025-usa-tops-india-ranks-3rd/); [Stanford HAI](https://hai.stanford.edu/ai-index/global-vibrancy-tool)
- 2024 edition top 10 (36 countries): US, China, UK, India, UAE, France, South Korea, Germany, Japan, Singapore — [Campus Technology Nov 2024](https://campustechnology.com/articles/2024/11/21/united-states-leads-in-stanford-hai-global-ai-ranking.aspx); [Stanford HAI](https://hai.stanford.edu/news/global-ai-power-rankings-stanford-hai-tool-ranks-36-countries-in-ai)

**Other 2026 indices**
- IMD 2026 World Digital and AI Ranking: Singapore and the Netherlands follow the US in the top three **[secondary]** — [IBTimes AU](https://ibtimes.com.au/top-countries-leading-global-ai-race-2026-1872582)
- WITSA Global AI Index 2026 covers 128 economies — [WITSA](https://www.witsa.org/event/witsa-global-ai-index-2026)

**Talent**
- AI Index 2026: inflow of AI researchers/developers to the US down 89% since 2017 and 80% in the last year; top AI authors per 100,000 inhabitants: Switzerland 110.5, Singapore 109.5 — [Startupticker](https://www.startupticker.ch/en/news/stanford-ai-index-2026-switzerland-ranks-first-in-ai-talent); [AI Funding Tracker](https://aifundingtracker.com/ai-talent-statistics/)
- Carnegie (successor to MacroPolo tracker, Sept 2026): China's share of top AI researchers (NeurIPS/ICML/ICLR authors) rose from 27.1% (2022) to 40.6% (2025); another passage: China 41% vs US 34% of elite talent — [Carnegie PDF](https://assets.carnegieendowment.org/files/Ma_AI%20Talent-2026.pdf); [ValueAdd VC summary](https://valueaddvc.com/pulse/china-leads-us-ai-talent-carnegie-2026)
- MacroPolo Global AI Talent Tracker 2.0 (2022 data — dated): 42% of top-tier researchers work outside their home country; US- and Chinese-origin researchers are 75% of top-tier talent at US institutions (58% in 2019) — [MacroPolo](https://macropolo.org/interactive/digital-projects/the-global-ai-talent-tracker/)

### Inferences
- A consensus "second tier" for domestic AI capacity outside US/China/Japan: UK, South Korea, France, Canada, Germany, India, Israel, Singapore, UAE (+ Saudi Arabia, Netherlands, Switzerland on some measures). Russia, Brazil, Australia and all African states are absent from every top-15 found.
- With US+China holding ~75% of top-tier researchers (Carnegie 2025), the remaining ~25% is spread thinly; talent density leaders (Switzerland, Singapore) are not the same countries that field LLM developers.

### Gaps
- No Tortoise/Observer 2026 edition located (if one was published in Dec 2026 it did not surface). Full score table unavailable.
- Country shares for third-ranked and lower countries in the Carnegie/MacroPolo data (UK, Canada, Korea, India, Russia) not retrieved.
- Vibrancy Tool 2025 ranks 6–10 not found; Russia/Brazil/Canada positions unknown.

---

## B5. Non-US/China/Japan models on leaderboards (LMArena, Artificial Analysis)

### Takeaway
On public leaderboards at end-2026 the frontier is exclusively US and Chinese. The best-placed third-country models are France's Mistral (roughly 100–130 Elo below the top on LMArena) and Canada's Cohere (roughly 180–220 below); no Russian, Brazilian, Australian or African model was found on either leaderboard.

### Cited Findings
- LMArena text, Dec 2026 (third-party aggregators; mutually inconsistent): top ≈ 1530–1550 Elo (GPT-6.3 Astra 1550 / Gemini 4 Carbon 1539 / Claude Mythos 5 1531 depending on the page); Mistral Large 3 ≈ 1414–1429 (rank cited anywhere from 15 to ~85); Mistral Large 4 ≈ 1414 (rank 111 on one page, rank 62 on another); Cohere Command A ≈ 1331–1354 **[secondary, low confidence]** — [noometry](https://noometry.com/benchmarks/arena-text); [metatext](https://metatext.io/benchmarks/lmarena-elo); [swfte](https://www.swfte.com/lmarena); [LMArena dataset](https://huggingface.co/datasets/lmarena-ai/leaderboard-dataset)
- Artificial Analysis (Apr 30 2026): the top 10 open-weights models on its Intelligence Index are all from China-based labs — [Artificial Analysis](https://www.artificialanalysis.ai/articles/recent-open-weights-model-launches)
- Open-weight leaders (blog snapshot): Kimi K3 60, GLM-5.3 60, Qwen3.8 58, GLM-5.3-Flash 57; top proprietary 63.1 (Aug 2026 snapshot, index v4.x); a newer v5 index exists with a different leader — scores not comparable across versions **[secondary]** — [ai2.work](https://ai2.work/blog/chinese-labs-own-the-open-weight-leaderboard-glm-deepseek-qwen); [Artificial Analysis trends](https://artificialanalysis.ai/trends)
- Leading US open-weight models score only 26–30 on the same index, i.e. open-weight leadership is Chinese — [Artificial Analysis trends](https://artificialanalysis.ai/trends)
- Artificial Analysis offers a by-country trends view; OECD.AI republishes its data — [OECD.AI](https://oecd.ai/en/artificial-analysis-data/)

### Inferences
- For ranking purposes, "has a model on a global leaderboard at all" separates France and Canada (and, per other researchers' scope, Korea/UAE/India/Israel/Germany) from Russia, Brazil, Australia and Africa, whose models are benchmarked only domestically or self-reported.
- Third countries compete on open weights, deployment sovereignty and language coverage rather than on leaderboard rank; Command A+ (Apache 2.0, two-H100 footprint) and GigaChat 4 37B (1–2 GPUs) both illustrate the efficiency-over-frontier positioning.

### Gaps
- Could not open lmarena.ai or artificialanalysis.ai directly, so no authoritative rank/score for Mistral, Cohere, or any Korean/Emirati/Indian model; the numbers above should be re-verified.
- No Artificial Analysis Intelligence Index scores by country retrieved for non-US/China labs.

---

## Synthesis table for ranking (countries in this note's scope; other countries are covered by parallel researchers)

| Country | Train-from-scratch LLM developer(s) | 2026 flagship | Global leaderboard presence | 2025 private AI inv. (US$bn) | Compute position | State programme | Sustained? |
|---|---|---|---|---|---|---|---|
| Canada | Cohere (now merged w/ Aleph Alpha) | Command A+ (218B MoE, May 2026) | Yes (LMArena ~1330–1350) | 4.28 | Rented neocloud + C$2bn+ programme; public supercomputer pending | AI for All (June 2026); state equity in Cohere | Yes — single-firm dependent |
| Russia | Sber, Yandex (T-Bank/MTS fine-tune Qwen) | GigaChat 4 (Nov 2026); Alice AI | No | n/a | ~20–30k Nvidia accelerators (est.), embargoed; DCs struck Oct 2026 | AI strategy to 2036; Sber ≥RUB 500bn supercomputer | Yes — constrained, gap widening |
| Brazil | Maritaca AI (+ SoberanIA, AmazonIA, Juru) | Sabiá-4 / Sabiá-4 Thinking (2026) | No | n/a | Santos Dumont upgrade; ~R$1bn AI supercomputer planned | PBIA R$23bn to 2028 | Yes — small scale |
| Chile / LatAm | CENIA (LatamGPT, Llama-based per one source) | LatamGPT (Feb 2026) | No | n/a | US$4.5–10M cluster | Public consortium | Uncertain |
| Australia | Maincode | Matilda (beta, July 2026) | No | n/a | n/a | Minimal | Weak |
| Africa (SA etc.) | Lelapa AI | InkubaLM 0.4B (2024) | No | n/a | Donated cloud credits | SA AI policy withdrawn Apr 2026 | Research-scale only |

(All cells are sourced in the corresponding sections above.)
