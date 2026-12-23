# 日本の国産LLM/基盤モデル開発者とモデル競争力(2026年12月時点)

> **調査方法上の注意(重要)**: このセッションでは WebFetch が全ホストで名前解決に失敗した(itmedia.co.jp, impress.co.jp, sbbit.jp, sakana.ai, hai.stanford.edu, nedo.go.jp, preferred.jp, lilting.ch, alphasignal.ai)。したがって以下の事実は **すべて検索結果のスニペット/要約に基づく**もので、一次ページの全文は読めていない。URLは検索が返した出典だが、細部(日付・数値)は全文での裏取りができていない。特に「単一ソース」「まとめサイト」と注記した項目は要確認。

## 1. 誰がLLMを開発しており、2025〜2026年に何を出したか(スクラッチか・規模・公開形態・世代更新)

### Takeaway
2026年時点で、日本には「フルスクラッチ」を掲げて世代更新を続ける主体が複数ある(NTT tsuzumi 2、PFN PLaMo 3.0、SB Intuitions Sarashina3系、NII LLM-jp-4、Stockmark-2、そして12月に初モデルを出した国策会社Noetraの110B/226B)。一方で富士通Takane(Cohere製ベース)、ELYZA(Llama/Qwen/llm-jp系)、楽天Rakuten AI 3.0(DeepSeek V3ベースと判明)、Sakana AIの現行製品(Fugu=他社フロンティアモデルのオーケストレーション、Namazu=外国オープン重みの事後学習)は外国モデル依存で、「国産」の中身は二層に分かれる。

### Cited Findings

