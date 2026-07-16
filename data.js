const colors = {
      core: '#0ea5e9',      // 核心
      upstream: '#a855f7',  // 上游
      downstream: '#22c55e',// 下游
      affiliate: '#f97316', // 轉投資
      comp: '#ef4444'       // 競爭
    };

const groupColorMap = {
      core: 'core',
      eq: 'upstream',
      mat: 'upstream',
      ai: 'downstream',
      con: 'downstream',
      osat: 'upstream',
      partner: 'upstream',
      affiliate: 'affiliate',
      supply: 'upstream',
      comp: 'comp',
      upstream: 'upstream',
      downstream: 'downstream'
    };

function resolveGroupColor(groupName) {
      const mappedGroup = groupColorMap[groupName] || groupName;
      return colors[mappedGroup] || colors.downstream;
    }

const viewButtonMap = {
      all: 'btn-all',
      ai: 'btn-ai',
      packaging: 'btn-packaging',
      mature: 'btn-mature'
    };

const viewConfig = {
      all: {
        coreId: 'tsmc',
        buttonId: 'btn-all',
        visibleEdge: () => true,
        roleMap: {}
      },
      ai: {
        coreId: 'tsmc',
        buttonId: 'btn-ai',
        visibleEdge: edge => {
          const allowedViews = new Set(['ai', 'guc', 'alchip', 'marvell', 'mpi', 'winway', 'apac', 'boully', 'eoptolink', 'landmark', 'repc', 'avc']);
          const allowedNodes = new Set(['tsmc', 'nvidia', 'amd', 'broadcom', 'google', 'aws', 'tesla', 'microsoft', 'meta', 'marvell', 'ayar', 'honhai', 'quanta', 'wistron', 'wiwynn', 'guc', 'alchip', 'mtk', 'ase', 'kyec', 'amkor', 'unimicron', 'nanya_pcb', 'kinsus', 'synopsys', 'cadence', 'arm', 'mpi', 'winway', 'delta', 'liteon', 'auras', 'chenbro', 'bizlink', 'inventec', 'mitac', 'supermicro', 'chenway', 'aic', 'jentech', 'emc', 'apac', 'boully', 'eoptolink', 'landmark', 'coherent', 'lumentum', 'corning', 'repc', 'avc']);
          return allowedViews.has(edge.view) || (allowedNodes.has(edge.from) && allowedNodes.has(edge.to));
        },
        roleMap: {
          tsmc: 'core',
          nvidia: 'ai', amd: 'ai', broadcom: 'ai', google: 'ai', aws: 'ai', tesla: 'ai', microsoft: 'ai', meta: 'ai', marvell: 'ai', ayar: 'ai',
          honhai: 'downstream', quanta: 'downstream', wistron: 'downstream', wiwynn: 'downstream', chenbro: 'downstream', bizlink: 'downstream', inventec: 'downstream', mitac: 'downstream', supermicro: 'downstream',
          guc: 'affiliate', alchip: 'downstream', mtk: 'downstream',
          ase: 'upstream', kyec: 'upstream', amkor: 'upstream', unimicron: 'upstream', nanya_pcb: 'upstream', kinsus: 'upstream',
          synopsys: 'upstream', cadence: 'upstream', arm: 'upstream', mpi: 'upstream', winway: 'upstream', jentech: 'upstream', emc: 'upstream',
          apac: 'downstream', boully: 'downstream', eoptolink: 'downstream', landmark: 'downstream',
          coherent: 'upstream', lumentum: 'upstream', corning: 'upstream',
          repc: 'comp',
          avc: 'downstream'
        }
      },
      packaging: {
        coreId: 'tsmc',
        buttonId: 'btn-packaging',
        visibleEdge: edge => {
          const allowedViews = new Set(['packaging', 'ase', 'unimicron', 'nanya_pcb', 'kinsus', 'kyec', 'gudeng', 'gptc', 'powertech', 'apac', 'boully', 'eoptolink', 'landmark', 'bizlink']);
          const allowedNodes = new Set(['tsmc', 'ase', 'kyec', 'amkor', 'visera', 'powertech', 'unimicron', 'nanya_pcb', 'kinsus', 'gudeng', 'gptc', 'changguang', 'mpi', 'winway', 'nvidia', 'amd', 'broadcom', 'marvell', 'intel_foundry', 'mtk', 'intel', 'zhen_ding', 'apac', 'boully', 'eoptolink', 'landmark', 'bizlink', 'coherent', 'lumentum', 'corning']);
          return allowedViews.has(edge.view) || (allowedNodes.has(edge.from) && allowedNodes.has(edge.to));
        },
        roleMap: {
          tsmc: 'core',
          ase: 'downstream', kyec: 'downstream', amkor: 'downstream', visera: 'affiliate', powertech: 'downstream',
          unimicron: 'upstream', nanya_pcb: 'upstream', kinsus: 'upstream', gudeng: 'upstream', gptc: 'upstream', changguang: 'upstream', mpi: 'upstream', winway: 'upstream',
          nvidia: 'ai', amd: 'ai', broadcom: 'ai', marvell: 'ai', intel_foundry: 'con', mtk: 'con', intel: 'con',
          zhen_ding: 'comp',
          apac: 'downstream', boully: 'downstream', eoptolink: 'downstream', landmark: 'downstream', bizlink: 'downstream',
          coherent: 'upstream', lumentum: 'upstream', corning: 'upstream'
        }
      },
      mature: {
        coreId: 'tsmc',
        buttonId: 'btn-mature',
        visibleEdge: edge => {
          const allowedViews = new Set(['mature', 'umc', 'vis', 'novatek', 'realtek', 'topco']);
          const allowedNodes = new Set(['tsmc', 'umc', 'vis', 'china_fabs', 'smic', 'novatek', 'realtek', 'mtk', 'nxp', 'ase', 'kyec', 'chipbond', 'faraday', 'unimicron', 'asml', 'amat', 'cmc', 'shinetsu', 'globalwafers', 'hanlei', 'globalfoundries', 'xiaomi', 'oppo_vivo', 'apple', 'arm', 'synopsys', 'topco']);
          return allowedViews.has(edge.view) || (allowedNodes.has(edge.from) && allowedNodes.has(edge.to));
        },
        roleMap: {
          tsmc: 'core',
          umc: 'comp', vis: 'affiliate', china_fabs: 'affiliate', smic: 'comp',
          novatek: 'downstream', realtek: 'downstream', mtk: 'downstream', nxp: 'downstream',
          ase: 'upstream', kyec: 'upstream', chipbond: 'upstream', faraday: 'affiliate', unimicron: 'affiliate',
          asml: 'upstream', amat: 'upstream', cmc: 'upstream', shinetsu: 'upstream', globalwafers: 'upstream', topco: 'upstream',
          hanlei: 'upstream', globalfoundries: 'comp', xiaomi: 'con', oppo_vivo: 'con', apple: 'con', arm: 'upstream', synopsys: 'upstream'
        }
      },
      tsmc: {
        coreId: 'tsmc',
        roleMap: {
          tsmc: 'core', fanxuan: 'upstream', asml: 'upstream', amat: 'upstream', cmc: 'upstream', shinetsu: 'upstream', globalwafers: 'upstream', chunghwa_chem: 'upstream', eternal: 'upstream', jentech: 'upstream', emc: 'upstream',
          nvidia: 'downstream', amd: 'downstream', broadcom: 'downstream', google: 'downstream', aws: 'downstream', mtk: 'downstream', tesla: 'downstream',
          apple: 'downstream', qualcomm: 'downstream', intel: 'downstream', realtek: 'downstream', ase: 'upstream', kyec: 'upstream',
          visera: 'affiliate', vis: 'affiliate', china_fabs: 'affiliate', guc: 'affiliate', samsung: 'comp', intel_foundry: 'comp', umc: 'comp', smic: 'comp',
          amkor: 'upstream', gudeng: 'upstream', gptc: 'upstream'
        }
      },
      psmc: {
        coreId: 'psmc',
        roleMap: {
          psmc: 'core',
          asml: 'upstream',
          amat: 'upstream',
          globalwafers: 'upstream',
          umc: 'comp',
          vis: 'comp',
          tsmc: 'comp',
          ase: 'downstream',
          kyec: 'downstream',
          intel_foundry: 'downstream'
        }
      },
      chipbond: {
        coreId: 'chipbond',
        roleMap: {
          chipbond: 'core',
          umc: 'upstream',
          novatek: 'downstream',
          ase: 'comp',
          powertech: 'comp',
          kyec: 'comp'
        }
      },
      aic: {
        coreId: 'aic',
        roleMap: {
          aic: 'core',
          chenbro: 'comp',
          supermicro: 'downstream',
          microsoft: 'downstream',
          chenway: 'upstream',
          amd: 'upstream'
        }
      },
      supermicro: {
        coreId: 'supermicro',
        roleMap: {
          supermicro: 'core',
          nvidia: 'upstream',
          broadcom: 'upstream',
          quanta: 'comp',
          wiwynn: 'comp',
          wistron: 'comp',
          honhai: 'comp',
          inventec: 'comp',
          aic: 'upstream',
          chenbro: 'upstream',
          chenway: 'upstream'
        }
      },
      chenway: {
        coreId: 'chenway',
        roleMap: {
          chenway: 'core',
          china_steel: 'upstream',
          repc: 'comp',
          nvidia: 'ai',
          honhai: 'downstream',
          quanta: 'downstream',
          wistron: 'downstream',
          wiwynn: 'downstream',
          inventec: 'downstream',
          supermicro: 'downstream',
          chenbro: 'downstream',
          aic: 'downstream'
        }
      },
      repc: {
        coreId: 'repc',
        roleMap: {
          repc: 'core',
          chenway: 'comp',
          supermicro: 'downstream',
          nvidia: 'ai'
        }
      },
      china_steel: {
        coreId: 'china_steel',
        roleMap: {
          china_steel: 'core',
          chenway: 'downstream'
        }
      },
      chunghwa_chem: {
        coreId: 'chunghwa_chem',
        roleMap: { chunghwa_chem: 'core', tsmc: 'downstream' }
      },
      eternal: {
        coreId: 'eternal',
        roleMap: { eternal: 'core', tsmc: 'downstream', changguang: 'affiliate' }
      },
      jentech: {
        coreId: 'jentech',
        roleMap: { jentech: 'core', tsmc: 'downstream', auras: 'downstream', avc: 'downstream', nvidia: 'downstream', amd: 'downstream' }
      },
      emc: {
        coreId: 'emc',
        roleMap: { emc: 'core', tsmc: 'downstream', nvidia: 'downstream', unimicron: 'downstream', zhen_ding: 'downstream', nanya_pcb: 'downstream', kinsus: 'downstream' }
      },
      kinik: {
        coreId: 'cmc',
        roleMap: { cmc: 'core', intel_foundry: 'con', tsmc: 'con', umc: 'con' }
      },
      mtk: {
        coreId: 'mtk',
        roleMap: { mtk: 'core', tsmc: 'supply', umc: 'supply', qualcomm: 'comp' }
      },
      umc: {
        coreId: 'umc',
        roleMap: { umc: 'core', tsmc: 'comp', ase: 'downstream', novatek: 'affiliate', faraday: 'affiliate', unimicron: 'affiliate', chipbond: 'affiliate', mtk: 'con', realtek: 'con', vis: 'con', topco: 'upstream' }
      },
      vis: {
        coreId: 'vis',
        roleMap: { vis: 'core', tsmc: 'affiliate', mtk: 'con', novatek: 'con', nxp: 'con', hanlei: 'upstream', umc: 'comp', globalfoundries: 'comp' }
      },
      guc: {
        coreId: 'guc',
        roleMap: { guc: 'core', tsmc: 'affiliate', synopsys: 'upstream', cadence: 'upstream', arm: 'upstream', ayar: 'ai', mpi: 'upstream', microsoft: 'ai', wiwynn: 'downstream', ase: 'downstream', alchip: 'comp' }
      },
      psi: {
        coreId: 'phoenix',
        roleMap: { phoenix: 'core', tsmc: 'supply', wafer_fabs: 'con', intel_foundry: 'con', sic_carrier: 'ai', cmc: 'comp' }
      },
      ase: {
        coreId: 'ase',
        roleMap: { ase: 'core', tsmc: 'downstream', umc: 'downstream', unimicron: 'upstream', nanya_pcb: 'upstream', zhen_ding: 'upstream', kinsus: 'upstream', kyec: 'upstream', amkor: 'comp', powertech: 'comp', nvidia: 'ai', amd: 'ai', broadcom: 'ai' }
      },
      unimicron: {
        coreId: 'unimicron',
        roleMap: { unimicron: 'core', changguang: 'eq', gptc: 'eq', umc: 'affiliate', tsmc: 'downstream', intel: 'con', nvidia: 'ai', amd: 'ai', marvell: 'ai', ase: 'downstream', nanya_pcb: 'comp', kinsus: 'comp', zhen_ding: 'comp' }
      },
      nanya_pcb: {
        coreId: 'nanya_pcb',
        roleMap: { nanya_pcb: 'core', tsmc: 'downstream', ase: 'downstream', intel: 'con', nvidia: 'ai', amd: 'ai', broadcom: 'ai', marvell: 'ai', changguang: 'eq', gptc: 'eq', unimicron: 'comp', kinsus: 'comp', zhen_ding: 'comp' }
      },
      zhen_ding: {
        coreId: 'zhen_ding',
        roleMap: { zhen_ding: 'core', google: 'downstream', honhai: 'affiliate', quanta: 'downstream', marvell: 'downstream', ase: 'downstream', changguang: 'eq', gptc: 'eq', unimicron: 'comp', nanya_pcb: 'comp', kinsus: 'comp' }
      },
      kinsus: {
        coreId: 'kinsus',
        roleMap: { kinsus: 'core', tsmc: 'downstream', ase: 'downstream', nvidia: 'ai', amd: 'ai', broadcom: 'ai', marvell: 'ai', changguang: 'eq', gptc: 'eq', unimicron: 'comp', nanya_pcb: 'comp', zhen_ding: 'comp' }
      },
      kyec: {
        coreId: 'kyec',
        roleMap: { kyec: 'core', tsmc: 'downstream', ase: 'upstream', mpi: 'upstream', winway: 'upstream', mtk: 'downstream', nvidia: 'ai', google: 'ai', broadcom: 'ai', powertech: 'comp' }
      },
      alchip: {
        coreId: 'alchip',
        roleMap: { alchip: 'core', tsmc: 'supply', synopsys: 'upstream', cadence: 'upstream', ase: 'upstream', kyec: 'upstream', aws: 'downstream', intel: 'downstream', guc: 'comp' }
      },
      cadence: {
        coreId: 'cadence',
        roleMap: { cadence: 'core', tsmc: 'upstream', guc: 'downstream', alchip: 'downstream', mtk: 'ai', realtek: 'con', marvell: 'ai', synopsys: 'comp' }
      },
      gudeng: {
        coreId: 'gudeng',
        roleMap: { gudeng: 'core', asml: 'eq', tsmc: 'con', ase: 'downstream', entegris: 'comp' }
      },
      gptc: {
        coreId: 'gptc',
        roleMap: { gptc: 'core', tsmc: 'con', ase: 'downstream', unimicron: 'con' }
      },
      novatek: {
        coreId: 'novatek',
        roleMap: { novatek: 'core', umc: 'supply', chipbond: 'upstream', tsmc: 'supply', vis: 'supply', apple: 'con', xiaomi: 'con', oppo_vivo: 'con', ase: 'upstream', kyec: 'upstream' }
      },
      realtek: {
        coreId: 'realtek',
        roleMap: { realtek: 'core', tsmc: 'supply', umc: 'supply', vis: 'supply', synopsys: 'upstream', arm: 'upstream', xiaomi: 'con', oppo_vivo: 'con', ase: 'upstream', kyec: 'upstream' }
      },
      marvell: {
        coreId: 'marvell',
        roleMap: { marvell: 'core', tsmc: 'supply', unimicron: 'supply', ayar: 'upstream', ase: 'upstream', amkor: 'upstream', microsoft: 'ai', google: 'ai', mtk: 'comp', broadcom: 'comp' }
      },
      mpi: {
        coreId: 'mpi',
        roleMap: { mpi: 'core', tsmc: 'downstream', kyec: 'downstream', ase: 'downstream', amkor: 'downstream', nvidia: 'ai', google: 'ai', aws: 'ai', broadcom: 'ai', guc: 'downstream', alchip: 'downstream', marvell: 'downstream', winway: 'comp', gptc: 'eq', changguang: 'eq', gudeng: 'eq', entegris: 'comp' }
      },
      winway: {
        coreId: 'winway',
        roleMap: { winway: 'core', tsmc: 'downstream', nvidia: 'ai', amd: 'ai', broadcom: 'ai', google: 'ai', aws: 'ai', marvell: 'ai', kyec: 'downstream', ase: 'downstream', mpi: 'comp' }
      },
      honhai: {
        coreId: 'honhai',
        roleMap: { honhai: 'core', nvidia: 'ai', google: 'ai', aws: 'ai', microsoft: 'ai', marvell: 'upstream', gudeng: 'upstream', changguang: 'upstream', ase: 'upstream', delta: 'upstream', liteon: 'upstream', auras: 'upstream', avc: 'upstream', chenway: 'upstream', wiwynn: 'comp', quanta: 'comp', wistron: 'comp' }
      },
      delta: {
        coreId: 'delta',
        roleMap: { delta: 'core', nvidia: 'ai', google: 'ai', aws: 'ai', microsoft: 'ai', honhai: 'downstream', quanta: 'downstream', wiwynn: 'downstream', wistron: 'downstream', bizlink: 'downstream', marvell: 'downstream', tsmc: 'downstream', gudeng: 'upstream', liteon: 'comp', auras: 'downstream', avc: 'downstream' }
      },
      liteon: {
        coreId: 'liteon',
        roleMap: { liteon: 'core', nvidia: 'ai', google: 'ai', aws: 'ai', microsoft: 'ai', honhai: 'downstream', quanta: 'downstream', wiwynn: 'downstream', wistron: 'downstream', bizlink: 'downstream', marvell: 'downstream', tsmc: 'downstream', delta: 'comp', auras: 'downstream', avc: 'downstream' }
      },
      acbel: {
        coreId: 'acbel',
        roleMap: { acbel: 'core', nvidia: 'ai', microsoft: 'ai', honhai: 'downstream', quanta: 'downstream', wiwynn: 'downstream', wistron: 'downstream', tsmc: 'downstream', delta: 'comp', liteon: 'comp' }
      },
      auras: {
        coreId: 'auras',
        roleMap: { auras: 'core', avc: 'comp', nvidia: 'ai', aws: 'ai', google: 'ai', microsoft: 'ai', honhai: 'downstream', quanta: 'downstream', wiwynn: 'downstream', wistron: 'downstream', bizlink: 'downstream', marvell: 'downstream', tsmc: 'downstream', powertech: 'downstream', gudeng: 'upstream', gptc: 'upstream', delta: 'downstream', liteon: 'downstream', chenbro: 'downstream' }
      },
      avc: {
        coreId: 'avc',
        roleMap: { avc: 'core', auras: 'comp', nvidia: 'ai', aws: 'ai', google: 'ai', microsoft: 'ai', honhai: 'downstream', quanta: 'downstream', wiwynn: 'downstream', wistron: 'downstream', supermicro: 'downstream', delta: 'cooperate', jentech: 'upstream' }
      },
      chenbro: {
        coreId: 'chenbro',
        roleMap: { chenbro: 'core', aws: 'ai', meta: 'ai', microsoft: 'ai', nvidia: 'ai', wiwynn: 'downstream', wistron: 'downstream', honhai: 'downstream', quanta: 'downstream', inventec: 'downstream', mitac: 'downstream', supermicro: 'downstream', delta: 'upstream', liteon: 'upstream', auras: 'upstream', avc: 'upstream', bizlink: 'upstream', chenway: 'upstream', marvell: 'downstream', aic: 'comp' }
      },
      powertech: {
        coreId: 'powertech',
        roleMap: { powertech: 'core', gudeng: 'eq', gptc: 'eq', winway: 'eq', mtk: 'downstream', nvidia: 'ai', amd: 'ai', marvell: 'ai', ase: 'comp', kyec: 'comp', amkor: 'comp', nanya_pcb: 'comp', kinsus: 'comp' }
      },
      fanxuan: {
        coreId: 'fanxuan',
        roleMap: { fanxuan: 'core', tsmc: 'downstream', ase: 'downstream', amkor: 'downstream', honhai: 'downstream', quanta: 'downstream', asml: 'upstream', gptc: 'upstream', gudeng: 'upstream' }
      },
      globalwafers: {
        coreId: 'globalwafers',
        roleMap: { globalwafers: 'core', tsmc: 'downstream', umc: 'downstream', intel_foundry: 'downstream', samsung: 'downstream', smic: 'downstream', phoenix: 'downstream', shinetsu: 'comp' }
      },
      quanta: {
        coreId: 'quanta',
        roleMap: { quanta: 'core', nvidia: 'ai', google: 'ai', microsoft: 'ai', marvell: 'upstream', ase: 'upstream', delta: 'upstream', liteon: 'upstream', auras: 'upstream', avc: 'upstream', chenway: 'upstream', honhai: 'comp', wiwynn: 'comp', wistron: 'comp', inventec: 'comp' }
      },
      wistron: {
        coreId: 'wistron',
        roleMap: { wistron: 'core', nvidia: 'ai', google: 'ai', aws: 'ai', microsoft: 'ai', wiwynn: 'affiliate', marvell: 'upstream', ase: 'upstream', delta: 'upstream', liteon: 'upstream', auras: 'upstream', avc: 'upstream', chenway: 'upstream', honhai: 'comp', quanta: 'comp', inventec: 'comp' }
      },
      inventec: {
        coreId: 'inventec',
        roleMap: { inventec: 'core', nvidia: 'ai', aws: 'ai', microsoft: 'ai', marvell: 'upstream', ase: 'upstream', delta: 'upstream', liteon: 'upstream', auras: 'upstream', avc: 'upstream', chenway: 'upstream', honhai: 'comp', quanta: 'comp', wistron: 'comp', wiwynn: 'comp' }
      },
      wiwynn: {
        coreId: 'wiwynn',
        roleMap: { wiwynn: 'core', meta: 'ai', microsoft: 'ai', aws: 'ai', amd: 'ai', guc: 'upstream', ayar: 'upstream', marvell: 'upstream', delta: 'upstream', liteon: 'upstream', auras: 'upstream', avc: 'upstream', chenway: 'upstream', wistron: 'affiliate', honhai: 'comp', quanta: 'comp' }
      },
      supermicro: {
        coreId: 'supermicro',
        roleMap: { supermicro: 'core', nvidia: 'upstream', broadcom: 'upstream', quanta: 'comp', wiwynn: 'comp', wistron: 'comp', honhai: 'comp', inventec: 'comp', aic: 'upstream', chenbro: 'upstream', chenway: 'upstream', repc: 'upstream', delta: 'upstream', liteon: 'upstream', auras: 'upstream', avc: 'upstream' }
      },
      boully: {
        coreId: 'boully',
        roleMap: { boully: 'core', landmark: 'upstream', coherent: 'upstream', lumentum: 'upstream', corning: 'upstream', tsmc: 'downstream', nvidia: 'ai', marvell: 'ai', ase: 'downstream', apac: 'comp', eoptolink: 'comp', bizlink: 'comp' }
      },
      eoptolink: {
        coreId: 'eoptolink',
        roleMap: { eoptolink: 'core', corning: 'upstream', coherent: 'upstream', lumentum: 'upstream', landmark: 'upstream', nvidia: 'ai', marvell: 'ai', tsmc: 'downstream', ase: 'downstream', boully: 'comp', apac: 'comp', bizlink: 'comp' }
      },
      bizlink: {
        coreId: 'bizlink',
        roleMap: { bizlink: 'core', corning: 'upstream', nvidia: 'ai', aws: 'ai', microsoft: 'ai', honhai: 'downstream', quanta: 'downstream', wistron: 'downstream', marvell: 'downstream', tsmc: 'downstream', delta: 'downstream', liteon: 'downstream', auras: 'downstream', avc: 'downstream', boully: 'comp', eoptolink: 'comp', apac: 'comp' }
      },
      apac: {
        coreId: 'apac',
        roleMap: { apac: 'core', landmark: 'upstream', coherent: 'upstream', lumentum: 'upstream', corning: 'upstream', tsmc: 'downstream', nvidia: 'ai', marvell: 'ai', ase: 'downstream', boully: 'comp', eoptolink: 'comp', bizlink: 'comp' }
      },
      landmark: {
        coreId: 'landmark',
        roleMap: { landmark: 'core', coherent: 'upstream', lumentum: 'upstream', corning: 'upstream', tsmc: 'downstream', nvidia: 'ai', marvell: 'ai', boully: 'downstream', eoptolink: 'downstream', apac: 'downstream', bizlink: 'downstream' }
      },
      topco: {
        coreId: 'topco',
        roleMap: { topco: 'core', shinetsu: 'upstream', tsmc: 'downstream', umc: 'downstream' }
      }
    };

