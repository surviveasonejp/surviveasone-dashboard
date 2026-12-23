# South Korea, Taiwan and Southeast Asia: capacity to keep developing domestic LLMs (state as of 23 Dec 2026)

> Method note for the report writer: direct page fetches were blocked in this session (koreatimes.co.kr, koreajoongangdaily.com, en.edaily.co.kr, technode.global, seasia.co, seoul.co.kr were all unreachable), so every finding below rests on search-result extracts of the linked article, not on a full read. Figures are as reported in those extracts; where two extracts disagree I say so. Items I know only from background knowledge and could not source in-session are listed under Gaps, not under Cited Findings.

## 1. South Korea — developers, latest models, and the government "sovereign AI foundation model" (독파모) project

### Takeaway
Korea is the only country in this group with several firms training large from-scratch foundation models (250B–750B-parameter class in 2026), but the government's own flagship project is unsettled: three teams remain (LG AI Research, SK Telecom, Upstage), the final cut to two has slipped to about February 2027, and the ministry has publicly questioned whether the format can produce globally competitive models. On the Artificial Analysis index the surviving Korean models score 31–37, and Korean coverage itself describes an overall gap to the global frontier.

### Cited Findings
**Project timeline**
- Five consortia were originally selected (Aug 2025): LG AI Research, Naver Cloud, SK Telecom, Upstage, NC AI — [Korea Herald](https://www.koreaherald.com/article/10566046)
- Round 1 (15 Jan 2026): Naver Cloud and NC AI were eliminated; the government opened a "wild card" re-tender, which Naver Cloud, Kakao and NC AI said they would not join — [Korea Times, 15 Jan 2026](https://www.koreatimes.co.kr/business/tech-science/20260115/naver-cloud-nc-ai-cut-from-national-ai-foundation-model-race); [Asia Economy](https://view.asiae.co.kr/en/article/2026011515035175089); backlash over the "hasty" wild-card entry — [Korea Times, 16 Jan 2026](https://www.koreatimes.co.kr/business/tech-science/20260116/national-ai-model-project-faces-backlash-over-hasty-wild-card-entry)
- Motif Technologies entered as the fourth team and was eliminated in Round 2 (announced 18 Aug 2026). Converted scores: SKT 70.6, Upstage 69.9, LG AI Research 69.0, Motif 65.8. Scoring: benchmarks 40, expert evaluation 35, user evaluation 25; a citizen panel was new in this round — [Money Today](https://www.mt.co.kr/tech/2026/08/18/2026081812375747016); [SBS Biz](https://biz.sbs.co.kr/amp/article/20000329171); [ZDNet Korea](https://zdnet.co.kr/view/?no=20260818110107)
- Motif had the highest Artificial Analysis Intelligence Index (AAII) score of the four (47) and was rated highly for building architecture and tokenizer in-house, but lost on user evaluation, where the gap between 1st and 4th was largest (5.0 points). Motif objected and detailed scores were published on 27 Aug 2026 — [Money Today, 19 Aug 2026](https://www.mt.co.kr/tech/2026/08/19/2026081819553363758); [Korea Times, 27 Aug 2026](https://koreatimes.co.kr/business/tech-science/20260827/motif-challenges-national-ai-model-project-after-elimination)
- The ministry did not name a first-place team, saying the score gaps were too small for a ranking to be useful — [Money Today](https://www.mt.co.kr/tech/2026/08/18/2026081812375747016)
- GPU support for the three remaining teams rises from 768 to about 1,000 Nvidia B200 GPUs each in H2 2026 — [ZDNet Korea](https://zdnet.co.kr/view/?no=20260818134310)
- Late Sept 2026: Korea Times reported the project "adrift", with the government reviewing whether to hold the final evaluation and considering a separate frontier initiative — [Korea Times, 30 Sep 2026](https://www.koreatimes.co.kr/business/tech-science/20260930/koreas-national-ai-model-project-adrift-as-government-questions-own-blueprint)
- Early Oct 2026: government confirmed a two-track design — keep the project and pick the top two as planned, plus a separate "frontier AI" track; how the two link was undecided — [MTN](https://news.mtn.co.kr/news-detail/2026100320033298930); [Digital Daily](https://www.ddaily.co.kr/page/view/2026100301185841775); [Korea JoongAng Daily](https://www.koreajoongangdaily.com/business/korea-splits-ai-push-into-two-tracks-amid-confusion-over-sovereign-model-project/12904222)
- Round 3 began in Oct 2026 with a stated goal of "approaching the level of open-weight models"; the final two teams are to be chosen around mid-February 2027 — [CEO Score Daily, 6 Oct 2026](https://www.ceoscoredaily.com/page/view/2026100615533333680); [Seoul Shinmun, 5 Oct 2026](https://www.seoul.co.kr/news/economy/2026/10/05/20261005500125)
- Criticism of the format ("survival" eliminations, moving targets) — [Money Today, 30 Sep 2026](https://www.mt.co.kr/tech/2026/09/30/2026093015012421973)

**Models and benchmarks (Round 2, Aug 2026)**
- Model sizes: LG K-EXAONE 2.0 750B (37B active), SKT A.X K2 688B (33B active), Motif 3 beta 314B, Upstage Solar Open 2 250B (15B active) — [Digital Daily](https://www.ddaily.co.kr/page/view/2026081217071457815)
- AAII scores reported in Korean press: Motif 3 47, Solar Open 2 37, A.X K2 35, K-EXAONE 2.0 31 — [Dailian](https://www.dailian.co.kr/news/view/1678246); however, a search extract of Artificial Analysis's own K-EXAONE 2.0 page showed a much lower figure (8, vs. a median of 23), possibly a different variant or index version — [Artificial Analysis](https://artificialanalysis.ai/models/k-exaone-non-reasoning). The two could not be reconciled.
- A.X K2 scored 97.1% on AIME 2026, narrowly ahead of DeepSeek V4 Flash, Zhipu GLM-5.1 and Moonshot Kimi K2.6, but trailed Kimi K2.6 and DeepSeek V4 Flash on GPQA-Diamond; coverage reads this as competitive in some specialist areas but still behind in overall model competitiveness — [Digital Daily](https://m.ddaily.co.kr/page/view/2026081311161984628)
- K-EXAONE 2.0's own 24-metric average was 70.1 vs 63.3 for its Round 1 model — [Digital Daily](https://www.ddaily.co.kr/page/view/2026081217071457815)
- Older, for trend (Dec 2025): Korean models then scored 8–14 on the AAII in one report, while another put HyperCLOVA X SEED Think 32B at 44 and EXAONE 4.0 32B at 43; these conflict and index versions changed — [Asia Economy, 30 Dec 2025](https://www.asiae.co.kr/en/article/2025123008200484187); [Asia News Network](https://asianews.network/how-benchmarks-shape-ai-battlefield-and-where-south-koreas-models-stand/)

**Developers outside the project**
- Naver: after elimination it kept releasing HyperCLOVA X models — SEED 4B omnimodal model for defence (June 2026) — and joined Nvidia's Nemotron coalition (10 Jun 2026), saying it will use that work for next-generation HyperCLOVA X — [Herald Business](https://biz.heraldcorp.com/article/10781500); [CLOVA tech blog](https://clova.ai/en/tech-blog/naver-cloud-joins-the-nvidia-nemotron-coalition-collaborating-toward-sovereign-ai)
- Kakao: Kanana family from 2.1B (Nano) to 32.5B (Flag) plus multimodal Kanana-o (as of Aug 2025 coverage); no 2026 Kakao model release was found — [Korea Herald](https://www.koreaherald.com/article/10566046)
- Samsung: Gauss stays mostly behind the "Galaxy AI" label, with Galaxy features leaning on Google Gemini; "Gauss 4" names appear only in leaked One UI 9.5 test code, and Samsung's device division also uses ChatGPT, Claude and Gemini internally (May 2026) — [PhoneArena](https://www.phonearena.com/news/galaxy-s26-gauss-model-ai_id176600); [SammyGuru](https://sammyguru.com/exclusive-samsung-gauss-4-ai-model-one-ui-9-5/); [SammyFans](https://www.sammyfans.com/2026/05/26/samsung-dx-division-chatgpt-claude-and-gemini/?noamp=mobile)
- KT's Mi:dm K 3.0 Pro appeared in late-2025 AAII listings (11 points) — [Asia News Network](https://asianews.network/how-benchmarks-shape-ai-battlefield-and-where-south-koreas-models-stand/)

### Inferences
- Korea has depth that no other country in this file has: at least five organisations (LG, SKT, Upstage, Motif, Naver) trained or are training their own large models in 2026, two of them startups.
- The reported AAII jump from 8–14 (late 2025) to 31–47 (Aug 2026) suggests fast catch-up, but index versions changed, so the size of the gain is uncertain. The Round 3 target of "approaching open-weight models" is an admission that the comparison set is Chinese/US open-weight models, not the closed frontier.
- The elimination of the highest-benchmark, most architecturally independent team (Motif) on user scores, and Naver's exit, show the project is not a reliable proxy for who has the strongest capability.
- Naver joining the Nemotron coalition indicates even Korea's most "sovereign"-branded developer is hedging toward building on a US open model family.

### Gaps
- Final Round 3 result: not available; scheduled for about Feb 2027.
- No authoritative, same-version AAII table for all Korean models vs. current US/Chinese frontier scores was retrieved; the K-EXAONE 2.0 conflict (31 vs 8) is unresolved.
- NC AI's 2026 model activity and Kakao's 2026 releases: nothing found.
- Samsung information is largely leak-based.

## 2. South Korea — compute, power and data-centre projects

### Takeaway
Announced compute is large (260,000 Nvidia GPUs by 2030; a 2.5 trillion won National AI Computing Center due 2028), but delivered compute is much smaller: an opposition lawmaker's October 2026 analysis put government GPUs actually in service at about 13,100 and said 81% of the 260,000 is corporate plans. Grid capacity, not chips, is now described by experts as the binding constraint.

### Cited Findings
- Nvidia deal (APEC, Oct 2025): 260,000+ GPUs — about 52,000 government, 50,000 each for Samsung, SK and Hyundai Motor Group, 60,000 for Naver Cloud — to be supplied by 2030 — [Korea Herald](https://www.koreaherald.com/article/10678398); [Nvidia press release](https://investor.nvidia.com/news/press-release-details/2025/NVIDIA-South-Korea-Government-and-Industrial-Giants-Build-AI-Infrastructure-and-Ecosystem-to-Fuel-Korea-Innovation-Industries-and-Jobs/)
- Nov 2026: Nvidia reaffirmed the 260,000-GPU supply plan — [TechNode Global, 15 Nov 2026](https://technode.global/2026/11/15/nvidia-south-korea-260000-gpu-supply-plan/) (extract mentions an Nvidia "leadership change" that I could not verify; treat with caution)
- Rep. Choi Hyung-du (14 Oct 2026): about 81% of the 260,000 is companies' own announced plans; government GPUs actually in service were 13,100; only 26.9% of this year's purchases had been brought in — [ZDNet Korea](https://zdnet.co.kr/view?no=20261014164011)
- Government procurement: first 13,000 of the 52,000 government share approved Dec 2025; 2026 programme of 2.08 trillion won, with Naver Cloud, Samsung SDS and Elice Group selected (9,704 GPUs) on 8 Jun 2026; distribution of about 10,000 GPUs to academia, industry and national projects began July 2026 — [Newsis, Dec 2025](https://mobile.newsis.com/view/NISX20251217_0003445280); [Newsis, 8 Jun 2026](https://mobile.newsis.com/view/NISX20260608_0003660924); [Digital Daily](https://www.ddaily.co.kr/page/view/2026060816422801232)
- Target: 50,000+ advanced GPUs (B200-equivalent) under government control by 2028 — [SBS Biz](https://biz.sbs.co.kr/amp/article/20000322871)
- Oct 2026 report: 3.9 trillion won to be spent on 10,000 Nvidia Vera Rubin GPUs — [Seoul Shinmun, 5 Oct 2026](https://www.seoul.co.kr/news/economy/2026/10/05/20261005500125)
- National AI Computing Center (Haenam, South Jeolla): Samsung SDS-led consortium (with Naver Cloud, Samsung C&T, Kakao, Samsung Electronics, KT); joint venture set up June 2026; ground broken 3 Aug 2026; 2.5 trillion won; 15,000 advanced accelerators by 2028; partial service from 2027 using Samsung SDS resources; "on track" as of Nov 2026 — [Seoul Economic Daily](https://en.sedaily.com/technology/2026/05/11/samsung-sds-confirmed-to-build-koreas-national-ai-computing); [Asia Economy](https://view.asiae.co.kr/en/article/2026080313080357696); [Herald Business](https://mbiz.heraldcorp.com/article/10953603)
- Stargate Korea (OpenAI with Samsung and SK, MOU Oct 2025): about a year later, sites, power supply and funding were still unsettled; SK Telecom said there had been no progress since the MOU; OpenAI Korea said an update would come within 2026 — [Korea JoongAng Daily](https://www.koreajoongangdaily.com/business/openais-stargate-project-in-korea-stuck-at-starting-gate-as-samsung-sk-report-little-progress/12856484); [Korea JoongAng Daily](https://www.koreajoongangdaily.com/business/stargate-korea-progress-update-coming-within-the-year-openai-says/12867728)
- SK–AWS Ulsan AI data centre: 7 trillion won (about US$5.1bn), 100 MW, ground broken Aug 2025, operation planned by 2027, with ambitions to scale to gigawatt class (2025 information) — [Korea Times, 29 Aug 2025](https://www.koreatimes.co.kr/business/tech-science/20250829/sk-aws-break-ground-for-ai-data-center-in-ulsan); [SK Group](https://eng.sk.com/news/sk-group-and-aws-team-up-to-build-cloud-computing-infrastructure-to-support-ai-innovation)
- Power: experts say grid capacity, not GPUs, could be the biggest constraint; data-centre power use projected to rise from 8.2 TWh (2025) to 30 TWh (2038); Microsoft's Busan expansion reportedly stalled over grid limits; Wood Mackenzie sees a 2.3 GW shortfall for the AI/semiconductor mega-project — [Korea Herald](https://www.koreaherald.com/article/10771670); [Asia Economy](https://view.asiae.co.kr/en/article/2026072808333563228); [Korea Times editorial, 23 Aug 2026](https://koreatimes.co.kr/opinion/editorial/20260823/ed-koreas-ai-ambition-faces-power-crunch); [Wood Mackenzie](https://www.woodmac.com/press-releases/south-korea-ai-and-semiconductor-mega-project-faces-a-2.3-gw-power-shortfall)

### Inferences
- Each national-team model is being trained on roughly 1,000 B200s of state-provided compute, which is orders of magnitude below what US frontier labs deploy; this alone explains why the goal is parity with open-weight models rather than the frontier.
- Most of the headline GPU number is conglomerate capacity for manufacturing/inference and for foreign tenants (AWS, OpenAI), not capacity reserved for domestic model training.

### Gaps
- No official count of GPUs installed nationally as of Dec 2026 beyond the lawmaker's October figures.
- No post-groundbreaking status for Ulsan and no confirmed Stargate Korea update by late December 2026.

## 3. South Korea — funding, policy, talent and semiconductors

### Takeaway
Funding and hardware supply are Korea's strong points: the 2027 science ministry budget is a record 29.73 trillion won (+24.8%), financed partly by chip-boom tax revenue, and Korean firms supply most of the world's HBM. The weak point is people: multiple 2026 sources show a persistent net outflow of top AI researchers.

### Cited Findings
**Budget**
- National Assembly passed the 2027 budget on 2 Dec 2026: 825 trillion won (about US$622bn) total, tied to a fund channelling semiconductor-boom tax revenue into long-term investment — [Bloomberg Government](https://news.bgov.com/daily-tax-report-international/south-korea-to-boost-record-budget-cut-bond-sales-on-chip-boom); [Korea Times, 3 Dec 2026](https://www.koreatimes.co.kr/southkorea/20261203/national-assembly-passes-record-6214-bil-budget-for-2027)
- Ministry of Science and ICT 2027 budget: 29.73 trillion won, up 5.91 trillion won (24.8%); 9.4 trillion won for "AI transformation", 12.4 trillion won for advanced technology — [Herald Business](https://biz.heraldcorp.com/article/10957739); [Digital Today](https://www.digitaltoday.co.kr/en/view/134338/msit-2027-budget-record-29-7-trillion-won-ai-advanced-tech-investment)
- The 2027 budget proposal included 4.7 trillion won for frontier AI model development via a future-response fund, separate from the existing sovereign model project (proposal stage; I could not confirm the final enacted figure) — [MTN](https://news.mtn.co.kr/news-detail/2026100320033298930); [Korea JoongAng Daily](https://www.koreajoongangdaily.com/business/koreas-sovereign-ai-project-survives-but-companies-face-uncertain-strategy-shift/12899906)
- Sept 2026 proposal: US$15.6bn for chips and AI initiatives in 2027 — [Korea JoongAng Daily](https://www.koreajoongangdaily.com/business/korea-sets-156-billion-budget-for-chips-and-ai-initiatives-in-2027/12853280)

**Policy**
- AI Basic Act took effect 22 Jan 2026 with its enforcement decree; fines are deferred for at least a one-year grace period, which may be extended; businesses complained of vague terms — [Cooley](https://www.cooley.com/news/insight/2026/2026-01-27-south-koreas-ai-basic-act-overview-and-key-takeaways); [Korea Times, 29 Jan 2026](https://www.koreatimes.co.kr/business/tech-science/20260129/unclear-guidance-vague-terms-in-ai-basic-act-leave-businesses-in-limbo); [Stimson Center](https://www.stimson.org/2026/south-koreas-ai-basic-act-seeking-balance-between-industry-innovation-and-social-risk/)

**Talent**
- World Bank (World Development Report 2026): Korea had a net loss of 1,716 top-1% AI researchers over 2011–2024, about 11 a month, while the US absorbed about 197 a month and the UK 20 — [Korea JoongAng Daily](https://www.koreajoongangdaily.com/business/korea-lost-11-top-ai-researchers-a-month-over-13-years-world-bank-says/12810659)
- Stanford AI Index 2026 as covered in Korean press: net AI talent flow of −0.36 in 2024 (−0.30 in 2023); one outlet says per 10,000 people, another per 100,000 — unit unresolved — [Seoul Economic Daily, 9 Jun 2026](https://en.sedaily.com/society/2026/06/09/ai-powerhouse-korea-ranks-just-13th-in-talent)
- Korea ranks 5th overall on the Global AI Index but 13th on talent; a National Assembly Futures Institute report calls it a structural failure — [Seoul Economic Daily](https://en.sedaily.com/society/2026/06/09/ai-powerhouse-korea-ranks-just-13th-in-talent)
- Bank of Korea (Dec 2025): AI wage premium is the lowest among major advanced economies — [Korea Times, 5 Dec 2025](https://www.koreatimes.co.kr/economy/20251205/korea-sees-brain-drain-of-ai-talent-amid-low-wage-premium-bok)
- 2025 measure: 35th of 38 OECD countries on net AI talent flow (4th-largest brain drain) — [Asia News Network](https://asianews.network/south-korea-suffers-oecds-4th-biggest-ai-brain-drain/)

**Semiconductors**
- HBM (Counterpoint): SK hynix 44% in Q3 2026 (56% in Q3 2025), Samsung 35%; 2026 full-year forecast SK hynix 46%, Samsung 31%; 2027 forecast Samsung 40%, SK hynix 37% — [Counterpoint Research](https://counterpointresearch.com/en/insights/hbm-2027-samsung-shipment-share-lead); [Crypto Briefing summary](https://cryptobriefing.com/samsung-narrows-sk-hynix-hbm-lead/)
- FuriosaAI: RNGD inference chip in mass production from Jan 2026; 20,000 units planned for 2026 and capacity secured for 40,000+ in 2027; raised about US$620m at a US$2.9bn valuation; IPO timing reported variously as 2027 or late 2028 — [Jon Peddie Research](https://www.jonpeddie.com/news/furiosaai-raises-620-million-for-rngd/); [KoreaTechDesk](https://koreatechdesk.com/furiosaai-pre-ipo-funding-meta-rejection-2027-korea-ai-chip); [Korea Times, 5 Aug 2026](https://www.koreatimes.co.kr/business/tech-science/20260805/korean-npu-makers-seek-track-records-ahead-of-potential-ipos)
- Rebellions: 640 billion won (about US$448m) pre-IPO round in March 2026 at a 3.4 trillion won valuation; IPO not yet completed, firms seeking track records first — [Yahoo Finance](https://finance.yahoo.com/markets/stocks/articles/rebellions-raises-400m-pre-ipo-083514590.html); [Korea Times, 5 Aug 2026](https://www.koreatimes.co.kr/business/tech-science/20260805/korean-npu-makers-seek-track-records-ahead-of-potential-ipos)

### Inferences
- Korea's leverage is structural: Samsung and SK hynix together hold roughly 75–80% of HBM, so Korea is a supplier Nvidia needs, which helps explain the GPU allocation. That is bargaining power for access to compute, not independence from Nvidia for training.
- Domestic NPUs (FuriosaAI, Rebellions) target inference; they do not remove dependence on Nvidia for training.
- Money is no longer the main limit; talent retention and power are.

### Gaps
- The "100 trillion won AI investment" pledge and the "AI top-3 (G3)" goal of the Lee Jae-myung government: no source describing their current status was retrieved in this session. They are widely reported as 2025 campaign/administration goals, but I cannot cite a 2026 status.
- Final enacted amount for the frontier AI fund (4.7 trillion won was the proposal).
- Private-sector AI capex totals for Naver, SKT, LG, Kakao in 2026: not retrieved.

## 4. Taiwan

### Takeaway
Taiwan's strength is hardware and public compute, not foundation models. Its "domestic" LLMs (TAIDE, MediaTek Breeze, Foxconn FoxBrain) are fine-tunes of or builds on Meta Llama, Mistral or Nvidia models, and officials say explicitly that TAIDE is not meant to be a Taiwanese ChatGPT. No 2026 release of a large from-scratch Taiwanese LLM was found.

### Cited Findings
- TAIDE (NSTC/NCHC): NCHC's director general says it is not intended as a Taiwanese ChatGPT; it is used as a base for sector applications (agriculture, healthcare, manufacturing). Current TAIDE models are Llama 3.1-based and NCHC is building services on Nvidia Nemotron — [iThome](https://www.ithome.com.tw/news/168122); [Nvidia blog](https://blogs.nvidia.com/blog/taiwan-research-supercomputer/); [DIGITIMES](https://www.digitimes.com.tw/tech/dt/n/shwnws.asp?CnlID=13&id=738933)
- MediaTek Research Breeze: Breeze-7B (Mar 2024, Mistral-based); Breeze 2 (Jan 2025, Llama 3.2-based, vision and function calling); Breeze 3 (26 Feb 2026) is a speech/safety family — Breeze ASR 26, BreezyVoice 26, Breeze Guard 26 — not a new general LLM — [MediaTek](https://i.mediatek.com/press-room/mediatek-research-introduces-breeze-7b-open-source-large-language-model); [arXiv 2501.13921](https://arxiv.org/abs/2501.13921); [MediaTek Breeze 3](https://www.mediatek.com/zh-tw/tek-talk-blogs/mediatek-research-breeze-3); [CTEE](https://www.ctee.com.tw/news/20260304701327-430201)
- Foxconn FoxBrain (2025): Traditional Chinese reasoning model for manufacturing, trained on 120 Nvidia H100s in about four weeks, 128K context, beats Llama-3-Taiwan-70B on most TMMLU+ domains — [iThome](https://www.ithome.com.tw/news/167784). No 2026 FoxBrain version found.
- Compute: NCHC launched the "Nano4" AI supercomputer on 1 Jun 2026 — [NCHC](https://www.nchc.org.tw/Message/Print/4999?mid=92); [HPCwire](https://www.hpcwire.com/off-the-wire/taiwans-nchc-launches-nano4-ai-supercomputer-to-power-next-gen-ai-innovation/). NSTC targets 480 petaflops of combined supercomputing capacity by 2029 — [Digital Today](https://www.digitaltoday.co.kr/jp/view/124586/taiwan-moves-to-secure-ai-sovereignty-by-growing-platform-and-expanding-computing-infrastructure). (A TOP500 rank of #33 at 81.6 PFLOPS for Nano4 appeared only in a LinkedIn post — weak source.)
- Funding: "AI New Ten Major Construction" plan — about NT$30–31.1bn (about US$1bn) in the 2026 budget; a longer plan of about NT$200bn; Premier Cho Jung-tai's aim of US$100bn over a decade for at least 2 GW of advanced computing; includes a sovereign AI training corpus — [Tom's Hardware](https://www.tomshardware.com/tech-industry/semiconductors/taiwan-announces-3bn-spend-on-ai-island-ambitions); [TechSoda](https://techsoda.substack.com/p/taiwan-draws-nt200-billion-plan-to); [Taipei Times](https://www.taipeitimes.com/News/front/archives/2026/09/01/2003863468)
- AI compute facilities were made eligible as major public works under the private-participation law; Foxconn applied (Mar 2026) — [TechNews](https://technews.tw/?p=1527640)
- Power: last nuclear plant went offline May 2025; renewables below target; analysts call the "AI island" vision aspirational without reliable power — [Tom's Hardware](https://www.tomshardware.com/tech-industry/semiconductors/taiwan-to-spend-billions-on-ai-island-push-despite-grid-risks); [AmCham Taiwan Topics, Apr 2026](https://topics.amcham.com.tw/2026/04/all-options-open-re-energizing-taiwan-to-meet-ai-demand/)

### Inferences
- Taiwan controls the most critical chokepoint in the AI supply chain (leading-edge fabrication and AI server assembly), but it has no organisation training frontier-scale base models; its model layer is localisation of foreign open models, motivated mainly by avoiding PRC-origin Chinese-language models.
- FoxBrain's 120-GPU, four-week training run illustrates the scale of Taiwanese model work: two to three orders of magnitude below frontier training runs.

### Gaps
- TSMC's market position was not researched in this session (well known, but no in-session source).
- No 2026 TAIDE model version or benchmark vs. US/Chinese models found.
- Taiwan AI talent/brain-drain data: not retrieved.

## 5. Singapore

### Takeaway
Singapore funds AI research heavily and runs the region's reference model line (SEA-LION), but SEA-LION is explicitly a fine-tune of foreign bases — the latest found is built on Alibaba's Qwen. Singapore's strategy is adaptation, evaluation and governance, not independent foundation-model development.

### Cited Findings
- Latest found: Qwen-SEA-LION-v4.5-27B-IT, a 27B instruction-tuned model built on Alibaba's Qwen3.6-27B, tuned for Burmese, Indonesian, Filipino, Malay, Tamil, Thai, Vietnamese; MIT licence — [Hugging Face](https://huggingface.co/aisingapore/Qwen-SEA-LION-v4.5-27B-IT). Release date not confirmed.
- SEA-LION v4 (Oct 2025) was built on Qwen3-32B with Alibaba Cloud — [Alibaba Cloud](https://www.alibabacloud.com/blog/alibaba%E2%80%99s-qwen-powers-ai-singapore%E2%80%99s-latest-llm-to-strengthen-multilingual-performance-in-southeast-asia_602692); [Computer Weekly](https://www.computerweekly.com/news/366634858/AI-Singapore-taps-Alibaba-Cloud-to-power-Sea-Lion-model)
- Programme funding: the National Multimodal LLM Programme was backed by S$70m (2023); IMDA also works with A*STAR on MERaLiON — [IMDA](https://www.imda.gov.sg/how-we-can-help/national-multimodal-llm-programme)
- Budget 2026 (12 Feb 2026): over S$1bn over five years (to 2030) for public AI research under the National AI R&D Plan; new National AI Council chaired by PM Lawrence Wong; national "AI Missions" in advanced manufacturing, connectivity, finance, healthcare — [MDDI](https://www.mddi.gov.sg/newsroom/singapore-invests-over-s-1-billion-in-national-ai-research-and-development-plan-to-strengthen-ai-research-capabilities-and-our-position-as-global-ai-hub/); [EDB](https://www.edb.gov.sg/en/news-and-insights/insights/singapores-next-growth-chapter-what-international-businesses-should-know-from-budget-2026)
- Regional analysis: SEA-LION, Sahabat-AI and Typhoon concentrate on model and language adaptation; none reproduces the full stack — [Fulcrum/ISEAS](https://fulcrum.sg/article/commentaries/southeast-asias-mixed-ai-stacks-pragmatic-but-not-risk-free/)

### Inferences
- Singapore has the money, talent inflow and governance capacity, but has chosen not to train base models; its "national LLM" depends on a Chinese (earlier Google/Meta) base. It is a sustainable adapter, not an independent developer.

### Gaps
- No dedicated national compute figure or new SEA-LION funding line found in Budget 2026 coverage.
- No independent benchmark of SEA-LION v4.5 vs. frontier models retrieved.

## 6. Vietnam, Indonesia, Malaysia, Thailand

### Takeaway
All four have "sovereign AI" programmes, and all four build on foreign open models (Nvidia Nemotron, Meta Llama, Alibaba Qwen, Zhipu GLM). Vietnam has the strongest state-backed corporate effort; none has demonstrated independent foundation-model capability.

### Cited Findings
**Vietnam**
- Viettel AI's VT-Super-120B-A12B: a 120B-parameter Vietnamese model built on Nvidia's open Nemotron 3 Super architecture; Viettel itself calls it a first step with many challenges remaining (July 2026) — [Viettel AI](https://viettelai.vn/en/tin-tuc/viettel-trains-120-billion-parameter-vietnamese-sovereign-ai-model); [Viettel AI update](https://viettelai.vn/en/tin-tuc/viettel-ai-ghi-nhan-ket-qua-buoc-dau-trong-hop-tac-cung-nvidia); [Vietnam News](https://vietnamnews.vn/economy/1777543/viettel-partners-with-nvidia-to-build-sovereign-ai-ecosystem.html)
- FPT and Viettel joined Nvidia's sovereign AI push (June 2026); FPT is building a Vietnamese-tailored language model on Nvidia-certified infrastructure and partnered with Cohere for enterprise sovereign AI — [TechNode Global, 3 Jun 2026](https://technode.global/2026/06/03/vietnams-tech-giant-fpt-viettel-join-nvidias-sovereign-ai-push/); [FPT Software](https://fptsoftware.com/en/newsroom/news-and-press-releases/news/fpt-champions-ai-sovereignty-for-vietnams-digital-future)
- Viettel launched Vietnam's first Nvidia DGX B200 supercomputer — [VOV](https://english.vov.vn/en/society/viettel-launches-vietnams-first-nvidia-dgx-b200-supercomputer-for-ai-development-post1267372.vov)
- VinAI: its generative AI unit MovianAI was acquired by Qualcomm; no VinAI sovereign LLM found in 2026 — [Tuoi Tre News](https://news.tuoitre.vn/vietnams-ai-breakthrough-new-golden-land-in-global-race-103260218125746836.htm)
- Law on Artificial Intelligence (No. 134/2025/QH15) passed 10 Dec 2025, in force 1 Mar 2026; risk-based; "important" AI applications in essential sectors must run on national AI infrastructure — [Allen & Gledhill](https://www.allenandgledhill.com/perspectives/publications/bulletins-vietnam/2026/vietnam-s-new-law-on-artificial-intelligence-risk-based-regulatory-framework-in-force-1-march-2026/); [Baker McKenzie](https://www.bakermckenzie.com/en/insight/publications/2026/02/vietnam-artificial-intelligence-law-foundation-and-outlook)

**Indonesia**
- Sahabat-AI (Indosat + GoTo, with AI Singapore and Tech Mahindra): started with 8B/9B models on Indosat's Nvidia-based "GPU Merdeka" cloud; upgraded to a 70B-parameter model covering five local languages (2025); Komdigi and Indosat launched the Sahabat-AI app in Feb 2026 — [Nvidia blog](https://blogs.nvidia.com/blog/indonesia-tech-leaders-sovereign-ai); [Fortune, 2 Jun 2025](https://fortune.com/asia/2025/06/02/indosat-goto-sovereign-ai-sahabat-bahasa-javanese/); [Bisnis.com, 25 Feb 2026](https://teknologi.bisnis.com/read/20260225/101/1955809/komdigi-indosat-rilis-llm-sahabat-ai-bisa-diunduh-di-android-dan-ios)

**Malaysia**
- ILMU (YTL AI Labs, launched Aug 2025) was marketed as Malaysia's first fully homegrown LLM, and one commentary says Malaysia alone in the region trained from scratch — [Fulcrum/ISEAS](https://fulcrum.sg/article/commentaries/advancing-southeast-asias-ai-future-through-sovereign-ai-models/); [RinggitPlus](https://ringgitplus.com/en/blog/technology/ytl-power-launches-ilmu-malaysias-first-homegrown-large-language-model.html)
- But 2026 releases build on foreign bases: ILMU-Nemo-30B on Nvidia Nemotron (Mar 2026; 23% gain on MalayMMLU, company claim) and ILMUcode on "ILMU-GLM-5.3" developed with China's Z.ai (Oct 2026) — [Lowyat.NET](https://www.lowyat.net/2026/387077/ytl-ai-labs-nvidia-ai-model/); [Lowyat.NET](https://www.lowyat.net/2026/406137/ytl-ai-labs-launch-ilmucode-ai-coding-platform/); [NST](https://www.nst.com.my/amp/business/corporate/2026/10/1545983/ytl-launches-ai-coding-push)

**Thailand**
- ThaiLLM launched by NSTDA in April 2026 as national AI infrastructure: 8B and 30B models on the ThaiSC national supercomputer, with sub-models from AIEAT, NECTEC, SCB 10X (Typhoon-S) and KBTG; free via playground/API/download — [NSTDA](https://www.nstda.or.th/en/news/news-years-2026/thaillm.html); [Nation Thailand](https://www.nationthailand.com/business/tech/40065259)
- SCB 10X's Typhoon family builds on Meta Llama and Alibaba Qwen — [Fulcrum/ISEAS](https://fulcrum.sg/article/commentaries/southeast-asias-mixed-ai-stacks-pragmatic-but-not-risk-free/)

### Inferences
- Southeast Asian sovereign models in 2026 top out around 30B–120B parameters and are adaptations; Nvidia's Nemotron coalition has become the common base for "sovereign" models from Vietnam, Malaysia, Taiwan and even Naver in Korea, which shifts dependence rather than removing it.
- Malaysia's "from scratch" claim does not match its 2026 product line (Nemotron- and GLM-based).

### Gaps
- GPU counts and capex for Viettel/FPT AI factories, Indonesian and Malaysian national compute: not retrieved.
- All performance claims here are company self-reports; no independent benchmarks found.
- The Philippines and other ASEAN states were out of scope.

## 7. Honest assessment — who has sustained independent capacity?

### Takeaway
Only South Korea has a credible, self-sustaining capacity to keep training its own foundation models, and even there it is second-tier: competitive with open-weight models at best, dependent on Nvidia GPUs, and constrained by talent outflow and power. Taiwan is indispensable in hardware but not a model developer. Singapore and the rest of Southeast Asia are adapters of foreign open models.

### Cited Findings
- Korea: three to five organisations training 250B–750B-class models in 2026; government goal for the final round is to approach open-weight model level; government itself asked whether the current approach can compete globally — [Digital Daily](https://www.ddaily.co.kr/page/view/2026081217071457815); [CEO Score Daily](https://www.ceoscoredaily.com/page/view/2026100615533333680); [NewsTomato](https://newstomato.com/ReadNews.aspx?no=1310555)
- Korea funding base: record 29.73 trillion won ministry budget for 2027 backed by chip-boom revenue — [Herald Business](https://biz.heraldcorp.com/article/10957739)
- Korea constraints: 13,100 government GPUs actually in service (Oct 2026); net outflow of top researchers; grid limits — [ZDNet Korea](https://zdnet.co.kr/view?no=20261014164011); [Korea JoongAng Daily](https://www.koreajoongangdaily.com/business/korea-lost-11-top-ai-researchers-a-month-over-13-years-world-bank-says/12810659); [Korea Herald](https://www.koreaherald.com/article/10771670)
- Taiwan: TAIDE "not a Taiwanese ChatGPT", Llama/Nemotron-based — [iThome](https://www.ithome.com.tw/news/168122)
- Southeast Asia: none reproduces the full stack — [Fulcrum/ISEAS](https://fulcrum.sg/article/commentaries/southeast-asias-mixed-ai-stacks-pragmatic-but-not-risk-free/)

### Inferences
- Suggested tiering for the report (my judgement from the above):
  1. **South Korea — genuine but second-tier independent capacity.** Multiple from-scratch developers, strong state funding, memory-chip leverage, a domestic inference-chip industry. Risks: policy churn in the national project, reliance on Nvidia for training, talent loss, power.
  2. **Taiwan — hardware power, model follower.** Could fund and compute a serious model effort but has not chosen to; models are localised foreign bases.
  3. **Singapore — well-funded adapter.** Sustainable as a regional fine-tuning and governance hub; no independent base model.
  4. **Vietnam — most ambitious of the rest**, state-owned champion plus law requiring national infrastructure, but built on Nemotron.
  5. **Malaysia, Indonesia, Thailand — localisation projects** on foreign bases, largely company- or agency-led, with self-reported results.
- "Sustained" for Korea depends less on money than on whether the frontier track announced in Oct 2026 concentrates compute on one or two teams instead of spreading about 1,000 GPUs each.

### Gaps
- Stanford AI Index 2026 country-level counts of "notable models" for Korea/Taiwan/Singapore were not retrieved; only the talent-flow figure via Korean press.
- No single independent benchmark comparing all these countries' models with late-2026 US/Chinese frontier models was found.
