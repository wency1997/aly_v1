(() => {
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

  const params = new URLSearchParams(window.location.search);
  const country = params.get("country") || "uk";
  const region = params.get("region") || defaultRegion(country);
  const userType = params.get("userType") || "研究生";

  const storageKey = `packing-checklist:${country}:${region}:${userType}`;

  const categories = getDefaultCategories();

  const elGroups = $("#pcGroups");
  const elContacts = $("#pcContacts");

  const elDone = $("#pcDone");
  const elTotal = $("#pcTotal");

  const btnCancelAll = $("#pcCancelAll");
  const btnReset = $("#pcReset");
  // 添加自定义物品功能（按钮+弹窗）已在 HTML 中移除，这里不再初始化。

  let state = loadState();

  init();

  function defaultRegion(c) {
    const map = {
      uk: "london",
      hk: "hongkong",
      au: "sydney",
      ca: "toronto",
      nz: "auckland",
      us: "new-york",
    };
    return map[c] || "london";
  }

  function getDefaultCategories() {
    return [
      {
        id: "immigration",
        title: "入境资料类",
        items: [
          "机票及行程单",
          "护照：首页及签证页（原件&复印件）",
          "学校录取 Offer / CAS",
          "签证",
          "签证确认函",
          "学位证、毕业证、成绩单（原件/复印件/翻译件）",
          "语言成绩单",
          "证件照",
          "住宿合同、住宿费支付凭证",
          "体检报告（如需要）",
          "结核检测报告（如需要）",
          "作品集（如需要）",
          "紧急联系人信息",
        ],
      },
      {
        id: "finance",
        title: "资金及证明类",
        items: ["银行存款证明", "信用卡 / 储蓄卡", "少量当地现金", "学费支付凭证"],
      },
      {
        id: "clothes",
        title: "衣物类",
        items: [
          "短袖",
          "长袖",
          "毛衣",
          "外套",
          "羽绒服",
          "袜子",
          "内衣裤",
          "正装",
          "鞋子",
          "鞋垫",
          "拖鞋",
          "冲锋衣",
          "牛仔裤",
        ],
      },
      {
        id: "electronics",
        title: "电子产品类",
        items: [
          "手机",
          "平板",
          "笔记本电脑",
          "转换插头",
          "充电器 / 数据线",
          "移动硬盘",
          "多功能插板",
          "电话卡及取卡针",
          "摄影器材（可选）",
          "耳机",
        ],
      },
      {
        id: "meds",
        title: "药品类",
        items: [
          "感冒药",
          "肠胃药",
          "眼药水",
          "抗过敏药",
          "止疼药",
          "消炎药",
          "烫伤药",
          "跌打损伤药",
          "中成药",
          "处方药（需备注说明书）",
        ],
      },
      {
        id: "life",
        title: "生活用品类",
        items: [
          "口罩",
          "隐形眼镜",
          "备用眼镜",
          "护理液",
          "一次性酒精湿巾",
          "洗漱用品",
          "美妆护肤品",
          "小电器",
          "颈枕",
          "笔",
          "行李牌",
        ],
      },
      {
        id: "other",
        title: "其他",
        items: ["专业书籍", "专业工具", "驾照", "身份证（原件&复印件）", "备用照片", "个人习惯用品"],
      },
    ];
  }

  function init() {
    renderGroups();
    renderContacts();
    updateProgress();

    const pcTagline = $("#pcTagline");
    if (pcTagline) {
      const countryLabel = countryLabelMap(country);
      pcTagline.textContent = `国家：${countryLabel}｜地区：${region}｜身份：${userType}`;
    }

    btnCancelAll?.addEventListener("click", () => {
      state.items.forEach((it) => (it.checked = false));
      saveState();
      renderGroups();
      updateProgress();
    });

    btnReset?.addEventListener("click", () => {
      state = makeDefaultState();
      saveState();
      renderGroups();
      updateProgress();
    });

    $("#pcShare")?.addEventListener("click", () => alert("演示：转发"));
    $("#pcPoster")?.addEventListener("click", () => alert("演示：生成海报"));

    $("#pcBack")?.addEventListener("click", () => {
      window.location.href = "../../index.html";
    });
  }

  function countryLabelMap(key) {
    const map = {
      uk: "英国",
      hk: "香港",
      au: "澳洲",
      ca: "加拿大",
      nz: "新西兰",
      us: "美国",
    };
    return map[key] || key;
  }

  function makeDefaultState() {
    const items = [];
    categories.forEach((c) => {
      c.items.forEach((label, idx) => {
        items.push({
          id: `${c.id}-${idx}`,
          name: label,
          categoryId: c.id,
          important: label.includes("护照") || label.includes("签证") || label.includes("Offer") || label.includes("CAS"),
          checked: false,
          isCustom: false,
        });
      });
    });

    return { items };
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(storageKey);
      if (!raw) return makeDefaultState();
      const parsed = JSON.parse(raw);
      if (!parsed || !Array.isArray(parsed.items)) return makeDefaultState();
      return parsed;
    } catch {
      return makeDefaultState();
    }
  }

  function saveState() {
    localStorage.setItem(storageKey, JSON.stringify(state));
  }

  function renderGroups() {
    if (!elGroups) return;

    const grouped = new Map();
    categories.forEach((c) => grouped.set(c.id, []));
    state.items.forEach((it) => {
      if (!grouped.has(it.categoryId)) grouped.set(it.categoryId, []);
      grouped.get(it.categoryId).push(it);
    });

    elGroups.innerHTML = categories
      .map((cat, idx) => {
        const items = grouped.get(cat.id) || [];
        const checkedCount = items.filter((x) => x.checked).length;
        const total = items.length;
        const open = idx === 0 ? "open" : "";
        const itemHtml = items
          .map((it) => {
            const checkedClass = it.checked ? "pc-item-checked" : "";
            const importantHtml = it.important ? `<span class="pc-important">重要</span>` : "";
            return `
              <div class="pc-item ${checkedClass}" data-item-id="${it.id}">
                <label class="pc-switch" aria-label="勾选${escapeAttr(it.name)}">
                  <input type="checkbox" ${it.checked ? "checked" : ""} aria-label="勾选" />
                  <span class="pc-switch-track" aria-hidden="true"></span>
                </label>
                <div class="pc-item-name">
                  ${escapeHtml(it.name)}${importantHtml}
                </div>
                <button class="pc-del" type="button" aria-label="删除" data-del-id="${it.id}">
                  ×
                </button>
              </div>
            `;
          })
          .join("");

        return `
          <details class="pc-group" ${open}>
            <summary>
              <span>${escapeHtml(cat.title)}</span>
              <span class="pc-group-summary-right">${checkedCount}/${total} 已勾选</span>
            </summary>
            <div class="pc-items">${itemHtml}</div>
          </details>
        `;
      })
      .join("");

    // bind events
    $$(".pc-item input[type='checkbox']").forEach((cb) => {
      cb.addEventListener("change", (e) => {
        const row = e.target.closest(".pc-item");
        const id = row?.dataset.itemId;
        const checked = e.target.checked;
        const item = state.items.find((x) => x.id === id);
        if (!item) return;
        item.checked = checked;
        saveState();
        renderGroups();
        updateProgress();
      });
    });

    $$(".pc-del").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.delId;
        state.items = state.items.filter((x) => x.id !== id);
        saveState();
        renderGroups();
        updateProgress();
      });
    });
  }

  function updateProgress() {
    if (!elDone || !elTotal) return;
    const total = state.items.length;
    const done = state.items.filter((x) => x.checked).length;
    elDone.textContent = String(done);
    elTotal.textContent = String(total);
  }

  function renderContacts() {
    if (!elContacts) return;

    const list = getContactList();
    elContacts.innerHTML = `
      <h3>各国大使馆 / 领事馆联系方式</h3>
      ${list
        .map((x) => {
          const isCurrent = x.key === country;
          const title = isCurrent ? `${x.title}（当前）` : x.title;
          return `<div class="pc-contact-item"><b>${escapeHtml(title)}</b><br/>${escapeHtml(x.note)}</div>`;
        })
        .join("")}
    `;
  }

  function getContactList() {
    const base = [
      { key: "uk", title: "英国（伦敦）", note: "建议：使用使馆/领事馆官网查询最新电话与紧急联系人（示例占位）。" },
      { key: "hk", title: "香港", note: "建议：通过领事/香港相关官方渠道获取紧急联系方式（示例占位）。" },
      { key: "au", title: "澳洲（悉尼）", note: "建议：优先查看使领馆官网的紧急联络电话/邮箱（示例占位）。" },
      { key: "ca", title: "加拿大（多伦多）", note: "建议：拨打官方热线/查询领事服务页面获取最新联系方式（示例占位）。" },
      { key: "nz", title: "新西兰（奥克兰）", note: "建议：使用官方领事服务页面获取紧急联系方式（示例占位）。" },
      { key: "us", title: "美国（纽约）", note: "建议：查询使馆/领事服务官网获取紧急联系信息（示例占位）。" },
    ];
    // keep all
    return base;
  }

  function escapeHtml(str) {
    return String(str)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#039;");
  }

  function escapeAttr(str) {
    return escapeHtml(str);
  }
})();