const nodeViewMap = {
      tsmc: 'tsmc',
      psmc: 'psmc',
      chipbond: 'chipbond',
      aic: 'aic',
      supermicro: 'supermicro',
      chenway: 'chenway',
      repc: 'repc',
      china_steel: 'china_steel',
      cmc: 'kinik',
      mtk: 'mtk',
      umc: 'umc',
      vis: 'vis',
      guc: 'guc',
      phoenix: 'psi',
      ase: 'ase',
      unimicron: 'unimicron',
      nanya_pcb: 'nanya_pcb',
      kyec: 'kyec',
      alchip: 'alchip',
      cadence: 'cadence',
      gudeng: 'gudeng',
      gptc: 'gptc',
      delta: 'delta',
      liteon: 'liteon',
      acbel: 'acbel',
      auras: 'auras',
      avc: 'avc',
      chenbro: 'chenbro',
      novatek: 'novatek',
      realtek: 'realtek',
      marvell: 'marvell',
      mpi: 'mpi',
      winway: 'winway',
      honhai: 'honhai',
      quanta: 'quanta',
      wistron: 'wistron',
      inventec: 'inventec',
      wiwynn: 'wiwynn',
      kinsus: 'kinsus',
      powertech: 'powertech',
      globalwafers: 'globalwafers',
      fanxuan: 'fanxuan',
      zhen_ding: 'zhen_ding',
      boully: 'boully',
      eoptolink: 'eoptolink',
      bizlink: 'bizlink',
      apac: 'apac',
      landmark: 'landmark',
      chunghwa_chem: 'chunghwa_chem',
      eternal: 'eternal',
      jentech: 'jentech',
      emc: 'emc',
      topco: 'topco'
    };

