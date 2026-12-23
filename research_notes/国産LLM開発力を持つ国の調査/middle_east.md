# Middle East (UAE, Saudi Arabia, Israel, Qatar, Turkey): capacity to keep developing domestic LLMs — state as of December 2026

> Method note: findings come from web-search result summaries gathered 23 Dec 2026. Full-page fetches of thenationalnews.com and en.globes.co.il were blocked by the session network, so figures attributed to those outlets were read from search snippets, not the full articles. Developer benchmark claims are self-reported unless stated otherwise.

## 1. Main developers and latest models — how competitive vs. US/Chinese models?

### Takeaway
The UAE is the only country in the region with several institutions (TII, MBZUAI/IFM, G42/Inception) shipping from-scratch or openly-documented models on a regular cadence in 2026, but these are small-to-mid-size (7B–70B) open models, strongest in Arabic and efficiency niches, not frontier-class. Saudi Arabia has one flagship (ALLaM 34B, 2025) with no successor found in 2026; Israel's only commercial foundation-model maker, AI21, stopped developing its Jamba models in May 2026; Qatar and Turkey produce language-specific models at research/national-project scale.

### Cited Findings
**UAE**
- MBZUAI launched K2 Think V2 on 27 Jan 2026: a 70-billion-parameter reasoning system built on its K2-V2 base model, described as "fully sovereign" and open end-to-end (pre-training data, curation, post-training, evaluation); developed with G42 and Cerebras — [MBZUAI](https://mbzuai.ac.ae/news/mbzuai-launches-k2-think-v2-uaes-fully-sovereign-next-generation-reasoning-system/); [PYMNTS](https://www.pymnts.com/artificial-intelligence-2/2026/uaes-mbzuai-launches-fully-sovereign-ai-model/)
- The original K2 Think (Sept 2025) was positioned by MBZUAI as a smaller system to rival OpenAI and DeepSeek reasoning models — [The National, 9 Sep 2025](https://thenationalnews.com/future/technology/2025/09/09/uaes-mbzuai-launches-k2-think-a-smaller-ai-system-to-rival-openai-and-deepseek)
- Jais 3 (MBZUAI's Institute of Foundation Models + G42's Inception42) launched autumn 2026: Arabic-native family for speech, writing and agents, built on "K2 Horizon", described as IFM's fully open-source foundation model fleet released September 2026. At 7B parameters the average score on IFM/Inception42's own Arabic evaluations rises from 56.4 (K2 Horizon base) to 79.6 — [Gulf News](https://gulfnews.com/uae/uae-launches-jais-3-arabic-native-ai-for-speech-writing-and-agents-1.500711935); dialect handling and English-term retention in speech — [Khaleej Times](https://www.khaleejtimes.com/uae/abu-dhabi-arabic-ai-jais-3-dialects)
- Jais 2 (late 2025) was released by Inception, Cerebras and MBZUAI as an open-weight Arabic LLM — [Zawya press release](https://www.zawya.com/en/press-release/companies-news/inception-cerebras-and-mbzuai-release-jais-2-the-next-generation-of-the-worlds-leading-arabic-open-weight-llm-p4t3stm0)
- TII released new Falcon models on 18 Jan 2026: Falcon H1 Arabic (hybrid Mamba-Transformer architecture) and Falcon H1R 7B reasoning model using "DeepConf" confidence-aware reasoning; TII claims it is the best 7B model globally and outperforms larger models — [TII](https://www.tii.ae/node/3961); [Bernama press release](https://bernama.com/en/press/news.php?id=2509354)
- Falcon H1 topped a "global sovereign AI index" (Counterpoint Research's Sovereign AI LLM Index, which also lists K2 Think V2 among leading sovereign models) — [Middle East AI News](https://www.middleeastainews.com/p/falcon-h1-tops-new-global-sovereign)
- Older context: Falcon 2 11B (May 2024) was pitched against Meta's Llama and OpenAI — [Bloomberg, 13 May 2024](https://www.bloomberg.com/news/articles/2024-05-13/uae-releases-new-falcon-ai-model-11b-to-rival-meta-s-llama-openai-and-google)

**Saudi Arabia**
- HUMAIN Chat launched in Saudi Arabia in Aug 2025, powered by ALLaM 34B; HUMAIN says the model was trained on 8+ petabytes of data and refined by 600+ domain experts and 250 evaluators, and that Cohere ranked it the top Arabic LLM in the region (company claim) — [Saudi Gazette](https://saudigazette.com.sa/article/654444/SAUDI-ARABIA/HUMAIN-launches-Arabic-first-AI-app-HUMAIN-Chat-powered-by-ALLAM-34B); [Arab News](https://www.arabnews.com/node/2613023/amp)
- An academic UI-level evaluation of ALLaM 34B via HUMAIN Chat exists (Aug 2025) — [arXiv 2508.17378](https://arxiv.org/abs/2508.17378v1)
- Nvidia's Nemotron open models are being used in training ALLaM, per coverage of the HUMAIN–Nvidia partnership (Nov 2025) — [TechAfrica News](https://techafricanews.com/2025/11/20/humain-and-nvidia-to-deploy-600000-gpus-across-saudi-arabia-and-beyond/)
- HUMAIN and xAI planned to deploy xAI's Grok models in Saudi Arabia alongside a joint 500 MW data centre — [Wamda, Feb 2026](https://www.wamda.com/index.php/en/2026/02/humain-takes-significant-minority-stake-xai-3-billion-series-e)

**Israel**
- AI21 Labs announced on ~18 May 2026 it was laying off about 60% of staff (roughly 110 of ~180) after acquisition talks, most recently with Nebius, collapsed; it halted development of the Jamba model family and ended sale of standalone language models to focus on its Maestro agent-orchestration platform — [Globes](https://en.globes.co.il/en/article-1001543241); [Ynet](https://www.ynetnews.com/business/article/skkze8ujfx)
- Nebius instead signed a Maestro deal worth tens of millions of dollars in an acquihire-style arrangement — [Calcalist](https://www.calcalistech.com/ctechnews/article/rjwumhukfx)
- Background: Calcalist reported on 30 Dec 2025 that Nvidia was in advanced talks to buy AI21 for up to $3bn, primarily as an acquihire; AI21 was valued at $1.4bn in 2023 — [SiliconANGLE](https://siliconangle.com/2025/12/30/report-nvidia-acquire-llm-startup-ai21-labs-3b/); AI21 later denied holding acquisition talks with Nvidia — [Globes](https://en.globes.co.il/en/article-1001531815)
- Calcalist reported co-founder Amnon Shashua leaving AI21 after nine years (article dated 7 Jul 2026; not verified against a primary source) — [Calcalist](https://www.calcalistech.com/ctechnews/article/by34n00tjfl)

**Qatar**
- Fanar 2.0, "Qatar's sovereign Arabic-centric generative AI platform" by QCRI/Hamad Bin Khalifa University, documented in an arXiv paper of 17 Mar 2026; gains over Fanar 1.0 of +7.3 points on ArabicMMLU and +7.6 on MMLU — [arXiv 2603.16397](https://arxiv.org/abs/2603.16397); [HBKU](https://www.hbku.edu.qa/en/news/hbku-releases-enhanced-flagship-generative-ai-platform)
- QCRI's executive director said in Dec 2025 that Fanar 3.0 would be released in December 2026 — [The Peninsula](https://thepeninsulaqatar.com/article/10/12/2025/fanar-20-a-major-leap-in-arabic-ai-technology)

**Turkey**
- Turkey launched an open-weight Turkish model family, BİLGE, on 11 Dec 2026, intended for domestic startups and developers to build products on — [Anadolu Agency](https://aa.com.tr/en/turkiye/turkiye-launches-open-weight-turkish-ai-model-bilge/4155645)
- T3 AI (T3 Foundation + drone maker Baykar) launched in beta in July 2025 — [Anadolu Agency](https://www.aa.com.tr/en/turkiye/turkish-large-language-model-t3-ai-launches-beta-version/3628696)
- Kumru (by private firm VNGRS): 7.4B parameters, trained from scratch on 300B Turkish tokens / 500 GB; a 2B open version also released — [yuzde100yerli](https://www.yuzde100yerli.com/en/turkiyeye-ozel-yapay-zeka-sifirdan-gelistirilen-ilk-milli-dil-modeli-kumru-tanitildi)
- Turkey's AI Action Plan references TÜBİTAK, T3/Baykar, and HAVELSAN's 9B-parameter model, and aims at a common LLM across Turkic languages with shared compute among Organization of Turkic States partners — [Invest in Türkiye](https://agencyadm.invest.gov.tr/en/News/News-from-Turkey/Pages/turkiye-unveils-ai-action-plan-artificial-intelligence-summit.aspx)
- A Turkish-specific LLM project has been allocated EuroHPC compute — [EuroHPC JU](https://www.eurohpc-ju.europa.eu/turkish-specific-large-language-model-information-processing-and-contextual-analysis_en)

**Benchmark (US/China)**
- Stanford AI Index 2026: US produced 59 notable models in 2025 vs. 35 for China (secondary summaries give 50 vs 30); South Korea 8. No UAE/Saudi/Israel counts surfaced in search — [Stanford HAI, R&D chapter](https://hai.stanford.edu/ai-index/2026-ai-index-report/research-and-development)

### Inferences
- Regional models sit at 7B–70B parameters and compete in "best small model", "best Arabic model" and "sovereign/open" categories; none is claimed even by its developer to match frontier US/Chinese general-purpose models.
- Jais 3 being built on IFM's own K2 Horizon base (rather than a foreign base) signals the UAE has consolidated a full in-house pipeline; Fanar 2 reportedly relying on a Google Gemma base (unverified) and ALLaM using Nvidia Nemotron suggest Qatar and Saudi Arabia are less self-contained.
- With AI21's exit from model-making, Israel has no known commercial general-purpose foundation-model developer as of December 2026; its strength is applied AI and chip design, not LLMs.

### Gaps
- No independent third-party benchmark placing Falcon, K2 or Jais against current GPT/Claude/Gemini/DeepSeek/Qwen releases was found; all performance claims are the developers' own or from a Counterpoint "sovereign" index whose methodology was not checked.
- No evidence of a 2026 ALLaM successor was found; whether one exists is unconfirmed.
- Fanar 3.0's actual release (planned Dec 2026) not confirmed. The claim that Fanar 2 is a 27B model on Gemma 3 appears only in unofficial LinkedIn posts.
- Exact Jais 3 / K2 Horizon release dates are inconsistent across sources (September–October 2026).
- Nothing found on Safe Superintelligence's Tel Aviv office staffing or output in 2026.
- No reliable source on Aramco's own model work (beyond its HUMAIN stake) or on SDAIA's current role in ALLaM.

## 2. Compute: data centres, chips, energy

### Takeaway
Gulf compute is real and arriving in 2026 — the first 200 MW of the Abu Dhabi UAE–US AI campus finished construction and entered commissioning in December 2026 and HUMAIN began receiving Nvidia chips at the end of 2025 — but it is built on US chips, largely for US tenants, and the delivered scale is still far below headline gigawatt targets. Israel's national compute is two orders of magnitude smaller.

### Cited Findings
- Stargate UAE (announced May 2025): 1 GW cluster in Abu Dhabi by OpenAI, Oracle, Nvidia, Cisco and G42, built by Khazna, inside a planned 5 GW UAE–US AI campus; first 200 MW originally expected in 2026 — [OpenAI](https://openai.com/index/introducing-stargate-uae); [The Register](https://www.theregister.com/2025/05/23/stargate_uae/)
- 8 Dec 2026: construction of the first 200 MW (two buildings) completed and commissioning begun; G42 says the capacity originally envisaged for Stargate UAE remains part of phase one of the campus — [Khaleej Times](https://www.khaleejtimes.com/uae-us-ai-campus-construction-of-first-200mw-completed-commissioning-phase-begins); [The National](https://www.thenationalnews.com/future/technology/2026/12/08/uaeus-ai-campus-completes-two-buildings-for-first-200-megawatts/)
- Earlier guidance (Dec 2025) was that the 200 MW would be ready in Q3 2026 — i.e. it slipped by roughly a quarter — [The National, 5 Dec 2025](https://www.thenationalnews.com/business/2025/12/05/stargate-uaes-first-phase-to-be-completed-in-third-quarter-of-2026)
- Epoch AI's tracker projects the full 1 GW of IT power operational around Jan 2028 (estimate) — [Epoch AI](https://epoch.ai/data/data-centers/satellite-explorer/OpenAIOracleStargateAbuDhabi)
- HUMAIN began building data centres in Riyadh and Dammam (initially ~100 MW each) for an early-2026 launch; an initial batch of 18,000 Nvidia Blackwell chips was allocated — [Bloomberg, 25 Aug 2025](https://www.bloomberg.com/news/articles/2025-08-25/saudi-s-humain-to-open-data-centers-with-us-chips-in-early-2026)
- HUMAIN received its first shipment of the latest Nvidia chips (reported 30 Dec 2025) — [Saudi Gazette](https://saudigazette.com.sa/article/657795)
- Oct 2026: HUMAIN and Nvidia expanded their deal with an 84 MW multi-phase rollout, starting Q4 2026 with 14 MW of Blackwell systems (~6,000 GPUs), later phases on Vera Rubin — [The National, 22 Oct 2026](https://www.thenationalnews.com/future/technology/2026/10/22/saudi-arabias-humain-expands-nvidia-deal-with-84mw-ai-computing-plan/); [Data Centre Magazine](https://datacentremagazine.com/news/humain-and-nvidia-expand-saudi-ai-factory-pipeline-by-84mw)
- HUMAIN targets: 3 GW by 2030 and more than 6 GW by 2034 (per search summary of the Oct 2026 coverage above); Nov 2025 plan for up to 600,000 Nvidia GPUs across Saudi Arabia and beyond — [TechAfrica News](https://techafricanews.com/2025/11/20/humain-and-nvidia-to-deploy-600000-gpus-across-saudi-arabia-and-beyond/); original May 2025 partnership — [Nvidia](https://nvidianews.nvidia.com/news/humain-and-nvidia-announce-strategic-partnership-to-build-ai-factories-of-the-future-in-saudi-arabia)
- HUMAIN and xAI plan a joint 500 MW AI data centre in Saudi Arabia — [Wamda](https://www.wamda.com/index.php/en/2026/02/humain-takes-significant-minority-stake-xai-3-billion-series-e)
- CSIS: Saudi Arabia, Qatar and the UAE are collectively targeting 8–10 GW of AI compute and committed about $2.5 trillion to US-linked technology investment; low-cost Gulf energy makes them hard to replace in the global AI build-out — [CSIS](https://www.csis.org/analysis/if-compute-new-oil-war-gulf-significantly-raises-stakes)
- Israel: national AI supercomputer (built by Nebius) went live January 2026; programme allocates 1,000 Nvidia B200 accelerators over coming years; investment of over NIS 500m (~$135m) incl. NIS 160m government funding — [Israel Innovation Authority](https://innovationisrael.org.il/en/press_release/supercomputer-access-2026/); [TechRepublic](https://www.techrepublic.com/article/news-israel-ai-supercomputer/); [JNS](https://www.jns.org/nebius-to-build-jewish-states-national-ai-supercomputer/)
- Israel's cabinet set a national target of 100,000 AI chips on 16 Jun 2026 while about 1,000 were actually running; commentary notes land, power lines and permits in Israel take years — [Times of Israel blog (Alex Vainer)](https://blogs.timesofisrael.com/israel-wants-100000-ai-chips-it-runs-1000/)
- Israel is fast-tracking data-centre approvals in a bid to become an "AI superpower" — [Al Jazeera, 28 Nov 2026](https://www.aljazeera.com/news/2026/11/28/how-israel-is-fast-tracking-data-centres-in-bid-to-become-ai-superpower?isExternal=true)
- Qatar: a "$20bn AI ecosystem" with 14 data centres totalling 103 MW is cited only in LinkedIn posts (weak source) — [LinkedIn post](https://sa.linkedin.com/in/kashifiqbalarif)

### Inferences
- Delivered, confirmed sovereign-controlled training compute in the Gulf at end-2026 is in the tens-of-thousands-of-GPUs range (HUMAIN: 18,000 initial + ~6,000 in Q4 2026; G42/HUMAIN licences of 35,000 each), versus stated ambitions of hundreds of thousands. The 200 MW Abu Dhabi phase is primarily associated with OpenAI/Oracle, so how much of it is available to TII/MBZUAI/G42 model training is unknown.
- Israel's 1,000 (or up to ~4,000 leased) GPUs are enough for fine-tuning and small-model training, not frontier pre-training.

### Gaps
- No source confirmed the 200 MW phase is fully energised with chips installed, nor the split of capacity between OpenAI and UAE entities.
- No confirmation that HUMAIN's Riyadh/Dammam sites or the Q4 2026 14 MW phase actually went live on schedule.
- Israel supercomputer capacity is reported inconsistently (1,000 B200s vs. "about 4,000 processors leased from Nebius" in Globes coverage).
- Energy cost / grid-capacity figures per country were not retrieved.

## 3. Funding: sovereign wealth commitments

### Takeaway
Gulf funding is effectively unconstrained relative to model-development needs, but the bulk of the money goes into stakes in US labs and infrastructure rather than into domestic model R&D. Israel's public AI funding is an order of magnitude smaller and historically under-executed.

### Cited Findings
- MGX (founded 2024 by Mubadala and G42, chaired by Sheikh Tahnoon bin Zayed) holds stakes in OpenAI, Anthropic and xAI; it invested in Anthropic's $30bn Series G (Feb 2026) and $65bn Series H, and co-led OpenAI's $122bn round — [Bloomberg Law](https://news.bloomberglaw.com/tech-and-telecom-law/openai-anthropic-deals-power-abu-dhabis-100-billion-ai-bet); [Semafor, 1 Jun 2026](https://www.semafor.com/article/06/01/2026/uae-ups-pre-ipo-stake-in-anthropic); [Enterprise, 13 Feb 2026](https://enterpriseam.com/uae/2026/02/13/mgx-backs-anthropic-adding-to-a-rich-portfolio-that-includes-openai-and-xai/)
- MGX closed its Fund I at about $49–50bn in mid-2026 — [Semafor, 23 Jun 2026](https://www.semafor.com/article/06/23/2026/abu-dhabis-mgx-secures-50b-for-ai-investments); [Quartz](https://qz.com/abu-dhabi-mgx-ai-fund-49-billion-070126)
- Gulf News describes a ~$20bn gain on MGX's Anthropic position — [Gulf News](https://gulfnews.com/technology/from-data-centres-to-20b-anthropic-gain-inside-mgxs-ai-investments-1.500758462)
- HUMAIN: PIF retains 51%; Aramco takes the remaining stake, contributing about SAR 9.9bn ($2.6bn) in cash in 2026 plus AI, computing and digital assets — [Entrepreneur ME](https://mena.entrepreneur.com/business-news/pif-and-aramco-complete-humain-deal-to-expand-saudi-arabias-ai-capabilities)
- HUMAIN invested $3bn in xAI's Series E (Feb 2026), becoming a significant minority shareholder; the stake converted to SpaceX shares after the merger — [PR Newswire](https://tools.prnewswire.com/en-us/live/20823/release/20260218EN90442); [Semafor](https://www.semafor.com/article/02/18/2026/saudis-humain-invests-3b-in-elon-musks-xai)
- Israel: the National AI Directorate's 2026 budget is NIS 3bn per Globes, in a plan Globes headlined as "modest" — [Globes](https://en.globes.co.il/en/article-1001552634); Government Decision 4255 (16 Jun 2026) is a strategy document, not an appropriation — real multi-year money depends on the 2027 state budget; a State Comptroller audit found only NIS 220m of ~NIS 550m of the first-phase AI budget was actually spent — [Times of Israel blog](https://blogs.timesofisrael.com/israel-wants-100000-ai-chips-it-runs-1000/)

### Inferences
- HUMAIN's single cheque to xAI ($3bn) exceeds Aramco's entire 2026 cash contribution to HUMAIN ($2.6bn), illustrating that Gulf capital is weighted toward buying into US frontier labs rather than building rivals to them.
- Money is not the binding constraint for the UAE or Saudi Arabia; chips (US licences), talent and security are.

### Gaps
- No public figures for the R&D budgets of TII, MBZUAI's IFM, Inception/G42 or the ALLaM team specifically.
- No Qatar or Turkey public LLM-specific budget figures were found.

## 4. Talent

### Takeaway
The UAE is a strong net importer of AI talent (ranked 2nd globally in net AI talent migration in 2025) and depends on that inflow; Israel has dense home-grown talent but is recording net AI-talent outflow and shrinking local R&D share.

### Cited Findings
- Stanford AI Index 2026 (via secondary coverage): UAE ranked second globally for net AI talent migration in 2025, behind Luxembourg and ahead of Australia, Saudi Arabia and Switzerland; UAE AI talent concentration rose 100%+ (one report: 121%) from 2019 to 2025; Saudi Arabia has the highest female share of AI talent cited, 32.3% — [Middle East AI News](https://www.middleeastainews.com/p/uae-saudi-arabia-leadership-highlighted); [Entrepreneur ME](https://mena.entrepreneur.com/business-news/uae-ranked-among-worlds-top-ai-hubs-in-new-stanford-index)
- ALLaM 34B was refined with 600+ domain experts and 250 evaluators (company figure) — [Saudi Gazette](https://saudigazette.com.sa/article/654444/SAUDI-ARABIA/HUMAIN-launches-Arabic-first-AI-app-HUMAIN-Chat-powered-by-ALLAM-34B)
- Israel: a Calcalist commentary citing the Stanford AI Index says Israel has the highest negative AI-talent migration rate — [Calcalist](https://www.calcalistech.com/ctechnews/article/ryw4cookel); Statista also records negative net AI talent migration for Israel in 2024 — [Statista](https://www.statista.com/statistics/1622981/artificial-intelligence-net-talent-migration-in-israel)
- As of March 2026 only 62% of employees of private Israeli high-tech companies work in Israel, down from 69% in 2019; high-tech R&D jobs fell for the first time — [Ynet](https://www.ynetnews.com/business/article/hje7nfk0zg)
- Since 2023 more Israeli academics have left than returned, especially in STEM (CBS data) — [Ynet](https://www.ynetnews.com/article/hjsksgxxbg)
- Israel still leads globally in AI workforce concentration, but the growth rate of AI researchers/specialists is declining — [Ynet](https://www.ynetnews.com/business/article/hykjiyi1gg)
- Counterview: Israeli scientists go abroad temporarily for experience rather than leaving permanently — [i24NEWS](https://www.i24news.tv/en/news/innov-nation/artc-israeli-high-tech-faces-mounting-brain-drain-amid-ai-disruption-and-war-strain)
- AI21's 60% layoff released ~110 experienced LLM staff into the market in May 2026 — [Globes](https://en.globes.co.il/en/article-1001543241)

### Inferences
- UAE model development depends on continued inflow of foreign researchers; the 2026 Iran war (see section 6) is a plausible risk to that inflow, though no data on post-war talent movement was found.
- Israel's talent is absorbed mainly by multinational R&D centres and applied start-ups, not by a domestic foundation-model lab.

### Gaps
- No figures found on the nationality mix of TII / MBZUAI / IFM / HUMAIN research staff, or on MBZUAI and KAUST graduate output and retention.
- The Stanford figures here come from secondary coverage, not the report PDF.

## 5. Semiconductors and US export controls

### Takeaway
All regional model development runs on US-designed chips whose supply is a US policy decision. In 2026 Washington loosened that leash considerably for the UAE (licence-free access for G42/Core42 from July 2026), but the dependence itself — and its conditionality — is unchanged.

### Cited Findings
- May 2025 preliminary US–UAE deal: up to 500,000 of Nvidia's most advanced chips per year through 2027 (under negotiation at the time) — [Fortune, 13 May 2025](https://fortune.com/2025/05/13/us-mulls-letting-uae-buy-over-a-million-leading-nvidia-chips/)
- Oct 2025: Commerce issued the first Nvidia export licences for the UAE, worth "several billion dollars", after the UAE confirmed reciprocal investment plans in the US; the initial permits reportedly did not include chips for G42 — [Bloomberg](https://www.bloomberg.com/news/articles/2025-10-09/us-approves-several-billion-dollars-of-nvidia-nvda-ai-chip-sales-to-uae); [DCD](https://www.datacenterdynamics.com/en/news/department-of-commerce-issues-export-licenses-for-nvidia-chips-destined-for-the-uae/)
- Nov 2025: Commerce authorised G42 and HUMAIN each to buy the equivalent of up to 35,000 Nvidia Blackwell (GB300) chips, conditional on rigorous security and reporting requirements monitored by BIS — [US Commerce Department](https://commerce.gov/news/press-releases/2025/11/statement-uae-and-saudi-chip-exports)
- MEI (Jan 2026): the 35,000-chip authorisation is modest relative to gigawatt-scale ambitions; calls for public standards and a delivery timeline — [MEI](https://mei.edu/policymemo/us-authorizes-chips-for-the-uae-saudi-arabia-2/)
- 10 Jul 2026 (Reuters via Al-Monitor): BIS moved the UAE into Country Group A:5; G42, Core42 and US firms operating in the UAE (Amazon, Apple, xAI named) no longer need licences for AI chips and servers; applications for MGX to be "favourably reviewed" — [Al-Monitor](https://www.al-monitor.com/originals/2026/07/us-makes-it-easier-export-certain-military-items-ai-chips-and-commercial); [TechRepublic](https://www.techrepublic.com/article/news-uae-license-free-ai-chip-access-us-export-controls/)
- Carnegie's Sam Winter-Levy: diversifying away from Nvidia reduces vendor dependence but leaves political dependence on the US unchanged — quoted in [Rest of World, 2026](https://restofworld.org/2026/gulf-ai-investment-nvidia-monopoly-blackwell/)
- IISS (June 2026): Gulf AI strategies are attempts to manage multiple dependencies; deep US dependency is a cost — [IISS](https://www.iiss.org/globalassets/media-library---content--migration/files/publications/strategic-comments-delta/2026/06/iiss_gulf-ai-infrastructure-and-the-limits-of-technological-sovereignty_08062026.pdf)
- CSIS notes China remains a viable alternative supplier for Saudi Arabia and the UAE — [CSIS](https://www.csis.org/analysis/if-compute-new-oil-war-gulf-significantly-raises-stakes)

### Inferences
- The UAE's July 2026 upgrade makes it the most favourably treated non-ally chip importer; Saudi Arabia appears to remain on a licence-by-licence footing (no equivalent Saudi change surfaced).
- None of these countries has leading-edge chip fabrication; Israel has significant chip-design presence (Nvidia, Intel R&D) but that is foreign-owned.

### Gaps
- Actual 2026 chip delivery volumes to G42/Core42 and HUMAIN were not found.
- Whether Saudi Arabia received any 2026 easing equivalent to the UAE's was not found.
- The exact security conditions attached (e.g. limits on Chinese hardware/personnel, US-operator requirements) were not retrieved in detail.

## 6. Policy, sovereign-AI strategy and 2026 developments

### Takeaway
2026 brought both acceleration (UAE licence-free chip access, MGX's $49–50bn fund, Israel's new national AI plan, Turkey's BİLGE) and a major shock: the February–spring 2026 Iran war, in which Gulf data centres were physically struck and the Stargate campus was named as a potential target.

### Cited Findings
- Iranian drones struck two AWS data centres in the UAE and damaged a third in Bahrain on 1 Mar 2026 — the first attacks of their kind — [Fortune, 9 Mar 2026](https://fortune.com/2026/03/09/irans-attacks-on-amazon-data-centers-in-uae-bahrain-signal-a-new-kind-of-war-as-ai-plays-an-increasingly-strategic-role-analysts-say/); only three of 233 Gulf data centres were affected and the risk-off reaction "may be overblown" — [Semafor, 19 Mar 2026](https://semafor.com/article/03/19/2026/the-risk-off-sentiment-in-gulf-data-centers-may-be-overblown)
- The IRGC reportedly released satellite imagery of the Stargate campus in Abu Dhabi and labelled it a potential target; several UAE data-centre projects were reported under review; war insurance for a $100m Middle East facility rose 1,900% since February (as reported spring 2026) — [The Next Web](https://thenextweb.com/news/middle-east-war-gulf-ai-data-centres-energy-risk); [MEI](https://mei.edu/publication/the-impact-of-the-iran-war-on-the-gulfs-grand-ai-plans/)
- Five major submarine cables cluster through the Strait of Hormuz, compounding the risk — [Rest of World](https://restofworld.org/2026/us-iran-war-gulf-ai-submarine-cables/)
- CSIS assessed what the Iran war cost joint Gulf–US AI ambitions — [CSIS](https://csis.org/analysis/what-iran-war-costing-joint-gulf-us-ambitions-ai)
- Despite the war, the first 200 MW of the Abu Dhabi campus completed construction in Dec 2026 (about one quarter behind the earlier Q3 target) — [Khaleej Times](https://www.khaleejtimes.com/uae-us-ai-campus-construction-of-first-200mw-completed-commissioning-phase-begins)
- UAE framing: MBZUAI brands K2 Think V2 "fully sovereign" with open training data and pipeline — [MBZUAI](https://mbzuai.ac.ae/news/mbzuai-launches-k2-think-v2-uaes-fully-sovereign-next-generation-reasoning-system/)
- Israel: Government Resolution 4255, "Accelerating Artificial Intelligence in Israel and Establishing Global Leadership", approved 16 Jun 2026; concentrates national effort on Cyber AI and Physical AI; target of at least 100,000 advanced accelerators; described as Israel's third attempt at a national AI programme (a 2019 expert plan went unfunded) — [Israeli MFA](https://embassies.gov.il/england/en/node/10701); [Times of Israel blog](https://blogs.timesofisrael.com/israel-wants-100000-ai-chips-it-runs-1000/)
- Turkey: AI Action Plan and a revised national AI roadmap under the Industry and Technology Ministry; ambition to replicate defence-industry gains in AI — [Daily Sabah](https://www.dailysabah.com/business/economy/in-ai-turkiye-wants-to-replicate-gains-achieved-in-defense-industry)
- Qatar: Fanar unveiled by the prime minister as a national Arabic AI project — [Qatar GCO](https://www.gco.gov.qa/en/media-centre/top-news/his-excellency-the-prime-minister-unveils-fanar-a-breakthrough-in-arabic-ai/)

### Inferences
- Israel's 2026 plan focuses on cyber and physical AI rather than building a sovereign general-purpose LLM — consistent with AI21's retreat and suggesting Israel has implicitly chosen not to compete at the foundation-model layer.
- The Iran war added a physical-security dimension to Gulf "sovereign AI" that money cannot fully hedge; projects continued but with delay and higher cost.

### Gaps
- Current (Dec 2026) status of the Iran conflict/ceasefire and Hormuz shipping was not verified; the latest sources found date to about May 2026.
- No 2026 update on Saudi national AI policy (SDAIA strategy) was found.

## 7. Honest assessment: own models or hosting US compute? Sustainability

### Takeaway
UAE: genuinely develops its own models and can sustain doing so (state funding, three institutions, in-house pipeline, steady 2024–2026 release cadence), but at sub-frontier scale and wholly on US chips. Saudi Arabia: primarily an infrastructure host and investor with one national Arabic model line of uncertain cadence. Israel: has talent but, after AI21's 2026 retreat, no domestic general-purpose LLM developer. Qatar and Turkey: small, language-specific, state/academic efforts that are sustainable only as niche projects.

### Cited Findings
- CSIS: Gulf states sought data sovereignty but ended up with something close to its opposite — deep coupling to US technology and firms — [CSIS](https://www.csis.org/analysis/if-compute-new-oil-war-gulf-significantly-raises-stakes)
- Characterisation of the Gulf model as "sovereignty negotiated through interdependence" (opinion; secondary outlet) — [Silicon Canals](https://siliconcanals.com/saudi-uae-sovereign-ai-nvidia-reliance/)
- MEI treats Saudi Arabia and the UAE as "trusted hubs in the US-led AI ecosystem" — [MEI](https://mei.edu/policymemo/us-authorizes-chips-for-the-uae-saudi-arabia-2/)
- Stargate UAE's anchor partners are OpenAI, Oracle, Nvidia and Cisco with G42 — [OpenAI](https://openai.com/index/introducing-stargate-uae); HUMAIN's flagship partnerships are with Nvidia and xAI (Grok deployment, 500 MW joint site) — [Wamda](https://www.wamda.com/index.php/en/2026/02/humain-takes-significant-minority-stake-xai-3-billion-series-e)
- UAE release cadence evidence: Falcon 2 (May 2024) → Falcon H1/H1R/Arabic (2025–Jan 2026); Jais → Jais 2 (late 2025) → Jais 3 (autumn 2026); K2 Think (Sep 2025) → K2 Think V2 (Jan 2026) → K2 Horizon (Sep 2026) — [Bloomberg](https://www.bloomberg.com/news/articles/2024-05-13/uae-releases-new-falcon-ai-model-11b-to-rival-meta-s-llama-openai-and-google); [TII](https://www.tii.ae/node/3961); [MBZUAI](https://mbzuai.ac.ae/news/mbzuai-launches-k2-think-v2-uaes-fully-sovereign-next-generation-reasoning-system/); [Gulf News](https://gulfnews.com/uae/uae-launches-jais-3-arabic-native-ai-for-speech-writing-and-agents-1.500711935)
- AI21's trajectory — $1.4bn valuation (2023) to 60% layoffs and abandonment of Jamba (May 2026) — shows a privately funded, small-country foundation-model company could not sustain the race — [Globes](https://en.globes.co.il/en/article-1001543241)

### Inferences
- Suggested ranking of sustained independent LLM-development capacity in the region: (1) UAE — clear; (2) Saudi Arabia — conditional, more "compute host + investor" than developer; (3) Turkey and Qatar — niche national-language models; (4) Israel — high talent, but no active domestic LLM developer and limited compute.
- "Sustainable" in the UAE's case means sustainable as long as the state keeps paying and the US keeps supplying chips; it is not commercially self-sustaining (no evidence of significant revenue from Falcon/Jais/K2) and not technologically autonomous.
- Both Gulf states are simultaneously shareholders in OpenAI/Anthropic/xAI and hosts for their compute, which weakens the incentive to build direct frontier competitors; domestic models serve Arabic-language, government and sovereignty-signalling roles.

### Gaps
- No usage or revenue data for Falcon, Jais, K2, ALLaM/HUMAIN Chat, or Fanar were found, so real-world adoption is unverified.
- No 2026 CNAS or Carnegie piece specifically assessing Gulf indigenous model development (as opposed to compute/chips) was found.
