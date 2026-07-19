let currentView = 'all';
const graphColors = window.colors;
const graphResolveGroupColor = window.resolveGroupColor;

const activeFilters = {
  core: true,
  eq: true,
  ai: true,
  affiliate: true,
  comp: true
};

let graphCompanyData = null;
let graphNodesArray = null;
let graphEdgesArray = null;
let graphViewDataMap = null;

let network = null;
let nodesDataSet = null;
let edgesDataSet = null;
let gravityApplyTimer = null;
let physicsShutdownTimer = null;
let pendingGravityValue = 150;
let viewPhysicsTimer = null;
let activeLabelEdgeIds = new Set();
let isCanvasDragged = false;
let canvasDragOrZoomTimer = null;

const VIEW_BUTTON_MAP = window.viewButtonMap;
const VIEW_CONFIG = window.viewConfig;
const NODE_VIEW_MAP = window.nodeViewMap;

let nodeById = null;
let edgeById = null;
const nodeStyleCache = new Map();
const viewStateCache = new Map();
let searchIndexCache = null;

let detailLoadingPromise = null;

function updateURLState() {
  if (!network) return;
  const params = new URLSearchParams(window.location.search);
  
  if (currentView && currentView !== 'all') {
    params.set('view', currentView);
  } else {
    params.delete('view');
  }
  
  const selectedNodes = network.getSelectedNodes();
  if (selectedNodes.length > 0) {
    params.set('company', selectedNodes[0]);
  } else {
    params.delete('company');
  }
  
  const newRelativePathQuery = window.location.pathname + (params.toString() ? '?' + params.toString() : '');
  history.replaceState(null, '', newRelativePathQuery);
}

function ensureCompanyDetailsLoaded() {
  if (window.companyDetails) {
    return Promise.resolve();
  }
  if (detailLoadingPromise) {
    return detailLoadingPromise;
  }
  
  detailLoadingPromise = fetch('./company-detail-data.json?v=6')
    .then(res => {
      if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
      return res.json();
    })
    .then(data => {
      window.companyDetails = data;
      detailLoadingPromise = null;
    })
    .catch(err => {
      detailLoadingPromise = null;
      throw err;
    });
  
  return detailLoadingPromise;
}