let graphNodeById = null;

function initData(nodes, edges) {
  window.nodesArray = nodes;
  window.edgesArray = edges;
  graphNodeById = Object.fromEntries(nodes.map(node => [node.id, node]));
}
window.initData = initData;

function buildMainViewData(viewName, config) {
  const coreId = config.coreId || "tsmc";
  const relatedNodes = new Set([coreId]);
  const visibleEdges = [];

  edgesArray.forEach(edge => {
    let isVisible = viewName === "all";
    if (viewName !== "all") {
      if (typeof config.visibleEdge === "function") {
        isVisible = config.visibleEdge(edge);
      } else {
        isVisible = edge.from === coreId || edge.to === coreId;
      }
    }

    if (isVisible) {
      visibleEdges.push(edge);
      relatedNodes.add(edge.from);
      relatedNodes.add(edge.to);
    }
  });

  const visibleNodeIds = viewName === "all" ? nodesArray.map(node => node.id) : Array.from(relatedNodes);
  const nodes = visibleNodeIds.map(nodeId => graphNodeById[nodeId]).filter(Boolean);

  return {
    coreId,
    nodes,
    edges: visibleEdges,
    visibleNodeIds
  };
}

function buildDedicatedNodeViewData(viewName, config) {
  const coreId = config.coreId || "tsmc";
  const firstRingNodeIds = new Set([coreId]);

  edgesArray.forEach(edge => {
    if (edge.from === coreId || edge.to === coreId) {
      firstRingNodeIds.add(edge.from);
      firstRingNodeIds.add(edge.to);
    }
  });

  const dedicatedEdgeMap = new Map();
  edgesArray.forEach(edge => {
    if (firstRingNodeIds.has(edge.from) && firstRingNodeIds.has(edge.to)) {
      const edgeId = edge.id || `${edge.from}-${edge.to}-${edge.relation}`;
      if (!dedicatedEdgeMap.has(edgeId)) {
        dedicatedEdgeMap.set(edgeId, edge);
      }
    }
  });
  const visibleEdges = Array.from(dedicatedEdgeMap.values());
  const visibleNodeIds = Array.from(firstRingNodeIds);
  const nodes = visibleNodeIds.map(nodeId => graphNodeById[nodeId]).filter(Boolean);

  return {
    coreId,
    nodes,
    edges: visibleEdges,
    visibleNodeIds
  };
}

function isDedicatedNodeView(viewName, config) {
  return viewName !== "all" && !config.buttonId && typeof config.visibleEdge !== "function";
}

function buildViewData(viewName, config) {
  if (isDedicatedNodeView(viewName, config)) {
    return buildDedicatedNodeViewData(viewName, config);
  }

  return buildMainViewData(viewName, config);
}

const computedViewDataCache = new Map();

const viewDataMap = new Proxy({}, {
  get(target, viewName) {
    if (computedViewDataCache.has(viewName)) {
      return computedViewDataCache.get(viewName);
    }
    const config = viewConfig[viewName];
    if (!config) {
      return null;
    }
    const viewData = buildViewData(viewName, config);
    computedViewDataCache.set(viewName, viewData);
    return viewData;
  }
});

window.colors = colors;
window.groupColorMap = groupColorMap;
window.resolveGroupColor = resolveGroupColor;
window.viewButtonMap = viewButtonMap;
window.viewConfig = viewConfig;
window.nodeViewMap = nodeViewMap;
window.viewDataMap = viewDataMap;
