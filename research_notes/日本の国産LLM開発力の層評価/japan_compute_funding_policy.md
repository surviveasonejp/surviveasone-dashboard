# 日本の国産LLM/基盤モデル開発を支える条件(計算資源・資金・人材・半導体・政策)— 2026年12月時点

> **調査上の注意(全体に適用)**
> - 本ノートは2026-12-23時点。この調査環境では政府サイト(mext.go.jp, cao.go.jp)、hai.stanford.edu、dxmagazine.jp 等の本文取得がネットワーク制限で失敗したため、**ほぼ全ての数値は検索結果の要約(スニペット)に基づく**。一次資料の本文での突合は未実施。重要数値は「要一次確認」と明記した。
> - 「※」を付けた引用は、検索結果の複数リンクのうちどのURLが当該数値の出所かを厳密に特定できておらず、最も可能性の高いURLを付したもの。
> - 他国(仏・韓・加・UAE・印・露・英・独)の数値は本担当の範囲外。比較可能な指標(Epoch AIチップ輸入シェア、Stanford Vibrancy、民間AI投資順位)で他国の値が同じ出典に出ていたものだけ併記した。

## 1. 計算資源(Compute):国内のAIスパコン/GPUクラスター、世界シェア、TOP500、電力制約

### Takeaway
日本の公表済みAI計算資源は、SoftBank(GPU 1万基超・13.7 EFLOPS、2025年7月)、ABCI 3.0(H200、TOP500 21位)、さくらインターネット(H200 1,072基+Blackwell約1,500基)、KDDI堺(GB200 NVL72、2026年1月稼働)など「数千〜1万基級クラスターが複数」という規模で、世界シェアは新規AIチップ輸入ベースで約1.6%(インドと同率、米72.2%・中9.6%・EU 5.1%)にとどまる。ボトルネックは資金よりも系統接続(千葉で最長10年待ちの事例)で、数百MW級(苫小牧・堺・Noetra 140MW)は2026〜2028年度稼働予定の「計画段階」が多い。

