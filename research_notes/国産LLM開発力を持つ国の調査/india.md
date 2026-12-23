# India — capacity to keep developing domestically-built LLMs / foundation models (state as of December 2026)

> Method note: research done 2026-12-23. Most Indian news sites (analyticsindiamag.com, inc42.com, business-standard.com, businesstoday.in, theprint.in, thewire.in) could not be opened from this session (hosts outside the network allowlist), so findings below rest on search-result extracts of those pages, not on full-text reading. Figures that appear only in a single secondary outlet are flagged. Dates are given for each item; anything before 2026 is marked.

## 1. Main developers, latest models, and status of the IndiaAI sovereign foundation-model programme

### Takeaway
India did ship state-backed "sovereign" models in 2026 (Sarvam 30B/105B, BharatGen Param2 17B, Gnani voice models, all unveiled at the February 2026 AI Impact Summit), but by year-end only Sarvam AI has reached real adoption and scale; Krutrim (Ola) has effectively exited foundation-model development, and the rest remain small or pilot-stage. Indian models are competitive in Indic-language and price/performance niches for ~100B-class open models, not at the frontier.

### Cited Findings
**Programme status**
- The IndiaAI Mission selected 12 organisations to build foundation models and gave them subsidised GPUs; a year-end 2026 scorecard by Analytics India Magazine (AIM) is headlined "India Promised a Dozen Foundation Models in 2026 and Only One Reached Real Scale" (search extract; single outlet's assessment) — [AIM scorecard](https://analyticsindiamag.com/ai-features/indian-llms-2026-scorecard-what-shipped-and-what-stalled)
- The first cohort of startups chosen (2025) was four: Sarvam, Soket AI, Gan AI, Gnani AI — [Outlook Business](https://www.outlookbusiness.com/start-up/deeptech/explained-how-indias-20000-crore-ai-mission-could-be-a-game-changer-in-the-countrys-global-tech-leadership); Sarvam was the first selected, in April 2025 — [YourStory, Apr 2025](https://yourstory.com/2025/04/india-taps-sarvam-build-sovereign-large-languag)
- Three sovereign models — from Sarvam AI, Gnani.ai and BharatGen — were unveiled at the India AI Impact Summit in New Delhi in February 2026 — [Free Press Journal](https://www.freepressjournal.in/tech/ai-summit-2026-meet-the-3-sovereign-ai-llm-models-that-were-unveiled-in-delhi-to-rival-global-tech-giants); [Vision IAS, 19 Feb 2026](https://visionias.in/current-affairs/news-today/2026-02-19/science-and-technology/india-unveiled-three-sovereign-ai-models-at-the-ai-impact-summit); [Angel One](https://www.angelone.in/news/economy/indiaai-mission-advances-with-sarvam-ai-gnani-ai-and-bharatgen-model-releases)
- AIM's scorecard verdict: BharatGen, Soket, Gnani and CoRover launched models but adoption stayed thin (little evidence of use beyond pilots and MoUs); Krutrim "walked away"; Sarvam is the clear success — [AIM scorecard](https://analyticsindiamag.com/ai-features/indian-llms-2026-scorecard-what-shipped-and-what-stalled)

**Sarvam AI (Bengaluru) — the flagship**
- Released open 30-billion and 105-billion-parameter models; used by Maharashtra government officials, the Indian Army and Mahindra Finance — [AIM scorecard](https://analyticsindiamag.com/ai-features/indian-llms-2026-scorecard-what-shipped-and-what-stalled)
- Artificial Analysis (2 Apr 2026) lists Sarvam 105B as Apache 2.0, weights on Hugging Face and AIKosh — [Artificial Analysis](https://artificialanalysis.ai/models/sarvam-105b); a CNA piece instead says the 105B/30B models are not open-weight (conflict; likely dated to launch) — [CNA](https://www.cna.id/asia/model-ai-india-ai-sarvam-deepseek-china-chatgpt-gemini-google-45351)
- Later checkpoint "Sarvam-105B-1711": Sarvam's own evaluation gives an average of 73.9 at $0.15 per million tokens vs 74.0 for Gemini 3.5 Flash-Lite ($0.85), 66.3 for GPT-6 Luna (high) ($0.20), 73.0 for Gemma 4 31B ($0.54); Indic suite 79.1 vs best 80.9 (GPT-6 Luna). Self-reported; comparators are small/cheap-tier models, not flagships — [Sarvam blog](https://www.sarvam.ai/blogs/sarvam-105b-1711/)
- Blended price reportedly cut from $0.44 to $0.15 per million tokens (secondary source) — [FourWeekMBA profile](https://fourweekmba.com/companies/sarvam-ai/)
- Launch-time benchmarks (AIM): BrowseComp 49.5 vs 3.2 for DeepSeek R1; SWE-Bench Verified 45.0 vs DeepSeek R1 57.6 and Gemini 2.5 Flash 48.9; GPQA Diamond 78.7 vs 81.0 / 82.8 — [AIM](https://analyticsindiamag.com/ai-startups/benchmarks-dont-tell-the-full-story-of-sarvam-ai)
- Independent: Artificial Analysis Intelligence Index score 12 for Sarvam 105B (high) — above the average (9) of comparable models but behind GLM-4.5-Air (23), INTELLECT-3 (22), Mistral Small 4 (27), gpt-oss-120B high (33); agentic index 25, ahead of INTELLECT-3 (20) and GLM-4.5-Air (21) — [Artificial Analysis](https://artificialanalysis.ai/models/sarvam-105b)
- Funding: $234M first close of a $300M Series B at $1.5B post-money on 15 June 2026, HCLTech lead strategic investor with $150M — [Sarvam announcement](https://www.sarvam.ai/announcing-series-b); round completed in Aug 2026 with a further ~$74M from Nvidia, Activate, Glade Brook, Gaja Capital; total raised ~ $349M — [Entrepreneur India](https://india.entrepreneur.com/business-news/nvidia-leads-usd-74-million-investment-in-sarvam-ai); [Free Press Journal](https://www.freepressjournal.in/amp/tech/sarvam-ai-onboards-nvidia-as-strategic-investor-in-75-million-series-b-extension-first-indian-firm-to-do-so). Funds earmarked for compute and model research (agentic AI, coding, cybersecurity) — [Sarvam announcement](https://www.sarvam.ai/announcing-series-b)
- Roadmap described on Sarvam's site: Sarvam-Large (reasoning), Sarvam-Small (real-time), Sarvam-Edge (on-device) — [Sarvam](https://www.sarvam.ai/indias-sovereign-large-language-model)

**BharatGen (IIT Bombay-led consortium, government-funded)**
- Unveiled Param2, a 17B-parameter multilingual foundation model covering 22 Indian languages, at the Feb 2026 summit; open-source release via Hugging Face planned — [Free Press Journal](https://www.freepressjournal.in/tech/ai-summit-2026-meet-the-3-sovereign-ai-llm-models-that-were-unveiled-in-delhi-to-rival-global-tech-giants)
- Released the most models of any Indian group in 2026: Param2 17B, Patram (document model), speech models, and Patram 1.5 in November 2026 — [AIM scorecard](https://analyticsindiamag.com/ai-features/indian-llms-2026-scorecard-what-shipped-and-what-stalled)
- Param2 was pre-trained with Nvidia's NeMo framework; BharatGen also adopts Nvidia Nemotron models — [Nvidia blog](https://blogs.nvidia.com/blog/india-ai-mission-infrastructure-models/)
- Government funding reported variously as ₹988.6 crore or "nearly ₹900 crore" (outlets differ) — [AIM scorecard](https://analyticsindiamag.com/ai-features/indian-llms-2026-scorecard-what-shipped-and-what-stalled)

**Others**
- Soket AI: tasked with India's first open-source 120B-parameter model (defence, healthcare, education); its earlier Pragna-1B has 1.25B parameters and 2,048-token context. No confirmed release date for the 120B model found; AIM lists Soket as "launched, thin adoption" — [AIM scorecard](https://analyticsindiamag.com/ai-features/indian-llms-2026-scorecard-what-shipped-and-what-stalled); [Digit](https://www.digit.in/features/general/indian-llm-models-ai-rise-india.html)
- Gnani.ai: voice-focused; Inya VoiceOS released as research preview ahead of a planned 14B-parameter version; Vachana STT/TTS speech models — [Digit](https://www.digit.in/features/general/indian-llm-models-ai-rise-india.html)
- Krutrim (Ola; India's first GenAI unicorn): late-2025 restructuring paused chip-design and foundation-model work; Kruti assistant app removed from app stores April 2026; pivoted to AI cloud services (May 2026). Claimed ~₹3 billion FY2026 revenue (3x YoY) and first annual net profit, mostly from Ola Group — [TechCrunch, 5 May 2026](https://techcrunch.com/2026/05/05/indias-first-genai-unicorn-shifts-to-cloud-services-as-ai-model-ambitions-face-reality/). Repeated layoffs in 2026: July round cut ~half of remaining staff — [YourStory, Jul 2026](https://yourstory.com/2026/07/krutrim-lays-off-nearly-half-workforce); a third round of ~50 jobs reported in Dec 2026 — [Outlook Business](https://www.outlookbusiness.com/start-up/news/bhavish-aggarwals-ola-krutrim-cuts-50-more-jobs-in-its-third-layoff-round) (headcount figures conflict across outlets)
- Zoho Zia LLM (launched July 2025): three sizes, 1.3B / 2.6B / 7B parameters, hosted in Zoho's own data centres (US, India, Europe); enterprise-internal focus — [Outlook Business](https://www.outlookbusiness.com/deeptech/artificial-intelligence/zoho-unveils-ai-foundation-model-zia-llm-with-7-billion-parameters)
- Tech Mahindra Project Indus: trained on 37 Indian languages; its 8B Hindi education model had "no deployment news since February [2026]" per AIM — [AIM scorecard](https://analyticsindiamag.com/ai-features/indian-llms-2026-scorecard-what-shipped-and-what-stalled); [CXOToday](https://cxotoday.com/news-analysis/indias-leap-from-ai-user-to-ai-builder/)
- Inc42 commentary: despite hundreds of millions of dollars poured into sovereign AI, India "is still waiting for its DeepSeek moment" — [Inc42](https://inc42.com/features/indias-sovereign-ai-reality-check/)

### Inferences
- The realistic Indian model tier at end-2026 is ~17B–105B-parameter open models tuned for Indic languages, voice and cost — roughly a generation or more behind US/Chinese frontier systems on general intelligence and coding (Sarvam's own comparisons are against "Flash-Lite"/small-class models; independent index places it below gpt-oss-120B and Mistral Small 4).
- Sustained development capacity is concentrated in one private firm (Sarvam, ~$349M raised) plus one publicly funded academic consortium (BharatGen). This is a narrow base: the exit of Krutrim shows a well-funded domestic player can abandon model-building within ~2 years.
- India's programme is producing "sovereign enough" models for government, defence and vernacular services (a demand-side moat), which is a different objective from frontier competition.

### Gaps
- Could not read the AIM year-end scorecard in full; adoption numbers per model, GPU allocations per startup, and the full list of the 12 selected organisations are unverified.
- No confirmation found that Soket's 120B model or Gan.ai's model was actually released; no 2026 status found for Reliance Jio's own LLM, CoRover BharatGPT details, or AI4Bharat's latest releases.
- No independent head-to-head of Sarvam 105B-1711 against current US/Chinese flagship models was found.

## 2. Compute

### Takeaway
The public GPU pool grew from the originally planned 10,000 to 38,231 onboarded GPUs (with 20,000 more announced in Feb 2026 and a stated aim of 100,000), and hyperscaler/Reliance gigawatt-scale data-centre projects are under construction — but the national pool is still small by frontier standards, not fully installed, and grid power/transmission is an emerging bottleneck.

### Cited Findings
- 38,231 GPUs onboarded on the IndiaAI Compute Portal, offered to startups and academia at about ₹65 per GPU-hour (Lok Sabha statement, March 2026); 190 projects approved — [Lokmat Times](https://www.lokmattimes.com/technology/indiaai-mission-onboards-38231-gpus-190-projects-approved-jitin-prasada-1/amp); [Devdiscourse](https://www.devdiscourse.com/article/law-order/3850323-10372-cr-indiaai-mission-onboards-38000-gpus-190-projects-approved)
- Original Cabinet plan (March 2024) was for "10,000 or more GPUs" — [PM India](https://www.pmindia.gov.in/en/news_updates/cabinet-approves-ambitious-indiaai-mission-to-strengthen-the-ai-innovation-ecosystem/)
- 18 Feb 2026: Minister Ashwini Vaishnaw announced 20,000 more GPUs on top of the 38,000 — [Digital India press release](https://www.digitalindia.gov.in/press_release/india-to-add-20000-gpus-beyond-existing-38000-to-strengthen-national-ai-infrastructure-announces-meity-minister-shri-ashwini-vaishnaw-at-day-two-of-india-ai-impact-summit-2026/)
- Of the 38,000, only ~24–25,000 were actually installed per the IndiaAI Mission CEO, who aims for at least 100,000 GPUs "over the next year" — [Inc42 interview](https://inc42.com/?p=547595); as of Feb 2026, 22,787 GPUs (56.21% of committed capacity) had been allocated — [AIM](https://analyticsindiamag.com/ai-features/indiaais-40000-gpus-are-still-short-to-train-big-ai-models)
- AIM headlines: "IndiaAI's 40,000 GPUs are still short to train big AI models" and "India's AI dream falls short of a million GPUs" — [AIM](https://analyticsindiamag.com/ai-features/indiaais-40000-gpus-are-still-short-to-train-big-ai-models); [AIM](https://analyticsindiamag.com/global-tech/indias-ai-dream-falls-short-of-a-million-gpus)
- Yotta's Shakti Cloud is powered by 20,000+ Nvidia Blackwell Ultra GPUs; L&T and E2E Networks also building Nvidia-based AI cloud capacity — [Nvidia blog](https://blogs.nvidia.com/blog/india-ai-mission-infrastructure-models/)
- Reliance: multi-gigawatt data centres under construction at Jamnagar, with 120+ MW expected online in H2 2026 (Ambani at the Feb 2026 summit) — [TechCrunch](https://techcrunch.com/?p=3094292); Reliance to invest $110B in data centres across India (Feb 2026) — [Built In](https://builtin.com/articles/reliance-industries-to-invest-110b-in-data-centers-across-india-20260219); Jamnagar eventual capacity reported at 3 GW — [TechRadar](https://www.techradar.com/pro/indias-richest-person-wants-to-build-the-worlds-largest-data-center-five-times-the-capacity-of-microsofts-mega-site)
- Reliance–Meta: 168 MW AI data centre at Jamnagar, built by RIL and leased by Meta, delivery within two years (June 2026) — [YourStory](https://yourstory.com/2026/06/ril-meta-develop-168-mw-ai-enabled-data-centre-jamnagar)
- Google: $15B gigawatt-scale AI hub in Visakhapatnam, construction started; first 400 MW due in ~2.5 years; a High Court case is pending — [The Star, Jul 2026](https://www.thestar.com.my/tech/tech-news/2026/07/20/india-is-moving-fast-to-catch-up-in-ai-a-coastal-city-fears-the-fallout)
- Microsoft: $17.5B India-specific investment (referenced alongside its $50B Global South pledge) — [Fortune, 23 Feb 2026](https://fortune.com/2026/02/23/indias-ai-impact-summit-closes-with-the-new-delhi-declaration-and-a-200-billion-boost/); AWS: $12.7B for cloud centres in Mumbai and Hyderabad — [The Star, May 2026](https://www.thestar.com.my/aseanplus/aseanplus-news/2026/05/08/indias-data-centre-boom-is-straining-its-power-grid)
- OpenAI–Tata: ~100 MW of AI capacity, planned to scale to 1 GW — [TechCrunch](https://techcrunch.com/?p=3094292)
- Power: India's data-centre capacity is ~1.6 GW, projected ~8 GW in five years; power-ministry estimates of data-centre demand up to 26.3 GW by 2031-32; analysts warn that insufficient transmission could cause major blackouts on the unified national grid — [The Star, May 2026](https://www.thestar.com.my/aseanplus/aseanplus-news/2026/05/08/indias-data-centre-boom-is-straining-its-power-grid)
- Andhra Pradesh has promised 4–5 GW of data-centre capacity in Vizag by 2030 to Google, Meta, Reliance, TCS and others with no published grid plan — [The Ken](https://the-ken.com/story/google-meta-are-building-huge-data-centres-in-vizag-nobody-told-the-power-grid?modal=login); water and energy concerns are mounting — [Mongabay India, May 2026](https://india.mongabay.com/2026/05/india-bets-on-data-centres-even-as-water-energy-use-concerns-mount/)

### Inferences
- Much of the announced gigawatt-scale capacity is foreign-owned or foreign-leased (Google, Meta, Microsoft, AWS, OpenAI) and serves those firms' inference/cloud needs; it increases compute located in India but not necessarily compute controlled by Indian model developers.
- The public pool (tens of thousands of GPUs, shared across ~190 projects) is adequate for 17B–105B-class models but an order of magnitude or more below what single US labs deploy; compute is a binding constraint on frontier-scale training.
- Installed vs "onboarded" gap (~24–25k vs 38k) and ~56% allocation suggest execution lags announcements.

### Gaps
- No confirmation found that the extra 20,000 GPUs were delivered, or a December 2026 GPU count.
- Could not open the Business Standard "India AI compute race" article (Jun 2026) for US/China comparisons.
- Whether Jamnagar's 120 MW actually came online in H2 2026 is unconfirmed.

## 3. Funding

### Takeaway
Public money is modest (₹10,372 crore ≈ $1.2B over five years, with a ~₹20,000 crore "Mission 2.0" proposed but not confirmed as approved), and private AI venture funding, though nearly doubling in 2026, is about 0.4% of the global total — two to three orders of magnitude below the US.

### Cited Findings
- IndiaAI Mission: Cabinet-approved outlay ₹10,371.92 crore over five years (March 2024) — [PM India](https://www.pmindia.gov.in/en/news_updates/cabinet-approves-ambitious-indiaai-mission-to-strengthen-the-ai-innovation-ecosystem/); ≈ $1.2B — [Daily Star](https://www.thedailystar.net/tech-startup/news/india-announces-usd-12-bln-investment-ai-projects-3562006)
- Vaishnaw said an "AI Mission 2.0" with significantly larger funding would follow the first phase — [Deccan Herald](https://www.deccanherald.com/amp/story/india%2Fcentre-to-roll-out-india-ai-mission-20-with-bigger-funding-ashwini-vaishnaw-3880427); sources-based reporting says the Centre is looking to nearly double the outlay to ~₹20,000 crore over five years (proposal, not confirmed approval) — [Outlook Business](https://www.outlookbusiness.com/start-up/deeptech/explained-how-indias-20000-crore-ai-mission-could-be-a-game-changer-in-the-countrys-global-tech-leadership)
- Stanford AI Index (as cited by Bloomberg/Business Today, 16 Oct 2026): cumulative private AI investment 2013–2025 — India ~$15B, US ~$757B, China ~$132B — [Business Today](https://www.businesstoday.in/technology/artificial-intelligence/story/india-invested-just-15-billion-in-ai-against-757-billion-in-us-why-private-capital-matters-562164-2026-10-16)
- Tracxn: Indian AI companies raised $1.6B in Jan–Sep 2026, up 96% YoY, but deal count fell 42%; ~0.4% of the $383.5B raised globally, ranking India ninth; top ten rounds = $1.5B (90%); three new AI unicorns in the period — [YourStory, Nov 2026](https://yourstory.com/2026/11/india-ai-funding-nearly-doubles-jan-sept-2026-tracxn); [BestMediaInfo](https://bestmediainfo.com/mediainfo/mediainfo-digital/indias-ai-funding-jumps-96-to-16-billion-but-deals-fall-42-tracxn-12834243)
- AIM tally: ~$1.87B across 90 venture rounds for full-year 2026 (search extract) — [AIM](https://analyticsindiamag.com/ai-startups/every-indian-ai-funding-round-of-2026-ranked/)
- 2025 baseline (CB Insights via Angel One): US $188.8B across 3,656 deals vs India $1.34B; India's share of global AI funding 0.6% in 2025 — [Angel One](https://www.angelone.in/news/economy/india-s-share-of-global-ai-funding-stands-at-0-6-in-2025)
- Summit pledges (Feb 2026): expected investment across the AI value chain put at $200B–$250B+ (minister's and PIB's figures differ); General Catalyst $5B over five years, Lightspeed $10B, Microsoft $50B for the Global South by 2030 — [Fortune](https://fortune.com/2026/02/23/indias-ai-impact-summit-closes-with-the-new-delhi-declaration-and-a-200-billion-boost/); [PIB](https://pib.gov.in/PressReleasePage.aspx?PRID=2234343)
- Blackstone committed up to $600M equity in a ~$1.2B Indian AI-infrastructure round (Feb 2026) — [Entrepreneur India](https://india.entrepreneur.com/?p=94122)

### Inferences
- Capital is flowing overwhelmingly to data-centre infrastructure (hundreds of billions pledged), not to model R&D: the largest model developer's lifetime funding (~$349M) is tiny next to the infrastructure numbers and to US/Chinese labs.
- Funding concentration (90% in ten rounds, deal count down 42%) implies a thin pipeline of new model-layer startups.

### Gaps
- No evidence found of a Cabinet decision on IndiaAI Mission 2.0 as of Dec 2026.
- Could not access the Stanford AI Index 2026 primary document; figures are via press.
- Summit pledges are announcements; realised investment is not tracked in sources found.

## 4. Talent

### Takeaway
India has the world's second-largest AI talent pool but also the largest net outflow of AI talent of any country; evidence of a "reverse brain drain" is anecdotal.

### Cited Findings
- Stanford AI Index 2026: India ranks second globally in AI talent with 50,000+ professionals, despite 2025's largest net outflow of AI researchers; Zeki counted 50,460, behind only the US — [ETV Bharat, Apr 2026](https://www.etvbharat.com/en/technology/india-holds-worlds-2nd-largest-ai-talent-pool-but-much-of-it-is-leaving-for-better-opportunities-enn26041702530)
- Earlier AI Index data: net AI-talent migration of −0.76 per 10,000 LinkedIn members with AI skills (dated: Feb 2025 report on prior-year data) — [Business Standard](https://business-standard.com/technology/tech-news/tech-double-whammy-india-s-ai-talent-heads-out-as-patent-count-slows-down-125021400672_1.html)
- A study of 157,471 India-affiliated researchers found more than 73% never return after moving abroad (Sept 2025 preprint) — [arXiv](https://arxiv.org/html/2509.18069v1)
- The Wire (Sept 2026) headline: "India falls behind in AI race as nine in ten of its top researchers leave" (headline only; underlying figure not verified) — [The Wire](https://thewire.in/tech/india-falls-behind-in-ai-race-as-nine-in-ten-of-its-top-researchers-leave)
- Atlantic Council (July 2026) describes India as a top STEM talent exporter facing high brain drain, while noting retention policies — [Atlantic Council](https://www.atlanticcouncil.org/in-depth-research-reports/issue-brief/indias-ai-playbook-from-talent-incubator-to-ai-leader/)
- Inc42 reports early signs of researchers returning from major AI labs to found companies — [Inc42](https://inc42.com/features/can-india-capitalise-on-the-ai-homecoming/); others argue it is too early to call a reversal — [The Logical Indian](https://thelogicalindian.com/what-made-an-openai-researcher-leave-silicon-valley-for-india-at-the-peak-of-the-ai-boom/)

### Inferences
- The broad engineering base is a real asset for applied AI and deployment; the scarce resource is frontier research talent (people who have trained very large models), which is precisely the cohort that leaves.

### Gaps
- No reliable 2026 figure found for India's share of global AI publications/top-conference papers or notable-model counts.
- Could not verify the "nine in ten" claim or its source study.

## 5. Semiconductors and export-control exposure

### Takeaway
India has no domestic advanced-logic or AI-accelerator production and will not for years (Tata's Dholera fab slipped to mid-2028 at ~90nm); AI compute is fully dependent on Nvidia/AMD imports, which are currently unrestricted but subject to US policy discretion.

### Cited Findings
- ISM 2.0 approved with an outlay of ₹1.27 lakh crore (almost double ISM 1.0), six pillars (design, materials, chemicals/gases, equipment, fabs, advanced packaging), subsidies cut to 40% for silicon fabs / 35% others from 50% — [Business Today, 17 Jul 2026](https://businesstoday.in/technology/news/story/indias-ism-2-0-cuts-chip-subsidies-bets-on-building-a-deeper-ecosystem-543542-2026-07-17); [Tribune](https://www.tribuneindia.com/news/exam-mentor/india-semiconductor-mission-ism-2-0/)
- Tata's Dholera fab: previously targeted commercial production by end-2026; now expected mid-2028 per Minister Vaishnaw, reportedly launching mainly at 90nm rather than 28nm (Bloomberg via TrendForce) — [TrendForce, 20 Jul 2026](https://www.trendforce.com/news/2026/07/20/news-tatas-india-fab-reportedly-to-launch-at-90nm-instead-of-28nm-commercial-production-delayed-to-mid-2028/)
- Krutrim dropped its AI-chip design plans in 2025–26 — [TechCrunch, May 2026](https://techcrunch.com/2026/05/05/indias-first-genai-unicorn-shifts-to-cloud-services-as-ai-model-ambitions-face-reality/)
- Biden's AI Diffusion Rule (Jan 2025) would have put India in a second tier with a ~50,000-GPU cap — [Takshashila](https://takshashila.org.in/content/blogs/20250131-ai-diffusion-rules.html); it was rescinded by the Trump administration in May 2025 before taking effect — [Takshashila](https://takshashila.org.in/blogs/us-ai-diffusion-framework-repealed)
- Feb 2026: India faces no export restrictions on advanced AI chips; the US–India interim trade deal changed nothing immediately — [Business Today, 11 Feb 2026](https://www.businesstoday.in/technology/story/geopolitics-of-gpus-how-the-us-india-interim-deal-shields-new-delhis-ai-ambitions-515600-2026-02-11)
- Nov 2026: Washington tightened global chip-export controls with new licensing requirements; India was not named and retains access — [SiliconIndia](https://www.siliconindia.com/news/technology/india-retains-access-to-us-ai-chips-as-washington-tightens-global-export-controls-nid-243535-cid-2.html); a Business Today cover piece (11 Dec 2026) is titled "India's AI ambition has an Nvidia problem and trusted partner status won't fix it" (headline only) — [Business Today](https://www.businesstoday.in/technology/artificial-intelligence/story/bt-big-story-indias-ai-ambition-has-an-nvidia-problem-and-trusted-partner-status-wont-fix-it-572464-2026-12-11)
- Nvidia is also an equity investor in Sarvam and tooling supplier to BharatGen — [Entrepreneur India](https://india.entrepreneur.com/business-news/nvidia-leads-usd-74-million-investment-in-sarvam-ai); [Nvidia blog](https://blogs.nvidia.com/blog/india-ai-mission-infrastructure-models/)

### Inferences
- "Sovereign" Indian AI rests on a non-sovereign hardware layer: chips, training frameworks and part of the equity come from Nvidia. Access is good today but depends on continued US goodwill; India's hedge is diplomatic (trusted-partner status), not technological.
- The domestic semiconductor programme targets mature nodes and packaging; it is irrelevant to AI-accelerator supply this decade.

### Gaps
- Exact content/date of the November 2026 US rule (sources cite 16 Nov and 19 Nov) could not be verified against the Federal Register.
- No information found on indigenous AI-accelerator projects (e.g., C-DAC) reaching production.

## 6. Policy: sovereign AI strategy, AI Impact Summit, governance

### Takeaway
Policy is supportive and light-touch: subsidised compute, state-funded models, no horizontal AI law, and a high-profile summit that produced a non-binding declaration plus large investment pledges. India positions itself as a "third pole"/Global South voice, with an emphasis on applications and diffusion rather than frontier race.

### Cited Findings
- India AI Impact Summit held 16–21 Feb 2026 in New Delhi; the declaration was endorsed by 92 countries and international organisations (other reports say 88) and reflects seven thematic working groups — [PIB](https://pib.gov.in/PressReleasePage.aspx?PRID=2234343); [Fortune](https://fortune.com/2026/02/23/indias-ai-impact-summit-closes-with-the-new-delhi-declaration-and-a-200-billion-boost/)
- Fortune judged the summit thinner on binding commitments than on investment activity; the declaration stresses AI sovereignty, accessibility and cooperation — [Fortune](https://fortune.com/2026/02/23/indias-ai-impact-summit-closes-with-the-new-delhi-declaration-and-a-200-billion-boost/)
- India presented itself as an AI counterweight to the US and China — [The Batch](https://www.deeplearning.ai/the-batch/rising-giant-india-presents-itself-as-ai-counterweight-to-u-s-and-china)
- India AI Governance Guidelines released 5 Nov 2025 (dated): seven "sutras", six pillars; no standalone AI law for now, reliance on the IT Act, DPDP Act and sectoral regulators; proposes an AI Governance Group, Technology & Policy Expert Committee and AI Safety Institute; non-binding — [Digital India / MeitY](https://www.digitalindia.gov.in/press_release/meity-unveils-india-ai-governance-guidelines-under-indiaai-mission-to-ensure-safe-inclusive-and-responsible-adoption-of-artificial-intelligence-across-sectors/); [EY](https://www.ey.com/en_in/insights/ai/ai-governance-guidelines-a-bet-on-innovation)
- IndiaAI Mission CEO frames success as usage: "If 100 Mn Indians use our applications, that's real impact" — [Inc42](https://inc42.com/?p=547595)
- Critique: "IndiaAI does not need more policy PDFs or GPU ribbon cuttings" (AIM headline) — [AIM](https://analyticsindiamag.com/ai-startups/indiaai-does-not-need-more-policy-pdfs-or-gpu-ribbon-cuttings)

### Inferences
- The state's revealed strategy is "sovereignty of deployment" (Indian-language models, domestic hosting, public digital infrastructure) rather than matching frontier capability; government and defence procurement gives domestic models a guaranteed market, which supports continuity even without global competitiveness.

### Gaps
- Details of any AI Safety Institute operations or binding rules adopted during 2026 not found.

## 7. 2026 timeline of key developments

### Takeaway
2026 was the year India moved from plans to shipped models and unicorn-scale funding for one champion, while a prominent rival dropped out and hardware timelines slipped.

### Cited Findings
- Feb 2026: AI Impact Summit; Sarvam, BharatGen (Param2 17B), Gnani models unveiled; +20,000 GPUs announced; Reliance $110B data-centre plan; $200–250B pledges — [Fortune](https://fortune.com/2026/02/23/indias-ai-impact-summit-closes-with-the-new-delhi-declaration-and-a-200-billion-boost/); [Digital India](https://www.digitalindia.gov.in/press_release/india-to-add-20000-gpus-beyond-existing-38000-to-strengthen-national-ai-infrastructure-announces-meity-minister-shri-ashwini-vaishnaw-at-day-two-of-india-ai-impact-summit-2026/)
- Mar 2026: 38,231 GPUs onboarded (Lok Sabha) — [Lokmat Times](https://www.lokmattimes.com/technology/indiaai-mission-onboards-38231-gpus-190-projects-approved-jitin-prasada-1/amp)
- Apr–May 2026: Krutrim's Kruti app pulled; pivot to cloud — [TechCrunch](https://techcrunch.com/2026/05/05/indias-first-genai-unicorn-shifts-to-cloud-services-as-ai-model-ambitions-face-reality/)
- Jun 2026: Sarvam becomes unicorn ($1.5B); Reliance–Meta 168 MW deal — [Sarvam](https://www.sarvam.ai/announcing-series-b); [YourStory](https://yourstory.com/2026/06/ril-meta-develop-168-mw-ai-enabled-data-centre-jamnagar)
- Jul 2026: ISM 2.0 details; Tata fab delay to mid-2028 reported; Krutrim halves staff — [TrendForce](https://www.trendforce.com/news/2026/07/20/news-tatas-india-fab-reportedly-to-launch-at-90nm-instead-of-28nm-commercial-production-delayed-to-mid-2028/); [YourStory](https://yourstory.com/2026/07/krutrim-lays-off-nearly-half-workforce)
- Aug 2026: Nvidia invests in Sarvam (round completed) — [Entrepreneur India](https://india.entrepreneur.com/business-news/nvidia-leads-usd-74-million-investment-in-sarvam-ai)
- Nov 2026: Sarvam-105B-1711 checkpoint; BharatGen Patram 1.5; US tightens chip-export controls (India not named) — [Sarvam blog](https://www.sarvam.ai/blogs/sarvam-105b-1711/); [AIM scorecard](https://analyticsindiamag.com/ai-features/indian-llms-2026-scorecard-what-shipped-and-what-stalled); [SiliconIndia](https://www.siliconindia.com/news/technology/india-retains-access-to-us-ai-chips-as-washington-tightens-global-export-controls-nid-243535-cid-2.html)
- Dec 2026: AIM year-end scorecard ("only one reached real scale"); third Krutrim layoff round — [AIM scorecard](https://analyticsindiamag.com/ai-features/indian-llms-2026-scorecard-what-shipped-and-what-stalled); [Outlook Business](https://www.outlookbusiness.com/start-up/news/bhavish-aggarwals-ola-krutrim-cuts-50-more-jobs-in-its-third-layoff-round)

### Inferences
- The "1711" suffix on Sarvam's checkpoint is read here as a 17 November date; this is an assumption from the name, not a confirmed release date.

### Gaps
- Exact publication date of the AIM scorecard not verified.

## 8. Overall assessment: strengths and weaknesses for sustained independent development

### Takeaway
India can sustain development of mid-tier, Indic-focused foundation models (it has demand, state backing, talent volume, and at least one funded champion), but it cannot presently sustain *independent* or *frontier* development: it depends on US chips and frameworks, has roughly 1/50th of US cumulative private AI capital, loses its top researchers, and has a thin developer base where only one of ~12 state-backed efforts reached scale.

### Cited Findings
- Strength — shipped models and adoption: Sarvam's open 30B/105B models in use by state government, Army, Mahindra Finance — [AIM scorecard](https://analyticsindiamag.com/ai-features/indian-llms-2026-scorecard-what-shipped-and-what-stalled)
- Strength — price/performance and Indic quality: Sarvam-105B-1711 within 2 points of best on Indic suite at $0.15/M tokens (self-reported) — [Sarvam blog](https://www.sarvam.ai/blogs/sarvam-105b-1711/)
- Strength — talent volume: #2 globally, 50,000+ — [ETV Bharat](https://www.etvbharat.com/en/technology/india-holds-worlds-2nd-largest-ai-talent-pool-but-much-of-it-is-leaving-for-better-opportunities-enn26041702530)
- Strength — subsidised compute (₹65/GPU-hour, 38,231 GPUs) and unrestricted chip access — [Lokmat Times](https://www.lokmattimes.com/technology/indiaai-mission-onboards-38231-gpus-190-projects-approved-jitin-prasada-1/amp); [SiliconIndia](https://www.siliconindia.com/news/technology/india-retains-access-to-us-ai-chips-as-washington-tightens-global-export-controls-nid-243535-cid-2.html)
- Weakness — capability gap: independent index puts Sarvam 105B below several same-size open models from the US, China and France — [Artificial Analysis](https://artificialanalysis.ai/models/sarvam-105b)
- Weakness — capital: ~$15B vs ~$757B (US) and ~$132B (China) cumulative private AI investment; 0.4% of 2026 global AI venture funding — [Business Today](https://www.businesstoday.in/technology/artificial-intelligence/story/india-invested-just-15-billion-in-ai-against-757-billion-in-us-why-private-capital-matters-562164-2026-10-16); [YourStory](https://yourstory.com/2026/11/india-ai-funding-nearly-doubles-jan-sept-2026-tracxn)
- Weakness — attrition of developers: Krutrim abandoned foundation models and chips — [TechCrunch](https://techcrunch.com/2026/05/05/indias-first-genai-unicorn-shifts-to-cloud-services-as-ai-model-ambitions-face-reality/)
- Weakness — hardware: no domestic advanced fab before mid-2028, and then ~90nm — [TrendForce](https://www.trendforce.com/news/2026/07/20/news-tatas-india-fab-reportedly-to-launch-at-90nm-instead-of-28nm-commercial-production-delayed-to-mid-2028/)
- Weakness — power/grid: data-centre demand projected to 26.3 GW by 2031-32 vs ~1.6 GW today, transmission plans lagging — [The Star](https://www.thestar.com.my/aseanplus/aseanplus-news/2026/05/08/indias-data-centre-boom-is-straining-its-power-grid)
- Weakness — brain drain: largest net AI-talent outflow of any country — [ETV Bharat](https://www.etvbharat.com/en/technology/india-holds-worlds-2nd-largest-ai-talent-pool-but-much-of-it-is-leaving-for-better-opportunities-enn26041702530)

### Inferences
- Classification for the cross-country comparison: India is a credible "second-tier sustainer" — likely to keep releasing domestically trained models through the late 2020s because of state procurement, language-market pull and continuing public funding (Mission 2.0 proposed), but with continuity resting on very few organisations (Sarvam + BharatGen) and on uninterrupted access to US GPUs.
- Relative to other non-US/China/Japan candidates, India's distinguishing features are scale of domestic demand and talent volume (strong) versus capital intensity and hardware sovereignty (weak). Its trajectory in 2026 was positive for one champion and negative for breadth.
- Key watch items for 2027: Cabinet approval and size of IndiaAI Mission 2.0; whether Soket's 120B and a larger Sarvam model ship; whether the 100,000-GPU target is met; any US licensing change affecting India; Jamnagar/Vizag power delivery.

### Gaps
- No quantified measure of how much of Sarvam's training ran on the public GPU pool vs private/foreign cloud, which matters for "independence".
- No reliable data on training-data sovereignty (AIKosh dataset scale) was gathered.
