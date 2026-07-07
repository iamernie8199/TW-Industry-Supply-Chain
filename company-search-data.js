const companySearchData = {
  "tsmc": {
    "name": "台積電 (2330)",
    "badge": "晶圓代工",
    "badgeBg": "#0ea5e9",
    "badgeColor": "#ffffff",
    "desc": "全球最大且最先進的半導體晶圓代工廠。"
  },
  "realtek": {
    "name": "瑞昱 (2379)",
    "badge": "IC 設計",
    "badgeBg": "#38bdf8",
    "badgeColor": "#0f172a",
    "desc": "台灣前三大 IC 設計廠，全球高速連網晶片領導廠商。"
  },
  "fanxuan": {
    "name": "帆宣 (6196)",
    "badge": "設備與廠務",
    "badgeBg": "#a855f7",
    "badgeColor": "#ffffff",
    "desc": "台積電廠務工程與極紫外光(EUV)模組代工廠。"
  },
  "asml": {
    "name": "ASML (艾司摩爾)",
    "badge": "核心設備",
    "badgeBg": "#a855f7",
    "badgeColor": "#ffffff",
    "desc": "全球獨家極紫外光 (EUV) 曝光機供應商。"
  },
  "amat": {
    "name": "Applied Materials (應材)",
    "badge": "前段設備",
    "badgeBg": "#a855f7",
    "badgeColor": "#ffffff",
    "desc": "全球最大的半導體設備與材料工程龍頭。"
  },
  "cmc": {
    "name": "中砂 (1560)",
    "badge": "耗材與材料",
    "badgeBg": "#14b8a6",
    "badgeColor": "#0f172a",
    "desc": "全球 CMP 鑽石碟與再生晶圓主要供應商。"
  },
  "shinetsu": {
    "name": "信越化學 (Shin-Etsu)",
    "badge": "晶圓材料",
    "badgeBg": "#14b8a6",
    "badgeColor": "#0f172a",
    "desc": "全球第一大矽晶圓與高階光阻劑供應商。"
  },
  "globalwafers": {
    "name": "環球晶 (6488)",
    "badge": "矽晶圓材料",
    "badgeBg": "#14b8a6",
    "badgeColor": "#0f172a",
    "desc": "全球第三大半導體矽晶圓供應商。"
  },
  "nvidia": {
    "name": "NVIDIA (輝達)",
    "badge": "AI 晶片龍頭",
    "badgeBg": "#22c55e",
    "badgeColor": "#ffffff",
    "desc": "全球最大 AI GPU 與計算平台巨頭。"
  },
  "amd": {
    "name": "AMD (超微)",
    "badge": "HPC / CPU",
    "badgeBg": "#22c55e",
    "badgeColor": "#ffffff",
    "desc": "全球高效能處理器與 AI 加速晶片大廠。"
  },
  "broadcom": {
    "name": "Broadcom (博通)",
    "badge": "網通 & ASIC",
    "badgeBg": "#22c55e",
    "badgeColor": "#ffffff",
    "desc": "全球最大客製化 AI ASIC 與高速乙太網晶片供應商。"
  },
  "google": {
    "name": "Google (Alphabet)",
    "badge": "系統級客戶",
    "badgeBg": "#22c55e",
    "badgeColor": "#ffffff",
    "desc": "雲端服務與自主 AI 晶片(TPU)開發商。"
  },
  "aws": {
    "name": "Amazon AWS",
    "badge": "系統級客戶",
    "badgeBg": "#22c55e",
    "badgeColor": "#ffffff",
    "desc": "全球雲端服務龍頭，自研 AI 晶片先驅。"
  },
  "mtk": {
    "name": "聯發科 (2454)",
    "badge": "IC 設計",
    "badgeBg": "#22c55e",
    "badgeColor": "#ffffff",
    "desc": "全球最大智慧手機 SoC 與消費性晶片設計商。"
  },
  "tesla": {
    "name": "Tesla (特斯拉)",
    "badge": "系統級客戶",
    "badgeBg": "#22c55e",
    "badgeColor": "#ffffff",
    "desc": "全球電動車龍頭，自研自動駕駛 FSD 晶片。"
  },
  "apple": {
    "name": "Apple (蘋果)",
    "badge": "消費性終端",
    "badgeBg": "#38bdf8",
    "badgeColor": "#0f172a",
    "desc": "全球市值最高的消費電子巨擘。"
  },
  "qualcomm": {
    "name": "Qualcomm (高通)",
    "badge": "行動晶片",
    "badgeBg": "#38bdf8",
    "badgeColor": "#0f172a",
    "desc": "全球智慧型手機 Snapdragon 晶片龍頭。"
  },
  "intel": {
    "name": "英特爾(設計) (Intel)",
    "badge": "CPU / 委外",
    "badgeBg": "#38bdf8",
    "badgeColor": "#0f172a",
    "desc": "全球 CPU 巨擘與 IDM 大廠。"
  },
  "ase": {
    "name": "日月光投控 (3711)",
    "badge": "全球 OSAT / LEAP",
    "badgeBg": "#a855f7",
    "badgeColor": "#ffffff",
    "desc": "全球最大 OSAT，AI 後段外包、LEAP、FOCoS 與 CPO optical insertion testing 的核心受惠者。"
  },
  "kyec": {
    "name": "京元電 (2449)",
    "badge": "AI 測試 / Burn-in",
    "badgeBg": "#a855f7",
    "badgeColor": "#ffffff",
    "desc": "台灣與全球 IC 測試供應鏈核心廠，受惠 AI GPU、TPU、CPU 與高功耗 ASIC 測試時長拉長。"
  },
  "visera": {
    "name": "采鈺 (6789)",
    "badge": "轉投資 / 晶圓級光學",
    "badgeBg": "#f97316",
    "badgeColor": "#0f172a",
    "desc": "全球影像感測器與晶圓級光學元件大廠。"
  },
  "vis": {
    "name": "世界先進 (5347)",
    "badge": "成熟製程代工",
    "badgeBg": "#f97316",
    "badgeColor": "#0f172a",
    "desc": "特殊積體電路與成熟特殊製程晶圓代工領導廠商。"
  },
  "china_fabs": {
    "name": "海外子公司",
    "badge": "全資子公司",
    "badgeBg": "#f97316",
    "badgeColor": "#0f172a",
    "desc": "台積電位於中國南京、上海及美國 WaferTech 之成熟產能。"
  },
  "samsung": {
    "name": "三星電子",
    "badge": "競爭對手",
    "badgeBg": "#ef4444",
    "badgeColor": "#ffffff",
    "desc": "全球科技巨擘，記憶體龍頭與晶圓代工同業。"
  },
  "intel_foundry": {
    "name": "Intel Foundry (IFS)",
    "badge": "競爭對手",
    "badgeBg": "#ef4444",
    "badgeColor": "#ffffff",
    "desc": "英特爾旗下獨立運作之半導體代工部門。"
  },
  "umc": {
    "name": "聯電 (2303)",
    "badge": "成熟競爭者",
    "badgeBg": "#ef4444",
    "badgeColor": "#ffffff",
    "desc": "台灣老牌晶圓代工大廠，專注成熟特殊製程。"
  },
  "smic": {
    "name": "中芯國際 (SMIC)",
    "badge": "成熟競爭者",
    "badgeBg": "#ef4444",
    "badgeColor": "#ffffff",
    "desc": "中國大陸規模最大的晶圓代工廠。"
  },
  "elementsix": {
    "name": "元素六 (Element Six)",
    "badge": "原料商",
    "badgeBg": "#14b8a6",
    "badgeColor": "#0f172a",
    "desc": "全球工業人造鑽石與超硬材料技術龍頭。"
  },
  "threem": {
    "name": "3M 公司 (3M Company)",
    "badge": "材料競爭者",
    "badgeBg": "#ef4444",
    "badgeColor": "#ffffff",
    "desc": "全球多元化科技材料巨擘，半導體 CMP 耗材老牌供應商。"
  },
  "phoenix": {
    "name": "昇陽半導體 (8028)",
    "badge": "再生晶圓 / 薄化",
    "badgeBg": "#14b8a6",
    "badgeColor": "#0f172a",
    "desc": "全球再生晶圓龍頭，亦切入晶圓薄化與先進封裝特規材料。"
  },
  "machinery": {
    "name": "機械與精密加工客戶",
    "badge": "傳統與精密工業",
    "badgeBg": "#38bdf8",
    "badgeColor": "#0f172a",
    "desc": "中砂 ABU 砂輪產品線之廣泛下游客戶群。"
  },
  "nxp": {
    "name": "恩智浦 (NXP)",
    "badge": "車用與工控晶片",
    "badgeBg": "#38bdf8",
    "badgeColor": "#0f172a",
    "desc": "全球車用 MCU、類比與電源管理晶片大廠。"
  },
  "hanlei": {
    "name": "漢磊 (3707)",
    "badge": "SiC 功率半導體",
    "badgeBg": "#a855f7",
    "badgeColor": "#ffffff",
    "desc": "台灣碳化矽與功率半導體製造重要廠商。"
  },
  "coherent": {
    "name": "Coherent",
    "badge": "光源 / 雷射元件",
    "badgeBg": "#a855f7",
    "badgeColor": "#ffffff",
    "desc": "全球光通訊、雷射與外部光源元件重要供應商。"
  },
  "lumentum": {
    "name": "Lumentum",
    "badge": "雷射 / 光源元件",
    "badgeBg": "#a855f7",
    "badgeColor": "#ffffff",
    "desc": "全球高速光通訊雷射與光收發關鍵元件大廠。"
  },
  "corning": {
    "name": "Corning",
    "badge": "光纖 / 介質材料",
    "badgeBg": "#a855f7",
    "badgeColor": "#ffffff",
    "desc": "全球光纖、玻璃與高性能通訊介質材料龍頭。"
  },
  "wafer_fabs": {
    "name": "晶圓代工 / IDM 客戶",
    "badge": "核心客戶群",
    "badgeBg": "#38bdf8",
    "badgeColor": "#0f172a",
    "desc": "昇陽半再生晶圓、測試晶圓與薄化服務的主要採用端。"
  },
  "sic_carrier": {
    "name": "SiC Carrier / Si Dummy 封裝應用",
    "badge": "先進封裝材料",
    "badgeBg": "#22c55e",
    "badgeColor": "#ffffff",
    "desc": "昇陽半切入先進封裝與高熱流密度 AI 晶片製程的新成長場景。"
  },
  "arm": {
    "name": "安謀 (ARM Holdings)",
    "badge": "IP 授權",
    "badgeBg": "#a855f7",
    "badgeColor": "#ffffff",
    "desc": "全球第一大半導體架構與智慧財產權(IP)巨擘。"
  },
  "synopsys": {
    "name": "新思科技 (Synopsys)",
    "badge": "EDA 與 IP",
    "badgeBg": "#a855f7",
    "badgeColor": "#ffffff",
    "desc": "全球最大的電子設計自動化(EDA)與半導體IP供應商。"
  },
  "xiaomi": {
    "name": "小米集團 (1810.HK)",
    "badge": "終端品牌",
    "badgeBg": "#38bdf8",
    "badgeColor": "#0f172a",
    "desc": "全球前三大智慧型手機品牌商與智慧硬體生態鏈龍頭。"
  },
  "oppo_vivo": {
    "name": "OPPO 與 vivo",
    "badge": "終端品牌",
    "badgeBg": "#38bdf8",
    "badgeColor": "#0f172a",
    "desc": "全球領先的智慧終端製造商與行動品牌。"
  },
  "novatek": {
    "name": "聯詠科技 (3034)",
    "badge": "IC 設計",
    "badgeBg": "#38bdf8",
    "badgeColor": "#0f172a",
    "desc": "全球長期前三大的顯示器驅動 IC (LDDI/SDDI) 設計大廠。"
  },
  "unimicron": {
    "name": "欣興電子 (3037)",
    "badge": "ABF 載板 / 高階 PCB",
    "badgeBg": "#a855f7",
    "badgeColor": "#ffffff",
    "desc": "全球 ABF 載板與高階多層 PCB 龍頭之一，為台積電 CoWoS 與 Intel EMIB 生態的核心載板平台。"
  },
  "faraday": {
    "name": "智原科技 (3035)",
    "badge": "ASIC & 設計服務",
    "badgeBg": "#f97316",
    "badgeColor": "#0f172a",
    "desc": "聯電轉投資的 ASIC 與 IP 設計服務公司。"
  },
  "nanya_pcb": {
    "name": "南電 (8046)",
    "badge": "ABF 載板",
    "badgeBg": "#a855f7",
    "badgeColor": "#ffffff",
    "desc": "台塑集團旗下 ABF 與 BT 載板龍頭，AI ASIC 與伺服器 CPU 載板重要供應商。"
  },
  "globalfoundries": {
    "name": "GlobalFoundries (格羅方德)",
    "badge": "成熟競爭者",
    "badgeBg": "#ef4444",
    "badgeColor": "#ffffff",
    "desc": "全球前四大專業晶圓代工廠，專注於特殊與成熟工藝技術。"
  },
  "guc": {
    "name": "創意 (3443)",
    "badge": "ASIC / SoC / NRE 服務",
    "badgeBg": "#f97316",
    "badgeColor": "#0f172a",
    "desc": "台積電轉投資的先進 ASIC / SoC 設計服務龍頭，深度卡位 CSP 自研 AI 加速器與先進封裝生態。"
  },
  "alchip": {
    "name": "世芯-KY (3661)",
    "badge": "ASIC 設計",
    "badgeBg": "#f97316",
    "badgeColor": "#0f172a",
    "desc": "全球領先的高階 ASIC 與 SoC 設計服務大廠，大面積 AI/HPC 晶片實體設計領先者。"
  },
  "zhen_ding": {
    "name": "臻鼎-KY (4958)",
    "badge": "PCB / 載板",
    "badgeBg": "#a855f7",
    "badgeColor": "#ffffff",
    "desc": "全球 PCB 營收龍頭，正由高階軟板與 HDI 延伸至 ABF 載板與高速光模組板。"
  },
  "kinsus": {
    "name": "景碩 (3189)",
    "badge": "ABF / BT 載板",
    "badgeBg": "#a855f7",
    "badgeColor": "#ffffff",
    "desc": "台灣主要高階 IC 載板製造商之一，AI 伺服器 CPU / GPU 與高階 ASIC 載板受惠者。"
  },
  "amkor": {
    "name": "Amkor (AMKR.US)",
    "badge": "封裝與測試",
    "badgeBg": "#a855f7",
    "badgeColor": "#ffffff",
    "desc": "全球第二大半導體封裝與測試 (OSAT) 巨頭。"
  },
  "chipbond": {
    "name": "頎邦 (6147)",
    "badge": "金凸塊封測",
    "badgeBg": "#a855f7",
    "badgeColor": "#ffffff",
    "desc": "全球顯示器驅動 IC (DDIC) 金凸塊封測龍頭。"
  },
  "changguang": {
    "name": "長廣 (7795)",
    "badge": "載板設備",
    "badgeBg": "#a855f7",
    "badgeColor": "#ffffff",
    "desc": "全球 ABF 載板真空壓膜機設備龍頭。"
  },
  "gudeng": {
    "name": "家登精密 (3680)",
    "badge": "半導體載具",
    "badgeBg": "#a855f7",
    "badgeColor": "#ffffff",
    "desc": "全球極紫外光光罩傳送盒 (EUV Pod) 寡占龍頭。"
  },
  "entegris": {
    "name": "Entegris (ENTG.US)",
    "badge": "半導體材料與載具",
    "badgeBg": "#ef4444",
    "badgeColor": "#ffffff",
    "desc": "全球半導體材料與載具解決方案龍頭。"
  },
  "gptc": {
    "name": "弘塑科技 (3131)",
    "badge": "先進封裝設備",
    "badgeBg": "#a855f7",
    "badgeColor": "#ffffff",
    "desc": "台灣半導體後段封裝濕製程設備龍頭。"
  },
  "marvell": {
    "name": "Marvell (MRVL.US)",
    "badge": "資料中心網通 / ASIC",
    "badgeBg": "#22c55e",
    "badgeColor": "#ffffff",
    "desc": "全球資料中心交換晶片、DPU 與客製化雲端 ASIC 重要供應商。"
  },
  "cadence": {
    "name": "Cadence (益華電腦)",
    "badge": "EDA 與數位實現",
    "badgeBg": "#a855f7",
    "badgeColor": "#ffffff",
    "desc": "全球三大 EDA 龍頭之一，在數位實現、類比設計與硬體模擬領域具關鍵地位。"
  },
  "mpi": {
    "name": "旺矽 (6223)",
    "badge": "探針卡 / 測試介面",
    "badgeBg": "#a855f7",
    "badgeColor": "#ffffff",
    "desc": "全球懸臂式探針卡廠龍頭，高階 VPC / MEMS 探針卡快速放量。"
  },
  "winway": {
    "name": "穎崴 (6515)",
    "badge": "測試座 / Burn-in Socket",
    "badgeBg": "#a855f7",
    "badgeColor": "#ffffff",
    "desc": "全球前三大測試座供應商，高階 AI / HPC 測試插座與 Burn-in Socket 重要供應商。"
  },
  "honhai": {
    "name": "鴻海 (2317)",
    "badge": "AI 伺服器 / EMS",
    "badgeBg": "#22c55e",
    "badgeColor": "#ffffff",
    "desc": "全球最大電子製造服務廠之一，正由消費電子代工龍頭轉型為 AI Factory 基礎設施整合平台。"
  },
  "quanta": {
    "name": "廣達 (2382)",
    "badge": "AI 伺服器 / ODM",
    "badgeBg": "#22c55e",
    "badgeColor": "#ffffff",
    "desc": "全球筆電代工龍頭，近年快速轉型為 AI 伺服器與資料中心機櫃整合核心廠商。"
  },
  "wiwynn": {
    "name": "緯穎 (6669)",
    "badge": "AI 伺服器 / ODM",
    "badgeBg": "#22c55e",
    "badgeColor": "#ffffff",
    "desc": "全球高階 AI 伺服器與 hyperscale 雲端基礎建設 ODM 領導廠商，亦是 AMD Helios 雙寬機櫃的首要供應商之一，為北美大型 CSP 與自研 ASIC 平台的重要整機夥伴。"
  },
  "inventec": {
    "name": "英業達 (2356)",
    "badge": "AI 伺服器 / ODM",
    "badgeBg": "#22c55e",
    "badgeColor": "#ffffff",
    "desc": "台灣老牌資訊電子與伺服器代工廠，近年受惠 AI 伺服器與一般伺服器需求同步增長，重新成為市場焦點。"
  },
  "meta": {
    "name": "Meta Platforms",
    "badge": "系統級客戶 / CSP",
    "badgeBg": "#22c55e",
    "badgeColor": "#ffffff",
    "desc": "全球社群平台與 AI 資料中心資本支出領先者，也是高階 AI 伺服器與自研 ASIC 平台的重要採購方。"
  },
  "wistron": {
    "name": "緯創 (3231)",
    "badge": "AI 伺服器 / ODM",
    "badgeBg": "#22c55e",
    "badgeColor": "#ffffff",
    "desc": "AI 伺服器運算托盤 (L10) 核心代工廠，並透過緯穎延伸至機櫃整機組裝。"
  },
  "ayar": {
    "name": "Ayar Labs",
    "badge": "矽光子 / 光 I/O",
    "badgeBg": "#22c55e",
    "badgeColor": "#ffffff",
    "desc": "矽光子光 I/O 與光互連新創，聚焦 AI 資料中心高速互連瓶頸。"
  },
  "microsoft": {
    "name": "Microsoft",
    "badge": "系統級客戶 / CSP",
    "badgeBg": "#22c55e",
    "badgeColor": "#ffffff",
    "desc": "全球雲端與企業軟體龍頭，亦為大型 AI 基礎設施採購與自研晶片的重要平台業者。"
  },
  "powertech": {
    "name": "力成 (6239)",
    "badge": "記憶體封測 / FOPLP",
    "badgeBg": "#a855f7",
    "badgeColor": "#ffffff",
    "desc": "全球前五大封測廠，記憶體封測、TSV 與 FOPLP 佈局完整。"
  },
  "boully": {
    "name": "波若威 (3163)",
    "badge": "CPO / 高密度光纖配線",
    "badgeBg": "#22c55e",
    "badgeColor": "#ffffff",
    "desc": "台灣 CPO 與高密度光纖管理鏈的關鍵被動元件與配線總成供應商。"
  },
  "eoptolink": {
    "name": "光聖 (6442)",
    "badge": "高密度光纖 / CPO 子公司",
    "badgeBg": "#22c55e",
    "badgeColor": "#ffffff",
    "desc": "光通訊被動/主動元件與 RF 連接器大廠，AI 資料中心高密度光纖解決方案領導者。"
  },
  "bizlink": {
    "name": "貿聯-KY (3665)",
    "badge": "AEC / 高功率配電 / CPO",
    "badgeBg": "#22c55e",
    "badgeColor": "#ffffff",
    "desc": "全球高階線束、連接器與資料中心互連解決方案領導廠商，AI 基礎設施受惠核心供應商。"
  },
  "apac": {
    "name": "上詮 (3363)",
    "badge": "FAU / CPO 光學耦合",
    "badgeBg": "#22c55e",
    "badgeColor": "#ffffff",
    "desc": "台灣高階光纖陣列與光學耦合龍頭，台積電 COUPE 平台首批 FAU 關鍵合作夥伴。"
  },
  "landmark": {
    "name": "聯亞 (3081)",
    "badge": "InP / ELS 發光底座",
    "badgeBg": "#22c55e",
    "badgeColor": "#ffffff",
    "desc": "全球高階雷射二極體磊晶片龍頭，CPO 外部光源與矽光子發光材料的最上游關鍵供應商。"
  },
  "delta": {
    "name": "台達電 (2308)",
    "badge": "電力 / 散熱 / HVDC",
    "badgeBg": "#22c55e",
    "badgeColor": "#ffffff",
    "desc": "全球電源管理、散熱與資料中心電力整合平台龍頭。"
  },
  "liteon": {
    "name": "光寶科 (2301)",
    "badge": "PSU / BBU / Power Rack",
    "badgeBg": "#22c55e",
    "badgeColor": "#ffffff",
    "desc": "全球主要電子零組件與 AI 資料中心電力解決方案供應商。"
  },
  "acbel": {
    "name": "康舒 (6282)",
    "badge": "HVDC / 伺服器電源 / EV 電源",
    "badgeBg": "#22c55e",
    "badgeColor": "#ffffff",
    "desc": "由傳統電源供應器廠轉向高壓直流資料中心與電動車電源平台的轉型受惠者。"
  },
  "auras": {
    "name": "奇鋐 (3017)",
    "badge": "散熱 / 液冷 / Thermal System",
    "badgeBg": "#22c55e",
    "badgeColor": "#ffffff",
    "desc": "AI 伺服器與整機櫃液冷散熱系統整合龍頭。"
  },
  "chenbro": {
    "name": "勤誠 (8210)",
    "badge": "機殼 / 機櫃 / Mechanical Integration",
    "badgeBg": "#22c55e",
    "badgeColor": "#ffffff",
    "desc": "AI 伺服器機殼、機櫃與 rack-level 機構整合核心供應商。"
  }
};

window.companySearchData = companySearchData;