### Cited Findings
**世界シェア(Epoch AI)**
- Epoch AI「AI Chip Imports」(2026年Q2時点、通関記録ベース・2022年以降の新規到着分):米国72.2%、中国9.6%、EU 5.1%、マレーシア2.4%、**インドと日本が各1.6%**、その他7.5%。二次報道経由の数字で、累積設置容量ではなく新規追加分の指標 — [Dealroom](https://dealroom.co/news/167570-us-holds-72-of-global-ai-compute-eu-trails-at-5/)※; 関連 [OfficeChai](https://officechai.com/ai/the-uss-share-of-new-compute-has-risen-from-60-in-2024-to-78-in-first-half-of-2026/)(米国の新規コンピュート比率が2024年60%→2026年上期78%)
- Epoch AIのGPUクラスター分析(2025年5月時点):米国が世界のGPUクラスター性能の約4分の3、中国15%。「ドイツ、日本、フランスなど伝統的HPC強国はAIクラスターでは周縁的な役割」。データセットのカバー率は世界全体の10〜20%にとどまる — [Epoch AI](https://epoch.ai/data-insights/ai-supercomputers-performance-share-by-country); [arXiv 2504.16026](https://arxiv.org/pdf/2504.16026)

**TOP500(2026年11月、第68回)**
- 2026年11月リストは上位10位が6月から不変、新規エントリーは27システム(5.4%)でTOP500史上最少。中国「LineShine」が首位(2026年6月に初の2 Exa超えで首位獲得) — [JST Science Portal 2026-11-24](https://scienceportal.jst.go.jp/newsflash/20261124_n01/)※; [マイナビ 2026-06-23](https://news.mynavi.jp/techplus/article/20260623-4619757/)
- 富岳は9位(約442 PFlops)を維持 — [JST Science Portal 2026-11-24](https://scienceportal.jst.go.jp/newsflash/20261124_n01/)
- ABCI 3.0(産総研、Xeon Platinum 8558 + NVIDIA H200):21位(6月は19位、2025年11月は16位)、Rmax 145.1 PFlops。SoftBank「CHIE-4」(NVIDIA B200):23位(6月21位、2025年11月初登場17位)、Rmax 135.4 PFlops。文科省資料の表の断片に基づくため要一次確認 — [文科省資料 2026-12-03](https://www.mext.go.jp/content/20261203-mxt_jyohoka01-000053694_040.pdf); [SoftBank News 2025-11-21](https://www.softbank.jp/en/sbnews/entry/20251121_01)
- ABCI 3.0の構成・概要(産総研SC25パネル資料。H200を6,128基搭載という仕様は同資料等で要確認) — [AIST SC25資料](https://unit.aist.go.jp/g-quat/en/events/img/SC25/panels/04_ABCI3.pdf)※

**SoftBank**
- 2025年7月:4,000基超のBlackwell GPUによるDGX SuperPOD(DGX B200)構築完了。AI計算基盤全体でGPU **1万基超、合計13.7 EFLOPS** — [SoftBank プレスリリース 2025-07-23](https://www.softbank.jp/corp/news/press/sbkk/2025/20250723_01)
- 2025年12月22日:NVIDIA GB200 NVL72搭載基盤が稼働開始。2026年3月に法人向けクラウドでGB200 NVL72のβ版(最短7日専有)提供 — [SoftBank プレスリリース 2025-12-25](https://www.softbank.jp/corp/news/press/sbkk/2025/20251225_01); [SoftBank 2026-03-17](https://www.softbank.jp/biz/news/datacenter/20260317/); [BusinessNetwork](https://businessnetwork.jp/article/32255/)
- GB200 NVL72は1,224 GPUとする資料あり(早稲田大サイト掲載の講演資料、日付・正式性未確認=単一ソース) — [早稲田大掲載資料 2026-02](https://www.waseda.jp/fsci/giti/assets/uploads/2026/02/0707d1e0c28ac510f162f6711df83fd1.pdf)
- 北海道苫小牧AIデータセンター:2026年度開業予定。公式サイトでは「50MW規模で稼働(2026年度)」、将来300MW級。大阪堺(旧シャープ堺工場):公式では140MW・2027年度稼働、資料により250MW級。数値は指標(当初受電容量/最大計画容量)の違いで食い違う — [SoftBank 苫小牧DC](https://www.softbank.jp/business/service/platform/datacenter/tomakomai); [SoftBank サステナビリティ](https://www.softbank.jp/corp/sustainability/materiality/open-innovation/)※
- 堺:SoftBankが旧シャープ液晶工場を約1,000億円(約6.76億ドル)で取得(2025年3月)。当初150MW、2028年度までに250MWへ拡張計画。SB OpenAI Japan(SoftBank×OpenAIのJV)の「Cristal intelligence」向けAIエージェント拠点。当初は2026年稼働目標と報道 — [TechCrunch 2025-03-14](https://techcrunch.com/2025/03/14/softbank-buys-676m-old-sharp-plant-for-its-openai-collab-in-japan); [DCD](https://datacenterdynamics.com/en/news/softbank-buys-former-sharp-factory-for-676m-to-build-ai-data-center-in-osaka-japan)

**さくらインターネット**
- 2025年10月時点:H200を1,072基導入済み、B200は約400基設置済み+2025年度中に約1,100基追加予定。「さくらONE」ではB200を384基まで利用可能 — [@IT 2025-10-22](https://atmarkit.itmedia.co.jp/ait/articles/2510/22/news093.html)
- 2026年2月25日:石狩のコンテナ型DCでNVIDIA Blackwell約1,100基搭載のAIインフラ稼働開始 — [クラウドWatch](https://cloud.watch.impress.co.jp/docs/news/2088587.html)※
- 2027年度末までに約1,000億円を投じGPU等を整備、総事業費の半分は経産省支援 — [クラウドWatch](https://cloud.watch.impress.co.jp/docs/news/2077720.html)※

**KDDI**
- 大阪堺データセンター:2026年1月22日稼働開始。NVIDIA GB200 NVL72等を採用、直接液冷、再エネ100%、延床約5.7万㎡。「KDDI GPU Cloud」を2026年4月から正式提供。フェーズ2でGeminiのオンプレ提供等を予定。GPU基数は非公表 — [電波新聞 2025-10-28](https://dempa-digital.com/article/699286); [ケータイWatch](https://k-tai.watch.impress.co.jp/docs/news/2151323.html)※

**Noetra(国産基盤モデル新会社)の専用計算資源**
- Noetraは140MWのデータセンターを計画(Light Reading見出し)。建設開始2027年4月、運用開始2028年6月予定と報道 — [Light Reading](https://www.lightreading.com/ai-machine-learning/noetra-plans-140mw-data-center-to-fuel-japan-s-physical-ai-push); [SoftBank プレスリリース 2026-07-16](https://www.softbank.jp/en/corp/news/press/sbkk/2026/20260716_01)

**富岳NEXT**
- 理研・富士通・NVIDIAの3者体制(2025年8月始動)、2030年頃稼働目標、設置は理研神戸。CPUはFUJITSU-MONAKA-X(仮称、1.4nm、2029年製造予定)、GPUはNVIDIA。AI処理で**50 EFLOPS以上**、既存アプリで5〜10倍以上、消費電力40MW以下。2026年3月時点でテストベッド構築・基本設計段階 — [理研R-CCS 2026-03資料](https://www.r-ccs.riken.jp/events/20260306-1/fugakunext-3.pdf); [マイナビ 2025-08-22](https://news.mynavi.jp/techplus/article/20250822-3412993/); [文科省 2026-04-06](https://www.mext.go.jp/content/20260406-mxt_jyohoka01-000047988_01.pdf)

**外資ハイパースケーラー投資**
- AWS:2023〜2027年に2兆2,600億円。Microsoft:2026〜2029年に100億ドル(別ソースは29億ドル=2024年発表分と思われ、食い違いあり)。Oracle:今後10年で80億ドル。Wood Mackenzieはハイパースケーラー投資約280億ドル(約4兆円)と集計。いずれも二次/ブログ系ソースで要一次確認 — [Zenn(一次資料まとめ)](https://zenn.dev/kakuremi/articles/ai-datacenter-power-japan-2026); [Wood Mackenzie](https://www.woodmac.com/es/press-releases/japan-data-centers-power-demand/); [Introl](https://introl.com/blog/japan-power-crisis-hyperscaler-investment-wave-january-2026)

**電力・系統制約**
- IDC Japan(2026-12-02):新設DCの最大の制約は系統接続。JERAが発電所から直接給電し接続待ちを回避する動き — [IDC](https://www.idc.com/resource-center/blog/japan-data-center-investment/)
- 千葉で新設DCが最長10年の電力待ちとなった事例。東京圏の接続待ち5〜10年との記述(Introl、数値の一貫性にやや難) — [Zenn](https://zenn.dev/kakuremi/articles/ai-datacenter-power-japan-2026); [Introl](https://introl.com/blog/japan-power-crisis-hyperscaler-investment-wave-january-2026)
- Wood Mackenzie:日本のDC電力消費は2024年19TWh→2034年57〜66TWh、ピーク需要は2034年に6.6〜7.7GW。時間差により一部のDC・ファウンドリ計画が2029年にずれ込み — [Wood Mackenzie](https://www.woodmac.com/zh/press-releases/japan-data-centers-power-demand/)

### Inferences
- 公表値を単純合算すると、日本の主要国内事業者の高性能GPUは「SoftBank 1万基超+1,224(GB200)/ABCI 3.0 約6千基(H200)/さくら H200 1,072+Blackwell約1,500/KDDI非公表」で、**確認できる範囲で約2万基強(H100換算ではBlackwell分の係数次第で概ね2.5〜4万基相当)**。これは筆者の粗い推計であり、出典に基づくH100換算値は見つからなかった。xAI Colossusや米ハイパースケーラーの単一クラスター(数十万基)より1桁以上小さい。
- Epochの新規チップ輸入シェア1.6%はインドと同水準・マレーシア(2.4%)未満で、GDP世界4〜5位の経済規模に比して計算資源は明確に過小。ただし日本は「同盟国として最先端Nvidia GPUを無制限に買える」ため、制約は輸出規制ではなく電力・用地・資本配分。
- TOP500では上位25位内に富岳・ABCI 3.0・CHIE-4の3システムを持つが、2025年11月→2026年11月でABCI(16→21位)、CHIE-4(17→23位)と順位が下がっており、世界の増強ペースに対して相対的に後退。
- 2026〜2028年度に苫小牧(50MW→300MW)、堺(140〜250MW)、Noetra専用DC(140MW、2028年6月)が立ち上がれば規模は一段上がるが、国産基盤モデル専用の大型計算資源が本格稼働するのは2028年以降。

### Gaps
- TOP500 2026年11月の日本のシステム総数は確認できず(top500.orgの国別統計の確認が必要)。
- Epoch AI GPU Clustersデータセットにおける日本の累積性能シェア(%)の明示値は見つからず(「周縁的」という定性記述のみ)。
- H100換算の公式/第三者推計(日本全体・事業者別)は見つからず。
- GMOインターネット(GPUクラウド)、RUTILEA、ハイレゾのGPU基数、KDDI堺のGPU基数は今回の検索で確認できず。
- SoftBank苫小牧・堺の2026年12月時点の実稼働状況、Stargate関連の「Stargate Japan」としての正式発表は確認できず(SoftBankがStargate旗艦候補地を探しているとの記述のみ)。
- 富岳NEXTの総事業費・年度別予算は確認できず。

## 2. 資金(Funding):政府のAI・半導体予算、国産AI 1兆円プロジェクト、民間AI投資、スタートアップ資金

### Takeaway
政府資金は主要国の中でも突出して厚い(2030年度までに10兆円超のAI・半導体公的支援枠、国産AI基盤モデルに5年で約1兆円、2027年度AI関連概算要求は約2.94兆円)が、民間AI投資はStanford AI Index 2026で**15か国・地域中14位**と極端に弱い——「官は厚いが民は薄い」という非対称が日本の資金面の特徴。モデル開発スタートアップの最大手Sakana AIでも累計調達は約4億ドル規模にとどまる。

### Cited Findings
**AI・半導体産業基盤強化フレーム**
- 2024年11月の経済対策で策定。2030年度までの7年間に半導体・AI分野へ**10兆円以上**の公的支援(補助・委託等6兆円程度+金融支援4兆円以上)。10年間で50兆円超の官民投資、約160兆円の経済波及効果を目標 — [経産省 フレーム公式ページ](https://www.meti.go.jp/policy/mono_info_service/ai_semiconductor_frame/ai_semiconductor_frame.html); [経産省審議会資料](https://www.meti.go.jp/shingikai/sankoshin/shomu_ryutsu/next_generation_semiconductor/pdf/008_04_00.pdf)
- 2026年6月:高市政権が戦略17分野の2040年度までの官民投資ロードマップを策定、総額370兆円超のうち「AI・半導体」は101.6兆円 — [大和総研コラム 2026-06-29](https://www.dir.co.jp/report/column/20260629_012447.html)

**国産AI 1兆円プロジェクト/Noetra**
- 2025年12月21日報道:政府(経産省)が国産AI開発に2026年度から5年間で約1兆円を支援。2026年度予算で約3,000億円を計上予定。SoftBankなど十数社が新会社設立。SCMPは約60億ドルと表記 — [nippon.com(時事)](https://www.nippon.com/en/news/yjj2025122100305); [SCMP](https://www.scmp.com/news/asia/east-asia/article/3337243/japan-announces-us6-billion-support-home-grown-ai-development); [秋田魁(共同)](https://www.sakigake.jp/news/article/20251221CO0065/)
- 官民合わせた事業規模は約3兆円との報道 — [innovaTopia](https://innovatopia.jp/tech-economy/tech-economynews/75349/)※(二次メディア、要確認)
- 2026年4月:SoftBank・NEC・ホンダ・ソニーグループの4社が中核(各10%台出資)で新会社「日本AI基盤モデル開発」を設立。3メガバンク(MUFG・SMBC・みずほ)、日本製鉄、神戸製鋼所も出資。技術者約100人規模。PFNがモデル構築で連携。NEDO経由の公的資金を申請見込み — [熊本日日新聞(共同)](https://kumanichi.com/articles/1979734); [The Nation(Thailand)](https://www.nationthailand.com/news/world/40064985); [DIGITIMES 2026-04-15](https://www.digitimes.com/news/a20260415VL204.html?chid=12); [ビジネス+IT](https://www.sbbit.jp/article/cont1/184305)
- 2026年7月16日:社名「Noetra Corp.」として日本発マルチモーダル基盤モデルの本格R&D開始を発表。ロードマップ:2026年度から推論基盤モデル(高度な日本語理解・論理推論・指示追従)、2028年度までにオムニモーダル基盤モデル、2030年度に向け「Real-world Native AI」(フィジカルAI)。2026年6月16日にPFNがNoetraへの出資と参画を発表 — [Honda ニュースルーム 2026-07-16](https://global.honda/en/newsroom/news/2026/c260716eng.html); [SoftBank 2026-07-16](https://www.softbank.jp/en/corp/news/press/sbkk/2026/20260716_01); [PFN](https://www.preferred.jp/en/news/tag/161)※

**FY2026/FY2027予算**
- 政府全体のAI関連予算:令和8(2026)年度当初 **5,027億円**、令和9(2027)年度概算要求 **2兆9,392億円+事項要求26件** — [内閣府 令和9年度概算要求AI関連](https://www8.cao.go.jp/cstp/ai/yosan_9nendo_gaisan.pdf)(スニペットのみ、要一次確認)
- 2027年度概算要求の主な項目:経産省「AIロボット・フィジカルAIを見据えたマルチモーダル基盤モデルの開発」約8,964億円。GENIAC(生成AI計算資源高度化R&D)は金額を示さない事項要求。経産省「AI・半導体産業基盤強化フレーム」は5,272億円(前年度当初1兆2,390億円)。Rapidus追加出資として財投1,500億円を要求 — [内閣府資料](https://www8.cao.go.jp/cstp/ai/yosan_9nendo_gaisan.pdf); [Newsweek日本版(ロイター)](https://www.newsweekjapan.jp/articles/-/332719)※; [しんぶん赤旗](https://www.jcp.or.jp/akahata/?p=2848)(政党機関紙、経産省がAI・半導体・ロボット関連で約2兆円要求と批判的に報道)
- 注意:概算要求は査定前の数字。2026年12月下旬の2027年度政府予算案(閣議決定)の確定額は今回未確認。

**民間投資(Stanford AI Index 2026)**
- 2025年の世界のAI投資総額は過去最高の5,816.9億ドル(民間投資3,446.6億ドル、M&A 2,144.4億ドル) — [Stanford HAI AI Index 2026 Economy](https://hai.stanford.edu/ai-index/2026-ai-index-report/economy)
- 2025年民間AI投資の国別(図4.2.8):米国2,858.8億ドル、中国124.1億ドル。**日本は掲載15か国・地域中14位**(金額はスニペットで確認できず。政府資金は含まない) — [DX Magazine](https://dxmagazine.jp/news/r2026121749/)(単一の二次ソース、要一次確認)
- 2025年に新規資金調達を受けたAI企業数:米国1,953社(1位)、英国172社(2位)、**日本56社(10位)**(総務省・令和8年版情報通信白書がAI Index 2026を引用) — [総務省 情報通信白書 令和8年版](https://www.soumu.go.jp/johotsusintokei/whitepaper/ja/r08/html/nd219200.html)

**モデル系スタートアップの資金**
- Sakana AI:2025年11月シリーズBで約200億円(約1.35億ドル)、評価額約26.5億ドル(日本最大のユニコーンと報道)。同社の2026年4月シリーズBページではラウンド総額約320億円(約2億ドル)、ポスト評価額約4,320億円(約27億ドル)、累計約4.12億ドル。2026年2月にCitiが出資(額非開示)。1.35億ドルと2億ドルの差は追加クローズと思われるが未確認 — [TechCrunch 2025-11-17](https://techcrunch.com/2025/11/17/sakana-ai-raises-135m-series-b-at-a-2-65b-valuation-to-continue-building-ai-models-for-japan); [Sakana AI](https://sakana.ai/series-b/); [Tracxn](https://tracxn.com/d/companies/sakana/__Rxr2r3OKVsnvG1iZDZfSuo_0DuLgIoPwG_c5RX-eMWw)
- Preferred Networks:2024年12月に190億円調達(デット含む、SBI・三菱商事等)、評価額3,000億円超。2025年4月の追加で累計240億円 — [THE BRIDGE](https://thebridge.jp/en/2024/12/preferred-networks-ai-development-unicorn-raises-19b-yen-including-debt-financing-sbi-and-mitsubishi-corporation-among-investors); [PFN 2025-04-30](https://www.preferred.jp/en/news/pr20250430)
- Turing(自動運転AI):2025年11月、デンソーの出資を受け評価額約3.88億ドル — [Bloomberg 2025-11-17](https://www.bloomberg.com/news/articles/2025-11-17/ai-startup-turing-secures-denso-s-backing-at-388-million-value)

### Inferences
- 政府支援の規模(国産基盤モデルに5年1兆円≒約60億ドル、2027年度概算要求でフィジカルAI基盤モデルに約9,000億円)は、仏・英・独・加・韓の公的AI計画と比べても最大級とみられるが、これは「要求・計画」段階の数字が多く、Noetraのモデルはまだ未公開(2026年度中に推論モデル開発に着手する段階)。
- 民間AI投資14位/15、新規資金調達AI企業数10位という数値は、同じ指標で上位の英・独・仏・加・印・韓・UAEより日本が下位である可能性を強く示唆する(他国の順位は本調査では未確認)。日本のAI資金は「大企業コンソーシアム+政府」型で、VC主導のフロンティアラボ(Mistral型)が育ちにくい構造。
- Sakana AI(累計約4億ドル)はMistral AI等の欧州勢と比べ1桁小さく、かつ同社は大規模事前学習ではなくモデルマージ/進化的手法など「計算資源節約型」を志向——日本の民間資金でフロンティア級の事前学習を賄う主体は現時点でSoftBankグループ(主に海外のOpenAI向け)以外に見当たらない。
- FY2026当初5,027億円→FY2027概算要求2.94兆円(約6倍)は、高市政権下でAI予算が急拡大していることを示すが、査定後の確定額は大幅に下がる可能性がある。

### Gaps
- Stanford AI Index 2026における日本の2025年民間AI投資額(ドル)と他国(韓・仏・独・英・加・印・UAE)の金額・順位は本文未確認。
- 2026年度当初予算での国産AI支援「約3,000億円」が実際に計上・執行されたか、NEDO採択の時期・金額は未確認。
- 2026年11〜12月の経済対策・補正予算におけるAI・半導体計上額、2027年度政府予算案の確定額は見つからず。
- GENIACの累計予算額・採択件数(第1〜3期)は今回未取得。
- 「1兆2,390億円」(経産省FY2026当初のAI・半導体フレーム)の内訳は未確認。

## 3. 人材(Talent):トップ研究者、流出入、研究アウトプット

### Takeaway
定量データは乏しいが、利用可能な指標では日本のAI研究力は世界10〜12位(AIRankings)で、G7・韓国の中位以下。一方、Sakana AI(元Google研究者が東京で創業)や外資ラボの東京拠点など「流入」側の事例は増えており、BCGの2026年分析でも日本は人材流入の伸びが大きい国として挙げられている。

### Cited Findings
- AIRankings(論文等に基づく国別順位):米・中・英・独の順で、**日本は近年10〜12位**(令和8年版白書。令和7年版では11〜12位) — [総務省 情報通信白書 令和8年版](https://www.soumu.go.jp/johotsusintokei/whitepaper/ja/r08/html/nd219200.html)
- BCG(2026年):香港・スウェーデン・日本は人材流入の伸びが大きい(AI人材限定かは未確認) — [BCG 2026](https://www.bcg.com/publications/2026/the-global-race-for-ai-talent-is-far-from-over)
- BCG(2025年):日本・豪州・UAEが研究者誘致のため移転支援・資金パッケージ等を提供 — [BCG 2025](https://www.bcg.com/ja-jp/publications/2025/where-will-tomorrows-web-geniuses-go)
- AI Index 2026:米国へのAI研究者・開発者の流入は2017年以降89%減、直近1年で80%減(二次ブログ経由、要一次確認)。人口当たりAI研究者数はスイス・シンガポールが先行 — [Stanford HAI R&D章](https://hai.stanford.edu/ai-index/2026-ai-index-report/research-and-development); [ThePrint](https://theprint.in/india/governance/india-leads-in-ai-talent-but-also-brain-drain-anxiety-says-stanfords-ai-index-report/2909479/)
- Sakana AIは元Google研究者(David Ha、Llion Jones)らが東京で創業 — [Japan Times 2024-04-12](https://www.japantimes.co.jp/business/2024/04/12/companies/former-google-researchers-tokyo-startup)
- Noetraは設立時に約100人規模の技術者を集約 — [ビジネス+IT](https://www.sbbit.jp/article/cont1/184305)※
- 中国の報告書(Business Insider Japan 2025年8月紹介)のAI総合指数では日本は46か国中4位(資源・産業応用を含む総合評価で、研究力単独の指標ではない) — [Business Insider Japan](https://www.businessinsider.jp/article/2508-insidechina-ai-ranking/)

### Inferences
- フロンティアLLMの学習経験を持つ人材プールは、国内では限られる(NTT・NEC・PFN・SoftBank・Sakana・ELYZA等)。Noetraの「約100人」は、OpenAI/Google DeepMind/Anthropicの数千人規模や、Mistralの数百人規模と比べ小さい。
- 米国への研究者流入の急減(AI Index 2026)は、日本にとって海外人材獲得の機会になり得るが、日本が実際に受け皿になっているという定量的裏付けは今回得られていない。

### Gaps
- MacroPolo Global AI Talent Tracker等での日本のトップ層研究者シェア、NeurIPS/ICML 2025〜2026の国別採択数における日本の順位は見つからず。
- Stanford AI Index 2026のAI人材純移動(LinkedInベース)での日本の数値は未確認。
- OpenAI(2024年4月東京オフィス開設)・Google・Anthropic東京拠点の人員規模や研究機能の有無は今回未調査(出典未取得のためGapとする)。
- 日本のAI博士号取得者数・待遇格差に関する最新データは未取得。

## 4. 半導体・サプライチェーン:Rapidus、TSMC熊本、装置・素材、国産AIチップ、Nvidia依存、輸出規制

### Takeaway
日本は比較対象国の中で唯一「国内に先端ロジック製造(TSMC熊本の3nm計画+Rapidus 2nm)を誘致・構築しつつある」国で、製造装置・素材でも強い。ただしAI学習用GPUはほぼ全面的にNvidia依存、Rapidusは量産顧客が未確定で、3nm/2nmの国内量産は2027年度後半〜2028年末と「まだ将来」。米国の輸出規制上は制限のない同盟国の地位。

### Cited Findings
**Rapidus**
- 2025年4月にパイロットライン稼働、2nm GAAトランジスタの動作を実証。初期PDKを先行顧客に提供、フルPDKは2026年中にリリース予定 — [Tom's Hardware](https://www.tomshardware.com/tech-industry/semiconductors/rapidus-fab-roadmap-examined)
- 2026年2月:2,676億円(約17億ドル)を調達、うち1,000億円が政府系機関、残りが民間。政府が筆頭株主となり、重要事項に拒否権を持つ黄金株を保有(別報道では2,500億円) — [The Register 2026-02-27](https://www.theregister.com/2026/02/27/rapidus_funding/); [Tom's Hardware](https://www.tomshardware.com/tech-industry/semiconductors/rapidus-secures-1-7-billion-from-japans-government-and-private-investors)
- 2026年4月:政府がファブ開発に約6,315億円の追加支援を承認 — [The Register 2026-04-14](https://www.theregister.com/2026/04/14/japan_semiconductor_industry_comeback_rapidus/)
- 経産省資料:Rapidus支援は2026年度約6,300億円、2027年度約3,000億円程度の見込み。2027年度概算要求で財投1,500億円の追加出資 — [経産省審議会資料](https://www.meti.go.jp/shingikai/sankoshin/shomu_ryutsu/next_generation_semiconductor/pdf/008_04_00.pdf); [Newsweek日本版(ロイター)](https://www.newsweekjapan.jp/articles/-/332700)※
- 2026年10月時点:CEOは60社超と商談中とするが量産契約を結んだ顧客はゼロ。同月、Synopsys・Infosysなど17社との設計支援提携を発表。2nm量産開始は来年度(2027年度)後半予定。安定生産に必要な約5兆円に対し確定資金は不足との分析。累計の公的コミットは約150億ドル規模 — [Khaleej Times(ロイター)2026-10](https://www.khaleejtimes.com/japans-15-billion-rapidus-chip-bet-hinges-on-winning-customers)

**TSMC熊本(JASM)**
- 2026年10月16日、経産省がTSMC/JASM第2工場の計画変更を認定:当初の6nm/12nm(月産4.8万枚)から**3nmロジック**主力(月産6,000枚、300mm換算)へ。生産開始は2028年12月まで。総投資額は122億ドル→157億ドル超、助成額は7,320億円→6,451.5億円に減額。納入先は日本の顧客中心。2026年2月にC.C. Wei会長が官邸で方針表明(一部記事は量産2027年12月と記載、多数は2028年末) — [EE Times Japan 2026-10-19](https://eetimes.itmedia.co.jp/ee/articles/2610/19/news041.html); [TechNews 2026-10-17](https://finance.technews.tw/2026/10/17/japan-approves-tsmcs-kumamoto-fab-2-upgrade-plan-to-3nm-process/); [@IT 2026-02-20](https://atmarkit.itmedia.co.jp/ait/articles/2602/20/news014.html)

**国産プロセッサ**
- 富士通MONAKA系:富岳NEXT向けに後継「FUJITSU-MONAKA-X」(1.4nm、2029年製造予定)。ただしアクセラレータはNVIDIA GPU — [理研R-CCS](https://www.r-ccs.riken.jp/events/20260306-1/fugakunext-3.pdf); [MONOist](https://monoist.itmedia.co.jp/mn/articles/2508/25/news047_2.html)

**Nvidia依存と輸出規制**
- 国内主要クラスター(SoftBank=DGX B200/GB200、ABCI 3.0=H200、さくら=H200/B200、KDDI=GB200 NVL72)はいずれもNvidia製 — [SoftBank](https://www.softbank.jp/corp/news/press/sbkk/2025/20250723_01); [文科省資料](https://www.mext.go.jp/content/20261203-mxt_jyohoka01-000053694_040.pdf); [@IT](https://atmarkit.itmedia.co.jp/ait/articles/2510/22/news093.html); [電波新聞](https://dempa-digital.com/article/699286)
- 米バイデン政権のAI Diffusion Ruleでは日本はTier 1(制限なし)。同規則は2025年5月に正式撤回され、日本に数量上限は課されていない。BISは代替規則を出すとしていたが、その後の状況は未確認 — [TechCrunch 2025-05-13](https://techcrunch.com/2025/05/13/trump-administration-officially-rescinds-bidens-ai-diffusion-rules/)

### Inferences
- 比較対象8か国の中で、国内に3nm級の量産計画(TSMC熊本、2028年末)と2nmの国策ファウンドリ(Rapidus、2027年度後半)を併せ持つのは日本だけとみられ(韓国はSamsung/SK hynixを持つので例外、別格)、供給網の「下流自立性」では仏・英・加・独・印・UAE・露より優位。ただし現時点のAI学習用チップ供給には寄与していない。
- Rapidusは政府が筆頭株主・黄金株保有という準国営体制で、累計公的支援は2兆円規模に達する見込みだが、量産顧客ゼロ(2026年10月)が最大のリスク。国産LLMの学習に国産チップが使われる見通しは2030年前後まで立たない。
- 日本の真の強みは装置・素材(東京エレクトロン、アドバンテスト、SCREEN、信越化学、レゾナック等)にあるが、これは「LLMを開発し続ける力」には間接的にしか効かない(交渉力・地政学的レバレッジとしての価値)。

### Gaps
- PFN MN-Core(MN-Core 2 / L1000)の2026年の出荷・量産状況、推論向け採用実績は今回の検索で確認できず。
- 富士通MONAKA(初代、2nm、2027年出荷予定とされる)の最新スケジュールは未確認。
- 東京エレクトロン、アドバンテスト等の世界シェア・AI向け売上の最新数値は未取得(出典未取得のためGap)。
- Rapidusの2026年11〜12月の進捗(顧客契約の有無、フルPDK提供実績)は未確認。
- 2025年5月以降の米国の代替輸出管理規則における日本の扱いは未確認。

## 5. 政策(Policy):AI推進法、AI基本計画、主権AI戦略、著作権、データセンター立地

### Takeaway
日本は2025年にAI推進法(罰則なしの振興法)を全面施行、同年12月に初のAI基本計画、2026年7月には半年で改定した第Ⅱ期計画(「AI主権の確立」、バーティカルAI・フィジカルAI重視)を閣議決定し、高市政権下でAI・半導体を国家戦略技術の筆頭に置く。規制は主要国で最も緩く、開発には有利な環境だが、国家戦略の重点は「汎用フロンティアLLMで米中に並ぶ」ことではなく「フィジカルAI/産業特化で主権を確保する」ことに置かれている。

### Cited Findings
- AI推進法(人工知能関連技術の研究開発及び活用の推進に関する法律):2025年6月4日公布・一部施行、**2025年9月1日全面施行**(AI戦略本部設置)。AI利用の禁止規定や罰則はなし — [内閣府 2025-10-03](https://www.cao.go.jp/press/new_wave/20251003.html)
- 初の「人工知能基本計画」を2025年12月23日に閣議決定 — [内閣府 2026-02-06](https://www.cao.go.jp/press/new_wave/20260206.html)
- **2026年7月14日、人工知能基本計画(第Ⅱ期)を閣議決定**(副題「日本AX、より強く、より豊かに」)。初策定から約半年での異例の改定。背景は生成AIの急速な進化と安全保障リスク(AIによるサイバー攻撃)。最新モデルを活用したサイバー対処能力強化、外国政府との連携を明記。特定産業特化の「バーティカルAI」とロボット制御の「フィジカルAI」開発を推進し「AI主権の確立」を目指す。AI法を含む制度の「能動的かつ不断の見直し」も明記 — [内閣府 第Ⅱ期計画PDF](https://www8.cao.go.jp/cstp/ai/ai_plan/aiplan_20260714.pdf); [ビジネス+IT](https://www.sbbit.jp/article/cont1/186138)
- 計画は計算資源・電力・人材・データ・制度を含む「総体としてのAI実装能力」の強化を掲げる — [内閣府 第Ⅱ期計画PDF](https://www8.cao.go.jp/cstp/ai/ai_plan/aiplan_20260714.pdf)※
- AI事業者ガイドラインは2026年3月31日公表の第1.2版が最新(ソフトロー) — [CREX(法律解説)](https://www.crex-data.com/industry/media-it/ai/ai-regulation)※
- 高市政権:AI・先端ロボット、量子、半導体・通信、バイオ、核融合、宇宙の6分野を「国家戦略技術」に指定し研究予算・税制で重点支援。「危機管理投資・成長投資」の枠組みでAI・半導体を位置づけ — [現代ビジネス](https://gendai.media/articles/-/161058)※; [ITmedia 2025-11-14](https://www.itmedia.co.jp/news/article/2511/14/1251114015/)
- 政府調達での国産モデル活用:デジタル庁の政府AI「源内(GENAI)」が国産クラウド上で国産基盤モデルの試用を開始 — [デジタル庁](https://www.digital.go.jp/en/news/7eef939d-1c58-4229-b210-7b5adc9af590)
- 著作権法30条の4:文化審議会資料はAI開発のための学習用データとしての複製を同条の適用例として挙げる(2026年時点の改正の有無は確認できず) — [文化庁 文化審議会法制度小委](https://www.bunka.go.jp/seisaku/bunkashingikai/chosakuken/hoseido/r05_07/)
- 政策の実効性・継続性が課題との指摘 — [大和総研コラム](https://www.dir.co.jp/report/column/20260629_012447.html)

### Inferences
- 法制度面(罰則なしのAI法、学習に寛容な著作権法30条の4、ソフトロー中心)は、EU AI法下の仏・独より開発者に有利で、日本の「制度的な追い風」は比較対象国中トップクラス。
- 第Ⅱ期計画とNoetraのロードマップ(2030年度にフィジカルAI)は整合しており、日本の主権AI戦略は「汎用チャットLLMのフロンティア競争」より「産業データ×ロボティクス」に賭けている。層評価では「LLM開発力」をどう定義するかで日本の位置づけが変わる点に注意。
- 計画が半年で改定され、予算要求が6倍に膨らむなど政策モメンタムは強いが、政権交代・財政制約による継続性リスクも指摘されている。

### Gaps
- 第Ⅱ期AI基本計画の本文での「国産AI」「計算資源」の数値目標(KPI)は未確認(PDF取得不可)。
- 著作権法30条の4の見直し議論(2026年)の状況、ワット・ビット連携/データセンター地方分散政策(GX産業立地)の最新決定は検索で裏付けが取れず。
- 2026年11〜12月の政策動向(経済対策、AI戦略本部の決定)は未確認。

## 6. ランキング:Global AI Index、Stanford Vibrancy、注目モデル数

### Takeaway
複合指標では日本は概ね世界9〜11位:Stanford Global AI Vibrancy 2025で9位(スコア16.04、UAE 8位16.06とカナダ10位15.56の間)、Tortoise/Observer Global AI Indexで10〜11位。民間投資(14位/15)と新規資金調達企業数(10位)が足を引っ張り、インフラ・R&Dが相対的な強み。

### Cited Findings
- Stanford Global AI Vibrancy Tool 2025(2025年12月公表と報道):1位米国78.6、2位中国36.95、3位インド、6位シンガポール16.43、7位スペイン16.37、8位UAE 16.06、**9位日本16.04**、10位カナダ15.56(36か国中)。単一の二次ソースで表の体裁に不整合あり、要一次確認 — [AffairsCloud](https://affairscloud.com/stanfords-global-ai-vibrancy-tool-2025-usa-tops-india-ranks-3rd/); 公式ツール [Stanford HAI](https://hai.stanford.edu/ai-index/global-vibrancy-tool)
- 2024年11月版でも日本は9位。HAIは日本を「インフラ・R&D・経済の柱で強い」と評価 — [Campus Technology](https://campustechnology.com/articles/2024/11/21/united-states-leads-in-stanford-hai-global-ai-ranking.aspx?admgarea=news); [Business Wire](https://www.businesswire.com/news/home/20241121006002/en/United-States-China-and-United-Kingdom-Lead-the-Global-AI-Ranking-According-to-Stanford-HAIs-Global-AI-Vibrancy-Tool)
- Tortoise Global AI Index:2024年版で日本は83か国中**11位** — [GTAI](https://www.gtai.de/de/trade/japan/specials/ki-strategie-1925372); [Business Insider Japan 2025-08](https://www.businessinsider.jp/article/2508-insidechina-ai-ranking/)
- 別ソースでは日本**10位**、総合スコア24.9、強みはインフラと開発(版の明記なし。2025年版の可能性があるが未確認=単一ソース) — [K-Moonshot(韓国AIランキングまとめ)](https://kmoonshot.pages.dev/data/korea-global-ai-rankings/)
- 注目AIモデル数(AI Index 2026第1章、Epoch AIデータ):スニペットでは米国50、中国30、欧州2という数字が見えるが、対象期間と日本の件数は確認できず — [Stanford HAI AI Index 2026 第1章](https://hai.stanford.edu/assets/files/ai_index_report_2026_chapter_1_research_development.pdf)
- BCG(2026年10月20日)のAI経済成熟度レポート:報道見出しでは日本と韓国が米中に次ぐ「AI-ready」経済として台頭(詳細未確認) — [Business Today 2026-10-25](https://www.businesstoday.in/technology/story/ai-race-beyond-us-china-japan-south-korea-emerge-as-leading-ai-ready-economies-how-india-fares-563478-2026-10-25); [BCG プレスリリース](https://www.bcg.com/press/20october2026-execution-not-ambition-separates-ai-economies)

### Inferences
- Vibrancy 2025で日本(9位)はUAE(8位)とほぼ同点、カナダ(10位)より僅差で上。英・仏・独・韓・印は日本より上位の可能性が高い(インド3位は確認、他は本調査で未確認)。複合指標上、日本は「第2集団の下位〜第3集団の上位」に位置する。
- 注目モデル数で日本が国別集計に個別に現れない(スニペットでは米・中・欧州のみ)ことは、Epoch基準の「notable model」を日本がほとんど出していないことを示唆する。

### Gaps
- Observer/Tortoise Global AI Indexの2025年12月以降の版における日本の正式順位・柱別スコアは一次ソースで確認できず。
- Stanford Vibrancy 2025の日本の柱別順位、英・仏・独・韓の順位は未確認。2026年版(2026年11〜12月公表の可能性)の有無も未確認。
- AI Index 2026における日本の注目モデル数(2025年単年・累計)は未確認。

## 7. 2026年の主な動き(時系列まとめ)

### Takeaway
2026年は「国産基盤モデルの国家プロジェクト化(Noetra)」「AI基本計画の半年改定」「TSMC熊本の3nm格上げ」「AI予算要求の6倍増」が重なり、日本のAI産業政策が量的に一段階上がった年。ただし成果物(公開されたフロンティア級国産モデル、数百MW級の稼働クラスター)はまだ出ていない。

### Cited Findings
- 2026-01-22:KDDI大阪堺DC稼働(GB200 NVL72)、4月にKDDI GPU Cloud正式提供 — [ケータイWatch](https://k-tai.watch.impress.co.jp/docs/news/2151323.html)※
- 2026-02:TSMCのC.C. Wei会長が熊本第2工場の3nm化方針を官邸で表明 — [@IT](https://atmarkit.itmedia.co.jp/ait/articles/2602/20/news014.html)
- 2026-02-25:さくらインターネット石狩でBlackwell約1,100基稼働 — [クラウドWatch](https://cloud.watch.impress.co.jp/docs/news/2088587.html)※
- 2026-02-27:Rapidusが2,676億円調達、政府が筆頭株主・黄金株 — [The Register](https://www.theregister.com/2026/02/27/rapidus_funding/)
- 2026-04:「日本AI基盤モデル開発」設立(SoftBank・NEC・ホンダ・ソニー中核)。政府がRapidusに約6,315億円追加承認。Sakana AIシリーズB総額約2億ドルを公表 — [熊本日日新聞](https://kumanichi.com/articles/1979734); [The Register](https://www.theregister.com/2026/04/14/japan_semiconductor_industry_comeback_rapidus/); [Sakana AI](https://sakana.ai/series-b/)
- 2026-06:戦略17分野の官民投資ロードマップ(AI・半導体101.6兆円/2040年度まで)。PFNがNoetraに出資。TOP500で中国LineShineが初の2 Exa超えで首位 — [大和総研](https://www.dir.co.jp/report/column/20260629_012447.html); [PFN](https://www.preferred.jp/en/news/tag/161)※; [マイナビ](https://news.mynavi.jp/techplus/article/20260623-4619757/)
- 2026-07-14:AI基本計画(第Ⅱ期)閣議決定。07-16:Noetraが本格R&D開始を発表 — [内閣府](https://www8.cao.go.jp/cstp/ai/ai_plan/aiplan_20260714.pdf); [Honda](https://global.honda/en/newsroom/news/2026/c260716eng.html)
- 2026-08末:2027年度概算要求、AI関連2兆9,392億円+事項要求 — [内閣府](https://www8.cao.go.jp/cstp/ai/yosan_9nendo_gaisan.pdf)
- 2026-10-16:経産省がTSMC熊本第2工場の3nm計画変更を認定。10月:Rapidusが17社と設計支援提携、量産顧客は未確定 — [EE Times Japan](https://eetimes.itmedia.co.jp/ee/articles/2610/19/news041.html); [Khaleej Times](https://www.khaleejtimes.com/japans-15-billion-rapidus-chip-bet-hinges-on-winning-customers)
- 2026-11:TOP500第68回、富岳9位・ABCI 3.0 21位・CHIE-4 23位 — [JST](https://scienceportal.jst.go.jp/newsflash/20261124_n01/); [文科省](https://www.mext.go.jp/content/20261203-mxt_jyohoka01-000053694_040.pdf)
- 2026-12-02:IDC Japanが系統接続をDC新設の最大制約と指摘 — [IDC](https://www.idc.com/resource-center/blog/japan-data-center-investment/)

### Inferences
- 日本の「持続的に国産LLMを開発し続ける力」を層評価する際の材料:(+)政府資金の厚さ・継続コミット、緩い規制、同盟国としてのGPU調達自由、国内先端半導体計画、大企業コンソーシアムの資本力/(−)民間VC投資の弱さ(14位/15)、計算資源の世界シェア約1.6%、フロンティア級国産モデルの不在、人材層の薄さ、電力・系統制約、主要計算資源の本格稼働が2027〜2028年以降。
- 総合すると、日本は「条件(enabling conditions)は仏・英・韓・加と同等以上に整いつつあるが、実績(モデル・計算資源の現有量)は条件に追いついていない」状態と解釈できる。

### Gaps
- 2026年11〜12月の最新動向(補正予算、2027年度予算案、Noetra初期モデルの進捗、SoftBank苫小牧DCの開業有無)は確認できなかった。
- Noetra以外の国産LLM(NTT tsuzumi 2、NEC cotomi、PFN PLaMo、ELYZA、Sakana等)の2026年のモデル性能・リリースは本担当の範囲外(別担当の想定)。
