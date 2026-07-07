let currentView = 'all';
const graphColors = window.colors;
const graphResolveGroupColor = window.resolveGroupColor;
const graphCompanyData = window.companySearchData;
const graphNodesArray = window.nodesArray;
const graphEdgesArray = window.edgesArray;
const graphViewDataMap = window.viewDataMap;

let network = null;
let nodesDataSet = null;
let edgesDataSet = null;
let gravityApplyTimer = null;
let physicsShutdownTimer = null;
let pendingGravityValue = 150;
let viewPhysicsTimer = null;

const VIEW_BUTTON_MAP = window.viewButtonMap;
const VIEW_CONFIG = window.viewConfig;
const NODE_VIEW_MAP = window.nodeViewMap;

function getCompanyDetails(nodeId) {
  return {
    ...window.companySearchData[nodeId],
    ...window.companyDetails[nodeId]
  };
}

    const VIEW_EDGE_COLOR_MAP = {
      supply: 'rgba(56, 189, 248, 0.45)',
      affiliate: 'rgba(249, 115, 22, 0.55)',
      comp: 'rgba(239, 68, 68, 0.4)'
    };

    const nodeById = new Map(graphNodesArray.map(node => [node.id, node]));
    const edgeById = new Map(graphEdgesArray.map(edge => [edge.id || `${edge.from}-${edge.to}-${edge.relation}`, edge]));
    const nodeStyleCache = new Map();
    const viewStateCache = new Map();
    let searchIndexCache = null;

    // 頁面初始化
    document.addEventListener("DOMContentLoaded", () => {
      const initialized = initNetwork();

      // 行動端預設折疊控制面板
      if (window.innerWidth <= 768) {
        document.querySelector('.mobile-control-toggle')?.removeAttribute('open');
      }

      // 預設選中台積電 node
      if (initialized) {
        setTimeout(() => {
          if (!network) {
            return;
          }
          network.selectNodes(['tsmc']);
          showCompanyDetails('tsmc');
          if (window.innerWidth <= 768) {
            requestAnimationFrame(() => {
              fitNetworkForMobile();
            });
          }
        }, 500);
      }

      window.addEventListener("resize", handleResponsiveLayout);
    });

    // 初始化 Vis.js
    function initNetwork() {
      if (!window.vis || !window.vis.DataSet || !window.vis.Network) {
        console.error('vis-network 載入失敗，無法初始化關係圖');
        const container = document.getElementById("network-container");
        if (container) {
          container.innerHTML = '<div style="display:flex;align-items:center;justify-content:center;height:100%;padding:2rem;color:#f8fafc;text-align:center;line-height:1.8;">無法載入關係圖套件，請確認網路連線，或改用可連外網路環境重新開啟。</div>';
        }
        return false;
      }

      nodesDataSet = new window.vis.DataSet();
      edgesDataSet = new window.vis.DataSet();

      const container = document.getElementById("network-container");

      const initialViewData = graphViewDataMap[currentView] || graphViewDataMap.all;

      // 載入初始視角的 node 與 edge 資料
      nodesDataSet.add(initialViewData.nodes.map(node => {
        const baseStyle = getCachedNodeStyle(node.id);
        return {
          ...node,
          color: baseStyle.color,
          borderWidth: baseStyle.borderWidth,
          borderWidthSelected: baseStyle.borderWidthSelected,
          shape: baseStyle.shape,
          shadow: baseStyle.shadow,
          font: baseStyle.font
        };
      }));

      // 連線顏色與目前簡化版圖例一致：上游 / 下游 / 協力轉投資 / 競爭
      const edgeColors = {
        supply: 'rgba(168, 85, 247, 0.5)',      // 上游供應
        affiliate: 'rgba(249, 115, 22, 0.55)',  // 轉投資
        comp: 'rgba(239, 68, 68, 0.4)'          // 競爭
      };

      const initialUniqueEdges = [];
      const initialSeenEdgeIds = new Set();
      initialViewData.edges.forEach(edge => {
        const edgeId = edge.id || `${edge.from}-${edge.to}-${edge.relation}`;
        if (!initialSeenEdgeIds.has(edgeId)) {
          initialSeenEdgeIds.add(edgeId);
          initialUniqueEdges.push({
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
          });
        }
      });
      edgesDataSet.add(initialUniqueEdges);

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

      // 輔助函數：顯示連線標籤
      function showEdgeLabel(edgeId) {
        const originalEdge = edgeById.get(edgeId);
        if (originalEdge && originalEdge.label) {
          edgesDataSet.update({
            id: edgeId,
            label: originalEdge.label,
            font: {
              color: '#94a3b8',
              size: 10,
              background: 'rgba(11, 15, 25, 0.9)',
              strokeWidth: 0,
              face: 'system-ui'
            }
          });
        }
      }

      // 輔助函數：隱藏連線標籤
      function hideEdgeLabel(edgeId) {
        edgesDataSet.update({
          id: edgeId,
          label: '',
          font: {
            color: 'rgba(0,0,0,0)',
            size: 0,
            background: 'rgba(0,0,0,0)',
            strokeWidth: 0,
            face: 'system-ui'
          }
        });
      }

      // 監聽懸停/移出連線事件 (含防遲滯與自癒機制)
      network.on("hoverEdge", function (params) {
        const hoveredEdgeId = params.edge;
        const currentSelectedEdges = new Set(network.getSelectedEdges());
        
        showEdgeLabel(hoveredEdgeId);
        
        // 自癒機制：當懸停於新連線時，清除其他非選取狀態的殘留標籤
        edgesDataSet.forEach(edge => {
          if (edge.id !== hoveredEdgeId && !currentSelectedEdges.has(edge.id)) {
            if (edge.label !== '') {
              hideEdgeLabel(edge.id);
            }
          }
        });
      });

      network.on("blurEdge", function (params) {
        const edgeId = params.edge;
        if (!shouldShowEdgeLabel(currentView)) {
          if (!network.getSelectedEdges().includes(edgeId)) {
            hideEdgeLabel(edgeId);
          }
        }
      });

      // 當滑鼠離開整個畫布時，清除所有非選取連線的標籤，防邊緣滯留
      container.addEventListener("mouseleave", () => {
        const currentSelectedEdges = new Set(network.getSelectedEdges());
        edgesDataSet.forEach(edge => {
          if (!currentSelectedEdges.has(edge.id)) {
            hideEdgeLabel(edge.id);
          }
        });
      });

      // 監聽選中/取消選中連線事件 (支援行動端觸控點擊顯示標籤)
      network.on("selectEdge", function (params) {
        params.edges.forEach(edgeId => {
          showEdgeLabel(edgeId);
        });
      });

      network.on("deselectEdge", function (params) {
        const currentSelectedEdges = new Set(network.getSelectedEdges());
        edgesDataSet.forEach(edge => {
          if (!currentSelectedEdges.has(edge.id)) {
            hideEdgeLabel(edge.id);
          }
        });
      });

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

    function isMobileViewport() {
      return window.innerWidth <= 768;
    }

    function fitNetworkForMobile() {
      if (!network || !isMobileViewport()) return;

      network.fit({
        animation: {
          duration: 350,
          easingFunction: 'easeInOutQuad'
        },
        padding: {
          top: 96,
          right: 24,
          bottom: 260,
          left: 24
        }
      });
    }

    function handleResponsiveLayout() {
      if (!network) return;

      if (isMobileViewport()) {
        requestAnimationFrame(() => {
          fitNetworkForMobile();
        });
      }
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

    function cancelViewPhysicsReflow() {
      if (viewPhysicsTimer) {
        clearTimeout(viewPhysicsTimer);
        viewPhysicsTimer = null;
      }
    }

    function shouldReflowDedicatedView(viewName, previousViewName) {
      return Boolean(
        viewName &&
        viewName !== 'all' &&
        !VIEW_BUTTON_MAP[viewName] &&
        viewName !== previousViewName
      );
    }

    function runDedicatedViewPhysicsReflow(viewName) {
      if (!network) return;

      cancelViewPhysicsReflow();

      const viewConfig = getViewConfig(viewName);
      const coreId = viewConfig.coreId;
      const visibleNodeIds = Array.from(getViewVisibility(viewName).visibleNodeIds);

      nodesDataSet.update(
        visibleNodeIds.map(nodeId => {
          const targetGroup = getNodeGroupForView(nodeId, viewName);
          const viewStyle = getNodeStyle(nodeId, targetGroup);
          return {
            id: nodeId,
            fixed: nodeId === coreId ? { x: true, y: true } : false,
            group: targetGroup,
            color: viewStyle.color,
            borderWidth: viewStyle.borderWidth,
            borderWidthSelected: viewStyle.borderWidthSelected,
            shape: viewStyle.shape,
            shadow: viewStyle.shadow,
            font: viewStyle.font
          };
        })
      );

      updateGravity(pendingGravityValue, { immediate: true, stabilize: false });

      viewPhysicsTimer = setTimeout(() => {
        updateGravity(pendingGravityValue, { immediate: true, stabilize: true });
        viewPhysicsTimer = setTimeout(() => {
          nodesDataSet.update(
            visibleNodeIds.map(nodeId => {
              const targetGroup = getNodeGroupForView(nodeId, viewName);
              const viewStyle = getNodeStyle(nodeId, targetGroup);
              return {
                id: nodeId,
                fixed: false,
                group: targetGroup,
                color: viewStyle.color,
                borderWidth: viewStyle.borderWidth,
                borderWidthSelected: viewStyle.borderWidthSelected,
                shape: viewStyle.shape,
                shadow: viewStyle.shadow,
                font: viewStyle.font
              };
            })
          );
          viewPhysicsTimer = null;
        }, 180);
      }, 20);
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
      return graphNodesArray.filter(node => {
        const company = graphCompanyData[node.id];
        return Boolean(company && company.name);
      });
    }

    function buildSearchIndex() {
      return getSearchableNodes().map(node => {
        const company = graphCompanyData[node.id];
        const searchableText = [
          node.label,
          company.name,
          company.badge,
          company.desc
        ]
          .filter(Boolean)
          .join(" ")
          .toLowerCase();

        return {
          id: node.id,
          searchableText
        };
      });
    }

    function getSearchIndex() {
      if (!searchIndexCache) {
        searchIndexCache = buildSearchIndex();
      }

      return searchIndexCache;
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
        if (isMobileViewport()) {
          requestAnimationFrame(() => {
            fitNetworkForMobile();
          });
        }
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
      const searchIndex = getSearchIndex();

      if (!keyword) {
        updateSearchStatus("請輸入公司名稱、股票代號或關鍵字。", 0);
        return;
      }

      const matchedNodes = searchIndex
        .filter(entry => entry.searchableText.includes(keyword))
        .map(entry => nodeById.get(entry.id))
        .filter(Boolean);

      if (matchedNodes.length === 0) {
        updateSearchStatus(`找不到與「${input.value.trim()}」相關的節點。`, 0);
        return;
      }

      const primaryMatch = matchedNodes[0];
      const targetView = NODE_VIEW_MAP[primaryMatch.id];
      focusNodeById(primaryMatch.id, { switchToDedicatedView: true });
      updateSearchStatus(
        targetView
          ? `找到 ${matchedNodes.length} 個結果，已切換到 ${graphCompanyData[primaryMatch.id].name} 的專屬視角並聚焦。`
          : `找到 ${matchedNodes.length} 個結果，已聚焦第一筆：${graphCompanyData[primaryMatch.id].name}`,
        matchedNodes.length
      );
    }

    function clearSearch() {
      const input = document.getElementById("search-input");
      if (input) {
        input.value = "";
      }
      updateSearchStatus("可搜尋目前圖上所有公司節點。", 0);
      if (isMobileViewport()) {
        requestAnimationFrame(() => {
          fitNetworkForMobile();
        });
      }
    }

    function initPhysicsControls() {
      const slider = document.getElementById("gravity-slider");
      const gravityValueEl = document.getElementById("gravity-value");
      if (!slider) return;

      updateGravity(slider.value, { immediate: true });
      slider.addEventListener("input", event => {
        const val = normalizeGravityValue(event.target.value);
        if (gravityValueEl) {
          gravityValueEl.innerText = String(val);
        }
      });
      slider.addEventListener("change", event => {
        updateGravity(event.target.value, { immediate: true, stabilize: true });
      });
    }

    function initSearchControls() {
      const input = document.getElementById("search-input");
      const searchBtn = document.getElementById("search-btn");
      const clearBtn = document.getElementById("search-clear");
      const autocompleteList = document.getElementById("search-autocomplete-list");

      if (!input || !searchBtn || !clearBtn || !autocompleteList) return;

      searchBtn.addEventListener("click", () => {
        performSearch();
        hideAutocomplete();
      });

      clearBtn.addEventListener("click", () => {
        clearSearch();
        hideAutocomplete();
      });

      input.addEventListener("keydown", event => {
        if (event.key === "Enter") {
          performSearch();
          hideAutocomplete();
        }
      });

      // 監聽輸入事件以動態更新自動完成下拉選單
      input.addEventListener("input", () => {
        const query = input.value.trim().toLowerCase();
        if (!query) {
          hideAutocomplete();
          return;
        }

        const searchIndex = getSearchIndex();
        const matched = searchIndex.filter(entry => 
          entry.searchableText.includes(query)
        );

        if (matched.length === 0) {
          hideAutocomplete();
          return;
        }

        renderAutocomplete(matched.slice(0, 6)); // 最多顯示 6 筆
      });

      // 點擊空白處隱藏選單
      document.addEventListener("click", (event) => {
        if (!input.contains(event.target) && !autocompleteList.contains(event.target)) {
          hideAutocomplete();
        }
      });

      function hideAutocomplete() {
        autocompleteList.style.display = "none";
        autocompleteList.innerHTML = "";
      }

      function renderAutocomplete(items) {
        autocompleteList.innerHTML = "";
        items.forEach(item => {
          const company = graphCompanyData[item.id];
          if (!company) return;

          const div = document.createElement("div");
          div.className = "autocomplete-item";
          div.innerHTML = `
            <span class="autocomplete-name">${company.name}</span>
            <span class="autocomplete-badge" style="background-color: ${company.badgeBg}; color: ${company.badgeColor};">${company.badge}</span>
          `;

          div.addEventListener("click", () => {
            input.value = company.name;
            hideAutocomplete();
            
            // 直接聚焦到該節點並展示詳情
            focusNodeById(item.id, { switchToDedicatedView: true });
            showCompanyDetails(item.id);
          });

          autocompleteList.appendChild(div);
        });
        autocompleteList.style.display = "block";
      }
    }

    // 側邊欄渲染與展開
    async function showCompanyDetails(nodeId) {
      const company = await getCompanyDetails(nodeId);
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

      // 渲染關聯企業快捷跳轉區塊
      const relatedSection = document.getElementById("related-companies-section");
      const relatedContainer = document.getElementById("related-companies-container");
      
      if (relatedSection && relatedContainer) {
        relatedContainer.innerHTML = "";
        
        // 查找所有與此公司相連的連線關係
        const relatedRelations = [];
        graphEdgesArray.forEach(edge => {
          if (edge.from === nodeId || edge.to === nodeId) {
            const isFrom = edge.from === nodeId;
            const targetId = isFrom ? edge.to : edge.from;
            const targetNode = nodeById.get(targetId);
            const targetCompany = graphCompanyData[targetId];
            
            if (targetNode && targetCompany) {
              let typeClass = "";
              let relationText = "";
              
              if (edge.relation === 'supply') {
                if (isFrom) {
                  typeClass = "supply-down";
                  relationText = "下游";
                } else {
                  typeClass = "supply-up";
                  relationText = "上游";
                }
              } else if (edge.relation === 'affiliate') {
                typeClass = "affiliate";
                relationText = "協力";
              } else if (edge.relation === 'comp') {
                typeClass = "comp";
                relationText = "競爭";
              }
              
              relatedRelations.push({
                id: targetId,
                name: targetCompany.name,
                typeClass,
                relationText
              });
            }
          }
        });
        
        // 去重
        const seenTargetIds = new Set();
        const uniqueRelations = relatedRelations.filter(rel => {
          if (seenTargetIds.has(rel.id)) return false;
          seenTargetIds.add(rel.id);
          return true;
        });

        // 依關係進行排序：上游 -> 下游 -> 協力 -> 競爭
        const relationOrder = {
          'supply-up': 1,
          'supply-down': 2,
          'affiliate': 3,
          'comp': 4
        };
        uniqueRelations.sort((a, b) => {
          const orderA = relationOrder[a.typeClass] || 99;
          const orderB = relationOrder[b.typeClass] || 99;
          return orderA - orderB;
        });

        if (uniqueRelations.length > 0) {
          relatedSection.style.display = "block";
          uniqueRelations.forEach(rel => {
            const pill = document.createElement("div");
            pill.className = "related-company-pill";
            pill.innerHTML = `
              <span class="related-dot ${rel.typeClass}"></span>
              <span>${rel.name}</span>
              <span class="related-relation">(${rel.relationText})</span>
            `;
            
            pill.addEventListener("click", () => {
              focusNodeById(rel.id, { switchToDedicatedView: true });
              showCompanyDetails(rel.id);
            });
            
            relatedContainer.appendChild(pill);
          });
        } else {
          relatedSection.style.display = "none";
        }
      }

      document.getElementById("company-sidebar").classList.add("open");
      const overlay = document.getElementById("sidebar-overlay");
      if (overlay && isMobileViewport()) {
        overlay.classList.add("active");
      }
    }

    function closeSidebar() {
      document.getElementById("company-sidebar").classList.remove("open");
      const overlay = document.getElementById("sidebar-overlay");
      if (overlay) {
        overlay.classList.remove("active");
      }
      if (isMobileViewport()) {
        requestAnimationFrame(() => {
          fitNetworkForMobile();
        });
      }
    }

    function switchToNodeView(nodeId) {
      focusNodeById(nodeId, { switchToDedicatedView: true });
    }

    function getViewConfig(viewName) {
      return VIEW_CONFIG[viewName] || VIEW_CONFIG.all;
    }

    function getNodeStyle(nodeId, groupName = null) {
      const originalNode = nodeById.get(nodeId) || {};
      const resolvedGroup = groupName || originalNode.group || 'con';
      const resolvedColor = graphResolveGroupColor(resolvedGroup);
      const originalFont = originalNode.font || {};

      return {
        color: {
          background: 'rgba(15, 23, 42, 0.95)',
          border: resolvedColor,
          highlight: {
            background: 'rgba(15, 23, 42, 0.95)',
            border: '#ffffff'
          },
          hover: {
            background: 'rgba(15, 23, 42, 0.95)',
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
          size: originalFont.size || 12,
          bold: Boolean(originalFont.bold)
        }
      };
    }

    function getCachedNodeStyle(nodeId) {
      if (nodeStyleCache.has(nodeId)) {
        return nodeStyleCache.get(nodeId);
      }

      const style = getNodeStyle(nodeId);
      nodeStyleCache.set(nodeId, style);
      return style;
    }

    function getViewVisibility(viewName) {
      const viewData = graphViewDataMap[viewName] || graphViewDataMap.all;
      return {
        visibleEdgeIds: new Set(viewData.edges.map(edge => edge.id || `${edge.from}-${edge.to}-${edge.relation}`)),
        visibleNodeIds: new Set(viewData.visibleNodeIds || viewData.nodes.map(node => node.id)),
        coreId: viewData.coreId || 'tsmc'
      };
    }

    function shouldShowEdgeLabel(viewName) {
      return false;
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

    function computeViewState(viewName, previousViewName) {
      const { visibleEdgeIds, visibleNodeIds, coreId } = getViewVisibility(viewName);
      const showEdgeLabel = shouldShowEdgeLabel(viewName);
      const previousState = viewStateCache.get(previousViewName) || viewStateCache.get('__last__');
      const nextNodeState = new Map();
      const nextEdgeState = new Map();
      const updatedNodes = [];
      const updatedEdges = [];

      graphNodesArray.forEach(node => {
        const isHidden = viewName === 'all' ? false : !visibleNodeIds.has(node.id) && node.id !== coreId;
        const targetGroup = getNodeGroupForView(node.id, viewName);
        const targetStyle = getNodeStyle(node.id, targetGroup);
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
            group: targetGroup,
            color: targetStyle.color,
            borderWidth: targetStyle.borderWidth,
            borderWidthSelected: targetStyle.borderWidthSelected,
            shape: targetStyle.shape,
            shadow: targetStyle.shadow,
            font: targetStyle.font
          });
        }
      });

      graphEdgesArray.forEach(edge => {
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

      return {
        viewName,
        updatedNodes,
        updatedEdges,
        state: {
          nodes: nextNodeState,
          edges: nextEdgeState,
          viewName
        }
      };
    }

    function applyViewState(computedViewState) {
      if (computedViewState.updatedNodes.length > 0) {
        nodesDataSet.update(computedViewState.updatedNodes);
      }
      if (computedViewState.updatedEdges.length > 0) {
        edgesDataSet.update(computedViewState.updatedEdges);
      }

      viewStateCache.set(computedViewState.viewName, computedViewState.state);
      viewStateCache.set('__last__', computedViewState.state);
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

      const computedViewState = computeViewState(viewName, previousViewName);
      applyViewState(computedViewState);

      // 專屬視角做一次短暫 physics 重排，其餘視角仍維持直接關閉 physics
      if (network) {
        if (shouldReflowDedicatedView(viewName, previousViewName)) {
          runDedicatedViewPhysicsReflow(viewName);
        } else {
          cancelViewPhysicsReflow();
          disablePhysics();
        }
      }

      if (isMobileViewport()) {
        requestAnimationFrame(() => {
          fitNetworkForMobile();
        });
      }
    }

window.switchView = switchView;
window.closeSidebar = closeSidebar;