async function getCompanyDetails(nodeId) {
  try {
    await ensureCompanyDetailsLoaded();
  } catch (err) {
    console.error('無法載入詳細企業資料:', err);
  }
  
  const searchData = window.companySearchData ? window.companySearchData[nodeId] : {};
  const detailData = window.companyDetails ? window.companyDetails[nodeId] : {};
  
  return {
    ...searchData,
    ...detailData
  };
}

    const VIEW_EDGE_COLOR_MAP = {
      supply: 'rgba(56, 189, 248, 0.45)',
      affiliate: 'rgba(249, 115, 22, 0.55)',
      cooperate: 'rgba(249, 115, 22, 0.55)',
      partner: 'rgba(249, 115, 22, 0.55)',
      comp: 'rgba(239, 68, 68, 0.4)'
    };



    function showCORSWarningMask() {
      const container = document.getElementById("network-container");
      if (container) {
        container.innerHTML = `
          <div style="
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            height: 100%;
            padding: 2rem;
            color: #f8fafc;
            text-align: center;
            line-height: 1.8;
            background: rgba(15, 23, 42, 0.95);
            backdrop-filter: blur(8px);
            z-index: 1000;
            position: relative;
          ">
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#ef4444" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="margin-bottom: 1.5rem;">
              <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path>
              <line x1="12" y1="9" x2="12" y2="13"></line>
              <line x1="12" y1="17" x2="12.01" y2="17"></line>
            </svg>
            <h2 style="margin-bottom: 1rem; color: #f8fafc; font-size: 1.25rem;">本地 CORS 跨域安全限制提示</h2>
            <p style="max-width: 480px; font-size: 0.9rem; color: #94a3b8; margin-bottom: 1.5rem;">
              本網頁已進行數據與邏輯分離（JSON 化）。因瀏覽器安全政策限制，雙擊本地檔案開啟時（file:// 協議）無法讀取本地 JSON 檔案。
            </p>
            <div style="
              text-align: left;
              background: rgba(2, 6, 23, 0.7);
              border: 1px solid rgba(255, 255, 255, 0.08);
              border-radius: 8px;
              padding: 1rem;
              font-family: monospace;
              font-size: 0.85rem;
              margin-bottom: 1.5rem;
              color: #38bdf8;
              width: 100%;
              max-width: 440px;
            ">
              # 啟動本地開發伺服器步驟：<br>
              1. 打開命令提示字元或終端機<br>
              2. 切換至此專案目錄<br>
              3. 執行指令：<span style="color: #f8fafc; font-weight: bold;">python -m http.server</span><br>
              4. 在瀏覽器開啟：<span style="color: #f8fafc; font-weight: bold;">http://localhost:8000</span>
            </div>
            <p style="font-size: 0.8rem; color: #64748b;">
              ※ 未來發布到 GitHub Pages 靜態網站託管後，將無需任何設定即可直接正常運作。
            </p>
          </div>
        `;
      }
    }

    function initializeLoadedData(nodes, edges, searchData) {
      window.initData(nodes, edges);
      window.companySearchData = searchData;
      
      graphCompanyData = searchData;
      graphNodesArray = nodes;
      graphEdgesArray = edges;
      graphViewDataMap = window.viewDataMap;
      
      nodeById = new Map(graphNodesArray.map(node => [node.id, node]));
      edgeById = new Map(graphEdgesArray.map(edge => [edge.id || `${edge.from}-${edge.to}-${edge.relation}`, edge]));
      
      nodeStyleCache.clear();
      viewStateCache.clear();
      searchIndexCache = null;
    }

    // 頁面初始化
    document.addEventListener("DOMContentLoaded", async () => {
      // 1. 檢測是否為本地 file 協議
      if (window.location.protocol === 'file:') {
        showCORSWarningMask();
        return;
      }

      // 2. 非同步載入 JSON 數據
      try {
        const [nodes, edges, searchData] = await Promise.all([
          fetch('./nodes-data.json?v=6').then(res => {
            if (!res.ok) throw new Error("nodes fail");
            return res.json();
          }),
          fetch('./edges-data.json?v=6').then(res => {
            if (!res.ok) throw new Error("edges fail");
            return res.json();
          }),
          fetch('./company-search-data.json?v=6').then(res => {
            if (!res.ok) throw new Error("search fail");
            return res.json();
          })
        ]);

        // 初始化數據對照
        initializeLoadedData(nodes, edges, searchData);
      } catch (err) {
        console.error("資料載入失敗:", err);
        const container = document.getElementById("network-container");
        if (container) {
          container.innerHTML = '<div style="display:flex;align-items:center;justify-content:center;height:100%;padding:2rem;color:#f8fafc;text-align:center;line-height:1.8;">載入供應鏈 JSON 資料失敗，請確認是否以 HTTP 伺服器開啟網頁且 JSON 檔案存在。</div>';
        }
        return;
      }

      const initialized = initNetwork();

      // 行動端預設折疊控制面板
      if (window.innerWidth <= 768) {
        document.querySelector('.mobile-control-toggle')?.removeAttribute('open');
      }

      // 行動端點擊把手/標頭切換抽屜高度
      const sidebarHeader = document.querySelector(".sidebar-header");
      const drawerHandle = document.querySelector(".drawer-handle");
      const sidebar = document.getElementById("company-sidebar");
      
      const toggleMobileDrawerHeight = (event) => {
        if (!isMobileViewport()) return;
        if (event.target.classList.contains("close-btn") || event.target.closest(".close-btn")) {
          return;
        }
        const overlay = document.getElementById("sidebar-overlay");
        if (sidebar.classList.contains("half")) {
          sidebar.classList.remove("half");
          sidebar.classList.add("full");
          if (overlay) {
            overlay.classList.add("active");
          }
        } else if (sidebar.classList.contains("full")) {
          sidebar.classList.remove("full");
          sidebar.classList.add("half");
          if (overlay) {
            overlay.classList.remove("active");
          }
        }
      };
      
      if (sidebarHeader) {
        sidebarHeader.addEventListener("click", toggleMobileDrawerHeight);
      }
      if (drawerHandle) {
        drawerHandle.addEventListener("click", toggleMobileDrawerHeight);
      }

      // 手機端底抽屜（Bottom Sheet）上下滑動手勢監聽
      let touchStartY = 0;
      let touchEndY = 0;
      
      const handleTouchStart = (e) => {
        touchStartY = e.touches[0].clientY;
      };
      
      const handleTouchEnd = (e) => {
        touchEndY = e.changedTouches[0].clientY;
        const diffY = touchStartY - touchEndY; // 向上為正，向下為負
        const threshold = 50; // 滑動觸發閾值
        
        if (Math.abs(diffY) > threshold) {
          const overlay = document.getElementById("sidebar-overlay");
          if (diffY > threshold) {
            // 向上滑動：展開為 full
            if (sidebar.classList.contains("half")) {
              sidebar.classList.remove("half");
              sidebar.classList.add("full");
              if (overlay) overlay.classList.add("active");
            }
          } else {
            // 向下滑動：若為 full 則縮至 half；若為 half 則關閉
            if (sidebar.classList.contains("full")) {
              sidebar.classList.remove("full");
              sidebar.classList.add("half");
              if (overlay) overlay.classList.remove("active");
            } else if (sidebar.classList.contains("half")) {
              closeSidebar();
            }
          }
        }
      };

      if (sidebarHeader) {
        sidebarHeader.addEventListener("touchstart", handleTouchStart, { passive: true });
        sidebarHeader.addEventListener("touchend", handleTouchEnd, { passive: true });
      }
      if (drawerHandle) {
        drawerHandle.addEventListener("touchstart", handleTouchStart, { passive: true });
        drawerHandle.addEventListener("touchend", handleTouchEnd, { passive: true });
      }

      // 預設或依 URL 參數選中節點與視角
      if (initialized) {
        setTimeout(() => {
          if (!network) return;

          const params = new URLSearchParams(window.location.search);
          const urlView = params.get('view');
          const urlCompany = params.get('company');

          // 1. 套用視角
          if (urlView && VIEW_CONFIG[urlView]) {
            switchView(urlView);
          }

          // 2. 套用選中個股
          const targetCompany = urlCompany && nodeById.has(urlCompany) ? urlCompany : 'tsmc';
          
          network.selectNodes([targetCompany]);
          showCompanyDetails(targetCompany);
          
          // 平滑聚焦到該節點
          const pos = network.getPositions([targetCompany])[targetCompany];
          if (pos) {
            const offset = isMobileViewport() ? 120 : 0;
            network.moveTo({
              position: { x: pos.x, y: pos.y + offset },
              scale: 1.15,
              animation: {
                duration: 500,
                easingFunction: 'easeInOutQuad'
              }
            });
          }

          if (isMobileViewport() && targetCompany === 'tsmc' && !urlView) {
            requestAnimationFrame(() => {
              fitNetworkForMobile();
            });
          }
          
          updateURLState();
        }, 500);
      }

      // 圖例點擊篩選控制
      document.querySelectorAll(".legend-item").forEach(item => {
        item.addEventListener("click", () => {
          const filterType = item.getAttribute("data-filter");
          if (!filterType) return;
          
          activeFilters[filterType] = !activeFilters[filterType];
          
          if (activeFilters[filterType]) {
            item.classList.remove("dimmed");
          } else {
            item.classList.add("dimmed");
          }
          
          refreshCurrentView();
        });
      });

      window.addEventListener("resize", handleResponsiveLayout);

      // 離線與載入性能最佳化：在背景空閒時預加載詳細資料 JSON 檔
      if (typeof requestIdleCallback !== 'undefined') {
        requestIdleCallback(() => {
          ensureCompanyDetailsLoaded().catch(() => {});
        });
      } else {
        setTimeout(() => {
          ensureCompanyDetailsLoaded().catch(() => {});
        }, 1500);
      }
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
          selectConnectedEdges: true,
          zoomView: true,
          dragView: true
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
      
      network.on("dragStart", function () {
        isCanvasDragged = true;
        if (canvasDragOrZoomTimer) clearTimeout(canvasDragOrZoomTimer);
        // 當使用者開始拖曳圖表時，自動收合搜尋鍵盤
        const searchInput = document.getElementById("search-input");
        if (searchInput && document.activeElement === searchInput) {
          searchInput.blur();
        }
      });

      network.on("dragEnd", function () {
        canvasDragOrZoomTimer = setTimeout(() => {
          isCanvasDragged = false;
        }, 80);
      });

      network.on("zoom", function () {
        isCanvasDragged = true;
        if (canvasDragOrZoomTimer) clearTimeout(canvasDragOrZoomTimer);
        canvasDragOrZoomTimer = setTimeout(() => {
          isCanvasDragged = false;
        }, 80);
      });

      network.on("stabilizationProgress", function (params) {
        const percent = Math.round((params.iterations / params.total) * 100);
        const loadingText = document.getElementById("loading-text");
        if (loadingText) {
          loadingText.innerText = `計算排版中... ${percent}%`;
        }
      });

      network.once("stabilizationIterationsDone", () => {
        const loadingMask = document.getElementById("graph-loading-mask");
        if (loadingMask) {
          loadingMask.classList.add("fade-out");
          setTimeout(() => {
            loadingMask.style.display = 'none';
          }, 500);
        }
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
          activeLabelEdgeIds.add(edgeId);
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
        activeLabelEdgeIds.delete(edgeId);
      }

      // 監聽懸停/移出連線事件 (使用 Set 避免遍歷 500 條連線)
      network.on("hoverEdge", function (params) {
        const hoveredEdgeId = params.edge;
        const currentSelectedEdges = new Set(network.getSelectedEdges());
        
        showEdgeLabel(hoveredEdgeId);
        
        // 自癒機制：只遍歷有標籤的連線，清除其他非選取狀態的殘留標籤
        activeLabelEdgeIds.forEach(edgeId => {
          if (edgeId !== hoveredEdgeId && !currentSelectedEdges.has(edgeId)) {
            hideEdgeLabel(edgeId);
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
        activeLabelEdgeIds.forEach(edgeId => {
          if (!currentSelectedEdges.has(edgeId)) {
            hideEdgeLabel(edgeId);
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
        activeLabelEdgeIds.forEach(edgeId => {
          if (!currentSelectedEdges.has(edgeId)) {
            hideEdgeLabel(edgeId);
          }
        });
      });

      network.on("selectNode", function (params) {
        updateURLState();
      });

      network.on("deselectNode", function (params) {
        updateURLState();
      });

      network.on("click", function (params) {
        if (isCanvasDragged) return;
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
      return true;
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
          timestep: 0.2, // 稍微降低 timestep 以提高物理模擬穩定度，防止劇烈抖動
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
            enabled: false // 這裡停用 setOptions 的內部非同步穩定，避免反覆重繪卡頓
          }
        }
      });

      if (shouldStabilize) {
        // 改用非同步背景模擬，2 秒後自動靜止以釋放 CPU 資源
        network.startSimulation();
        schedulePhysicsShutdown(2000);
      } else {
        schedulePhysicsShutdown(80);
      }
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
        updateURLState();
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

      // 僅同步初始化 UI 數值，不重啟物理，保持 initNetwork 的非同步穩定流程
      const val = normalizeGravityValue(slider.value);
      pendingGravityValue = val;
      if (gravityValueEl) {
        gravityValueEl.innerText = String(val);
      }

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

      let activeItemIndex = -1;

      searchBtn.addEventListener("click", () => {
        performSearch();
        hideAutocomplete();
      });

      clearBtn.addEventListener("click", () => {
        clearSearch();
        hideAutocomplete();
      });

      input.addEventListener("keydown", event => {
        const items = autocompleteList.querySelectorAll(".autocomplete-item");
        if (autocompleteList.style.display === "block" && items.length > 0) {
          if (event.key === "ArrowDown") {
            event.preventDefault();
            activeItemIndex = (activeItemIndex + 1) % items.length;
            updateAutocompleteHighlight(items);
            return;
          } else if (event.key === "ArrowUp") {
            event.preventDefault();
            activeItemIndex = (activeItemIndex - 1 + items.length) % items.length;
            updateAutocompleteHighlight(items);
            return;
          } else if (event.key === "Escape") {
            event.preventDefault();
            hideAutocomplete();
            return;
          }
        }

        if (event.key === "Enter") {
          event.preventDefault();
          if (autocompleteList.style.display === "block" && activeItemIndex > -1 && items[activeItemIndex]) {
            items[activeItemIndex].click();
          } else {
            performSearch();
          }
          hideAutocomplete();
        }
      });

      // 監聽輸入事件以動態更新自動完成下拉選單
      input.addEventListener("input", () => {
        activeItemIndex = -1;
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
        activeItemIndex = -1;
      }

      function updateAutocompleteHighlight(items) {
        items.forEach((item, index) => {
          if (index === activeItemIndex) {
            item.classList.add("focused");
            item.scrollIntoView({ block: 'nearest' });
          } else {
            item.classList.remove("focused");
          }
        });
      }

      function renderAutocomplete(items) {
        autocompleteList.innerHTML = "";
        activeItemIndex = -1;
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

      // 當使用者滾動候選清單時，自動收合虛擬鍵盤（失焦輸入框）
      autocompleteList.addEventListener("scroll", () => {
        if (document.activeElement === input) {
          input.blur();
        }
      }, { passive: true });
    }

    // 側邊欄渲染與展開
    function isFinancialDataValid(fin) {
      if (!fin) return false;
      const values = [fin.revenue, fin.gm, fin.opm, fin.eps];
      const invalidKeywords = ["N/A", "未單獨揭露", "N/A (整體)", "N/A (代工部門)", "N/A (整體)"];
      
      const allInvalid = values.every(val => {
        if (!val) return true;
        const cleanVal = String(val).trim().toUpperCase();
        return cleanVal === "" || invalidKeywords.some(keyword => cleanVal.includes(keyword.toUpperCase()));
      });
      
      return !allInvalid;
    }

    // 側邊欄渲染與展開
    async function showCompanyDetails(nodeId) {
      const company = await getCompanyDetails(nodeId);
      if (!company) return;

      const sidebarContent = document.querySelector(".sidebar-content");
      if (sidebarContent) {
        sidebarContent.classList.add("fade");
      }

      setTimeout(() => {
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
        if (company.financial && isFinancialDataValid(company.financial)) {
          finSection.style.display = "block";
          document.getElementById("fin-revenue").innerText = company.financial.revenue;
          document.getElementById("fin-eps").innerText = company.financial.eps;

          const renderSparkline = (elementId, valueStr, historyArray, colorStart, colorEnd) => {
            const el = document.getElementById(elementId);
            if (!el) return;
            el.innerText = valueStr;
            
            const card = el.parentNode;
            let svgContainer = card.querySelector(".fin-sparkline-container");
            
            if (historyArray && historyArray.length >= 2) {
              if (!svgContainer) {
                svgContainer = document.createElement("div");
                svgContainer.className = "fin-sparkline-container";
                card.appendChild(svgContainer);
              }
              
              const width = 110;
              const height = 30;
              const padding = 3;
              
              const minVal = Math.min(...historyArray);
              const maxVal = Math.max(...historyArray);
              const valRange = maxVal - minVal === 0 ? 1 : maxVal - minVal;
              
              const points = historyArray.map((val, idx) => {
                const x = padding + (idx / (historyArray.length - 1)) * (width - padding * 2);
                const y = height - padding - ((val - minVal) / valRange) * (height - padding * 2);
                return { x, y };
              });
              
              let dPath = `M ${points[0].x} ${points[0].y}`;
              for (let i = 0; i < points.length - 1; i++) {
                const p0 = points[i];
                const p1 = points[i + 1];
                const cpX1 = p0.x + (p1.x - p0.x) / 3;
                const cpY1 = p0.y;
                const cpX2 = p0.x + 2 * (p1.x - p0.x) / 3;
                const cpY2 = p1.y;
                dPath += ` C ${cpX1} ${cpY1}, ${cpX2} ${cpY2}, ${p1.x} ${p1.y}`;
              }
              
              const dAreaPath = `${dPath} L ${points[points.length - 1].x} ${height} L ${points[0].x} ${height} Z`;
              const gradId = `sparkline-grad-${elementId}`;
              
              svgContainer.innerHTML = `
                <svg width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" style="overflow: visible;">
                  <defs>
                    <linearGradient id="${gradId}" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stop-color="${colorStart}" stop-opacity="0.45" />
                      <stop offset="100%" stop-color="${colorEnd}" stop-opacity="0" />
                    </linearGradient>
                  </defs>
                  <path d="${dAreaPath}" fill="url(#${gradId})" />
                  <path d="${dPath}" fill="none" stroke="${colorStart}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />
                  <circle cx="${points[points.length - 1].x}" cy="${points[points.length - 1].y}" r="2.5" fill="#ffffff" stroke="${colorStart}" stroke-width="1" />
                </svg>
              `;
            } else {
              if (svgContainer) {
                svgContainer.remove();
              }
            }
          };
          
          renderSparkline("fin-gm", company.financial.gm, company.financial.gm_history, "#10b981", "#10b981");
          renderSparkline("fin-opm", company.financial.opm, company.financial.opm_history, "#8b5cf6", "#8b5cf6");
          renderSparkline("fin-eps", company.financial.eps, company.financial.eps_history, "#38bdf8", "#38bdf8");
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
                } else if (edge.relation === 'cooperate' || edge.relation === 'partner') {
                  typeClass = "affiliate";
                  relationText = "合作";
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

        if (sidebarContent) {
          sidebarContent.classList.remove("fade");
        }
      }, 150);

      const sidebar = document.getElementById("company-sidebar");
      sidebar.classList.add("open");
      if (isMobileViewport()) {
        sidebar.classList.remove("full");
        sidebar.classList.add("half");
      } else {
        sidebar.classList.remove("half", "full");
      }
      const overlay = document.getElementById("sidebar-overlay");
      if (overlay && isMobileViewport()) {
        // 預設為 half 狀態時，不啟用遮罩以允許縮放與移動關係圖
        overlay.classList.remove("active");
      }
    }

    function closeSidebar() {
      const sidebar = document.getElementById("company-sidebar");
      sidebar.classList.remove("open", "half", "full");
      const overlay = document.getElementById("sidebar-overlay");
      if (overlay) {
        overlay.classList.remove("active");
      }
      if (network) {
        network.unselectAll();
      }
      if (isMobileViewport()) {
        requestAnimationFrame(() => {
          fitNetworkForMobile();
        });
      }
      updateURLState();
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
          enabled: false,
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
      // 根據圖例篩選狀態覆蓋 hidden 屬性
      computedViewState.updatedEdges.forEach(edge => {
        const original = edgeById.get(edge.id);
        if (original) {
          if (original.relation === 'comp' && !activeFilters.comp) {
            edge.hidden = true;
          }
          if ((original.relation === 'affiliate' || original.relation === 'cooperate' || original.relation === 'partner') && !activeFilters.affiliate) {
            edge.hidden = true;
          }
        }
      });

      computedViewState.updatedNodes.forEach(node => {
        const original = nodeById.get(node.id);
        if (original) {
          const isCoreObj = original.group === 'core';
          const isUpstream = ['eq', 'mat', 'tool', 'design', 'ip', 'eda', 'materials', 'equipment'].includes(original.group);
          const isDownstream = !isCoreObj && !isUpstream;
          
          if (isCoreObj && !activeFilters.core) node.hidden = true;
          if (isUpstream && !activeFilters.eq) node.hidden = true;
          if (isDownstream && !activeFilters.ai) node.hidden = true;
          
          // 如果節點被隱藏，則與之相連的連線也隱藏
          if (node.hidden) {
            computedViewState.updatedEdges.forEach(edge => {
              if (edge.from === node.id || edge.to === node.id) {
                edge.hidden = true;
              }
            });
          }
        }
      });

      if (computedViewState.updatedNodes.length > 0) {
        nodesDataSet.update(computedViewState.updatedNodes);
      }
      if (computedViewState.updatedEdges.length > 0) {
        edgesDataSet.update(computedViewState.updatedEdges);
      }

      viewStateCache.set(computedViewState.viewName, computedViewState.state);
      viewStateCache.set('__last__', computedViewState.state);
    }

    function refreshCurrentView() {
      if (!network) return;
      viewStateCache.clear();
      const computedState = computeViewState(currentView, currentView);
      applyViewState(computedState);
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

      updateURLState();
    }

function zoomGraph(scaleFactor) {
  if (!network) return;
  const currentScale = network.getScale();
  network.moveTo({
    scale: currentScale * scaleFactor,
    animation: {
      duration: 250,
      easingFunction: 'easeInOutQuad'
    }
  });
}

function resetGraphView() {
  if (!network) return;
  if (isMobileViewport()) {
    fitNetworkForMobile();
  } else {
    network.fit({
      animation: {
        duration: 500,
        easingFunction: 'easeInOutQuad'
      }
    });
  }
}

window.switchView = switchView;
window.closeSidebar = closeSidebar;
window.zoomGraph = zoomGraph;
window.resetGraphView = resetGraphView;
