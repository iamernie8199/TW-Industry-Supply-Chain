const nodesArray = [
      { id: 'tsmc', label: '台積電\n(2330)', group: 'core', size: 38, font: { size: 16, bold: true } },

      // 上游設備
      { id: 'fanxuan', label: '帆宣\n(6196)', group: 'eq', size: 24 },
      { id: 'asml', label: 'ASML', group: 'eq', size: 28, font: { bold: true } },
      { id: 'amat', label: '應用材料\n(AMAT)', group: 'eq', size: 24 },

      // 上游材料
      { id: 'cmc', label: '中砂\n(1560)', group: 'mat', size: 24 },
      { id: 'shinetsu', label: '信越化學', group: 'mat', size: 26 },
      { id: 'globalwafers', label: '環球晶\n(6488)', group: 'mat', size: 24 },

      // 下游 AI/HPC
      { id: 'nvidia', label: 'NVIDIA\n(輝達)', group: 'ai', size: 30, font: { bold: true } },
      { id: 'amd', label: 'AMD\n(超微)', group: 'ai', size: 26 },
      { id: 'broadcom', label: 'Broadcom\n(博通)', group: 'ai', size: 26 },
      { id: 'google', label: 'Google\n(TPU)', group: 'ai', size: 24 },
      { id: 'aws', label: 'Amazon\n(AWS)', group: 'ai', size: 24 },
      { id: 'mtk', label: '聯發科\n(2454)', group: 'ai', size: 26 },
      { id: 'tesla', label: 'Tesla\n(特斯拉)', group: 'ai', size: 24 },

      // 下游消費/手機
      { id: 'apple', label: 'Apple\n(蘋果)', group: 'con', size: 30, font: { bold: true } },
      { id: 'qualcomm', label: 'Qualcomm\n(高通)', group: 'con', size: 26 },
      { id: 'intel', label: '英特爾(設計)\n(Intel)', group: 'con', size: 24 },
      { id: 'realtek', label: '瑞昱\n(2379)', group: 'con', size: 26, font: { bold: true } },

      // 後段封測 / 轉投資
      { id: 'ase', label: '日月光\n(3711)', group: 'upstream', size: 26 },
      { id: 'kyec', label: '京元電\n(2449)', group: 'upstream', size: 24 },
      { id: 'visera', label: '采鈺\n(6789)', group: 'affiliate', size: 24 },

      // 轉投資/成熟代工
      { id: 'vis', label: '世界先進\n(5347)', group: 'affiliate', size: 24 },
      { id: 'china_fabs', label: '子公司廠區\n(南京/上海)', group: 'affiliate', size: 22 },

      // 競爭對手
      { id: 'samsung', label: '三星電子', group: 'comp', size: 26 },
      { id: 'intel_foundry', label: '英特爾代工\n(Intel Foundry)', group: 'comp', size: 24 },
      { id: 'umc', label: '聯電\n(2303)', group: 'comp', size: 24 },
      { id: 'smic', label: '中芯國際', group: 'comp', size: 22 },

      // 中砂上下游關係新增節點
      { id: 'elementsix', label: '元素六\n(Element Six)', group: 'mat', size: 22 },
      { id: 'threem', label: '3M 公司', group: 'comp', size: 24 },
      { id: 'phoenix', label: '昇陽半導體\n(8028)', group: 'mat', size: 28, font: { bold: true } },
      { id: 'machinery', label: '機械與\n精密加工', group: 'con', size: 22 },

      // 聯發科上下游關係新增節點
      { id: 'arm', label: '安謀\n(ARM)', group: 'eq', size: 24, font: { bold: true } },
      { id: 'synopsys', label: '新思科技\n(Synopsys)', group: 'eq', size: 24 },
      { id: 'xiaomi', label: '小米集團\n(Xiaomi)', group: 'con', size: 26 },
      { id: 'oppo_vivo', label: 'OPPO / vivo', group: 'con', size: 26 },

      // 聯電上下游關係新增節點
      { id: 'novatek', label: '聯詠\n(3034)', group: 'con', size: 26 },
      { id: 'unimicron', label: '欣興\n(3037)', group: 'upstream', size: 24 },
      { id: 'nanya_pcb', label: '南電\n(8046)', group: 'upstream', size: 24 },
      { id: 'zhen_ding', label: '臻鼎\n(4958)', group: 'upstream', size: 26, font: { bold: true } },
      { id: 'kinsus', label: '景碩\n(3189)', group: 'upstream', size: 24 },
      { id: 'faraday', label: '智原\n(3035)', group: 'con', size: 24 },
      { id: 'globalfoundries', label: '格羅方德\n(GlobalFoundries)', group: 'comp', size: 24 },
      { id: 'nxp', label: '恩智浦\n(NXP)', group: 'con', size: 24 },
      { id: 'hanlei', label: '漢磊\n(3707)', group: 'upstream', size: 22 },

      // 創意上下游關係新增節點
      { id: 'guc', label: '創意\n(3443)', group: 'affiliate', size: 28, font: { bold: true } },
      { id: 'wiwynn', label: '緯穎\n(6669)', group: 'con', size: 28, font: { bold: true } },
      { id: 'meta', label: 'Meta', group: 'ai', size: 24 },
      { id: 'wistron', label: '緯創\n(3231)', group: 'ai', size: 28, font: { bold: true } },
      { id: 'quanta', label: '廣達\n(2382)', group: 'con', size: 24 },
      { id: 'ayar', label: 'Ayar Labs', group: 'ai', size: 22 },
      { id: 'alchip', label: '世芯-KY\n(3661)', group: 'upstream', size: 26 },
      { id: 'microsoft', label: 'Microsoft', group: 'ai', size: 24 },

      // 昇陽半上下游關係新增節點
      { id: 'wafer_fabs', label: '晶圓代工 / IDM\n客戶群', group: 'con', size: 24 },
      { id: 'sic_carrier', label: 'SiC Carrier /\nSi Dummy 應用', group: 'ai', size: 24 },

      // 檢視與更新新增節點
      { id: 'amkor', label: 'Amkor\n(AMKR)', group: 'upstream', size: 24 },
      { id: 'chipbond', label: '頎邦\n(6147)', group: 'upstream', size: 24 },
      { id: 'changguang', label: '長廣\n(7795)', group: 'eq', size: 22 },
      { id: 'gudeng', label: '家登精密\n(3680)', group: 'eq', size: 28, font: { bold: true } },
      { id: 'entegris', label: '英特格\n(Entegris)', group: 'comp', size: 24 },
      { id: 'gptc', label: '弘塑科技\n(3131)', group: 'eq', size: 26, font: { bold: true } },
      { id: 'marvell', label: 'Marvell\n(MRVL)', group: 'ai', size: 28, font: { bold: true } },
      { id: 'cadence', label: 'Cadence\n(CDNS)', group: 'eq', size: 24 },
      { id: 'mpi', label: '旺矽\n(6223)', group: 'eq', size: 28, font: { bold: true } },
      { id: 'winway', label: '穎崴\n(6515)', group: 'eq', size: 28, font: { bold: true } },
      { id: 'honhai', label: '鴻海\n(2317)', group: 'ai', size: 30, font: { bold: true } },
      { id: 'powertech', label: '力成\n(6239)', group: 'upstream', size: 28, font: { bold: true } },
      { id: 'boully', label: '波若威\n(3163)', group: 'ai', size: 28, font: { bold: true } },
      { id: 'eoptolink', label: '光聖\n(6442)', group: 'ai', size: 28, font: { bold: true } },
      { id: 'bizlink', label: '貿聯-KY\n(3665)', group: 'ai', size: 30, font: { bold: true } },
      { id: 'apac', label: '上詮\n(3363)', group: 'ai', size: 30, font: { bold: true } },
      { id: 'landmark', label: '聯亞\n(3081)', group: 'ai', size: 30, font: { bold: true } },
      { id: 'delta', label: '台達電\n(2308)', group: 'ai', size: 30, font: { bold: true } },
      { id: 'liteon', label: '光寶科\n(2301)', group: 'ai', size: 28, font: { bold: true } },
      { id: 'acbel', label: '康舒\n(6282)', group: 'ai', size: 26, font: { bold: true } },
      { id: 'auras', label: '奇鋐\n(3017)', group: 'ai', size: 30, font: { bold: true } },
      { id: 'chenbro', label: '勤誠\n(8210)', group: 'ai', size: 30, font: { bold: true } },
      { id: 'inventec', label: '英業達\n(2356)', group: 'con', size: 24 },
      { id: 'mitac', label: '神達\n(3706)', group: 'con', size: 24 },
      { id: 'supermicro', label: 'Supermicro\n(SMCI)', group: 'con', size: 24 },
      { id: 'jentech', label: '營邦\n(3693)', group: 'comp', size: 24 },
      { id: 'chenway', label: '川湖\n(2059)', group: 'upstream', size: 26, font: { bold: true } },
      { id: 'coherent', label: 'Coherent', group: 'eq', size: 22 },
      { id: 'lumentum', label: 'Lumentum', group: 'eq', size: 22 },
      { id: 'corning', label: 'Corning', group: 'eq', size: 22 }
    ];

window.nodesArray = nodesArray;
