let currentView = 'all';

const graphColors = window.colors;
const groupColorMap = window.groupColorMap;
const resolveGroupColor = window.resolveGroupColor;
const companyData = window.companyData;
const nodesArray = window.nodesArray;
const edgesArray = window.edgesArray;

let network = null;
    let nodesDataSet = new vis.DataSet();
    let edgesDataSet = new vis.DataSet();
    let gravityApplyTimer = null;
    let physicsShutdownTimer = null;
    let pendingGravityValue = 150;

    const VIEW_BUTTON_MAP = {
      all: 'btn-all',
      ai: 'btn-ai',
      packaging: 'btn-packaging',
      mature: 'btn-mature'
    };

    const VIEW_CONFIG = {
      all: {
        coreId: 'tsmc',
        buttonId: 'btn-all',
        visibleEdge: () => true,
        roleMap: {}
      },
      ai: {
        coreId: 'tsmc',
        buttonId: 'btn-ai',
        visibleEdge: edge => ['ai', 'guc', 'alchip', 'marvell', 'mpi', 'winway', 'honhai', 'quanta', 'wistron'].includes(edge.view),
        roleMap: {
          tsmc: 'core',
          nvidia: 'ai', amd: 'ai', broadcom: 'ai', google: 'ai', aws: 'ai', tesla: 'ai', microsoft: 'ai', marvell: 'ai', ayar: 'ai',
          honhai: 'downstream', quanta: 'downstream', wistron: 'downstream', wiwynn: 'downstream',
          guc: 'affiliate', alchip: 'downstream', mtk: 'downstream',
          ase: 'upstream', kyec: 'upstream', amkor: 'upstream', unimicron: 'upstream', nanya_pcb: 'upstream', kinsus: 'upstream',
          synopsys: 'upstream', cadence: 'upstream', arm: 'upstream', mpi: 'upstream', winway: 'upstream'
        }
      },
      packaging: {
        coreId: 'tsmc',
        buttonId: 'btn-packaging',
        visibleEdge: edge => ['packaging', 'ase', 'unimicron', 'nanya_pcb', 'kinsus', 'kyec', 'gudeng', 'gptc', 'powertech'].includes(edge.view),
        roleMap: {
          tsmc: 'core',
          ase: 'downstream', kyec: 'downstream', amkor: 'downstream', visera: 'affiliate', powertech: 'downstream',
          unimicron: 'upstream', nanya_pcb: 'upstream', kinsus: 'upstream', gudeng: 'upstream', gptc: 'upstream', changguang: 'upstream', mpi: 'upstream', winway: 'upstream',
          nvidia: 'ai', amd: 'ai', broadcom: 'ai', marvell: 'ai', intel_foundry: 'con', mtk: 'con', intel: 'con',
          zhen_ding: 'comp'
        }
      },
      mature: {
        coreId: 'tsmc',
        buttonId: 'btn-mature',
        visibleEdge: edge => ['mature', 'umc', 'vis', 'novatek', 'realtek'].includes(edge.view),
        roleMap: {
          tsmc: 'core',
          umc: 'comp', vis: 'affiliate', china_fabs: 'affiliate', smic: 'comp',
          novatek: 'downstream', realtek: 'downstream', mtk: 'downstream', nxp: 'downstream',
          ase: 'upstream', kyec: 'upstream', chipbond: 'upstream', faraday: 'affiliate', unimicron: 'affiliate',
          asml: 'upstream', amat: 'upstream', cmc: 'upstream', shinetsu: 'upstream', globalwafers: 'upstream',
          hanlei: 'upstream', globalfoundries: 'comp', xiaomi: 'con', oppo_vivo: 'con', apple: 'con', arm: 'upstream', synopsys: 'upstream'
        }
      },
      tsmc: {
        coreId: 'tsmc',
        roleMap: {
          tsmc: 'core', fanxuan: 'upstream', asml: 'upstream', amat: 'upstream', cmc: 'upstream', shinetsu: 'upstream', globalwafers: 'upstream',
          nvidia: 'downstream', amd: 'downstream', broadcom: 'downstream', google: 'downstream', aws: 'downstream', mtk: 'downstream', tesla: 'downstream',
          apple: 'downstream', qualcomm: 'downstream', intel: 'downstream', realtek: 'downstream', ase: 'upstream', kyec: 'upstream',
          visera: 'affiliate', vis: 'affiliate', china_fabs: 'affiliate', guc: 'affiliate', samsung: 'comp', intel_foundry: 'comp', umc: 'comp', smic: 'comp',
          amkor: 'upstream', gudeng: 'upstream', gptc: 'upstream'
        }
      },
      kinik: {
        coreId: 'cmc',
        roleMap: { cmc: 'core', intel_foundry: 'con', tsmc: 'con' }
      },
      mtk: {
        coreId: 'mtk',
        roleMap: { mtk: 'core', tsmc: 'supply', umc: 'supply', qualcomm: 'comp' }
      },
      umc: {
        coreId: 'umc',
        roleMap: { umc: 'core', tsmc: 'comp', ase: 'downstream', novatek: 'affiliate', faraday: 'affiliate', unimicron: 'affiliate', chipbond: 'affiliate', mtk: 'con', realtek: 'con' }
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
        roleMap: { phoenix: 'core', tsmc: 'supply', wafer_fabs: 'con', sic_carrier: 'ai', cmc: 'comp' }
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
        roleMap: { honhai: 'core', nvidia: 'ai', google: 'ai', aws: 'ai', microsoft: 'ai', marvell: 'upstream', gudeng: 'upstream', changguang: 'upstream', ase: 'upstream', delta: 'upstream', liteon: 'upstream', auras: 'upstream', wiwynn: 'comp', quanta: 'comp', wistron: 'comp' }
      },
      delta: {
        coreId: 'delta',
        roleMap: { delta: 'core', nvidia: 'ai', google: 'ai', aws: 'ai', microsoft: 'ai', honhai: 'downstream', quanta: 'downstream', wiwynn: 'downstream', wistron: 'downstream', bizlink: 'downstream', marvell: 'downstream', tsmc: 'downstream', gudeng: 'upstream', liteon: 'comp', auras: 'downstream' }
      },
      liteon: {
        coreId: 'liteon',
        roleMap: { liteon: 'core', nvidia: 'ai', google: 'ai', aws: 'ai', microsoft: 'ai', honhai: 'downstream', quanta: 'downstream', wiwynn: 'downstream', wistron: 'downstream', bizlink: 'downstream', marvell: 'downstream', tsmc: 'downstream', delta: 'comp', auras: 'downstream' }
      },
      auras: {
        coreId: 'auras',
        roleMap: { auras: 'core', nvidia: 'ai', aws: 'ai', google: 'ai', microsoft: 'ai', honhai: 'downstream', quanta: 'downstream', wiwynn: 'downstream', wistron: 'downstream', bizlink: 'downstream', marvell: 'downstream', tsmc: 'downstream', powertech: 'downstream', gudeng: 'upstream', gptc: 'upstream', delta: 'downstream', liteon: 'downstream' }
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
        roleMap: { quanta: 'core', nvidia: 'ai', google: 'ai', microsoft: 'ai', marvell: 'upstream', ase: 'upstream', delta: 'upstream', liteon: 'upstream', auras: 'upstream', honhai: 'comp', wiwynn: 'comp', wistron: 'comp' }
      },
      wistron: {
        coreId: 'wistron',
        roleMap: { wistron: 'core', nvidia: 'ai', google: 'ai', aws: 'ai', microsoft: 'ai', wiwynn: 'affiliate', marvell: 'upstream', ase: 'upstream', delta: 'upstream', liteon: 'upstream', auras: 'upstream', honhai: 'comp', quanta: 'comp' }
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
        roleMap: { bizlink: 'core', corning: 'upstream', nvidia: 'ai', aws: 'ai', microsoft: 'ai', honhai: 'downstream', quanta: 'downstream', wistron: 'downstream', marvell: 'downstream', tsmc: 'downstream', delta: 'downstream', liteon: 'downstream', auras: 'downstream', boully: 'comp', eoptolink: 'comp', apac: 'comp' }
      },
      apac: {
        coreId: 'apac',
        roleMap: { apac: 'core', landmark: 'upstream', coherent: 'upstream', lumentum: 'upstream', corning: 'upstream', tsmc: 'downstream', nvidia: 'ai', marvell: 'ai', ase: 'downstream', boully: 'comp', eoptolink: 'comp', bizlink: 'comp' }
      },
      landmark: {
        coreId: 'landmark',
        roleMap: { landmark: 'core', coherent: 'upstream', lumentum: 'upstream', corning: 'upstream', tsmc: 'downstream', nvidia: 'ai', marvell: 'ai', boully: 'downstream', eoptolink: 'downstream', apac: 'downstream', bizlink: 'downstream' }
      }
    };

    const NODE_VIEW_MAP = {
      tsmc: 'tsmc',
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
      auras: 'auras',
      novatek: 'novatek',
      realtek: 'realtek',
      marvell: 'marvell',
      mpi: 'mpi',
      winway: 'winway',
      honhai: 'honhai',
      quanta: 'quanta',
      wistron: 'wistron',
      kinsus: 'kinsus',
      powertech: 'powertech',
      globalwafers: 'globalwafers',
      fanxuan: 'fanxuan',
      zhen_ding: 'zhen_ding',
      boully: 'boully',
      eoptolink: 'eoptolink',
      bizlink: 'bizlink',
      apac: 'apac',
      landmark: 'landmark'
    };

    const VIEW_EDGE_COLOR_MAP = {
      supply: 'rgba(56, 189, 248, 0.45)',
      affiliate: 'rgba(249, 115, 22, 0.55)',
      comp: 'rgba(239, 68, 68, 0.4)'
    };

    const nodeById = new Map(nodesArray.map(node => [node.id, node]));
    const edgeById = new Map(edgesArray.map(edge => [edge.id || `${edge.from}-${edge.to}-${edge.relation}`, edge]));
    const nodeStyleCache = new Map();
    const viewVisibilityCache = new Map();
    const adjacentNodeMap = new Map();
    const viewStateCache = new Map();

    edgesArray.forEach(edge => {
      if (!adjacentNodeMap.has(edge.from)) {
        adjacentNodeMap.set(edge.from, new Set([edge.from]));
      }
      if (!adjacentNodeMap.has(edge.to)) {
        adjacentNodeMap.set(edge.to, new Set([edge.to]));
      }
      adjacentNodeMap.get(edge.from).add(edge.to);
      adjacentNodeMap.get(edge.to).add(edge.from);
    });

    Object.entries(VIEW_CONFIG).forEach(([, config]) => {
      const coreId = config.coreId;
      if (!adjacentNodeMap.has(coreId)) {
        adjacentNodeMap.set(coreId, new Set([coreId]));
      }
      adjacentNodeMap.get(coreId).add(coreId);
    });

    // 頁面初始化
    document.addEventListener("DOMContentLoaded", () => {
      initNetwork();

      // 預設選中台積電 node
      setTimeout(() => {
        network.selectNodes(['tsmc']);
        showCompanyDetails('tsmc');
      }, 500);
    });

    // 初始化 Vis.js
    function initNetwork() {
      const container = document.getElementById("network-container");

      // 載入完整的 node 與 edge 資料
      nodesDataSet.add(nodesArray.map(node => {
        const resolvedColor = resolveGroupColor(node.group);
        return {
          ...node,
          color: {
            background: 'rgba(15, 23, 42, 0.95)',
            border: resolvedColor,
            highlight: {
              background: resolvedColor,
              border: '#ffffff'
            },
            hover: {
              background: resolvedColor,
              border: '#ffffff'
            }
          },
          borderWidth: 2,
          borderWidthSelected: 3.5,
          shape: 'dot',
          shadow: {
            enabled: true,
            color: resolvedColor,
            size: 6,
            x: 0,
            y: 0
          },
          font: {
            color: '#f8fafc',
            face: 'Inter',
            size: node.font && node.font.size ? node.font.size : 12,
            bold: node.font && node.font.bold ? node.font.bold : false
          }
        };
      }));

      // 連線顏色與目前簡化版圖例一致：上游 / 下游 / 協力轉投資 / 競爭
      const edgeColors = {
        supply: 'rgba(168, 85, 247, 0.5)',      // 上游供應
        affiliate: 'rgba(249, 115, 22, 0.55)',  // 轉投資
        comp: 'rgba(239, 68, 68, 0.4)'          // 競爭
      };

      edgesDataSet.add(edgesArray.map(edge => {
        const edgeId = edge.id || `${edge.from}-${edge.to}-${edge.relation}`;
        return {
          ...edge,
          id: edgeId,
          label: '',
          color: {
            color: edgeColors[edge.relation] || 'rgba(148, 163, 184, 0.3)',
            highlight: '#38bdf8',
            hover: '#38bdf8'
          },
          font: {
            color: '#94a3b8',
            size: 9.5,
            background: 'rgba(11, 15, 25, 0.75)',
            strokeWidth: 0,
            face: 'system-ui'
          },
          smooth: false
        };
      }));

      const data = {
        nodes: nodesDataSet,
        edges: edgesDataSet
      };

      // 物理配置參數，以確保初始排版美觀安穩
      const options = {
        nodes: {
          scaling: {
            min: 10,
            max: 40
          }
        },
        edges: {
          arrows: {
            to: {
              enabled: true,
              scaleFactor: 0.35, // 大幅縮小箭頭以避免雜亂
              type: 'arrow'
            }
          },
          color: {
            inherit: false
          },
          font: {
            align: 'middle'
          },
          hoverWidth: 1.5,
          selectionWidth: 2
        },
        interaction: {
          hover: true,
          tooltipDelay: 200,
          selectable: true,
          selectConnectedEdges: true
        },
        configure: {
          enabled: false,
          filter: false
        },
        physics: {
          enabled: true,
          timestep: 0.28,
          minVelocity: 0.75,
          maxVelocity: 24,
          adaptiveTimestep: true,
          forceAtlas2Based: {
            gravitationalConstant: -75,
            centralGravity: 0.035,
            springLength: 130,
            springConstant: 0.08,
            damping: 0.72,
            avoidOverlap: 0.55
          },
          solver: 'forceAtlas2Based',
          stabilization: {
            enabled: true,
            iterations: 220,
            updateInterval: 25,
            fit: true
          }
        }
      };

      network = new vis.Network(container, data, options);
      network.once("stabilized", () => {
        disablePhysics();
      });
      initPhysicsControls();
      initSearchControls();

      // 監聽點擊節點事件
      network.on("click", function (params) {
        if (params.nodes.length > 0) {
          const clickedNodeId = params.nodes[0];
          showCompanyDetails(clickedNodeId);
          switchToNodeView(clickedNodeId);
        } else {
          // 點擊空白處：重置為全景並關閉側邊欄
          if (currentView !== 'all') {
            switchView('all');
          }
          if (network) {
            network.setOptions({
              edges: {
                font: {
                  size: 0,
                  color: 'rgba(0,0,0,0)',
                  background: 'rgba(0,0,0,0)',
                  strokeWidth: 0
                }
              }
            });
          }
          closeSidebar();
        }
      });
    }

    function normalizeGravityValue(strength) {
      const value = Number(strength);
      return Number.isFinite(value) ? Math.min(Math.max(value, 100), 350) : 150;
    }

    function disablePhysics() {
      if (!network) return;

      if (physicsShutdownTimer) {
        clearTimeout(physicsShutdownTimer);
        physicsShutdownTimer = null;
      }

      network.stopSimulation();
      network.setOptions({
        physics: {
          enabled: false,
          stabilization: {
            enabled: false
          }
        }
      });
    }

    function schedulePhysicsShutdown(delay = 120) {
      if (!network) return;

      if (physicsShutdownTimer) {
        clearTimeout(physicsShutdownTimer);
      }

      physicsShutdownTimer = setTimeout(() => {
        disablePhysics();
      }, delay);
    }

    function applyGravitySettings(strength, options = {}) {
      if (!network) return;

      const normalizedValue = normalizeGravityValue(strength);
      const gravityStrength = -normalizedValue;
      const gravityValueEl = document.getElementById("gravity-value");
      const slider = document.getElementById("gravity-slider");
      const shouldStabilize = options.stabilize !== false;

      if (gravityValueEl) {
        gravityValueEl.innerText = String(normalizedValue);
      }

      if (slider) {
        slider.value = String(normalizedValue);
      }

      const dynamicCentralGravity = normalizedValue >= 170 ? 0.055 : normalizedValue >= 120 ? 0.045 : 0.035;
      const dynamicDamping = normalizedValue >= 170 ? 0.84 : normalizedValue >= 120 ? 0.78 : 0.72;
      const dynamicMaxVelocity = normalizedValue >= 170 ? 16 : normalizedValue >= 120 ? 20 : 24;

      network.setOptions({
        physics: {
          enabled: true,
          timestep: 0.28,
          minVelocity: 0.75,
          maxVelocity: dynamicMaxVelocity,
          adaptiveTimestep: true,
          forceAtlas2Based: {
            gravitationalConstant: gravityStrength,
            centralGravity: dynamicCentralGravity,
            springLength: 130,
            springConstant: 0.08,
            damping: dynamicDamping,
            avoidOverlap: 0.55
          },
          stabilization: {
            enabled: shouldStabilize,
            iterations: normalizedValue >= 170 ? 260 : 180,
            updateInterval: 25,
            fit: false
          }
        }
      });

      if (!shouldStabilize) {
        schedulePhysicsShutdown(80);
        return;
      }

      network.stopSimulation();
      network.stabilize(normalizedValue >= 170 ? 160 : 100);
      schedulePhysicsShutdown(120);
    }

    function updateGravity(strength, options = {}) {
      const normalizedValue = normalizeGravityValue(strength);
      pendingGravityValue = normalizedValue;

      const gravityValueEl = document.getElementById("gravity-value");
      const slider = document.getElementById("gravity-slider");
      if (gravityValueEl) {
        gravityValueEl.innerText = String(normalizedValue);
      }
      if (slider) {
        slider.value = String(normalizedValue);
      }

      if (gravityApplyTimer) {
        clearTimeout(gravityApplyTimer);
      }

      const delay = options.immediate ? 0 : 120;
      gravityApplyTimer = setTimeout(() => {
        applyGravitySettings(pendingGravityValue, options);
        gravityApplyTimer = null;
      }, delay);
    }

    function updateSearchStatus(message, count = null) {
      const statusEl = document.getElementById("search-status");
      const countEl = document.getElementById("search-count");

      if (statusEl) {
        statusEl.innerText = message;
      }

      if (countEl && count !== null) {
        countEl.innerText = String(count);
      }
    }

    function getSearchableNodes() {
      return nodesArray.filter(node => {
        const company = companyData[node.id];
        return Boolean(company && company.name);
      });
    }

    function focusNodeById(nodeId, options = {}) {
      if (!network || !nodeId) return;

      const focusNode = () => {
        network.selectNodes([nodeId]);
        network.focus(nodeId, {
          scale: 1.15,
          animation: {
            duration: 500,
            easingFunction: 'easeInOutQuad'
          }
        });
        showCompanyDetails(nodeId);
      };

      if (options.switchToDedicatedView !== false) {
        const targetView = NODE_VIEW_MAP[nodeId];
        if (targetView && targetView !== currentView) {
          switchView(targetView);
          requestAnimationFrame(() => {
            requestAnimationFrame(focusNode);
          });
          return;
        }
      }

      focusNode();
    }

    function performSearch() {
      const input = document.getElementById("search-input");
      if (!input) return;

      const keyword = input.value.trim().toLowerCase();
      const searchableNodes = getSearchableNodes();

      if (!keyword) {
        updateSearchStatus("請輸入公司名稱、股票代號或關鍵字。", 0);
        return;
      }

      const matchedNodes = searchableNodes.filter(node => {
        const company = companyData[node.id];
        const haystack = [
          node.label,
          company.name,
          company.badge,
          company.desc
        ].join(" ").toLowerCase();

        return haystack.includes(keyword);
      });

      if (matchedNodes.length === 0) {
        updateSearchStatus(`找不到與「${input.value.trim()}」相關的節點。`, 0);
        return;
      }

      const primaryMatch = matchedNodes[0];
      const targetView = NODE_VIEW_MAP[primaryMatch.id];
      focusNodeById(primaryMatch.id, { switchToDedicatedView: true });
      updateSearchStatus(
        targetView
          ? `找到 ${matchedNodes.length} 個結果，已切換到 ${companyData[primaryMatch.id].name} 的專屬視角並聚焦。`
          : `找到 ${matchedNodes.length} 個結果，已聚焦第一筆：${companyData[primaryMatch.id].name}`,
        matchedNodes.length
      );
    }

    function clearSearch() {
      const input = document.getElementById("search-input");
      if (input) {
        input.value = "";
      }
      updateSearchStatus("可搜尋目前圖上所有公司節點。", 0);
    }

    function initPhysicsControls() {
      const slider = document.getElementById("gravity-slider");
      if (!slider) return;

      updateGravity(slider.value, { immediate: true });
      slider.addEventListener("input", event => {
        updateGravity(event.target.value, { stabilize: false });
      });
      slider.addEventListener("change", event => {
        updateGravity(event.target.value, { immediate: true, stabilize: true });
      });
    }

    function initSearchControls() {
      const input = document.getElementById("search-input");
      const searchBtn = document.getElementById("search-btn");
      const clearBtn = document.getElementById("search-clear");

      if (!input || !searchBtn || !clearBtn) return;

      searchBtn.addEventListener("click", performSearch);
      clearBtn.addEventListener("click", clearSearch);
      input.addEventListener("keydown", event => {
        if (event.key === "Enter") {
          performSearch();
        }
      });
    }

    // 側邊欄渲染與展開
    function showCompanyDetails(nodeId) {
      const company = companyData[nodeId];
      if (!company) return;

      document.getElementById("detail-badge").innerText = company.badge;
      document.getElementById("detail-badge").style.backgroundColor = company.badgeBg;
      document.getElementById("detail-badge").style.color = company.badgeColor;

      document.getElementById("detail-name").innerText = company.name;
      document.getElementById("detail-desc").innerText = company.desc;
      document.getElementById("detail-role").innerText = company.role;
      document.getElementById("detail-tech").innerText = company.tech;

      const trendsSection = document.getElementById("trends-section");
      if (company.trends) {
        trendsSection.style.display = "block";
        document.getElementById("detail-trends").innerText = company.trends;
      } else {
        trendsSection.style.display = "none";
      }

      const finSection = document.getElementById("financial-section");
      if (company.financial) {
        finSection.style.display = "block";
        document.getElementById("fin-revenue").innerText = company.financial.revenue;
        document.getElementById("fin-gm").innerText = company.financial.gm;
        document.getElementById("fin-opm").innerText = company.financial.opm;
        document.getElementById("fin-eps").innerText = company.financial.eps;
      } else {
        finSection.style.display = "none";
      }

      document.getElementById("company-sidebar").classList.add("open");
    }

    // 關閉側邊欄
    function closeSidebar() {
      document.getElementById("company-sidebar").classList.remove("open");
    }

    function switchToNodeView(nodeId) {
      focusNodeById(nodeId, { switchToDedicatedView: true });
    }

    function getViewConfig(viewName) {
      return VIEW_CONFIG[viewName] || VIEW_CONFIG.all;
    }

    function getCachedNodeStyle(targetGroup) {
      if (nodeStyleCache.has(targetGroup)) {
        return nodeStyleCache.get(targetGroup);
      }

      const resolvedColor = resolveGroupColor(targetGroup);
      const style = {
        color: {
          background: 'rgba(15, 23, 42, 0.95)',
          border: resolvedColor,
          highlight: {
            background: resolvedColor,
            border: '#ffffff'
          },
          hover: {
            background: resolvedColor,
            border: '#ffffff'
          }
        },
        shadow: {
          enabled: true,
          color: resolvedColor,
          size: 6,
          x: 0,
          y: 0
        }
      };

      nodeStyleCache.set(targetGroup, style);
      return style;
    }

    function getViewVisibility(viewName) {
      if (viewVisibilityCache.has(viewName)) {
        return viewVisibilityCache.get(viewName);
      }

      const viewConfig = getViewConfig(viewName);
      const visibleEdgeIds = new Set();
      const visibleNodeIds = new Set();
      const coreId = viewConfig.coreId || 'tsmc';
      const relatedNodes = adjacentNodeMap.get(coreId) || new Set([coreId]);

      edgesArray.forEach(edge => {
        let isVisible = viewName === 'all';

        if (viewName !== 'all') {
          if (typeof viewConfig.visibleEdge === 'function') {
            isVisible = viewConfig.visibleEdge(edge);
          } else {
            isVisible = edge.from === coreId || edge.to === coreId || (relatedNodes.has(edge.from) && relatedNodes.has(edge.to));
          }

          if (isVisible && viewConfig.coreId && edge.from !== coreId && edge.to !== coreId) {
            if (!relatedNodes.has(edge.from) || !relatedNodes.has(edge.to)) {
              isVisible = false;
            }
          }
        }

        const edgeId = edge.id || `${edge.from}-${edge.to}-${edge.relation}`;
        if (isVisible) {
          visibleEdgeIds.add(edgeId);
          visibleNodeIds.add(edge.from);
          visibleNodeIds.add(edge.to);
        }
      });

      if (viewName !== 'all') {
        visibleNodeIds.add(coreId);
      }

      const result = { visibleEdgeIds, visibleNodeIds, coreId };
      viewVisibilityCache.set(viewName, result);
      return result;
    }

    function shouldShowEdgeLabel(viewName) {
      return !VIEW_BUTTON_MAP[viewName] && viewName !== 'all';
    }

    // 依據視角動態判定節點角色分類
    function getNodeGroupForView(nodeId, viewName) {
      const originalNode = nodeById.get(nodeId);
      const originalGroup = originalNode ? originalNode.group : 'con';
      const viewConfig = getViewConfig(viewName);

      if (viewName === 'all') {
        return originalGroup;
      }

      return viewConfig.roleMap[nodeId] || originalGroup;
    }

    // 切換視角篩選器
    function switchView(viewName, element) {
      const previousViewName = currentView;
      currentView = viewName;
      const viewConfig = getViewConfig(viewName);

      // 移除原有的 active Class，並賦予點擊目標
      document.querySelectorAll(".filter-btn").forEach(btn => btn.classList.remove("active"));
      if (element) {
        element.classList.add("active");
      } else if (viewConfig.buttonId) {
        const btn = document.getElementById(viewConfig.buttonId);
        if (btn) btn.classList.add("active");
      }

      const { visibleEdgeIds, visibleNodeIds, coreId } = getViewVisibility(viewName);
      const showEdgeLabel = shouldShowEdgeLabel(viewName);
      const previousState = viewStateCache.get(previousViewName) || viewStateCache.get('__last__');
      const nextNodeState = new Map();
      const nextEdgeState = new Map();
      const updatedNodes = [];
      const updatedEdges = [];

      nodesArray.forEach(node => {
        const isHidden = viewName === 'all' ? false : !visibleNodeIds.has(node.id) && node.id !== coreId;
        const targetGroup = getNodeGroupForView(node.id, viewName);
        const styleGroup = viewName === 'all' ? node.group : targetGroup;
        const targetStyle = getCachedNodeStyle(styleGroup);
        const nextState = {
          hidden: isHidden,
          group: targetGroup
        };

        nextNodeState.set(node.id, nextState);

        const previousNodeState = previousState ? previousState.nodes.get(node.id) : null;
        if (!previousNodeState || previousNodeState.hidden !== nextState.hidden || previousNodeState.group !== nextState.group) {
          updatedNodes.push({
            id: node.id,
            hidden: isHidden,
            color: targetStyle.color,
            shadow: targetStyle.shadow
          });
        }
      });

      edgesArray.forEach(edge => {
        const edgeId = edge.id || `${edge.from}-${edge.to}-${edge.relation}`;
        const isHidden = !visibleEdgeIds.has(edgeId);
        const nextState = {
          hidden: isHidden,
          relation: edge.relation,
          showLabel: showEdgeLabel
        };

        nextEdgeState.set(edgeId, nextState);

        const previousEdgeState = previousState ? previousState.edges.get(edgeId) : null;
        if (!previousEdgeState || previousEdgeState.hidden !== nextState.hidden || previousEdgeState.relation !== nextState.relation || previousEdgeState.showLabel !== nextState.showLabel) {
          let arrowsConfig = edge.arrows;
          if (edge.relation === 'comp') {
            arrowsConfig = { to: { enabled: false } };
          }

          updatedEdges.push({
            id: edgeId,
            from: edge.from,
            to: edge.to,
            hidden: isHidden,
            relation: edge.relation,
            dashes: edge.dashes,
            arrows: arrowsConfig,
            label: showEdgeLabel ? edge.label : '',
            font: showEdgeLabel ? {
              color: '#94a3b8',
              size: 9.5,
              background: 'rgba(11, 15, 25, 0.75)',
              strokeWidth: 0,
              face: 'system-ui'
            } : {
              color: 'rgba(0,0,0,0)',
              size: 0,
              background: 'rgba(0,0,0,0)',
              strokeWidth: 0,
              face: 'system-ui'
            },
            color: {
              color: VIEW_EDGE_COLOR_MAP[edge.relation] || 'rgba(148, 163, 184, 0.3)',
              highlight: '#38bdf8',
              hover: '#38bdf8'
            }
          });
        }
      });

      if (updatedNodes.length > 0) {
        nodesDataSet.update(updatedNodes);
      }
      if (updatedEdges.length > 0) {
        edgesDataSet.update(updatedEdges);
      }

      const currentState = {
        nodes: nextNodeState,
        edges: nextEdgeState,
        viewName
      };

      viewStateCache.set(viewName, currentState);
      viewStateCache.set('__last__', currentState);

      // 切換視角後停止物理模擬，避免持續重排造成卡頓
      if (network) {
        disablePhysics();
      }
    }