**全体像/政府調達(デジタル庁「源内」)**
- デジタル庁は2026年3月6日、ガバメントAI「源内」で試用する国内LLMを15件の応募から7件選定: tsuzumi 2、CC Gov-LLM、Llama-3.1-ELYZA-JP-70B、Sarashina2 mini、cotomi v3、Takane 32B、PLaMo 2.0 Prime(検索要約ベース)— [exawizards](https://exawizards.com/column/article/ai-article/japanese-domestic-llm/); [デジタル庁 公募結果](https://www.digital.go.jp/news/10d55c63-b3e1-42b9-9cc5-93a06943ae0e)
- 別解説では2社辞退し、5月にNTTデータ(tsuzumi 2)、ソフトバンク(Sarashina3 mini)、NEC(cotomi v3)、富士通(Takane 32B)、PFN(PLaMo 2.0 Prime)の5社と契約。Sarashinaの版名は出典で「2 mini」「3 mini」と食い違う(まとめサイト、要確認)— [ai-revolution](https://ai-revolution.co.jp/media/japan-llm-7-comparison/)
- 選定7件のうちELYZA(Llamaベース)と富士通Takane(Cohereベース)は外国モデル基盤であり、政府の「国内LLM」枠自体がスクラッチを要件としていない — [exawizards](https://exawizards.com/column/article/ai-article/japanese-domestic-llm/)

**NTT(tsuzumi / tsuzumi 2)**
- tsuzumi 2 は2025年10月20日提供開始。NTTは「フルスクラッチでゼロから開発した純国産モデル」と説明。規模は30B — [NTT 発表資料 2025-10-20](https://group.ntt/jp/newsrelease/2025/10/20/pdf/251020aa.pdf); [NTT IR tsuzumi](https://group.ntt/jp/ir/library/nttis/tsuzumi.html)
- 2026年5月19日、図表・グラフを含む日本語ビジネス文書の理解と数値処理を強化するtsuzumi 2アップデートを発表 — [NTT 2026-05-19](https://group.ntt/jp/newsrelease/2026/05/19/260519a.html)
- 重みは非公開(商用提供のみ)。「tsuzumi 3」に関する情報は検索で見つからず(Gaps参照)。

**Preferred Networks(PLaMo)**
- PLaMo 3.0 Prime は2026年3月にベータ、2026年6月22日に正式提供。Reasoning版とNon-reasoning版の2系統、コンテキスト長は64k→256kトークンに拡大、クラウドAPI/Amazon Bedrock Marketplace/オンプレ/Snowflakeで提供 — [Impress Watch](https://www.watch.impress.co.jp/docs/news/2118910.html); [classmethod](https://dev.classmethod.jp/en/articles/plamo-3-0-prime-first-touch/)
- PFNは「フルスクラッチで開発する国産生成AI基盤モデル」と位置付け。ただしPLaMo 3.0 Primeのパラメータ数・dense/MoEは未開示と解説記事 — [weel](https://weel.co.jp/media/tech/plamo-3-0-prime/); [issoh](https://www.issoh.co.jp/tech/details/12701/)
- 2026年11月9日、金融特化の8Bモデル「PLaMo 3.0 Fin」をオープンウェイトで公開 — [gihyo](https://gihyo.jp/article/2026/11/plamo-3-fin?utm_source=feed)
- 世代履歴(参考): PLaMo-100B(2024年、スクラッチ、技術報告あり)→ PLaMo 2(2025年、技術報告 arXiv 2509.04897)→ PLaMo 3.0(2026年)— [PLaMo-100B論文](https://arxiv.org/html/2410.07563v1); [PLaMo 2 技術報告](https://arxiv.org/abs/2509.04897)
- PFNは2026年6〜7月にNoetraへ出資・参画、PLaMo開発チームのエンジニアがNoetraへ出向予定。岡野原大輔氏がNEDO事業の共同研究開発統括責任者 — [PFN 2026-07-16](https://www.preferred.jp/ja/news/pr20260716)

**SoftBank / SB Intuitions(Sarashina)**
- 統合報告書によれば2024年度に4,600億パラメータの基盤モデル「Sarashina」を完成、その知見を活かした「Sarashina mini」(700億パラメータとの記述あり)を社内トライアル — [ソフトバンク統合報告書 インタビュー](https://www.softbank.jp/corp/ir/documents/integrated_reports/fy2025/tamba/)
- 2026年6月30日、フルスクラッチ開発のSarashina3シリーズを国内データセンター(Cloud PF Type A)経由で提供開始と報道 — [sbbit](https://www.sbbit.jp/article/cont1/185977)
- 2026年10月13日、「Sarashinaサービス」無償ベータを開始。Sarashina3 mini / nano / embedding / rerank / guard / translate の6モデル。パラメータ数の記載なし — [Impress Watch](https://www.watch.impress.co.jp/docs/news/2147706.html); [PR TIMES](https://prtimes.jp/main/html/rd/p/000000002.000141057.html)
- 2026年10月29日、思考モデル「Sarashina3.2 mini thinking」発表と報道 — [sbbit](https://www.sbbit.jp/article/cont1/187994)
- 旧世代のSarashina1(13B/65B)、Sarashina2-70B(2024年8月)はHugging Faceでオープン公開 — [HF sarashina1-13b](https://huggingface.co/sbintuitions/sarashina1-13b)
- 2026年2月、SB IntuitionsとNICTが高性能LLMの安全性技術の共同研究を開始 — [NICT](https://www.nict.go.jp/en/press/2026/02/26-1.html)
- 「約1兆パラメータ」モデルはSB Intuitions単独の製品としては公開確認できず。1兆パラメータ目標は下記Noetraに引き継がれた形(Inference)。

**Noetra(旧「日本AI基盤モデル開発」)=政府支援の国策会社(実在)**
- ソフトバンク・NEC・ホンダ・ソニーグループが中核出資の新会社「日本AI基盤モデル開発」が設立され、1兆パラメータ級のフィジカルAI向け基盤モデルを目標とする。3メガバンク、日本製鉄、神戸製鋼所も出資、PFNがモデル構築で連携。国内に分散していた約100人規模のAI技術者を集約。社長はソフトバンクで国産生成AI開発を指揮した丹波廣寅氏 — [sbbit](https://www.sbbit.jp/article/cont1/184305); [image-pit](https://media.image-pit.com/articles/japan/2026-04-13-softbank-nec-honda-sony-japan-ai-foundation-model)
- **設立日は出典で食い違う**: 2026年1月7日設立・6月1日にNoetraへ社名変更(まとめサイト)/2026年4月12〜13日設立(報道系)/2026年7月1日(別の二次情報)— [ai-revolution](https://ai-revolution.co.jp/media/what-is-japan-ai-foundation-model/); [image-pit](https://media.image-pit.com/articles/japan/2026-04-13-softbank-nec-honda-sony-japan-ai-foundation-model)
- NEDOは2026年度「AIロボット・フィジカルAIを見据えたマルチモーダル基盤モデル開発事業(FRONTiaプロジェクト)」でNoetraと産総研を採択。事業期間は2026年6月から最長5年 — [産総研 2026-06-30](https://www.aist.go.jp/aist_j/news/pr20260630.html); [NEDO](https://www.nedo.go.jp/news/press/AA5_101993.html)
- 出資は中核4社+40社の計44社(製造業28・非製造業16)。計算基盤はNVIDIA Rubin GPU約27,500基、2028年6月稼働予定。2030年度に「実世界対応」— [電波新聞デジタル 2026-07-17](https://dempa-digital.com/?p=720634); [IT Leaders](https://it.impress.co.jp/articles/-/29594)
- 政府支援は「5年間で約1兆円(最大)」と報道。初年度だけで約3,873億円助成との記述(二次情報)、経産省が2027年度概算要求でマルチモーダル基盤モデル関連8,964億円を要求との報道も。NEDO公式発表での金額は今回未確認 — [semi-connect](https://semi-connect.net/noetra-44-companies-semiconductor-role-map/); [ai-revolution](https://ai-revolution.co.jp/media/what-is-japan-ai-foundation-model/)
- ロードマップ(単一の集約サイト、要確認): 2026年度=AIエージェント向け推論基盤モデル、2028年度=オムニモーダル、2030年度=実世界ネイティブAI(1兆パラメータ級マルチモーダル)— [ai-market-watch](https://www.ai-market-watch.com/company/noetra-corp)
- **2026年12月18日、初成果として「ゼロから学習した」日本語LLM2種を発表**: 1,100億パラメータの「Noetra-110B」と2,260億パラメータMoEの「Noetra-226B-A20B」。8ベンチマークで、2026年度目標の基準とした既存オープンモデルに対し指示追従・安全性・日本文化知識・エージェント性能等で優位、科学推論では下回る点も。重みは**日本国内の法人・団体に限り非商用・審査制**で提供。12月22日に経産省/NEDO成果報告会 — [IT Leaders](https://it.impress.co.jp/articles/-/30140); [MONOist](https://monoist.itmedia.co.jp/mn/articles/2612/21/news075.html); [Impress Watch](https://www.watch.impress.co.jp/docs/news/2166060.html); [innovatopia](https://innovatopia.jp/ai/ai-news/123273/)
- 丹波社長は「ラストチャンス、一度失敗したら後はない」と発言と報道 — [hashout](https://hashout.jp/?p=8256)

**Sakana AI**
- 2026年6月22日「Sakana Fugu」公開: 複数のフロンティアモデルを動的にオーケストレーションし単一モデルAPIとして提供するマルチエージェントシステム。上位版「Fugu Ultra」— [gihyo](https://gihyo.jp/article/2026/06/sakana-fugu); [Sakana](https://sakana.ai/fugu-release/)
- Fugu Ultraは軽量コーディネータがThinker/Worker/Verifier役を「フロンティアモデルのプール」に割り当てる構成(=自社学習の基盤モデルではない)。Sakana自身の比較表では11ベンチ中10で首位(GPQA Diamond 95.5% vs Gemini 3.1 Pro 94.3%、GPT-5.5 93.6%、Claude Opus 4.8 92.0%)、ただしFugu以外のスコアは各社公表値 — [DataCamp](https://www.datacamp.com/blog/sakana-fugu)
- 2026年7月24日 Fugu-Ultra v1.1。OpenRouterにはFugu Ultra v2も掲載 — [runtimewire](https://runtimewire.com/article/sakana-ai-fugu-ultra-v1-1); [OpenRouter](https://openrouter.ai/sakana/fugu-ultra?aff=picksbymodel)
- 「Namazu Small」: NVIDIA Nemotron 3 Nano ベースの30B推論モデル(事後学習)。別ソースは最新世代のベースをMoonshot Kimi K2.6とする(食い違い)— [alphasignal](https://alphasignal.ai/news/sakana-ai-s-30b-namazu-small-beats-nvidia-s-120b-model-on-25-benchmarks); [Vercel](https://vercel.com/ai-gateway/models/namazu)
- 2026年10月26日のシンポジウムで、スクラッチ事前学習プロジェクト「Sakana Sawara(仮称)」を発表。Sawara Smallの事前学習を2026年12月(別報では11月)開始、2027年春にオープンウェイト公開目標、その後Sawara Large。規模は「数千億パラメータ級を目指す」とする記事あり(サイズは未確定)— [digg](https://digg.com/ai/l5vuope2); [magica](https://magica.com/news/sakana-ai-sawara-homegrown-model); [explainx](https://explainx.ai/blog/sakana-sawara-foundation-model-david-ha-techcrunch-november-2026)
- 2026年1月、Googleと戦略的提携 — [GIGAZINE](https://gigazine.net/gsc_news/en/20260125-sakana-ai-google)

**NEC(cotomi)**
- cotomi v3 がデジタル庁「源内」契約モデルの一つ(2026年)— [ai-revolution](https://ai-revolution.co.jp/media/japan-llm-7-comparison/)
- NECはNoetraの中核出資者で、ソフトバンクとともにモデル構築を主導 — [sbbit](https://www.sbbit.jp/article/cont1/184305)

**富士通(Takane)**
- 初代Takane(2024年9月提供開始)はCohereの「Command R+」をベースに富士通の日本語特化技術を組み合わせたもの。富士通がグローバルで独占提供、富士通はCohereに出資 — [IT Leaders](https://it.impress.co.jp/articles/-/26586); [Impress Watch](https://www.watch.impress.co.jp/docs/news/1608739.html)
- 2026年1月、Takaneを中核とする生成AI運用基盤(社内ファインチューニング機能)を発表 — [Fujitsu 2026-01-26](https://global.fujitsu/en-global/pr/news/2026/01/26-02)
- 2026年12月4日、Takane各モデルと外部AIを扱うオーケストレータを発表、Cohere系LLMの推論を約10倍高速化。自社「Kozuchi PHOTON 35B A3B」をGemma 4 26B A4Bと比較 — [Fujitsu 2026-12-04](https://global.fujitsu/en-global/pr/news/2026/12/04-02?hl=en-US)

**NII(LLM-jp)— 公的研究機関のスクラッチ・オープンモデル**
- 2026年4月3日、約12兆トークンのコーパスでフルスクラッチ学習した「LLM-jp-4 8B」(約86億)と「LLM-jp-4 32B-A3B」(MoE)をApache 2.0で公開。日本語MT-BenchでGPT-4o、Qwen3-8Bを上回ると自己申告 — [NII 2026-04-03](https://www.nii.ac.jp/en/news/release/2026/0403.html); [カレントアウェアネス](https://current.ndl.go.jp/car/277042)
- 2026年8月に33B、9月に画像入力対応LLM-jp-4-VL 9BとLLM-jp-4.1を公開(まとめ/PC Watch)。さらに大規模MoE「332B-A31B」(MEXT資料では「305B-A29B」と表記揺れ)を2026年度中に公開予定 — [issoh](https://www.issoh.co.jp/tech/details/11674/); [PC Watch](https://pc.watch.impress.co.jp/docs/news/2144150.html); [MEXT資料](https://www.mext.go.jp/content/20260730-mxt_jyohoka01-000051299_02.pdf)
- 注意: あるまとめ記事はLLM-jp-4 32B-A3Bを「Qwen3 MoEベース」と記載しており、NIIの「フルスクラッチ」主張と表現が食い違う(アーキテクチャ流用か重み流用かは未確認)— [codenote](https://codenote.net/en/posts/japanese-local-llm-development-case-studies/)

**楽天(Rakuten AI)**
- 2026年3月17日 Rakuten AI 3.0 発表。約7,000億パラメータMoE、Apache 2.0公開 — [Rakuten 2026-03-17](https://global.rakuten.com/corp/news/press/2026/0317_01.html); [codenote](https://codenote.net/en/posts/japanese-local-llm-development-case-studies/)
- 公開直後、config.json等からDeepSeek V3ベース(日本語データでの微調整)と指摘され炎上。発表文にDeepSeekへの言及なし、MITライセンス表示が当初欠落し後にNOTICE追加と報道。GENIAC補助金の使途・「国産」の定義が論点に。2026年7月時点で公式処分は確認されず(主に台湾系メディア・まとめサイト、一次裏取り未了)— [technews.tw](https://technews.tw/2026/03/19/rakuten-ai-3-core-uses-deepseek-3/); [unwire.hk](https://unwire.hk/2026/03/22/rakuten-ai-3-deepseek-v3-open-source-controversy/ai/); [ai-revolution](https://ai-revolution.co.jp/media/rakuten-ai-3-deepseek-scandal/)

**ELYZA(KDDI傘下)**
- 源内選定モデルは「Llama-3.1-ELYZA-JP-70B」(Metaの Llamaベース)。Qwenベースの「Shortcut-1.0-Qwen-32B」もある — [exawizards](https://exawizards.com/column/article/ai-article/japanese-domestic-llm/); [codenote](https://codenote.net/en/posts/japanese-local-llm-development-case-studies/)
- 2026年10月2日、再帰的自己改善の研究組織設立を発表。国産オープンモデル「llm-jp-4」を人手1〜2人日程度で強化した推論モデル2種を商用利用可で公開 — [sbbit](https://www.sbbit.jp/article/cont1/187249)
- ELYZA曽根岡氏は「モデルの次はロングホライズン・タスクへ」と、主戦場がモデルからアプリ/エージェントへ移るとの見解(2026年6月)— [THE BRIDGE](https://thebridge.jp/2026/06/elyza-sonooka-long-horizon-task-mugenlabo-magazine)

**Stockmark / CyberAgent / ABEJA / rinna**
- Stockmark-2-100B: 2025年9月公開、1,000億パラメータ、MIT、フルスクラッチと紹介。ビジネスQAでGPT-4o 88%に対し90%(自己申告)。ただし別一覧では「Llamaベース」と記載があり食い違う。VLM「Stockmark-2-VL-100B」もあり。2026年の新世代は確認できず — [codenote](https://codenote.net/en/posts/japanese-local-llm-development-case-studies/); [NVIDIA NIM](https://docs.api.nvidia.com/nim/reference/stockmark-stockmark-2-100b-instruct); [awesome-japanese-llm](https://github.com/llm-jp/awesome-japanese-llm/)
- CyberAgent CALM3-22B-Chat: 2024年7月、220億、スクラッチ、Apache 2.0。2026年の新版は確認できず — [codenote](https://codenote.net/en/posts/japanese-local-llm-development-case-studies/)
- ABEJA: Qwen系ベースの「ABEJA-QwQ32b-Reasoning-Japanese-v1.0」、NEDO事業でロングコンテキスト基盤モデル/エージェント研究、2026年は村田製作所とVLAロボットデモ — [codenote](https://codenote.net/en/posts/japanese-local-llm-development-case-studies/)
- rinna: 「Bakeneko 32B」(累計600万DL超と紹介、外国オープン重みベースの派生)。2026年の新モデルは確認できず — [codenote](https://codenote.net/en/posts/japanese-local-llm-development-case-studies/)

### Inferences
- 「スクラッチ学習×継続的世代更新×商用提供」を2025→2026年に実際に示したのは NTT(tsuzumi→tsuzumi 2→2026年5月更新)、PFN(PLaMo-100B→2→3.0)、SB Intuitions(Sarashina1→2→3→3.2)、NII(LLM-jp-3→4→4.1)の4系統。Noetraは2026年12月に初世代を出したばかり。
- ただし規模は30B〜226B級が中心で、公開・商用モデルの多くは「mini」クラス。米中フロンティア級(非公開だが数百B〜T級+巨大計算資源)を単独企業で追う体制ではなく、2026年にその役割がNoetra(国費+44社)へ集約された。PFN・ソフトバンク・NECの人材がNoetraへ移ることで、各社単独のスクラッチ系統(PLaMo、Sarashina、cotomi)の今後の世代更新が続くかは不透明。
- CyberAgent、Stockmark、rinna、LINEヤフーは2026年に新しいスクラッチ基盤モデルの発表が確認できず、スタートアップ/ネット企業層のスクラッチ開発は2024〜2025年がピークだった可能性。
- Noetraモデルが「国内法人・非商用・審査制」提供である点は、Mistralや韓国勢(オープン重み公開)に比べ国際的な外部検証・流通が限られる。

### Gaps
- tsuzumi 3 など NTT の次世代計画、cotomi v3 のパラメータ数・学習方法、Sarashina3 mini / PLaMo 3.0 Prime のパラメータ数は確認できず(後2者は非開示との記述)。
- LINEヤフー、NICT独自LLM、Fugaku-LLM後継、ソニー・トヨタ単独のLLM開発について2026年の情報は検索で得られず(ソニーはNoetra中核出資者、トヨタはPFN出資者・Stockmark導入企業として登場するのみ)。
- Noetraの正確な設立日・資本金・政府支援額(公式値)は一次資料未確認。Noetra-110B等の個別ベンチ名・スコア・比較対象モデル名も未取得。
- LLM-jp-4 大規模MoE(332B/305B)が12月時点で公開済みかは未確認。

## 2. 独立ベンチマークでの位置(Artificial Analysis、LMArena、Nejumi等)

### Takeaway
検索した範囲では、Artificial Analysis Intelligence IndexやLMArenaに日本のスクラッチモデルが掲載されている証拠は見つからず、性能主張はほぼ自己申告で、比較相手も「同規模オープンモデル」や「GPT-5.4 mini / Claude Haiku 4.5」級に留まる。フロンティア級スコアを主張する唯一の日本勢Sakana Fuguは外国フロンティアモデルのオーケストレーションである。

### Cited Findings
- Artificial Analysisの日本語ページ(Global-MMLU-Liteベースの多言語指数)の上位はGemini 3.1 Pro Preview、Gemini 3 Pro Preview、Claude Opus 4.5/4.6(93)等で、PLaMo・tsuzumi・Sarashinaの掲載は検索で確認できず — [Artificial Analysis 日本語](https://artificialanalysis.ai/models/multilingual/japanese)
- PFN公式評価(15ベンチ)でのPLaMo 3.0 Primeの比較相手は同性能帯オープンモデル(Qwen3.6-27B、gpt-oss-120b)と同価格帯クローズド(GPT-5.4 Mini、Claude Haiku 4.5)。強みは日本語指示追従・対話・ツール使用・医療(MedRECT、医師国家試験)・安全性。PFN自身がWeb探索(BrowseComp-Plus)、長文脈(LongBench)、数学(AIME 2024)、STEM(GPQA-Diamond)は改善余地ありと明記。解説時点でNejumi登録待ち — [issoh](https://www.issoh.co.jp/tech/details/12701/); [weel](https://weel.co.jp/media/tech/plamo-3-0-prime/)
- Nejumi LLM Leaderboard 4では、10B以下の最高スコアはAlibabaのQwen3.5(0.711)とブログが報告(国産ではない)— [lilting](https://lilting.ch/en/articles/japanese-llm-options-compared); [Nejumi LB4](https://wandb.ai/llm-leaderboard/nejumi-leaderboard4/reports/Nejumi-LLM-Leaderboaed-4--VmlldzoxNDQyMzkxMA)
- NII LLM-jp-4は日本語MT-BenchでGPT-4o・Qwen3-8B超えを自己申告(比較対象のGPT-4oは2024年世代)— [NII](https://www.nii.ac.jp/en/news/release/2026/0403.html)
- Noetra-110B/226Bは8ベンチで「2026年度目標の基準とした既存オープンモデル」を日本語総合で上回り、科学推論では下回る(自己評価、比較対象はオープンモデルでありフロンティアのクローズドモデルではない)— [MONOist](https://monoist.itmedia.co.jp/mn/articles/2612/21/news075.html); [innovatopia](https://innovatopia.jp/ai/ai-news/123273/)
- Sakana Fugu Ultra: 自社比較表で11中10ベンチ首位、ただし他社スコアは各社公表値でFuguは自社測定。Artificial Analysisのスコアは検索で見つからず — [DataCamp](https://www.datacamp.com/blog/sakana-fugu)
- Stockmark-2-100B: ビジネスQAでGPT-4o 88%に対し90%(自己申告、2025年)— [codenote](https://codenote.net/en/posts/japanese-local-llm-development-case-studies/)

### Inferences
- 日本のスクラッチモデルの実力は「日本語・国内業務特化では同規模の海外オープンモデルや軽量クローズドモデルと同等以上、難度の高い推論・科学・長文脈ではフロンティアに及ばない」という自己評価で一貫している。フロンティアから見ると概ね1〜2世代遅れ・小型クラス相当と読むのが妥当。
- 国際的な独立リーダーボード(AA Index、LMArena)に載らないこと自体が、Mistral・韓国勢(一部はAA掲載)との可視性の差になっている可能性が高いが、これは「掲載なしを確認できた」のではなく「掲載を確認できなかった」に留まる。

### Gaps
- Artificial Analysis Intelligence IndexおよびLMArenaのランキング本体は取得できず、日本モデルの掲載有無・スコアを直接確認できていない(検索ヒットなしのみ)。
- Nejumi LB4における国産モデル(PLaMo 3.0、tsuzumi 2、Sarashina3、LLM-jp-4、Noetra)の具体的順位・スコアは取得できず。

## 3. 商業的トラクション(売上・顧客・資金調達・評価額)

### Takeaway
資金面ではSakana AI(評価額約26.5億ドル)とPFN(推定約1,622億円)が目立ち、NTTは生成AI関連受注を数百億〜千億円規模と公表しているが、国産LLM単体の売上を開示している企業は見当たらない。最大の資金は民間ではなく国(Noetra向け最大約1兆円)である。

### Cited Findings
- Sakana AI: 2025年11月のシリーズBで約1.35億ドル調達、ポストマネー約26.5億ドル(プレ25億ドル)。2026年2〜3月に非開示/戦略的ラウンドの記載がデータベースにあるが評価額更新は確認できず。累計調達額は出典により約2.28億〜4.3億ドルと幅 — [TechCrunch 2025-11-17](https://techcrunch.com/2025/11/17/sakana-ai-raises-135m-series-b-at-a-2-65b-valuation-to-continue-building-ai-models-for-japan); [Sakana Series B](https://sakana.ai/series-b/); [CB Insights](https://www.cbinsights.com/company/sakana/financials)
- PFN: INITIAL推定で2025年7月シリーズD後の評価額162,172百万円(推定・潜在株含む)。従業員約400名(2026年3月)。出資者にSBIグループ、NTT、トヨタ、三井物産、三菱商事など。売上・PLaMo収益は非開示 — [INITIAL](https://initial.inc/companies/A-15875); [PFN Factsheet](https://static.preferred.jp/downloads/PFN_Company_Factsheet_en.pdf)
- NTT(2025年10月時点): 生成AI関連受注は国内521件・海外1,300件超。受注額は前年度通期435億円に対し当年度Q1だけで670億円、年度末1,500億円、2027年度に年5,000億円超を見込む(tsuzumi単体ではなく生成AI関連全体)— [クラウドWatch](https://cloud.watch.impress.co.jp/docs/news/2056576.html)
- 政府調達: デジタル庁「源内」で5社と契約(2026年5月、まとめサイト)。PLaMo翻訳も源内で利用開始 — [ai-revolution](https://ai-revolution.co.jp/media/japan-llm-7-comparison/); [デジタル庁](https://www.digital.go.jp/en/news/b27d1af7-c231-4ab3-ad78-fc5408d44504)
- Stockmark導入企業としてトヨタ、パナソニック、日清、サントリーが挙げられる — [codenote](https://codenote.net/en/posts/japanese-local-llm-development-case-studies/)
- Noetra: 44社出資、政府支援最大約1兆円/5年、GPU約27,500基 — [電波新聞デジタル](https://dempa-digital.com/?p=720634)

### Inferences
- 日本の国産LLMの需要は政府(源内)・規制業種のオンプレ/データ主権ニーズが中心で、消費者向けや海外展開での実績は見当たらない。Mistral(欧州政府・企業向けARR公表)やCohereと比べ、モデル事業の売上の可視性が低い。
- Sakana AIの高評価額は自社スクラッチモデルの実績ではなく、研究力+オーケストレーション/事後学習製品と政府・金融向け応用への期待に基づく。

### Gaps
- 各社のLLM事業売上・ARR、tsuzumi 2/PLaMo/Sarashinaの有償顧客数は開示が見つからず。NTTの2026年度の最新受注額も未確認。
- Sakana AI・PFNの2026年の新規ラウンドと評価額は確認できず。

## 4. 外国モデルへの依存・ピボット(「国産」を弱める要素)

### Takeaway
日本の大手は自社スクラッチモデルと並行して外国フロンティアモデルの販売・統合に深くコミットしており(ソフトバンク×OpenAI、富士通×Cohere、KDDI×Google、Sakana×Google)、さらに「国産」と称したモデルが外国重みの派生であった事例(楽天)もあって、「国産」の実質は限定的である。

### Cited Findings
- ソフトバンクグループとOpenAIは2025年11月5日に合弁「SB OAI Japan」(50:50)を発足、OpenAI技術による法人向け「クリスタル・インテリジェンス」を日本で独占販売予定、提供は2026年想定。2026年2月6日、OpenAIの法人向け基盤「Frontier」を土台に展開を加速、ソフトバンク社内で検証中と発表。外部顧客への正式提供開始は検索で確認できず — [SoftBank Group 2025-11-05](https://group.softbank/en/news/press/20251105); [SoftBank 2026-02-06](https://www.softbank.jp/en/corp/news/press/sbkk/2026/20260206_01)
- ソフトバンクはグループ全体でのクリスタル・インテリジェンス導入に年間30億ドルを支出見込み(2025年2月報道)— [DCD](https://datacenterdynamics.com/en/news/softbank-openai-cristal-intelligence)
- 富士通Takane: Business Insider Japan(2026年12月)は「富士通だけでモデルを更新・改良できるのか、Cohereの事業戦略が変わっても運用を続けられるのか」を問い、Cohere側は詳細回答を控えた。富士通CTOはCohereとの連携継続の意向 — [Business Insider Japan](https://www.businessinsider.jp/article/2612-cohere-fujitsu-sovereign-ai/?page=2)
- KDDI: 2025年10月にGoogle Cloudと戦略的協業、Gemini/NotebookLM活用のAIサービス(2026年7月「Buffmee」開始)。オンプレミス版Geminiのトライアルを大阪堺DCで開始、2027年商用提供目標 — [Impress Watch](https://www.watch.impress.co.jp/docs/news/2058487.html); [ITmedia Mobile](https://www.itmedia.co.jp/mobile/spv/2607/28/news070.html); [businessnetwork](https://businessnetwork.jp/?p=34356)
- 楽天Rakuten AI 3.0はDeepSeek V3ベースと指摘(上記1参照)— [technews.tw](https://technews.tw/2026/03/19/rakuten-ai-3-core-uses-deepseek-3/)
- Sakana AI: Fuguは他社フロンティアモデルのプールに依存、Namazuは外国オープン重み(NVIDIA Nemotron/Kimi)ベース、2026年1月にGoogleと戦略提携。同社は「輸出規制リスクなしにフロンティア能力を提供」と訴求しつつ、スクラッチのSawaraは2027年春以降 — [DataCamp](https://www.datacamp.com/blog/sakana-fugu); [GIGAZINE](https://gigazine.net/gsc_news/en/20260125-sakana-ai-google); [magica](https://magica.com/news/sakana-ai-sawara-homegrown-model)
- ITmedia AI+(2026年8月)は「LLMはどこまで『国産』であるべきか」を論じる記事を掲載(本文未取得)— [ITmedia AI+](https://www.itmedia.co.jp/aiplus/article/2608/05/2000000386/2)
- 計算基盤も外国依存: NoetraはNVIDIA Rubin GPU約27,500基を使用 — [電波新聞デジタル](https://dempa-digital.com/?p=720634)

### Inferences
- ソフトバンクは「OpenAI製品の国内独占販売」と「Sarashina/Noetraの国産開発」を同時に進める二正面戦略で、収益の本線は前者に置かれている可能性が高い。
- 「国産」の定義が(a)重みをスクラッチ学習、(b)外国重みを国内で微調整、(c)外国APIを国内でオーケストレーション/ホスティング、の3段階で混在しており、評価時は(a)のみを「継続開発力」と数えるべき。

### Gaps
- クリスタル・インテリジェンスの顧客数・売上、SB OAI Japanの2026年後半の状況は未確認。
- LINEヤフーのOpenAI等への依存・自社LLM縮小の有無は情報が得られず。

## 5. Stanford AI Index 2026 / Epoch AI における日本の「notable models」数

### Takeaway
AI Index 2026の国別notable modelsチャートに日本はラベル付きの国として現れず、利用できた二次情報では日本の2024〜2025年のnotable modelはゼロとされる一方、韓国は2025年に5〜8件で3位圏。ただし日本の正確な件数は一次資料で確認できていない。

### Cited Findings
- AI Index 2026 第1章: 2025年のnotable modelsは米国50、中国30(別のStanford HAIページ/二次情報では米59、中35、韓8と異なる数字)。中国語要約は米50・中30・韓5 — [AI Index 2026 Ch.1](https://hai.stanford.edu/assets/files/ai_index_report_2026_chapter_1_research_development.pdf); [Second Talent](https://www.secondtalent.com/resources/countries-that-build-the-most-ai-models/); [woshipm](https://www.woshipm.com/?p=6377773)
- 同チャートの国ラベルは英国、香港、フランス、カナダ、韓国、中国、米国で、日本は検索スニペットに現れない — [AI Index 2026 Ch.1](https://hai.stanford.edu/assets/files/ai_index_report_2026_chapter_1_research_development.pdf)
- 査読前プレプリント(Research Square)によると、2017〜2025年のnotable modelsは日本6、韓国23。2024〜2025年に日本は全種別で17モデルを出したがnotable modelは0 — [Research Square](https://www.researchsquare.com/article/rs-11390808)
- Epochデータ(2025年1月〜2026年9月)の二次集計: 米国 notable 102/large-scale 83、中国 61/93、韓国 13/8。日本の記載はスニペットになし — [Second Talent](https://www.secondtalent.com/resources/countries-that-build-the-most-ai-models/)
- 2026年7月のブログは韓国がnotable modelsで3位とし、日本は件数なし — [etcjournal](https://etcjournal.com/2026/07/10/top-10-countries-in-ai-rd-july-2026/)

### Inferences
- Epoch/AI Indexの「notable」基準(引用数・SOTA・歴史的重要性・利用規模等)では日本のモデルはほぼ計上されておらず、韓国(国家プロジェクト+LG/Naver等)やフランス・カナダに見劣りする。日本語特化・国内限定提供・英語論文/国際ベンチ不在が要因と推測される。
- Noetra-110B/226B(2026年12月、100B超スクラッチ)はEpochの large-scale 基準に該当し得るが、非商用・国内限定のため掲載されるかは不明。

### Gaps
- AI Index 2026本文およびEpochのCSVを直接取得できず、日本の2025年・累計のnotable model数の公式値は未確認(「0」は査読前プレプリント由来の単一ソース)。
- 米中の件数自体が出典間で食い違う(50/30 vs 59/35)ため、どの版の数字かの確認が必要。
