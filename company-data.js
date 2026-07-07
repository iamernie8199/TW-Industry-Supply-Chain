const companyColors = window.colors || {
  core: '#0ea5e9',
  upstream: '#a855f7',
  downstream: '#22c55e',
  affiliate: '#f97316',
  comp: '#ef4444',
  eq: '#a855f7',
  mat: '#14b8a6',
  ai: '#22c55e',
  con: '#38bdf8'
};

const companyData = {
  tsmc: {
    name: "台積電 (2330)",
    badge: "晶圓代工",
    badgeBg: companyColors.core,
    badgeColor: "#ffffff",
    desc: "全球最大且最先進的半導體晶圓代工廠。",
    role: "處於全球半導體中游核心。負責製造上游 IC 設計公司的晶片，並提供後段先進封裝（CoWoS、SoIC）服務。其先進產能是推動全球 AI、智慧型手機與 HPC 算力的心臟。",
    tech: "當前主流為 3奈米 (N3B/N3E) 製程，2奈米 (N2) 與具備背面供電技術的 A16 埃米製程將於 2026 年底至 2027 年陸續量產。先進封裝 CoWoS 與 SoIC 產能持續大幅擴建。",
    trends: "1Q26 HPC 營收占比升至 61%。NVIDIA 的營收貢獻首度達 20% 超越 Apple 的 19%，成為台積電最大單一客戶。外資上修 2026/2027 年 EPS 展望。",
    financial: {
      revenue: "11,341 億元",
      gm: "66.25%",
      opm: "58.10%",
      eps: "22.08 元"
    }
  },
  realtek: {
    name: "瑞昱 (2379)",
    badge: "IC 設計",
    badgeBg: companyColors.con,
    badgeColor: "#0f172a",
    desc: "台灣前三大 IC 設計廠，全球高速連網晶片領導廠商。",
    role: "處於半導體下游，是典型的無晶圓廠（Fabless）IC 設計公司，俗稱「螃蟹大廠」。設計好的網通與多媒體晶片委託台積電與聯電進行晶圓代工，再交由日月光、京元電等進行封測。",
    tech: "核心產品包含乙太網路控制晶片、Wi-Fi 7/6E 晶片、交換器(Switch)、TV SoC、音訊解碼晶片。新推出的車規乙太網路交換器(RTL9072Dx)支援最高 ASIL-D 安全等級。",
    trends: "1Q26 獲利優於預期，毛利率大幅改善回升。隨著網通規格升級（如 Wi-Fi 7 與 Multi-Gigabit Ethernet 滲透率增加），產品平均售價 (ASP) 呈上升軌跡。",
    financial: {
      revenue: "364.23 億元",
      gm: "49.66%",
      opm: "11.89%",
      eps: "8.44 元"
    }
  },
  fanxuan: {
    name: "帆宣 (6196)",
    badge: "設備與廠務",
    badgeBg: companyColors.eq,
    badgeColor: "#ffffff",
    desc: "台積電廠務工程與極紫外光(EUV)模組代工廠。",
    role: "上游供應鏈。提供台積電全球晶圓廠的無塵室廠務系統整合服務，並承接 ASML EUV 精密雷射模組的代工組裝。",
    tech: "具備高階無塵室系統整合、化學品供應系統與半導體設備精密代工能力。",
    trends: "受惠於台積電在台灣寶山、高雄、嘉義與海外美國、日本廠區同步擴建，在手訂單能見度極高。",
    financial: {
      revenue: "148.5 億元",
      gm: "8.2%",
      opm: "3.5%",
      eps: "2.12 元"
    }
  },
  asml: {
    name: "ASML (艾司摩爾)",
    badge: "核心設備",
    badgeBg: companyColors.eq,
    badgeColor: "#ffffff",
    desc: "全球獨家極紫外光 (EUV) 曝光機供應商。",
    role: "半導體產業最上游。台積電先進製程（7nm 以下）最核心設備供應商。每一世代製程的演進（從 N7 至 N2、A16）皆高度依賴 ASML 光刻技術。",
    tech: "獨霸全球 High-NA EUV 與標準型 DUV/EUV 曝光系統，控制全球先進邏輯晶片微縮物理極限。",
    trends: "主要半導體代工廠如台積電在先進邏輯和高頻寬記憶體（HBM）持續投資，帶動 DUV 與高產能 EUV 需求續強。",
    financial: {
      revenue: "52.9 億歐元",
      gm: "51.0%",
      opm: "26.3%",
      eps: "3.11 歐元"
    }
  },
  amat: {
    name: "Applied Materials (應材)",
    badge: "前段設備",
    badgeBg: companyColors.eq,
    badgeColor: "#ffffff",
    desc: "全球最大的半導體設備與材料工程龍頭。",
    role: "上游供應鏈。提供台積電晶圓前段製程中所需的沉積(PVD/CVD)、蝕刻、快速熱處理與離子植入設備。",
    tech: "化學氣相沉積與物理氣相沉積技術世界第一，是實現背面供電技術(Backside Power Delivery)的核心協力者。",
    trends: "受惠於先進邏輯製程往 GAA 結構微縮與 3D NAND 層數增加，材料與高階沉積設備拉貨動能穩健。",
    financial: {
      revenue: "66.5 億美元",
      gm: "47.2%",
      opm: "29.0%",
      eps: "2.05 美元"
    }
  },
  cmc: {
    name: "中砂 (1560)",
    badge: "耗材與材料",
    badgeBg: companyColors.mat,
    badgeColor: "#0f172a",
    desc: "全球 CMP 鑽石碟與再生晶圓主要供應商。",
    role: "上游材料與耗材供應商。其鑽石碟用來修整化學機械平坦化(CMP)製程中的研磨墊；再生晶圓提供台積電與聯電測試良率與製程調校使用。",
    tech: "3奈米與2奈米製程用 CMP 鑽石碟市佔率極高，技術與台積電先進製程深度綁定。",
    trends: "SBU 12 吋再生晶圓產能提前於 2026 年 6 月升至 40 萬片/月。先進製程 CMP 鑽石碟需求旺盛，月產能 3Q26 規劃升至 6 萬顆以上，但短期面臨折舊逆風。",
    financial: {
      revenue: "22.93 億元",
      gm: "35.00%",
      opm: "19.38%",
      eps: "2.94 元"
    }
  },
  shinetsu: {
    name: "信越化學 (Shin-Etsu)",
    badge: "晶圓材料",
    badgeBg: companyColors.mat,
    badgeColor: "#0f172a",
    desc: "全球第一大矽晶圓與高階光阻劑供應商。",
    role: "最上游半導體材料。為台積電與聯電提供最高純度的 12 吋矽晶圓底板，以及 EUV 製程所使用的感光光阻劑與石英配件。",
    tech: "在電子級多晶矽、高階矽晶圓以及 EUV 光阻劑原料領域具有無可替代的技術與產能壁壘。",
    trends: "先進製程客戶對高純度 12 吋矽晶圓與 EUV 光阻劑拉貨積極，公司持續擴建福井縣等高階原料生產基地。",
    financial: {
      revenue: "6,820 億日圓",
      gm: "42.5%",
      opm: "31.8%",
      eps: "282 日圓"
    }
  },
  globalwafers: {
    name: "環球晶 (6488)",
    badge: "矽晶圓材料",
    badgeBg: companyColors.mat,
    badgeColor: "#0f172a",
    desc: "全球第三大半導體矽晶圓供應商。",
    role: "上游原材料。提供台積電與聯電各廠區所需的退火晶圓、外延晶圓等高品質矽晶圓底板，並在全球多國設有在地化生產據點。",
    tech: "12吋外延晶圓(Epi Wafer)與第三代半導體碳化矽(SiC)材料研發領先。",
    trends: "受惠於各國在地化生產政策補貼，旗下美國德州新廠與義大利擴產專案順利，中長期矽晶圓合約價維持穩健。公司同時切入 8 吋 SiC 與高壓 FZ Wafer 供應，受惠車用功率元件與重電應用升級。",
    financial: {
      revenue: "150.8 億元",
      gm: "35.2%",
      opm: "22.5%",
      eps: "7.02 元"
    }
  },
  nvidia: {
    name: "NVIDIA (輝達)",
    badge: "AI 晶片龍頭",
    badgeBg: companyColors.ai,
    badgeColor: "#ffffff",
    desc: "全球最大 AI GPU 與計算平台巨頭。",
    role: "下游核心客戶。NVIDIA 最核心的 Hopper 系列 (H100/H200) 與新一代 Blackwell 系列 (B200/GB200) GPU 晶片，百分之百依賴台積電先進製程與 CoWoS-L 先進封裝製造。",
    tech: "Blackwell GPU 採用台積電客製化 N4 製程雙晶片架構，並藉由 2.5D CoWoS 進行封裝整合，是算力時代的顛峰之作。",
    trends: "Blackwell 架構出貨全面爬坡中，全球雲端大廠 (CSP) 的 AI 算力基礎設施訂單持續積壓，供不應求。",
    financial: {
      revenue: "260.4 億美元",
      gm: "78.4%",
      opm: "64.9%",
      eps: "6.12 美元"
    }
  },
  amd: {
    name: "AMD (超微)",
    badge: "HPC / CPU",
    badgeBg: companyColors.ai,
    badgeColor: "#ffffff",
    desc: "全球高效能處理器與 AI 加速晶片大廠。",
    role: "下游核心客戶。MI300/350/400 系列 AI 加速晶片與 EPYC 伺服器處理器，均委託台積電代工，是台積電 SoIC 3D 先進封裝的最主要開拓客戶。",
    tech: "MI300X 採用 Chiplet 設計，同時整合 5nm 與 6nm 晶片，並透過台積電 SoIC 與 CoWoS 進行 3D 堆疊，I/O 密度業界第一。",
    trends: "最新 AI 加速器 MI325X/350 系列規劃於今年底前放量，外資看好其在中低價 AI 伺服器之市佔提升。",
    financial: {
      revenue: "54.7 億美元",
      gm: "47.0%",
      opm: "12.8%",
      eps: "0.62 美元"
    }
  },
  broadcom: {
    name: "Broadcom (博通)",
    badge: "網通 & ASIC",
    badgeBg: companyColors.ai,
    badgeColor: "#ffffff",
    desc: "全球最大客製化 AI ASIC 與高速乙太網晶片供應商。",
    role: "下游核心客戶。協助 Google、Meta 等設計專屬 TPU/ASIC 晶片，並委託台積電先進製程代工與 CoWoS 封裝；其 Tomahawk 系列交換器晶片亦由台積電代工。",
    tech: "引領高速 51.2T 與次世代 102.4T 光電整合(CPO)網路晶片開發，與台積電 COUPE 光子集成平台深度合作。",
    trends: "非 GPU 的 AI ASIC 行動持續發酵，大型網路服務商對自研晶片需求倍增，推升博通今年 ASIC 營收比重創歷史新高。",
    financial: {
      revenue: "124.9 億美元",
      gm: "62.5%",
      opm: "41.2%",
      eps: "10.96 美元"
    }
  },
  google: {
    name: "Google (Alphabet)",
    badge: "系統級客戶",
    badgeBg: companyColors.ai,
    badgeColor: "#ffffff",
    desc: "雲端服務與自主 AI 晶片(TPU)開發商。",
    role: "下游系統客戶。Google 自研的 TPU (Tensor Processing Unit) 晶片（如 TPU v5p, v6, v7）委由博通設計，並最終在台積電採用 4nm/3nm 先進製程與 CoWoS 進行代工製造。",
    tech: "TPU 是 Google 資料中心內部訓練與推論的算力主體，具備極高的 reticle 系統整合要求。",
    trends: "自研 TPU v6/v7 系列加速量產，並開始評估次世代 AI 晶片在 2奈米 製程的投產規劃。",
    financial: {
      revenue: "805.4 億美元",
      gm: "57.5%",
      opm: "32.0%",
      eps: "1.89 美元"
    }
  },
  aws: {
    name: "Amazon AWS",
    badge: "系統級客戶",
    badgeBg: companyColors.ai,
    badgeColor: "#ffffff",
    desc: "全球雲端服務龍頭，自研 AI 晶片先驅。",
    role: "下游系統客戶。開發 Trainium 與 Inferentia 系列自研 AI 晶片，提供 AWS 雲端算力服務，晶片委託台積電先進製程製造與 CoWoS 封裝。",
    tech: "Trainium3 採用台積電 3奈米 (N3) 製程，預計於 2026-2027 年大批量出貨，主打極佳的單位算力性價比。",
    trends: "Trainium 與 Inferentia 行動加速部署，藉由自研晶片架構，降低對 NVIDIA 昂貴 GPU 的中長期依賴。",
    financial: {
      revenue: "250.3 億美元 (單指AWS)",
      gm: "37.6% (營業利益率)",
      opm: "37.6%",
      eps: "N/A"
    }
  },
  mtk: {
    name: "聯發科 (2454)",
    badge: "IC 設計",
    badgeBg: companyColors.ai,
    badgeColor: "#ffffff",
    desc: "全球最大智慧手機 SoC 與消費性晶片設計商。",
    role: "下游核心設計大廠。天璣手機系列、AI PC 處理器與物聯網晶片的主力合作代工廠均為台積電與聯電。與台積電在 N3E、N3P 製程上有深入的設計合作，電源管理與成熟晶片投產聯電與世界先進。",
    tech: "次世代旗艦天璣 9400/9500 採用台積電 3奈米製程；並與 NVIDIA 合作開發基於台積電 N3 製程之次世代 AI PC 處理器(RTX Spark)。",
    trends: "旗艦智慧手機 SoC 持續升級至 3 奈米世代，並積極擴展 AI PC、車用與客製化 ASIC 版圖。市場聚焦其與 NVIDIA 協作的 AI PC 處理器進度，以及天璣旗艦平台在中國高階手機市佔率提升帶來的產品組合改善。",
    financial: {
      revenue: "1,334.6 億元",
      gm: "48.2%",
      opm: "16.5%",
      eps: "19.85 元"
    }
  },
  tesla: {
    name: "Tesla (特斯拉)",
    badge: "系統級客戶",
    badgeBg: companyColors.ai,
    badgeColor: "#ffffff",
    desc: "全球電動車龍頭，自研自動駕駛 FSD 晶片。",
    role: "下游系統客戶。Tesla 次世代 FSD HW 5.0 (AI 5) 晶片與超級電腦 Dojo 晶片委託台積電先進製程代工，並使用 InFO_SoW 等先進封裝技術。",
    tech: "Dojo 晶片採用台積電的系統級晶圓(System-on-Wafer)封裝，將整片 12 吋晶圓封裝為單一超大算力單元，以實現超高速通訊。",
    trends: "擴大採購台積電 Dojo 先進封裝產能，並積極將 FSD 晶片從 5奈米 升級至 3奈米 世代以強化端側神經網絡性能。",
    financial: {
      revenue: "213.0 億美元",
      gm: "17.4%",
      opm: "5.5%",
      eps: "0.45 美元"
    }
  },
  apple: {
    name: "Apple (蘋果)",
    badge: "消費性終端",
    badgeBg: companyColors.con,
    badgeColor: "#0f172a",
    desc: "全球市值最高的消費電子巨擘。",
    role: "下游最核心客戶。長期為台積電最大單一客戶（1Q26 營收占比 19%），通常為台積電最新世代先進製程的獨家首發包產戶（例如首代 3nm N3B 全部由 Apple 包下）。",
    tech: "iPhone 15/16 採用的 A17/A18 處理器，以及 Mac 採用的 M3/M4/M5 系列晶片，全部由台積電 N3/N2 代工製造。",
    trends: "今年首波搭載 Apple Intelligence 算力之行動與 Mac 處理器全面投產 3nm，市場緊盯其換機潮拉貨效應。",
    financial: {
      revenue: "907.5 億美元",
      gm: "46.6%",
      opm: "26.3%",
      eps: "1.53 美元"
    }
  },
  qualcomm: {
    name: "Qualcomm (高通)",
    badge: "行動晶片",
    badgeBg: companyColors.con,
    badgeColor: "#0f172a",
    desc: "全球智慧型手機 Snapdragon 晶片龍頭。",
    role: "下游核心設計大廠。旗艦手機處理器（如 Snapdragon 8 Gen 4 / Gen 5）主要投產於台積電先進 N3 製程，與台積電在行動算力晶片上高度協作，與聯發科在手機晶片市場為長期競爭對手。",
    tech: "Snapdragon 行動與 PC 晶片全面導入 N3E/N3P 製程，專注於端側(On-device) AI 算力微調。",
    trends: "自研 Oryon CPU 架構成功導入行動與 PC 處理器，旗艦晶片 ASP 上調，端側 AI 功能推升市佔率。",
    financial: {
      revenue: "93.9 億美元",
      gm: "56.0%",
      opm: "28.5%",
      eps: "2.44 美元"
    }
  },
  intel: {
    name: "英特爾(設計) (Intel)",
    badge: "CPU / 委外",
    badgeBg: companyColors.con,
    badgeColor: "#0f172a",
    desc: "全球 CPU 巨擘與 IDM 大廠。",
    role: "下游客戶兼潛在競爭對手。Intel 除了自行製造晶片外，最新世代的 Arrow Lake 與 Lunar Lake 處理器的核心運算晶片(Compute Tiles)全面外包給台積電 N3B 製程代工。",
    tech: "其 Core Ultra 處理器首度採用外包 Tiles 的多晶片架構，透過 Foveros 技術與台積電製造的運算晶圓整合。",
    trends: "為重整其財務與製造良率，擴大委託台積電代工高階 PC 核心運算晶圓，並精簡 IFS 外部代工的研發費用。",
    financial: {
      revenue: "127.2 億美元",
      gm: "41.0%",
      opm: "-8.5% (代工虧損影響)",
      eps: "-0.09 美元"
    }
  },
  ase: {
    name: "日月光投控 (3711)",
    badge: "全球 OSAT / LEAP",
    badgeBg: companyColors.upstream,
    badgeColor: "#ffffff",
    desc: "全球最大 OSAT，AI 後段外包、LEAP、FOCoS 與 CPO optical insertion testing 的核心受惠者。",
    role: "封測龍頭兼台積電後段外包橋梁。上游連結欣興、南電、景碩等載板供應鏈，也承接材料與設備平台；中游與京元電、力成等測試/封測體系分工互補；下游則承接台積電 CoWoS / SoIC 後段 oS 與 CP 外包，並服務 NVIDIA Vera、AMD Venice、Broadcom 交換器與高階 AI ASIC 專案。",
    tech: "核心平台涵蓋 LEAP、FOCoS、CPO 與 optical insertion testing，並延伸至 12 吋 bump、3D TSV reveal 與 FOPLP。2027 年高階 FOCoS 月產能市場預估上看 45-55 kwpm，2026 年底開始推進 310x310mm RDL-first FOPLP 產線。",
    trends: "1Q26 營收 1,736.62 億元、毛利率 20.07%、營益率 10.10%，UTR 回升至約 80%。市場聚焦 LEAP 營收上修、Vera / Venice / Broadcom 三大 2027 專案，以及 CPO 封裝與光學測試導入對獲利結構重估。",
    financial: {
      revenue: "1,736.62 億元",
      gm: "20.07%",
      opm: "10.10%",
      eps: "3.24 元"
    }
  },
  kyec: {
    name: "京元電 (2449)",
    badge: "AI 測試 / Burn-in",
    badgeBg: companyColors.upstream,
    badgeColor: "#ffffff",
    desc: "台灣與全球 IC 測試供應鏈核心廠，受惠 AI GPU、TPU、CPU 與高功耗 ASIC 測試時長拉長。",
    role: "專業測試龍頭，價值核心在 CP、FT、Burn-in 與高溫測試，而非封裝 ASP。上游連結台積電先進節點投片、探針卡、Handler 與液冷/熱管理設備；中游與日月光、力成等封測體系分工互補；下游承接 NVIDIA、Google TPU、Broadcom ASIC、聯發科等平台的高複雜度測試外包。",
    tech: "核心能力聚焦高 TDP 晶片液冷預燒、高溫老化、先進製程 CP / FT 與大規模測試產線管理。N3 以下測試營收占比快速升高，市場預期 2026-2027 年先進製程測試比重可升至 60-70%。",
    trends: "1Q26 營收 101.92 億元、毛利率 39.74%、營益率 27.20%，01M26-04M26 單月營收年增率皆逾 34%。市場聚焦 Rubin、Vera CPU、Google TPU 與高 TDP ASIC 測試時長提升，以及液冷 burn-in 擴產帶來的結構性成長。",
    financial: {
      revenue: "101.92 億元",
      gm: "39.74%",
      opm: "27.20%",
      eps: "1.87 元"
    }
  },
  visera: {
    name: "采鈺 (6789)",
    badge: "轉投資 / 晶圓級光學",
    badgeBg: companyColors.affiliate,
    badgeColor: "#0f172a",
    desc: "全球影像感測器與晶圓級光學元件大廠。",
    role: "下游封測與研發協力。台積電轉投資子公司（台積電為最大股東）。主要配合台積電進行矽光子(COUPE)與 CoPoS 研發產線的建置與晶圓級光學封裝。",
    tech: "擁有微鏡頭(Micro-lens)、彩色濾光膜(Color Filter)等晶圓級光學製程技術，是次世代光電集成關鍵節點。",
    trends: "受惠於豪威 (OmniVision) 等影像感測器大廠需求回溫，以及車用感測器光學鏡頭元件出貨暢旺，營收穩健成長。",
    financial: {
      revenue: "22.4 億元",
      gm: "28.5%",
      opm: "12.0%",
      eps: "1.12 元"
    }
  },
  vis: {
    name: "世界先進 (5347)",
    badge: "成熟製程代工",
    badgeBg: companyColors.affiliate,
    badgeColor: "#0f172a",
    desc: "特殊積體電路與成熟特殊製程晶圓代工領導廠商。",
    role: "中游轉投資與協同夥伴。台積電持有約 28% 股權，世界先進聚焦 8 吋成熟特殊製程與新加坡 VSMC 12 吋擴產，承接台積電逐步轉出的部分 6 吋 / 8 吋成熟訂單，同時切入 AI 伺服器 PMIC、車用與工業電源管理晶片代工。",
    tech: "核心技術聚焦高壓製程、電源管理 IC、顯示驅動 IC、車用 analog / mixed-signal、Power Discrete，以及新加坡 VSMC 12 吋 PMIC / interposer / mixed-signal 平台；並布局 GaN 與 SiC 功率半導體產能。",
    trends: "1Q26 稼動率回升至 80%，2H26 市場預期可升向 87-90%。新加坡 VSMC 12 吋廠長約已由 NXP 等客戶大致鎖定，市場關注 AI 伺服器 PMIC 拉貨、台積電成熟製程轉單，以及新廠折舊對中期毛利率的壓力。",
    financial: {
      revenue: "125.32 億元",
      gm: "29.29%",
      opm: "16.65%",
      eps: "1.22 元"
    }
  },
  china_fabs: {
    name: "海外子公司",
    badge: "全資子公司",
    badgeBg: companyColors.affiliate,
    badgeColor: "#0f172a",
    desc: "台積電位於中國南京、上海及美國 WaferTech 之成熟產能。",
    role: "中游產能分佈。作為母公司產能的全球化配置，主要生產 12 吋/8 吋 16nm、28nm 至 0.13um 的成熟特殊製程，滿足當地消費性與車用晶片市場。",
    tech: "南京廠區（含 12 吋晶圓 28nm/16nm 線）、上海八吋廠、美國 WaferTech。主要作為全球去中心化生產的彈性調節。",
    trends: "因應全球供應鏈去風險化，南京廠持續擴建 28nm 成熟特殊製程產能，以支應中國本土車載與家電晶片大廠需求。",
    financial: {
      revenue: "合算於台積電合併報表",
      gm: "N/A",
      opm: "N/A",
      eps: "N/A"
    }
  },
  samsung: {
    name: "三星電子",
    badge: "競爭對手",
    badgeBg: companyColors.comp,
    badgeColor: "#ffffff",
    desc: "全球科技巨擘，記憶體龍頭與晶圓代工同業。",
    role: "晶圓代工與先進製程的主要競爭對手。三星極力發展其 3nm GAA 與 2nm 先進製程，目前良率約在 55% 左右，尚在克服量產爬坡階段，與台積電競爭先進客戶訂單。",
    tech: "最早導入環繞閘極(GAA)技術於 3nm，但在良率穩定度與後段先進封裝(I-Cube)完整性上，生態系實力尚遜於台積電。",
    trends: "其 3nm GAA 工藝爭取外部 AI ASIC 與網通客戶訂單，同時與 AMD 等晶片商就 HBM3e/HBM4 記憶體展開合作。",
    financial: {
      revenue: "71.9 兆韓元",
      gm: "38.5% (整體)",
      opm: "9.2% (整體)",
      eps: "N/A"
    }
  },
  intel_foundry: {
    name: "Intel Foundry (IFS)",
    badge: "競爭對手",
    badgeBg: companyColors.comp,
    badgeColor: "#ffffff",
    desc: "英特爾旗下獨立運作之半導體代工部門。",
    role: "先進製程的主要競爭對手。Intel 宣示將以 18A (相當於 1.8nm) 製程重回代工龍頭地位，但目前面臨良率偏低（約 50-55%）與代工部門鉅額虧損（1Q26 虧損 24 億美元）。",
    tech: "主推 PowerVia 背面供電與 RibbonFET 閘極技術，並推出 EMIB/Foveros 先進封裝生態，力圖吸引外部 ASIC 與 HPC 客戶。",
    trends: "代工部門重組獨立，持續爭取微軟與美國國防部先進晶片包產計畫，並積極向 ASML 採購 High-NA EUV 以追趕進度。",
    financial: {
      revenue: "44 億美元 (代工部門)",
      gm: "N/A",
      opm: "-54% (營業虧損 24 億美元)",
      eps: "N/A"
    }
  },
  umc: {
    name: "聯電 (2303)",
    badge: "成熟競爭者",
    badgeBg: companyColors.comp,
    badgeColor: "#ffffff",
    desc: "台灣老牌晶圓代工大廠，專注成熟特殊製程。",
    role: "中游成熟製程競爭者。主要與台積電在 28nm、40nm、65nm 及 8 吋晶圓代工領域進行競爭，近期轉向開拓特殊製程與系統級封裝技術以避開價格戰，並為聯發科、瑞昱、聯詠等 IC 設計廠提供成熟代工。",
    tech: "主力製程為 28/22nm，在 OLED 驅動 IC、WiFi 晶片代工市佔高。與 Intel 展開 12 奈米技術授權合作。",
    trends: "與 Intel 展開 12 奈米技術合作，並積極布局高壓與射頻等特殊成熟製程，以規避價格競爭並提升產能利用率。",
    financial: {
      revenue: "546.3 億元",
      gm: "30.9%",
      opm: "19.2%",
      eps: "0.84 元"
    }
  },
  smic: {
    name: "中芯國際 (SMIC)",
    badge: "成熟競爭者",
    badgeBg: companyColors.comp,
    badgeColor: "#ffffff",
    desc: "中國大陸規模最大的晶圓代工廠。",
    role: "中游成熟製程競爭者。受地緣政治與美國禁令限制，目前主要以生產 28nm 以上成熟製程晶片為主，供應中國本土龐大的消費性與車用晶片市場。",
    tech: "具備 14nm/7nm 風險量產能力，但在曝光機等核心設備受限制下，後續先進製程演進與擴產空間面臨極高壁壘。",
    trends: "受惠於中國本土國產替代化浪潮，北京、深圳與上海等新晶圓廠區成熟製程產能快速擴建，拉貨動能滿載。",
    financial: {
      revenue: "17.5 億美元",
      gm: "13.7%",
      opm: "4.5%",
      eps: "0.08 美元"
    }
  },
  elementsix: {
    name: "元素六 (Element Six)",
    badge: "原料商",
    badgeBg: companyColors.mat,
    badgeColor: "#0f172a",
    desc: "全球工業人造鑽石與超硬材料技術龍頭。",
    role: "中砂 DBU 鑽石事業部的最上游原材料供應商。提供用於切割、研磨與修整的高精密人造金剛石顆粒與晶體結構，是中砂生產高階 CMP 鑽石碟的核心基礎材料。",
    tech: "主攻高溫高壓 (HPHT) 與化學氣相沉積 (CVD) 人造金屬級與光學級鑽石技術，其純度與硬度為業界標竿。",
    trends: "人造鑽石熱導元件與超硬磨削工具在半導體高功率封裝與晶圓微細切割中應用增加，產能擴建中。",
    financial: {
      revenue: "約 2.5 億英鎊 (母公司戴比爾斯De Beers控股)",
      gm: "N/A",
      opm: "N/A",
      eps: "N/A"
    }
  },
  threem: {
    name: "3M 公司 (3M Company)",
    badge: "材料競爭者",
    badgeBg: companyColors.comp,
    badgeColor: "#ffffff",
    desc: "全球多元化科技材料巨擘，半導體 CMP 耗材老牌供應商。",
    role: "中砂在 CMP 鑽石碟領域的全球最主要競爭對手。3M 與中砂在全球各大晶圓廠進行激烈的專利與市佔爭奪，近年中砂在先進製程（3nm/2nm）的推進速度上優於 3M。",
    tech: "具備深厚的微複製與精密材料工藝壁壘，提供全系列的 CMP 研磨墊、研磨液與鑽石碟修整器。",
    trends: "受地緣政治與含氟表面活性劑 (PFAS) 停產政策影響，進行製程綠色替代，並強化非氟半導體研磨材料銷售。",
    financial: {
      revenue: "80.2 億美元",
      gm: "43.8%",
      opm: "18.2%",
      eps: "2.39 美元"
    }
  },
  phoenix: {
    name: "昇陽半導體 (8028)",
    badge: "再生晶圓 / 薄化",
    badgeBg: companyColors.mat,
    badgeColor: "#0f172a",
    desc: "全球再生晶圓龍頭，亦切入晶圓薄化與先進封裝特規材料。",
    role: "定位於半導體材料與前段耗材鏈核心，主力提供 6/8/12 吋再生晶圓、測試晶圓與晶圓薄化服務，主要受惠台積電與先進製程客戶對監控晶圓、製程降本與高階封裝材料的需求成長。",
    tech: "N5 以下先進製程再生晶圓市佔率高，正由 CMP 升級至 Grinding 製程；並開發 Si Dummy Die 與 SiC Carrier，切入 SoIC、3D 堆疊與晶背供電等高熱管理封裝應用。",
    trends: "受惠 2nm / A14 擴產，再生晶圓單片使用量持續上修。12 吋月產能由 FY25 的 85 萬片朝 FY26 年底 120 萬片推進，薄化與先進封裝材料成為第三成長曲線。",
    financial: {
      revenue: "13.03 億元",
      gm: "37.60%",
      opm: "25.50%",
      eps: "1.61 元"
    }
  },
  machinery: {
    name: "機械與精密加工客戶",
    badge: "傳統與精密工業",
    badgeBg: companyColors.con,
    badgeColor: "#0f172a",
    desc: "中砂 ABU 砂輪產品線之廣泛下游客戶群。",
    role: "中砂傳統砂輪事業部的下游出貨環節。涵蓋鋼鐵冶金、汽機車零組件磨削、工具機製造等工業大廠，以及近期切入之先進封裝 ABF 載板壓頭等精密研磨加工廠。",
    tech: "砂輪產品用於高速精密磨切、硬脆材料加工與高平坦度物理平面修整。",
    trends: "隨傳統工業復甦與高精度工具機需求回溫，磨削砂輪出貨穩健，並針對次世代半導體封裝材料開發高階砂輪耗材。",
    financial: {
      revenue: "多個傳統與精密機械工業大廠群體",
      gm: "N/A",
      opm: "N/A",
      eps: "N/A"
    }
  },
  nxp: {
    name: "恩智浦 (NXP)",
    badge: "車用與工控晶片",
    badgeBg: companyColors.con,
    badgeColor: "#0f172a",
    desc: "全球車用 MCU、類比與電源管理晶片大廠。",
    role: "位於成熟製程與車用半導體應用鏈下游，與世界先進透過 VSMC 新加坡 12 吋廠合作，聚焦車用、混合訊號與工控晶片供應，並在成熟特殊製程生態中扮演關鍵需求方。",
    tech: "核心產品涵蓋車用 MCU、車規 PMIC、雷達與通訊晶片，以及高可靠度 mixed-signal / analog 平台，重視長產品生命週期與車規驗證能力。",
    trends: "隨電動車與智慧座艙滲透率提升，市場聚焦其與世界先進 VSMC 產能布局，以及車用與工控晶片在成熟節點的中長期需求韌性。",
    financial: {
      revenue: "未單獨揭露於本圖",
      gm: "N/A",
      opm: "N/A",
      eps: "N/A"
    }
  },
  hanlei: {
    name: "漢磊 (3707)",
    badge: "SiC 功率半導體",
    badgeBg: companyColors.upstream,
    badgeColor: "#ffffff",
    desc: "台灣碳化矽與功率半導體製造重要廠商。",
    role: "位於第三代半導體與成熟特殊製程供應鏈上游，與世界先進在 SiC 功率元件與車用 / 工控高壓應用具合作潛力，提供成熟製程之外的功率半導體延伸方向。",
    tech: "核心能力聚焦 SiC 與高壓功率元件製造、晶圓代工與車用 / 工控規格驗證，並切入高效率電能轉換與新能源應用。",
    trends: "受惠新能源車、充電樁與工業電力轉換需求成長，市場關注其 SiC 產線良率、客戶導入進度，以及與成熟代工生態鏈的協作空間。",
    financial: {
      revenue: "未單獨揭露於本圖",
      gm: "N/A",
      opm: "N/A",
      eps: "N/A"
    }
  },
  coherent: {
    name: "Coherent",
    badge: "光源 / 雷射元件",
    badgeBg: companyColors.eq,
    badgeColor: "#ffffff",
    desc: "全球光通訊、雷射與外部光源元件重要供應商。",
    role: "位於矽光子、CPO 與高速光互連供應鏈上游，提供外部雷射、光源模組與精密光學元件，串連聯亞、上詮、波若威與光聖等台灣光通訊供應鏈節點。",
    tech: "核心能力涵蓋高速光通訊雷射、外部光源模組、精密光學元件與材料整合，支援 800G、1.6T 與 CPO 世代高速互連平台。",
    trends: "受惠 AI 資料中心高速光互連升級，市場關注其在外部雷射光源與矽光子生態的滲透率，以及與 CPO 平台供應鏈的合作深度。",
    financial: {
      revenue: "未單獨揭露於本圖",
      gm: "N/A",
      opm: "N/A",
      eps: "N/A"
    }
  },
  lumentum: {
    name: "Lumentum",
    badge: "雷射 / 光源元件",
    badgeBg: companyColors.eq,
    badgeColor: "#ffffff",
    desc: "全球高速光通訊雷射與光收發關鍵元件大廠。",
    role: "位於 AI 資料中心光互連與 CPO 供應鏈上游，提供高速雷射、光源與光通訊元件，與聯亞、上詮、光聖與波若威等供應鏈節點共同支撐次世代高速光鏈部署。",
    tech: "核心能力聚焦高速雷射、DFB / EML 光源、光收發關鍵元件與精密封裝，支援 800G、1.6T 與更高速互連架構。",
    trends: "隨 AI 叢集擴張與光通訊升級，市場聚焦其高速雷射與外部光源產品在矽光子、ELS 與 CPO 平台的導入節奏。",
    financial: {
      revenue: "未單獨揭露於本圖",
      gm: "N/A",
      opm: "N/A",
      eps: "N/A"
    }
  },
  corning: {
    name: "Corning",
    badge: "光纖 / 介質材料",
    badgeBg: companyColors.eq,
    badgeColor: "#ffffff",
    desc: "全球光纖、玻璃與高性能通訊介質材料龍頭。",
    role: "位於光通訊與共同封裝光學供應鏈上游，提供高密度光纖、光纜與介質材料，支撐波若威、光聖、貿聯與上詮等在 AI 機櫃與 CPO 場景中的配線與耦合需求。",
    tech: "核心能力涵蓋低損耗光纖、高密度光纜、精密玻璃與通訊介質材料，是高速光鏈與資料中心配線升級的基礎供應者。",
    trends: "受惠 AI 資料中心高密度光纖部署與光互連升級，市場關注其在 800G / 1.6T / CPO 場景中的材料供應地位與規格升級受惠程度。",
    financial: {
      revenue: "未單獨揭露於本圖",
      gm: "N/A",
      opm: "N/A",
      eps: "N/A"
    }
  },
  wafer_fabs: {
    name: "晶圓代工 / IDM 客戶",
    badge: "核心客戶群",
    badgeBg: companyColors.con,
    badgeColor: "#0f172a",
    desc: "昇陽半再生晶圓、測試晶圓與薄化服務的主要採用端。",
    role: "包含台積電、美系 IDM 與其他先進 / 成熟製程晶圓廠，需求來自製程監控、設備校正、良率驗證與降本循環利用。這些客戶的投片量與製程節點升級，直接決定昇陽半再生晶圓需求強度。",
    tech: "高度仰賴高潔淨度表面處理、低損傷再生、客製化晶圓規格與完整資料追蹤系統，以符合 Fab 廠對良率與製程一致性的要求。",
    trends: "N2、A14 與更多先進節點量產，推升每片成品晶圓對監控 / 再生晶圓用量需求；ESG 與成本控制也加速再生晶圓滲透。",
    financial: {
      revenue: "多家晶圓廠客戶群體",
      gm: "N/A",
      opm: "N/A",
      eps: "N/A"
    }
  },
  sic_carrier: {
    name: "SiC Carrier / Si Dummy 封裝應用",
    badge: "先進封裝材料",
    badgeBg: companyColors.ai,
    badgeColor: "#ffffff",
    desc: "昇陽半切入先進封裝與高熱流密度 AI 晶片製程的新成長場景。",
    role: "作為 SoIC、2.5D/3D 封裝與晶背供電流程中的高導熱承載與填充材料應用端，帶動昇陽半由再生晶圓供應商升級為先進封裝特規材料供應商。",
    tech: "Si Dummy Die 著重結構填充與熱膨脹匹配；SiC Carrier 強調高導熱、超高機械強度與薄化 / 暫時鍵合過程中的穩定承載能力。",
    trends: "AI GPU、Chiplet 與高熱密度先進封裝需求快速成長，SoIC 與 BSPDN 等新製程對特規承載材料的驗證與導入速度加快。",
    financial: {
      revenue: "新業務導入期",
      gm: "高於公司均值潛力",
      opm: "N/A",
      eps: "N/A"
    }
  },
  arm: {
    name: "安謀 (ARM Holdings)",
    badge: "IP 授權",
    badgeBg: companyColors.eq,
    badgeColor: "#ffffff",
    desc: "全球第一大半導體架構與智慧財產權(IP)巨擘。",
    role: "半導體設計最上游。為聯發科等 IC 設計公司提供 ARM 處理器架構（如 Cortex-A/Cortex-X CPU、Immortalis GPU），聯發科在此架構基礎上進行晶片研發與整合。",
    tech: "Armv9 指令集架構，支援先進端側 AI 運算與硬體級安全防護技術，為天璣旗艦晶片之核心架構。",
    trends: "積極推廣 Armv9 授權以提升智慧手機核心之專利授權金比率，並與各大 IC 設計大廠合攻 AI PC 行動處理器市場。",
    financial: {
      revenue: "9.28 億美元",
      gm: "95.2%",
      opm: "32.5%",
      eps: "0.29 美元"
    }
  },
  synopsys: {
    name: "新思科技 (Synopsys)",
    badge: "EDA 與 IP",
    badgeBg: companyColors.eq,
    badgeColor: "#ffffff",
    desc: "全球最大的電子設計自動化(EDA)與半導體IP供應商。",
    role: "半導體設計最上游。提供聯發科等設計高階晶片所需的軟體工具（EDA）與基礎/高速接口 IP（如 PCIe, USB, DDR 控制器），確保設計符合晶圓廠製造規範。",
    tech: "AI 驅動的 EDA 平台 (Synopsys.ai) 與先進製程 IP 解決方案，加速 3nm 及更先進製程的晶片設計簽核與爬坡良率。",
    trends: "受惠於雲端大廠 (CSP) 自研晶片與端側 AI ASIC 需求暴增，EDA 平台與先進製程 IP 合約金額增幅顯著。",
    financial: {
      revenue: "14.5 億美元",
      gm: "80.5%",
      opm: "22.3%",
      eps: "2.42 美元"
    }
  },
  xiaomi: {
    name: "小米集團 (1810.HK)",
    badge: "終端品牌",
    badgeBg: companyColors.con,
    badgeColor: "#0f172a",
    desc: "全球前三大智慧型手機品牌商與智慧硬體生態鏈龍頭。",
    role: "聯發科下游核心客戶。小米旗艦與中高階手機大量採用聯發科天璣系列（如天璣 9300/9400）晶片，是聯發科端側 AI 行動晶片的重要首發與推廣夥伴。",
    tech: "搭載小米澎湃 OS (Xiaomi HyperOS) 與端側大模型硬體加速，實現人車家全生態互聯。",
    trends: "小米 SU7 電動車首發告捷，車載智慧座艙晶片與天璣手機出貨結構改善，帶動獲利能力顯著回升。",
    financial: {
      revenue: "755 億元人民幣",
      gm: "22.3%",
      opm: "8.5%",
      eps: "0.18 元人民幣"
    }
  },
  oppo_vivo: {
    name: "OPPO 與 vivo",
    badge: "終端品牌",
    badgeBg: companyColors.con,
    badgeColor: "#0f172a",
    desc: "全球領先的智慧終端製造商與行動品牌。",
    role: "聯發科下游核心客戶。為天璣旗艦行動平台（如天璣 9400 系列）最主要的出貨終端與合作開發商，雙方深度綁定共同進行晶片級性能微調與影像處理器優化。",
    tech: "具備自研影像晶片(ISP)與端側 70 億參數 AI 大模型之部署能力，引領旗艦人像與 AI 生態手機。",
    trends: "vivo 旗艦機種大賣，天璣系列處理器在中國旗艦手機市佔攀升；OPPO 持續往中高端摺疊機型研發，出貨市佔穩居前列。",
    financial: {
      revenue: "非上市公司 (合估全球出貨量僅次於三星/蘋果)",
      gm: "N/A",
      opm: "N/A",
      eps: "N/A"
    }
  },
  novatek: {
    name: "聯詠科技 (3034)",
    badge: "IC 設計",
    badgeBg: companyColors.con,
    badgeColor: "#0f172a",
    desc: "全球長期前三大的顯示器驅動 IC (LDDI/SDDI) 設計大廠。",
    role: "聯電下游的重要客戶與集團關聯企業。為聯電成熟製程（28nm/80nm/0.11um）重要代工需求來源之一，主要開發電視、手機及車載大尺寸驅動晶片。",
    tech: "OLED 觸控與顯示驅動整合晶片 (TDDI) 與車用驅動/控制晶片，率先投產於聯電高階高壓製程。",
    trends: "OLED 驅動晶片與車用顯示晶片需求強勁，持續與聯電等晶圓代工廠配合先進特殊製程，擴大出貨量。",
    financial: {
      revenue: "244.25 億元",
      gm: "41.12%",
      opm: "22.34%",
      eps: "8.04 元"
    }
  },
  unimicron: {
    name: "欣興電子 (3037)",
    badge: "ABF 載板 / 高階 PCB",
    badgeBg: companyColors.upstream,
    badgeColor: "#ffffff",
    desc: "全球 ABF 載板與高階多層 PCB 龍頭之一，為台積電 CoWoS 與 Intel EMIB 生態的核心載板平台。",
    role: "位於 AI / HPC 與先進封裝供應鏈的上游核心，主力提供大尺寸、高層數 ABF 載板，以及高速光模組 HDI / PCB。直接連結台積電、Intel、NVIDIA、AMD 等高算力平台，並與日月光等封測體系協作，是 Chiplet 與大型封裝世代的關鍵基板供應商。",
    tech: "核心能力涵蓋高層數 ABF 載板、BT 載板、800G / 1.6T / 3.2T 光模組高頻高速 HDI 板，以及大面積先進封裝基板製造。受惠 CoWoS / EMIB 封裝尺寸放大、Vera CPU 載板面積倍增與 T-Glass 材料吃緊，具高 ASP 與良率壁壘。",
    trends: "1Q26 營收 374.46 億元、EPS 3.28 元，05M26 單月營收達 140.60 億元、年增 32.37%。市場聚焦 AI GPU / ASIC 之外，CPU 載板需求回升、ABF 產能 2026 年估增 35-40%，以及光模組 HDI 訂單量增 2-3 倍、下半年再擴產 40-50% 的雙引擎成長。",
    financial: {
      revenue: "374.46 億元",
      gm: "17.96%",
      opm: "7.36%",
      eps: "3.28 元"
    }
  },
  faraday: {
    name: "智原科技 (3035)",
    badge: "ASIC & 設計服務",
    badgeBg: companyColors.affiliate,
    badgeColor: "#0f172a",
    desc: "聯電轉投資的 ASIC 與 IP 設計服務公司。",
    role: "聯電轉投資關聯企業。作為聯電與 IC 設計客戶之間的重要協作節點，智原提供聯電製程優化的 IP 庫與設計服務，協助客戶將概念轉化為可在聯電投產的晶圓方案。",
    tech: "擁有全套聯電製程優化的基礎 IP、高速接口 IP，以及自研的 SoC 設計平台，近年積極切入 28/22/14nm 及高階封裝設計服務。",
    trends: "積極布局 28/22nm 及 FinFET 先進製程 IP，並與 Arm 與聯電合作開拓多晶片封裝（2.5D/3D）之 ASIC 與設計服務專案。",
    financial: {
      revenue: "29.13 億元",
      gm: "46.2%",
      opm: "11.5%",
      eps: "1.28 元"
    }
  },
  nanya_pcb: {
    name: "南電 (8046)",
    badge: "ABF 載板",
    badgeBg: companyColors.upstream,
    badgeColor: "#ffffff",
    desc: "台塑集團旗下 ABF 與 BT 載板龍頭，AI ASIC 與伺服器 CPU 載板重要供應商。",
    role: "位於先進封裝與高階運算平台的上游載板供應鏈，提供大型 ABF 載板予 AI GPU、伺服器 CPU、高端交換器晶片與 AI ASIC 平台，為 CoWoS、EMIB 等先進封裝生態的重要載板夥伴。",
    tech: "核心能力在大型化、高多層 ABF 與 BT 載板製造，產品應用於 PC / 伺服器 CPU、高端交換器晶片與 AI 加速器。受惠次世代 AI 晶片面積與層數升級，具高 ASP 與高營運槓桿彈性。",
    trends: "AI 載板需求持續攀升，ABF 供需維持偏緊。市場聚焦其在高階載板短缺週期中的稼動率提升、ASP 走升，以及與欣興等同業共同受惠 AI 伺服器與高階交換器平台放量。",
    financial: {
      revenue: "111.77 億元",
      gm: "15.85%",
      opm: "12.10%",
      eps: "2.03 元"
    }
  },
  globalfoundries: {
    name: "GlobalFoundries (格羅方德)",
    badge: "成熟競爭者",
    badgeBg: companyColors.comp,
    badgeColor: "#ffffff",
    desc: "全球前四大專業晶圓代工廠，專注於特殊與成熟工藝技術。",
    role: "聯電在全球成熟與特殊製程市場上的最大同業競爭者。雙方在美國、歐洲與亞洲爭奪車用晶片、物聯網晶片、網通 RF 晶片的晶圓代工市佔份額。",
    tech: "主攻 FDX (FD-SOI) 超低功耗晶圓製造工藝與矽光子集成技術，在車用射頻晶片領域具備領先實力。",
    trends: "獲得美國晶片法案補貼以擴建紐約與新加坡廠區，持續深耕車用與射頻 (RF) 晶片等特殊成熟工藝技術。",
    financial: {
      revenue: "15.4 億美元",
      gm: "26.1%",
      opm: "9.8%",
      eps: "0.24 美元"
    }
  },
  guc: {
    name: "創意 (3443)",
    badge: "ASIC / SoC / NRE 服務",
    badgeBg: companyColors.affiliate,
    badgeColor: "#0f172a",
    desc: "台積電轉投資的先進 ASIC / SoC 設計服務龍頭，深度卡位 CSP 自研 AI 加速器與先進封裝生態。",
    role: "位於台積電生態系中的上游設計服務核心節點，為 CSP 與大型系統客戶提供從 RTL 到矽片的 ASIC / SoC 全流程服務、Turnkey 量產導入與先進封裝 IP 整合規劃。其價值不只在晶片設計，也在 N3 / N2 世代的 Compute Die / I/O Die 物理整合、CoWoS / InFO / COUPE 封裝協同，以及高階 NRE 專案導入能力。",
    tech: "主力能力涵蓋先進製程實體設計、SoC Turnkey、HBM / Chiplet / SerDes / GLink 等高速介面與 die-to-die 解決方案，以及 CoWoS、InFO、COUPE 相關封裝設計服務。已具備 N3E IP 與先進封裝協同設計能力，並切入 CPO / 光引擎整合場景。",
    trends: "1Q26 營收 114.48 億元、EPS 12.28 元，04M26 營收 42.94 億元、年增 156.85%。受惠美系 CSP CPU / TPU / AI ASIC 專案上修與 Turnkey 放量，2026 年營收成長動能強勁；中長期看點則在 2027 年新一代 CSP CPU、車用特規晶片量產，以及與緯穎、Ayar Labs 推進的 COUPE / CPO 加速卡應用。",
    financial: {
      revenue: "114.48 億元",
      gm: "27.20%",
      opm: "15.93%",
      eps: "12.28 元"
    }
  },
  alchip: {
    name: "世芯-KY (3661)",
    badge: "ASIC 設計",
    badgeBg: companyColors.affiliate,
    badgeColor: "#0f172a",
    desc: "全球領先的高階 ASIC 與 SoC 設計服務大廠，大面積 AI/HPC 晶片實體設計領先者。",
    role: "獨立設計服務龍頭。對接 AWS、Intel、Google 等北美 CSP 客戶，提供 PnR（佈線）、Signoff 與先進製程（3nm/2nm）及 CoWoS 先進封裝實體整合量產服務。",
    tech: "強項在大面積晶粒實體設計與先進製程實體閉合，支援 2.5D/3D 封裝設計與多晶片模組（Chiplet）整合，Trainium 系列晶片核心設計者。",
    trends: "1Q26 NRE 占比拉升帶動獲利高於預期，毛利率達 50.18%。隨 AWS Trainium 3 進入量產與車用 ASIC 放量，2H26 營收占比預估達 80% 全年高峰。",
    financial: {
      revenue: "41.87 億元",
      gm: "50.18%",
      opm: "32.66%",
      eps: "17.55 元"
    }
  },
  zhen_ding: {
    name: "臻鼎-KY (4958)",
    badge: "PCB / 載板",
    badgeBg: companyColors.upstream,
    badgeColor: "#ffffff",
    desc: "全球 PCB 營收龍頭，正由高階軟板與 HDI 延伸至 ABF 載板與高速光模組板。",
    role: "位於高階 PCB、IC 載板與 AI 網通硬體供應鏈核心。臻鼎是鴻海集團旗下關鍵板材平台，對下承接 AI 伺服器、光模組與 CSP 自研 ASIC 載板需求，對上則仰賴高階設備、材料與先進封裝生態鏈協作。",
    tech: "核心能力涵蓋高階 FPC、HDI、ABF/BT 載板與 mSAP 製程，並積極切入 1.6T 光模組板、高階 AI Server 板與 Google TPU 等 CSP AI ASIC 載板認證。",
    trends: "2026 年資本支出上修至 800 億元，高值化產品比重持續攀升。市場聚焦 1.6T 光模組 mSAP 板 2H26 出貨、ABF 載板客戶認證進度，以及 2028 年載板營收較現階段成長 3 倍的中長期潛力。",
    financial: {
      revenue: "1,717.30 億元",
      gm: "16.8%",
      opm: "6.9%",
      eps: "15.84 元 (2026E)"
    }
  },
  kinsus: {
    name: "景碩 (3189)",
    badge: "ABF / BT 載板",
    badgeBg: companyColors.upstream,
    badgeColor: "#ffffff",
    desc: "台灣主要高階 IC 載板製造商之一，AI 伺服器 CPU / GPU 與高階 ASIC 載板受惠者。",
    role: "位於高階 ABF / BT 載板供應鏈核心，承接 AI GPU、伺服器 CPU、網通 ASIC 與先進封裝基板需求。上游仰賴長廣、弘塑等設備鏈支援，下游連結台積電、NVIDIA、AMD、Marvell 等高效能運算晶片平台，並與欣興、南電形成高階載板競合格局。",
    tech: "主攻高層數、大尺寸 ABF 載板與高階 BT 載板，受惠 Vera CPU、Venice / Turin CPU 與大型 AI ASIC 對大面積、高層數載板需求提升。",
    trends: "AI 運算由 GPU 擴散至 CPU 與客製化 ASIC，帶動高階 ABF 載板面積與層數同步提升。市場預期 2027-2028 年 ABF 載板供需趨緊，景碩獲利結構有望顯著彈升。",
    financial: {
      revenue: "1Q26 營收 111.05 億元",
      gm: "1Q26 毛利率 21.16%",
      opm: "1Q26 營益率 8.02%",
      eps: "1Q26 EPS 1.17 元 / 2026E 8.85 元 / 2027E 17.07 元"
    }
  },
  amkor: {
    name: "Amkor (AMKR.US)",
    badge: "封裝與測試",
    badgeBg: companyColors.upstream,
    badgeColor: "#ffffff",
    desc: "全球第二大半導體封裝與測試 (OSAT) 巨頭。",
    role: "提供高階 HDFO 與 2.5D/3D 先進封裝服務，承接台積電先進封裝後段委外。與台積電在美國亞利桑那州合作，簽訂十年先進封裝長約以提供在地封測支援。",
    tech: "主攻高密度扇出型封裝 (HDFO)、Flip Chip 以及 2.5D 矽中介層 (Silicon Interposer) 技術，並與 Intel 進行 EMIB 專案合作。",
    trends: "韓國新測試廠房預計 2026 年底完工；美國亞利桑那新廠一期工程預計 2027 年完工、2028 年量產，為北美客戶提供在地化先進封裝服務。",
    financial: {
      revenue: "16.85 億美元",
      gm: "14.20%",
      opm: "5.90%",
      eps: "0.33 美元"
    }
  },
  chipbond: {
    name: "頎邦 (6147)",
    badge: "金凸塊封測",
    badgeBg: companyColors.upstream,
    badgeColor: "#ffffff",
    desc: "全球顯示器驅動 IC (DDIC) 金凸塊封測龍頭。",
    role: "後段封測大廠。大股東為聯電 (UMC)。主要提供顯示器驅動 IC (DDIC) 後段金凸塊封測服務，主要客戶包括聯詠等設計大廠；近年來積極切入矽光子 (SiPh) 封測領域。",
    tech: "擁有金凸塊 (Gold Bumping)、Solder Bumping、COG/COF 封裝與 CP 測試技術。與聯電合作研發下一代薄膜鈮酸鋰 (TFLN) 材料單通道 400G 高速光學封測方案。",
    trends: "受惠於 OLED 驅動 IC 需求回溫與 2Q26 起 DDIC 後段 ASP 漲價約 10%。矽光子 (SiPh) 驗證順利，並於馬來西亞檳城建置產能以應對 NCNT 需求。",
    financial: {
      revenue: "203.38 億元 (2024)",
      gm: "22.50%",
      opm: "12.50%",
      eps: "5.60 元"
    }
  },
  changguang: {
    name: "長廣 (7795)",
    badge: "載板設備",
    badgeBg: companyColors.eq,
    badgeColor: "#ffffff",
    desc: "全球 ABF 載板真空壓膜機設備龍頭。",
    role: "上游設備供應商。專注於高階 ABF 載板真空壓膜機的研發與製造，市占率逾 95%，主要客戶涵蓋欣興、南電、景碩、IBIDEN 與三星電機等全球載板大廠。",
    tech: "擁有一段式、兩段式與三段式真空壓膜設備，高階 AI 載板主要使用 90 噸三段式設備，單層良率達 98-99% 以上。積極開發玻璃基板與面板級封裝貼膜設備。",
    trends: "2H26 起進入 AI 驅動的 ABF 結構性缺口擴產期。高階三段式設備占比上升，推升 ASP 與毛利率。規劃租廠與日本廠擴產，預計至 2028 年總產能增五成。",
    financial: {
      revenue: "4.18 億元 (1Q26)",
      gm: "39.40%",
      opm: "N/A",
      eps: "0.21 元"
    }
  },
  gudeng: {
    name: "家登精密 (3680)",
    badge: "半導體載具",
    badgeBg: companyColors.eq,
    badgeColor: "#ffffff",
    desc: "全球極紫外光光罩傳送盒 (EUV Pod) 寡占龍頭。",
    role: "上游關鍵耗材與載具供應商。專注於提供先進製程用極紫外光光罩傳送盒 (EUV Pod) 及 300mm 晶圓載具 (FOUP)。為 ASML 曝光設備之核心認證載具，並為台積電先進製程提供關鍵本土載具與國產替代支援。",
    tech: "擁有 EUV Pod 全球 85% 市佔率之絕對壟斷技術。開發出高階 AI/先進製程廠內運送用 300mm Diffuser FOUP 晶圓載具，並針對面板級扇出型封裝 (FOPLP) 提供 310x310mm、510x515mm 等特規 Panel-level 方形玻璃載板載具。",
    trends: "隨 N3 擴產與 N2/A16 埃米製程於 2026-2027 年投產，EUV Pod 消耗量大幅增加。與英特格 (Entegris) 的 Diffuser FOUP 專案專利侵權案於 2026 年 5 月一審宣判家登不侵權，專利紛擾基本落幕。FOPLP 載具預計於 2027-2028 年迎來實質放量。",
    financial: {
      revenue: "18.65 億元 (1Q26)",
      gm: "42.63%",
      opm: "15.63%",
      eps: "2.55 元"
    }
  },
  entegris: {
    name: "Entegris (ENTG.US)",
    badge: "半導體材料與載具",
    badgeBg: companyColors.comp,
    badgeColor: "#ffffff",
    desc: "全球半導體材料與載具解決方案龍頭。",
    role: "全球領先的半導體與微電子特用材料與晶圓傳載解決方案巨頭。為台積電、聯電等提供高純度特用化學品、過濾器以及晶圓載具 (FOUP)，在晶圓傳載領域是家登的主要競爭對手。",
    tech: "在先進製程材料過濾、先進沉積氣體與前驅物、以及高潔淨度 FOUP 載具領域具備全球龍頭實力。先前與家登進行了長期的 Diffuser FOUP 專利侵權訴訟。",
    financial: {
      revenue: "7.71 億美元 (1Q26)",
      gm: "43.50%",
      opm: "12.20%",
      eps: "0.62 美元"
    }
  },
  gptc: {
    name: "弘塑科技 (3131)",
    badge: "先進封裝設備",
    badgeBg: companyColors.eq,
    badgeColor: "#ffffff",
    desc: "台灣半導體後段封裝濕製程設備龍頭。",
    role: "上游關鍵設備供應商。專注於自動濕式清洗設備 (Wet Bench)、單晶圓酸槽清洗設備等濕製程設備之研發與製造。為台積電 CoWoS/SoIC 先進封裝生態系的核心設備供應商。",
    tech: "擁有一流之 Wet Station 酸槽清洗技術與單晶片旋轉機台。受惠於 2.5D (CoWoS) 與 3D (SoIC) 晶片堆疊結構使濕製程步驟與複雜度倍增，設備單 ASP 顯著提升。新興布局包含 CPO/矽光子、CoPoS 與 FOPLP 方形面板級清洗設備。",
    trends: "隨 CoWoS 產能於 2026-2027 年由 70kwpm 翻倍擴增至 220kwpm，在手設備訂單能見度極高。新擴建之二廠將於 4Q26 正式投產以提升產能。1Q26 雖受處分上海添鴻一次性成本稀釋利潤，但處分利益挹注單季 EPS 達 16.11 元。",
    financial: {
      revenue: "15.96 億元 (1Q26)",
      gm: "33.78%",
      opm: "13.15%",
      eps: "16.11 元"
    }
  },
  marvell: {
    name: "Marvell (MRVL.US)",
    badge: "資料中心網通 / ASIC",
    badgeBg: companyColors.ai,
    badgeColor: "#ffffff",
    desc: "全球資料中心交換晶片、DPU 與客製化雲端 ASIC 重要供應商。",
    role: "位於 AI 基礎設施與高速互連鏈的關鍵節點，產品涵蓋交換器、光互連 DSP、DPU 與雲端客製化 ASIC。先進晶片多仰賴台積電先進製程與先進封裝生態，並與載板、封測及光電夥伴協同推進高頻寬資料中心架構。",
    tech: "主力技術涵蓋 5nm/3nm 資料中心交換晶片、客製化 XPU/ASIC、800G/1.6T 光模組 DSP、CPO / 光電整合與高速 SerDes IP，為 AI 叢集網路升級的重要受惠者。",
    trends: "受惠 AI 叢集擴建、雲端業者升級高速交換與光通訊架構，以及客製化 ASIC 專案放量，資料中心事業動能持續強勁。市場同時關注其在 CPO 與雲端 ASIC 平台的滲透率提升。",
    financial: {
      revenue: "16.15 億美元",
      gm: "63.1%",
      opm: "13.5%",
      eps: "0.24 美元"
    }
  },
  cadence: {
    name: "Cadence (益華電腦)",
    badge: "EDA 與數位實現",
    badgeBg: companyColors.eq,
    badgeColor: "#ffffff",
    desc: "全球三大 EDA 龍頭之一，在數位實現、類比設計與硬體模擬領域具關鍵地位。",
    role: "位於半導體設計最上游，為世芯-KY、創意、瑞昱、聯發科等晶片設計公司提供數位實現、類比/混訊設計、驗證與硬體模擬工具，是先進 ASIC 與 SoC 開發流程的核心基礎設施。",
    tech: "主力平台涵蓋 Innovus 數位實現、Virtuoso 類比設計、Tempus/Voltus signoff 分析，以及 Palladium / Protium 硬體模擬；在類比設計與系統級驗證具有深厚壁壘。",
    trends: "受惠 hyperscaler 自研 ASIC、AI 晶片複雜度提升與 token / capacity-based 授權模式擴張，Cadence 持續受惠於先進製程設計活動與 AI 輔助 EDA 滲透率提升。",
    financial: {
      revenue: "53.0 億美元",
      gm: "約 86%",
      opm: "42.5%",
      eps: "N/A"
    }
  },
  mpi: {
    name: "旺矽 (6223)",
    badge: "探針卡 / 測試介面",
    badgeBg: companyColors.eq,
    badgeColor: "#ffffff",
    desc: "全球懸臂式探針卡廠龍頭，高階 VPC / MEMS 探針卡快速放量。",
    role: "位於半導體測試與檢測供應鏈核心，提供懸臂式 CPC、垂直式 VPC 與 MEMS 探針卡，以及高精度晶圓測試設備，服務台積電、京元電等晶圓代工與測試客戶。",
    tech: "強項涵蓋 Fine Pitch、高頻高速探針卡、12 吋晶圓測試，以及面向 AI GPU / ASIC 與先進封裝的高針數 VPC / MEMS 解決方案，同時布局 CPO 雙面 Prober 測試設備。",
    trends: "AI 晶片帶動高階探針卡供需吃緊，1Q26 毛利率升至 59.45%、EPS 達 12.53 元。公司規劃於 2026 年底擴充 MEMS / VPC 產能，並推進 CPU 探針卡與 CPO 測試設備驗證。",
    financial: {
      revenue: "39.33 億元",
      gm: "59.45%",
      opm: "32.37%",
      eps: "12.53 元"
    }
  },
  winway: {
    name: "穎崴 (6515)",
    badge: "測試座 / Burn-in Socket",
    badgeBg: companyColors.eq,
    badgeColor: "#ffffff",
    desc: "全球前三大測試座供應商，高階 AI / HPC 測試插座與 Burn-in Socket 重要供應商。",
    role: "位於半導體測試介面供應鏈核心，主力產品涵蓋 Test Socket、Burn-in Socket、Probe Card、系統測試與溫控相關解決方案。需求端受台積電先進製程、AI GPU 與 HPC 晶片複雜度提升所驅動，下游服務 NVIDIA、AMD 等高階晶片客戶，並與京元電、日月光等封測體系協作。",
    tech: "核心產品為 Coaxial Socket、Hyper Socket、Burn-in Socket 與 VPC Probe Card，支援 3,000 至 25,000 Pin 高針數需求，主要應用於 AI GPU、CPU、HPC 與高階 ASIC 測試。",
    trends: "1Q26 營收 29.80 億元、EPS 19.54 元，AI 與 HPC 帶動高階測試座需求強勁。先進製程與高功耗晶片測試複雜度提升，推升高 ASP 測試座與 Burn-in 產品滲透率。",
    financial: {
      revenue: "29.80 億元",
      gm: "43.01%",
      opm: "26.06%",
      eps: "19.54 元"
    }
  },
  honhai: {
    name: "鴻海 (2317)",
    badge: "AI 伺服器 / EMS",
    badgeBg: companyColors.ai,
    badgeColor: "#ffffff",
    desc: "全球最大電子製造服務廠之一，正由消費電子代工龍頭轉型為 AI Factory 基礎設施整合平台。",
    role: "位於半導體與 AI 基建應用鏈下游核心，承接 NVIDIA、Google、AWS、Microsoft 等平台客戶之 AI 伺服器、機櫃、液冷、交換器與資料中心整合需求，並向電力與冷卻系統整體方案延伸。",
    tech: "主力技術涵蓋 GB200/GB300 與 Vera Rubin 機櫃整合、液冷模組與 Manifold、800G / CPO 交換器、1.6T 光模組協作，以及由伺服器延伸至資料中心配電與散熱之系統整合能力。",
    trends: "受惠 AI 機櫃與 AI ASIC 伺服器滲透率提升，05M26 營收年增 39.57%。市場聚焦 Vera Rubin 單櫃 profit-dollar、TPU / AI ASIC 第二成長曲線，以及資料中心基建整合對估值重評的貢獻。",
    financial: {
      revenue: "21,195.33 億元 (1Q26)",
      gm: "6.18%",
      opm: "3.57%",
      eps: "3.56 元"
    }
  },
  quanta: {
    name: "廣達 (2382)",
    badge: "AI 伺服器 / ODM",
    badgeBg: companyColors.ai,
    badgeColor: "#ffffff",
    desc: "全球筆電代工龍頭，近年快速轉型為 AI 伺服器與資料中心機櫃整合核心廠商。",
    role: "位於 AI 基礎設施應用鏈下游核心，承接 NVIDIA、Google 等平台客戶之 AI 伺服器、機櫃與資料中心整合需求，並透過旗下雲達擴大雲端與企業伺服器市佔。",
    tech: "主力技術涵蓋 GB200 / GB300 NVL72 機櫃整合、AI 伺服器系統設計、高密度機櫃組裝、液冷散熱與雲端資料中心整機方案。",
    trends: "受惠 AI 伺服器滲透率提升，05M26 營收達 3,114.81 億元、年增 94.38%。市場聚焦 GB200/GB300 機櫃出貨節奏、非 NB 營收占比持續走升，以及 AI 基建帶動中長期獲利重估。",
    financial: {
      revenue: "8,092.21 億元 (1Q26)",
      gm: "4.78%",
      opm: "2.85%",
      eps: "5.50 元"
    }
  },
  wiwynn: {
    name: "緯穎 (6669)",
    badge: "AI 伺服器 / ODM",
    badgeBg: companyColors.ai,
    badgeColor: "#ffffff",
    desc: "全球高階 AI 伺服器與 hyperscale 雲端基礎建設 ODM 領導廠商，亦是 AMD Helios 雙寬機櫃的首要供應商之一，為北美大型 CSP 與自研 ASIC 平台的重要整機夥伴。",
    role: "位於 AI 基礎設施應用鏈下游核心，承接 Meta、Microsoft、AWS 等大型 CSP 的一般型伺服器、AI 伺服器、整機櫃與自研 ASIC 平台需求，並切入 AMD Helios 胖胖櫃平台；同時與創意、Ayar Labs、Marvell、台達電、光寶科與奇鋐等供應鏈協同推進高速互連、電力與散熱升級。",
    tech: "主力技術涵蓋高密度 AI 伺服器、液冷機櫃整合、OCP 架構平台、Vera Rubin / Vera CPU 機櫃、AMD Helios 雙寬機櫃，以及導入 TSMC COUPE 2.5D 封裝與光 I/O 的 CPO Scale Up 機櫃概念架構。",
    trends: "1Q26 營收 2,765.08 億元、毛利率 7.55%、營益率 6.31%、EPS 75.95 元。受惠美系 CSP AI 資本支出擴張、Blackwell / Rubin 平台放量、自研 ASIC 機櫃小量出貨，以及 AMD Helios 平台預計於 4Q26 顯著放量，市場聚焦 Consign 模式帶來的獲利率改善與新平台貢獻。",
    financial: {
      revenue: "2,765.08 億元",
      gm: "7.55%",
      opm: "6.31%",
      eps: "75.95 元"
    }
  },
  inventec: {
    name: "英業達 (2356)",
    badge: "AI 伺服器 / ODM",
    badgeBg: companyColors.ai,
    badgeColor: "#ffffff",
    desc: "台灣老牌資訊電子與伺服器代工廠，近年受惠 AI 伺服器與一般伺服器需求同步增長，重新成為市場焦點。",
    role: "位於 AI 基礎設施應用鏈下游，承接美系與企業客戶的一般伺服器、AI 伺服器與機櫃級系統整合需求，並透過美國 L10 / L11 組裝產能擴張，強化在北美 AI 供應鏈中的角色。",
    tech: "核心能力涵蓋 AI 與一般伺服器 ODM、機櫃級系統整合、L10 / L11 組裝、美國在地化產能布局，以及隨平台升級而提升的伺服器產品 ASP 與產品組合。",
    trends: "2026 年 5 月營收 828.08 億元、年增 35%，較高盛原估高出 30%。市場聚焦美國 AI 伺服器產能擴張、6-8 月機種切換後的出貨回升，以及一般伺服器與 PC ASP / mix 改善對獲利的挹注。",
    financial: {
      revenue: "828.08 億元 (2026/05)",
      gm: "5.5% (2026E)",
      opm: "2.0% (2026E)",
      eps: "3.17 元 (2026E)"
    }
  },
  meta: {
    name: "Meta Platforms",
    badge: "系統級客戶 / CSP",
    badgeBg: companyColors.ai,
    badgeColor: "#ffffff",
    desc: "全球社群平台與 AI 資料中心資本支出領先者，也是高階 AI 伺服器與自研 ASIC 平台的重要採購方。",
    role: "位於下游系統與雲端平台端，透過大型資料中心投資帶動 AI 伺服器、機櫃、液冷與高速互連升級，並與 ODM、網通與 ASIC 設計服務供應鏈共同推動 AI 叢集建置。",
    tech: "重點在 hyperscale AI 資料中心建置、自研 AI 加速平台導入、高密度機櫃與液冷部署，以及高速光互連架構升級。",
    trends: "持續提高 AI 資本支出與機櫃密度，成為 AI 伺服器、光通訊與液冷供應鏈的重要驅動來源。",
    financial: {
      revenue: "未單獨揭露於本圖",
      gm: "N/A",
      opm: "N/A",
      eps: "N/A"
    }
  },
  wistron: {
    name: "緯創 (3231)",
    badge: "AI 伺服器 / ODM",
    badgeBg: companyColors.ai,
    badgeColor: "#ffffff",
    desc: "AI 伺服器運算托盤 (L10) 核心代工廠，並透過緯穎延伸至機櫃整機組裝。",
    role: "位於 AI 基礎設施應用鏈下游核心，主要承接 NVIDIA Blackwell / Rubin 平台之運算托盤 (Computing Tray, L10) 製造，並透過持股子公司緯穎切入 CSP 系統級機櫃整合，是台灣 AI 伺服器 ODM 關鍵節點。",
    tech: "核心能力涵蓋 AI 伺服器 L10 運算托盤製造、高密度伺服器平台整合、機櫃級電力與散熱協作，以及與緯穎銜接的 L11 系統組裝能力。",
    trends: "受惠 GB200 / GB300 與次世代 Rubin 平台量產，AI 伺服器等效機櫃出貨續增。市場聚焦其在 GPU 伺服器 ODM 的市佔率、AI 業務比重提升，以及與鴻海、廣達之競爭態勢。",
    financial: {
      revenue: "2,901.83 億元 (2026/05)",
      gm: "N/A",
      opm: "N/A",
      eps: "14.63 元 (2026E)"
    }
  },
  ayar: {
    name: "Ayar Labs",
    badge: "矽光子 / 光 I/O",
    badgeBg: companyColors.ai,
    badgeColor: "#ffffff",
    desc: "矽光子光 I/O 與光互連新創，聚焦 AI 資料中心高速互連瓶頸。",
    role: "位於先進封裝與光通訊交會節點，提供光 I/O、光引擎與共同封裝光學相關技術，與 ASIC 設計服務商、網通晶片商及伺服器系統業者共同推進高頻寬低功耗互連架構。",
    tech: "主力技術涵蓋 TeraPHY 光 I/O 晶片、SuperNova 雷射源與 chip-to-chip / rack-scale 光互連方案，目標降低銅互連在高頻寬 AI 叢集中的功耗與延遲瓶頸。",
    trends: "隨 AI 叢集規模快速擴張，市場對 CPO 與光 I/O 技術關注升溫。Ayar Labs 持續擴大與 ASIC 設計、封裝與系統整合夥伴的驗證合作，布局下一代資料中心光互連生態。",
    financial: {
      revenue: "未公開",
      gm: "N/A",
      opm: "N/A",
      eps: "N/A"
    }
  },
  microsoft: {
    name: "Microsoft",
    badge: "系統級客戶 / CSP",
    badgeBg: companyColors.ai,
    badgeColor: "#ffffff",
    desc: "全球雲端與企業軟體龍頭，亦為大型 AI 基礎設施採購與自研晶片的重要平台業者。",
    role: "位於下游系統與雲端平台端，透過 Azure 資料中心擴大 AI 伺服器、網路交換與客製化晶片基礎建設投資，並與 ASIC 設計服務商、網通晶片商及 ODM 夥伴協同建置 AI 叢集。",
    tech: "主軸涵蓋 Azure AI 基礎設施、客製化加速晶片導入、高密度資料中心網路與液冷機櫃部署，並強化自研與外部供應鏈協作的混合算力架構。",
    trends: "生成式 AI 與企業雲端需求持續推升資本支出。市場聚焦其 AI 資料中心投資節奏、客製化 ASIC 滲透率，以及與 ODM / 網通 / 封裝供應鏈的拉貨連動。",
    financial: {
      revenue: "未單獨揭露於本圖",
      gm: "N/A",
      opm: "N/A",
      eps: "N/A"
    }
  },
  powertech: {
    name: "力成 (6239)",
    badge: "記憶體封測 / FOPLP",
    badgeBg: companyColors.upstream,
    badgeColor: "#ffffff",
    desc: "全球前五大封測廠，記憶體封測、TSV 與 FOPLP 佈局完整。",
    role: "位於半導體後段封裝測試鏈核心，尤其在 DRAM / NAND 記憶體封測具高市佔，並向 HBM、TSV、FOPLP 與高階邏輯測試延伸。其上游連結記憶體原廠、封裝材料與面板級封裝載具/設備，下游服務聯發科、記憶體平台與 AI / HPC 晶片封測需求。",
    tech: "核心技術涵蓋記憶體封裝測試、via-last TSV、Tera Probe / TeraPower 測試平台、CIS CSP 與 FOPLP。FOPLP 以 510x515mm 大尺寸面板級封裝為主軸，目標切入高階異質整合與類 CoWoS 替代方案。",
    trends: "1Q26 營收 213.14 億元、EPS 2.50 元。短期受惠 Micron / Kioxia 外溢訂單與邏輯測試回升；中長期聚焦 4Q26 至 2027 年 FOPLP、HBM / TSV 與高附加價值封裝平台放量，市場關注其是否由記憶體封測股升級為高階先進封裝平台股。",
    financial: {
      revenue: "213.14 億元",
      gm: "19.44%",
      opm: "12.95%",
      eps: "2.50 元"
    }
  },
  boully: {
    name: "波若威 (3163)",
    badge: "CPO / 高密度光纖配線",
    badgeBg: companyColors.ai,
    badgeColor: "#ffffff",
    desc: "台灣 CPO 與高密度光纖管理鏈的關鍵被動元件與配線總成供應商。",
    role: "位於矽光子、共同封裝光學(CPO)與 AI 資料中心機櫃高密度配線交會處。短中期先受惠於 Shuffle Box、光纖接線盒、MPO / MMC Jumper 等機櫃級光纖管理需求放量；長期則受惠 PM-FAU / FAU 在 ELS 與矽光 PIC 精密耦合的商業化。",
    tech: "核心產品涵蓋 PM-FAU / FAU、Shuffle Box、MPO / MMC Jumper 與高密度前面板映射總成；技術重點在保偏光纖耦合精度、低損耗控制、光纖路徑重排與高通道數狹小空間配線管理。",
    trends: "市場目前先看 3Q26 末光纖接線盒出貨、4Q26 放量，以及 2H26 Shuffle Box / MMC Jumper 量產進度；FAU 預估 2027 年開始小量商轉、2028-2029 年進入較明顯商業化。若 CPO 導入時程後移，受惠節奏可能遞延，但高密度配線基礎設施需求仍在。",
    financial: {
      revenue: "N/A",
      gm: "N/A",
      opm: "N/A",
      eps: "N/A"
    }
  },
  eoptolink: {
    name: "光聖 (6442)",
    badge: "高密度光纖 / CPO 子公司",
    badgeBg: companyColors.ai,
    badgeColor: "#ffffff",
    desc: "光通訊被動/主動元件與 RF 連接器大廠，AI 資料中心高密度光纖解決方案領導者。",
    role: "位於 AI 資料中心高密度光纖管理與 CPO 生態鏈交會處。短期受惠 Patch Panel、Cassette 與 Torpedo 高芯數光纜需求成長；中長期透過子公司「合聖」切入 CPO 所需 FAU 與 ELS 模組，連結台積電 COUPE、生態系封裝與高速光互連平台。",
    tech: "核心技術涵蓋光纖連接器、耦合器、衰減器、LD/LED 主動元件，以及 AI 機房用高密度光纖跳線盤、Cassette 與最高 6,912 芯 Torpedo 光纜；合聖同步開發 CPO 用 FAU 與 ELS 模組，並已投入 400G/800G 光收發器量產與 1.6T POC 專案。",
    trends: "2025 年光通訊營收占比升至 80%，全年營收 105.3 億元、毛利率 57.74%、EPS 23.46 元。訂單能見度已達 2026 年第三季，市場關注 2026 年營運續強、合聖 2026H1 申請公開發行、2027 興櫃，以及 CPO / ELS 商業化進度。",
    financial: {
      revenue: "105.3 億元",
      gm: "57.74%",
      opm: "N/A",
      eps: "23.46 元"
    }
  },
  bizlink: {
    name: "貿聯-KY (3665)",
    badge: "AEC / 高功率配電 / CPO",
    badgeBg: companyColors.ai,
    badgeColor: "#ffffff",
    desc: "全球高階線束、連接器與資料中心互連解決方案領導廠商，AI 基礎設施受惠核心供應商。",
    role: "位於 AI 資料中心高功率配電、高速銅纜互連與 CPO 光互連交會處。短中期受惠 AEC、Power Whip、Busbar 與 800V HVDC 配電升級；中長期透過收購新富生光電切入 MPO、Shuffle Box、FAU 與 CPO 光學互連組件，朝系統級互連平台升級。",
    tech: "核心產品涵蓋 800G/1.6T AEC、高電流 Power Whip、Rack Busbar、OCP 規格 AC 連接器、防水大電流連接器，以及支援 1.6T+ 的 CPO 組件，包括 SN-MT/MMC、FA-MPO、Shuffle Box、WDM 模組與 FAU 光纖陣列。Vera Rubin 世代大電流 Power Whip 自 60A 升至 100A，Rack Busbar 自 1400A 升至 5000A。",
    trends: "1Q26 營收 208.64 億元、毛利率 28.77%、營益率 14.90%、EPS 11.66 元，04M26 單月營收 73.83 億元、年增 18.54%。市場聚焦 2Q26 起 AEC 再加速、4Q26 800V / 660kW HVDC 出貨、2027 年 800V 系統放量，以及 2027-2028 年 Shuffle Box / CPO 光互連成長曲線。",
    financial: {
      revenue: "208.64 億元",
      gm: "28.77%",
      opm: "14.90%",
      eps: "11.66 元"
    }
  },
  apac: {
    name: "上詮 (3363)",
    badge: "FAU / CPO 光學耦合",
    badgeBg: companyColors.ai,
    badgeColor: "#ffffff",
    desc: "台灣高階光纖陣列與光學耦合龍頭，台積電 COUPE 平台首批 FAU 關鍵合作夥伴。",
    role: "位於矽光子、共同封裝光學(CPO)與 AI 資料中心高速互連交會處，是光學引擎(OE)對接光纖端的關鍵 FAU 與 ReLFACon 供應商。短期處於 CPO 量產前準備期，受傳統光通訊去庫存與新產線折舊影響；中長期隨台積電 COUPE、生態系封裝與 1.6T / 3.2T 光互連平台放量，具高營運彈性。",
    tech: "核心技術涵蓋高通道數 FAU、次微米主動對準、V 槽精密加工、8° APC 端面研磨，以及可耐 260°C 回焊製程的 ReLFACon 連接器。量產 KPI 聚焦 V 槽公差 ±0.3 µm、自動化放置 >= 100 根/小時、單通道對準時間 < 5 秒與 Telcordia GR-468 高溫老化可靠度。",
    trends: "公司已大幅拉高 2026 年資本支出至 15.8 億元，主力投入高精度 FAU 自動化耦合設備與 pilot run。1.6T / 3.2T FAU 預計 3Q26 出貨、3Q26 底開始爬坡，市場聚焦 2026Q3 pilot run、2026Q4 初步放量，以及 2027 年 CPO 營收占比突破 30% 的成長曲線。短期 1Q26 財報受折舊與空窗期壓抑。",
    financial: {
      revenue: "3.82 億元",
      gm: "1.88%",
      opm: "-40.86%",
      eps: "-0.98 元"
    }
  },
  landmark: {
    name: "聯亞 (3081)",
    badge: "InP / ELS 發光底座",
    badgeBg: companyColors.ai,
    badgeColor: "#ffffff",
    desc: "全球高階雷射二極體磊晶片龍頭，CPO 外部光源與矽光子發光材料的最上游關鍵供應商。",
    role: "位於 AI 資料中心高速光互連、矽光子與共同封裝光學(CPO)供應鏈最上游，是 InP / GaAs 雷射磊晶與外置雷射光源(ELS)的材料底座。其價值不在終端模組組裝，而在於當 51.2T / 102.4T 交換機、1.6T / 3.2T 光鏈與 CPO 平台放量時，提供高功率多通道 DFB 雷射磊晶能力。",
    tech: "核心技術聚焦高功率 InP / GaAs 磊晶、100G / 200G 每波長 ELS 所需磊晶均勻性與熱穩定度，以及 6 吋 InP 晶圓降本能力。若 6 吋 InP 穩定量產，成本可望下降超過 60%，成為聯亞長期競爭優勢與 CPO 放量的重要供給條件。",
    trends: "05M26 單月營收 4.05 億元、年增 118.84%，1Q26 毛利率 54.76%、營益率 41.27%、EPS 3.44 元，代表矽光子 / ELS 相關出貨已開始實際貢獻營收。市場聚焦 2026H2 至 2027 年 CPO / ELS 製造底座放量、InP 基板供應瓶頸緩和，以及 2026F EPS 20.34 元的高成長落地。",
    financial: {
      revenue: "9.04 億元",
      gm: "54.76%",
      opm: "41.27%",
      eps: "3.44 元"
    }
  },
  delta: {
    name: "台達電 (2308)",
    badge: "電力 / 散熱 / HVDC",
    badgeBg: companyColors.ai,
    badgeColor: "#ffffff",
    desc: "全球電源管理、散熱與資料中心電力整合平台龍頭。",
    role: "位於 AI 資料中心基礎設施鏈下游核心，從高瓦數 PSU 延伸至 Power Shelf、Power Rack、BBU、液冷 CDU 與預製化資料中心，連接 CSP / ODM 機櫃需求與機房白區電力架構升級，是『從電網到晶片』電力平台的關鍵受惠者。",
    tech: "核心技術涵蓋高效率 PSU、54V/±400V/800VDC 電力架構、HVDC Power Rack、行列級 CDU、液冷 Sidecar、BBU 與 SST。具備高功率密度、高轉換效率與整櫃級電力整合能力。",
    trends: "1Q26 營收 1,593.53 億元、毛利率 37.00%、營益率 17.83%、EPS 7.91 元。市場聚焦 AI 機櫃功耗升級帶來的 PSU 內容值上行、4Q26 800VDC power rack 量產、以及 HVDC / 液冷 / 預製化資料中心對 2027 年估值重評。",
    financial: {
      revenue: "1,593.53 億元",
      gm: "37.00%",
      opm: "17.83%",
      eps: "7.91 元"
    }
  },
  liteon: {
    name: "光寶科 (2301)",
    badge: "PSU / BBU / Power Rack",
    badgeBg: companyColors.ai,
    badgeColor: "#ffffff",
    desc: "全球主要電子零組件與 AI 資料中心電力解決方案供應商。",
    role: "位於 AI 資料中心基礎設施鏈下游核心，正由傳統 PSU 供應商升級為 Power Rack、BBU、液冷與板端 DC/DC 平台廠。主要承接美系 CSP、ASIC 與 AI 伺服器 ODM 的機櫃級電力需求，是高功率密度機櫃配電升級的重要受惠者。",
    tech: "核心技術涵蓋 8kW 以上 AI Server PSU、50V / 500kW Power Rack、800V / 660kW DC Power Rack、900kW / ±400VDC 與 1.5MW / 800VDC 拓撲方案，並延伸到 BBU、Liquid Cooling 與板端 DC/DC。",
    trends: "1Q26 營收 434.07 億元、毛利率 21.70%、營益率 9.40%、EPS 1.66 元。市場聚焦 2Q26 起 50V / 500kW Power Rack 放量、2H26 送樣 800V / 660kW DC Power Rack 給美系 CSP 驗證，以及 2026 / 2027 年 AI 營收占比升至 37% / 60%。",
    financial: {
      revenue: "434.07 億元",
      gm: "21.70%",
      opm: "9.40%",
      eps: "1.66 元"
    }
  },
  acbel: {
    name: "康舒 (6282)",
    badge: "HVDC / 伺服器電源 / EV 電源",
    badgeBg: companyColors.ai,
    badgeColor: "#ffffff",
    desc: "由傳統電源供應器廠轉向高壓直流資料中心與電動車電源平台的轉型受惠者。",
    role: "位於 AI 資料中心基礎設施鏈下游，主力由既有電源模組與電力電子能力，延伸至 HVDC 資料中心供電、伺服器電源與電動車電源解決方案。相較台達電與光寶科，康舒目前更偏向次主線受惠者，但已正式加入伺服器電源競爭並擴大非 HPE 客戶基礎。",
    tech: "核心能力涵蓋電源供應器、電源模組、高效率功率轉換、HVDC 資料中心供電與車用電源平台。技術重點在高效率轉換、熱管理、可靠度與功率密度平衡，能連結 AI 機櫃級配電升級與電動車高功率電源需求。",
    trends: "國泰將康舒納入 AI 基建與電力升級觀察名單，2026 年營收預估成長 15-20%、毛利率維持約 25%。凱基供應鏈調查亦指出，公司已正式加入伺服器電源競爭，除既有美系 HPE 客群外，正擴大更多資料中心與伺服器電源客戶。",
    financial: {
      revenue: "2026E 年增 15-20%",
      gm: "約 25%",
      opm: "N/A",
      eps: "N/A"
    }
  },
  auras: {
    name: "奇鋐 (3017)",
    badge: "散熱 / 液冷 / Thermal System",
    badgeBg: companyColors.ai,
    badgeColor: "#ffffff",
    desc: "AI 伺服器與整機櫃液冷散熱系統整合龍頭。",
    role: "位於 AI 基礎設施鏈下游核心，從氣冷模組、VC、冷板延伸至 CDU、分歧管、機櫃與整機櫃液冷平台，是少數具備 system-level liquid cooling 垂直整合能力的台廠。主要承接 NVIDIA GPU、AWS Trainium、Google TPU 與其他 CSP / ASIC 平台之整櫃散熱需求。",
    tech: "核心技術涵蓋熱管、3D VC、Cold Plate、Pump、CDU、CDM、浸沒式液冷模組與整機櫃熱管理整合。強項在高功率密度 GPU / ASIC 平台的 rack-level liquid cooling、流體分配、可靠度與維運設計。",
    trends: "1Q26 營收 490.38 億元、毛利率 29.77%、營益率 24.51%、EPS 20.17 元。市場聚焦 Vera Rubin、AWS Trainium3、Google TPU v8 與 Meta ASIC 等平台放量，帶動 2026-2027 年整機櫃液冷內容值、獲利率與估值中樞持續上修。",
    financial: {
      revenue: "490.38 億元",
      gm: "29.77%",
      opm: "24.51%",
      eps: "20.17 元"
    }
  },
  chenbro: {
    name: "勤誠 (8210)",
    badge: "機殼 / 機櫃 / Mechanical Integration",
    badgeBg: companyColors.ai,
    badgeColor: "#ffffff",
    desc: "AI 伺服器機殼、機櫃與 rack-level 機構整合核心供應商。",
    role: "位於 AI 基礎設施鏈下游核心，從 AI server chassis 延伸至 noise-cancellation rack、liquid cooling CDU rack、IT rack、CPU rack、networking rack 與 power rack 等整櫃級機構件，是少數能同時切入伺服器機殼與資料中心機櫃 mechanical integration 的台廠。主要受惠 AWS、Meta 與其他美系 CSP / Tier-2 CSP 的 ASIC、HGX、MGX 與資料中心擴建需求。",
    tech: "核心技術涵蓋 AI 伺服器機殼設計、雙寬機櫃、power shelf、switch shelf、降噪機櫃、液冷 CDU rack、IT rack 與客製化 rack-level mechanical integration。強項在高功率密度 AI 平台的機構件量產、整櫃結構設計、多品類機櫃平台延伸，以及從 chassis 向 switch / storage / power 相關機構件擴張。",
    trends: "國泰於 2026/06/16 維持買進並上修目標價至 1,790 元，主因 1Q26 淡季即受惠 HGX、MGX、ASIC 與 NPI 專案帶動，2Q26 起新 ASIC 機種出貨轉順、AWS 降噪櫃需求穩定、CDU Rack 樣機開始小量出貨，並看好 2027 年 Helios 機櫃與 rack-level 產品放量；高盛則於 2026/07/06 降評至 Neutral 但同步上修財測與目標價，確認公司正由 AI chassis 供應商升級為整櫃機構平台商。",
    financial: {
      revenue: "351.53 億元 (2026E, 國泰)",
      gm: "30.8% (2026E, 國泰)",
      opm: "23.0% (2026E, 國泰)",
      eps: "48.85 元 (2026E, 國泰)"
    }
  }
};

window.companyData = companyData;
