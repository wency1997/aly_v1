const bannerData = [0, 1, 2];
const feedData = {
  英: [
    { title: "英国商科申请怎么选校？", desc: "G5、王爱曼华梯队定位与风险分散" },
    { title: "英国一年制硕士值不值得读？", desc: "就业回报率与读博路径对比" },
  ],
  美: [
    { title: "美国 CS 申请背景提升路线", desc: "科研/实习组合拳，提升竞争力" },
    { title: "美研申请季时间规划模板", desc: "标化、文书、推荐信节奏拆解" },
  ],
  澳: [
    { title: "澳洲八大申请难度排名", desc: "不同 GPA 区间的冲刺建议" },
    { title: "澳洲留学预算一览", desc: "学费+生活费+奖学金策略" },
  ],
  港新: [
    { title: "港新商科最热项目盘点", desc: "NUS/NTU/HKU 申请门槛变化" },
    { title: "港新理工科录取趋势", desc: "背景优先级和软背景打法" },
  ],
};
const countryCopy = {
  uk: {
    name: "英国留学",
    heroTitle: "一年硕士热门国家",
    heroSubtitle: "快速拿名校学历，提升竞争力",
    heroBtn: "测测我适不适合英国",
    why: ["学制短，硕士通常1年完成", "名校集中，全球认可度高", "教育体系成熟", "毕业后有海外工作窗口"],
    features: [
      { title: "升学路径优势", desc: "本科 → 硕士1年完成\n可快速完成学历升级\n适合时间成本敏感人群" },
      { title: "名校冲刺路径", desc: "可申请QS前100院校\n双非背景也有机会冲刺名校\n实现学历跃迁" },
      { title: "转专业路径", desc: "商科 / 传媒 / 管理支持跨申\n转赛道空间大" },
      { title: "就业过渡路径", desc: "毕业后可留英求职\n可作为国际工作跳板" },
    ],
    fit: ["想快速拿硕士", "想冲名校", "想转专业", "想短期提升学历"],
    path: ["本科直申", "预科", "国际大一", "硕士直申"],
    majors: ["商科", "金融", "计算机", "AI", "传媒", "教育", "设计"],
    career: ["回国进入大厂/金融/咨询", "留英工作", "作为跳板去其他国家", "考公/体制"],
    cta: ["测测适合的英国院校", "获取1对1选校方案", "添加顾问咨询"],
  },
  au: {
    name: "澳洲留学",
    heroTitle: "留学+就业双路径国家",
    heroSubtitle: "读书与发展一步到位",
    heroBtn: "获取专属方案",
    why: ["世界排名院校多", "毕业可申请工作签证", "生活环境优质", "路径清晰"],
    features: [
      { title: "留学+就业路径", desc: "留学 → 工签 → 就业\n路径清晰稳定" },
      { title: "名校稳定录取", desc: "QS排名高\n录取机制相对稳定" },
      { title: "工签优势", desc: "毕业后可获得2–5年工作时间\n就业机会更充足" },
      { title: "专业导向路径", desc: "IT / 护理 / 教育 / 工程\n就业导向明确" },
    ],
    fit: ["想就业", "想长期发展", "想稳上名校"],
    path: ["本科", "预科", "国际大一", "硕士", "专升硕"],
    majors: ["商科", "IT", "工程", "护理", "教育"],
    career: ["留澳工作", "海外发展", "回国就业"],
    cta: ["获取澳洲方案", "测试可申院校"],
  },
  nz: {
    name: "新西兰留学",
    heroTitle: "高性价比留学国家",
    heroSubtitle: "安全、稳定、发展清晰",
    heroBtn: "测评适合度",
    why: ["教育体系优质", "社会安全", "成本较低", "工签灵活"],
    features: [
      { title: "稳健留学路径", desc: "申请难度适中\n成功率高" },
      { title: "工签衔接路径", desc: "毕业后可工作\n不限制雇主" },
      { title: "家庭友好路径", desc: "配偶可工作\n子女可入学" },
      { title: "性价比路径", desc: "成本低\n回报稳定" },
    ],
    fit: ["注重安全", "家庭规划", "稳健路线"],
    path: ["本科", "硕士", "PGD", "理工学院"],
    majors: ["教育", "IT", "商科", "护理", "设计"],
    career: ["本地就业", "稳定发展", "回国发展"],
    cta: ["获取留学方案", "免费评估"],
  },
  ca: {
    name: "加拿大留学",
    heroTitle: "就业导向型留学国家",
    heroSubtitle: "学历与能力双提升",
    heroBtn: "查看适合路径",
    why: ["教育质量高", "注重实践", "多元文化", "路径灵活"],
    features: [
      { title: "就业导向路径", desc: "强实习\n重实践" },
      { title: "灵活升学路径", desc: "本科 / 硕士 / College\n可转学分" },
      { title: "技能提升路径", desc: "数据 / IT / 工程\n就业更强" },
      { title: "成本控制路径", desc: "性价比高" },
    ],
    fit: ["想就业", "想实用技能", "预算可控"],
    path: ["本科", "硕士", "College"],
    majors: ["商科", "IT", "工程", "数据"],
    career: ["就业", "回国发展", "深造"],
    cta: ["获取加拿大方案", "测评院校"],
  },
  hk: {
    name: "香港留学",
    heroTitle: "高效读研热门地区",
    heroSubtitle: "离家近，节奏快",
    heroBtn: "查看院校",
    why: ["距离近", "学制短", "国际化", "回国认可高"],
    features: [
      { title: "高效升学路径", desc: "硕士周期短\n快速就业" },
      { title: "名校冲刺路径", desc: "港前三院校\n认可度高" },
      { title: "低适应成本", desc: "文化接近\n生活便利" },
      { title: "回国发展路径", desc: "校招优势\n求职便利" },
    ],
    fit: ["想读硕士", "想快速就业", "想回国发展"],
    path: ["硕士直申", "背景提升"],
    majors: ["商科", "金融", "传媒", "数据"],
    career: ["回国就业", "留港工作", "海外发展"],
    cta: ["测试可申院校", "获取方案"],
  },
  us: {
    name: "美国留学",
    heroTitle: "顶尖院校+专业选择广",
    heroSubtitle: "适合想冲刺Top院校与深度背景提升的人群",
    heroBtn: "测测我适不适合美国",
    why: ["顶尖院校集中", "专业选择范围广", "科研/实习资源丰富", "路径多样但竞争激烈"],
    features: [
      { title: "科研/实习资源", desc: "适合做深度背景提升\n更利于申请顶尖项目" },
      { title: "专业选择广", desc: "CS/数据/商科/工程等\n可选方向丰富" },
    ],
    fit: ["目标Top院校", "愿意投入时间做背景提升", "追求更高上限"],
    path: ["本科", "硕士", "直博/硕博连读"],
    majors: ["计算机", "数据科学", "金融", "工程", "公共政策"],
    career: ["海外就业", "回国就业", "继续深造"],
    cta: ["获取美国方案", "免费评估"],
  },
};

const schoolData = [
  { name: "帝国理工学院", logo: "IC", country: "英国", qs: 6, city: "伦敦", tuition: "约38-45万/年", major: "优势专业：计算机、电子工程、金融科技" },
  { name: "曼彻斯特大学", logo: "UoM", country: "英国", qs: 32, city: "曼彻斯特", tuition: "约28-36万/年", major: "优势专业：商科、材料、教育学" },
  { name: "南加州大学", logo: "USC", country: "美国", qs: 65, city: "洛杉矶", tuition: "约42-55万/年", major: "优势专业：传媒、CS、公共政策" },
  { name: "悉尼大学", logo: "USYD", country: "澳洲", qs: 19, city: "悉尼", tuition: "约26-38万/年", major: "优势专业：会计、法学、生物医学" },
  { name: "新加坡国立大学", logo: "NUS", country: "港新", qs: 8, city: "新加坡", tuition: "约20-34万/年", major: "优势专业：计算机、数据科学、EE" },
  { name: "香港大学", logo: "HKU", country: "港新", qs: 17, city: "香港", tuition: "约18-30万/年", major: "优势专业：法学、建筑、传媒" },
];

const slides = document.getElementById("slides");
const dots = document.getElementById("bannerDots");
const bannerPrev = document.getElementById("bannerPrev");
const bannerNext = document.getElementById("bannerNext");
let currentBanner = 0;
let bannerTimer = null;

function renderBannerDots() {
  dots.innerHTML = bannerData
    .map((_, idx) => `<span class="${idx === currentBanner ? "active" : ""}" data-index="${idx}"></span>`)
    .join("");
}

function moveBanner() {
  slides.style.transform = `translateX(-${currentBanner * 100}%)`;
  renderBannerDots();
}

function nextBanner() {
  currentBanner = (currentBanner + 1) % bannerData.length;
  moveBanner();
}

function prevBanner() {
  currentBanner = (currentBanner - 1 + bannerData.length) % bannerData.length;
  moveBanner();
}

function startBannerAutoPlay() {
  if (bannerTimer) clearInterval(bannerTimer);
  bannerTimer = setInterval(nextBanner, 3500);
}

renderBannerDots();
startBannerAutoPlay();

bannerNext?.addEventListener("click", () => {
  nextBanner();
  startBannerAutoPlay();
});

bannerPrev?.addEventListener("click", () => {
  prevBanner();
  startBannerAutoPlay();
});

dots.addEventListener("click", (event) => {
  const target = event.target;
  if (!target.dataset.index) return;
  currentBanner = Number(target.dataset.index);
  moveBanner();
  startBannerAutoPlay();
});

// country entrance now shows all 6 cards in one page

const countryTabs = document.getElementById("countryTabs");
const feedList = document.getElementById("feedList");

function renderFeed(country) {
  if (!feedList) return;
  feedList.innerHTML = feedData[country]
    .map(
      (item) => `
      <article class="feed-item">
        <h4>${item.title}</h4>
        <p>${item.desc}</p>
      </article>
    `
    )
    .join("");
}

if (countryTabs) {
  countryTabs.addEventListener("click", (event) => {
    const target = event.target;
    if (target.tagName !== "BUTTON") return;
    [...countryTabs.querySelectorAll("button")].forEach((btn) => btn.classList.remove("active"));
    target.classList.add("active");
    renderFeed(target.dataset.country);
  });

  renderFeed("英");
}

const schoolList = document.getElementById("schoolList");
const countryFilter = document.getElementById("countryFilter");
const rankFilter = document.getElementById("rankFilter");

function rankLevel(qs) {
  if (qs <= 50) return "50";
  if (qs <= 100) return "100";
  return "200";
}

function renderSchools() {
  const c = countryFilter.value;
  const r = rankFilter.value;
  const filtered = schoolData.filter((item) => {
    const byCountry = c === "all" || item.country === c;
    const byRank = r === "all" || rankLevel(item.qs) === r;
    return byCountry && byRank;
  });

  schoolList.innerHTML = filtered
    .map(
      (school) => `
      <article class="school-card">
        <div class="school-head">
          <div class="badge">${school.logo}</div>
          <div>
            <h4>${school.name} · QS ${school.qs}</h4>
            <p>${school.country}｜${school.city}｜学费：${school.tuition}</p>
          </div>
        </div>
        <p class="major">${school.major}</p>
        <div class="school-actions">
          <button data-open-form="true">历年录取分数线</button>
          <button data-open-form="true">我能上这所学校吗</button>
        </div>
      </article>
    `
    )
    .join("");
}

countryFilter.addEventListener("change", renderSchools);
rankFilter.addEventListener("change", renderSchools);
renderSchools();

const pages = [...document.querySelectorAll(".page")];
const navItems = [...document.querySelectorAll(".nav-item[data-target]")];
const phoneShell = document.querySelector(".phone-shell");
const detailTitle = document.getElementById("detailTitle");
const countryDetail = document.getElementById("countryDetail");
let currentCountry = "uk";

function setPage(pageName) {
  pages.forEach((p) => p.classList.toggle("active", p.dataset.page === pageName));
  navItems.forEach((item) => item.classList.toggle("active", item.dataset.target === pageName));
  phoneShell.classList.toggle("consult-view", pageName === "consult");
}

function renderCountryDetail(countryKey) {
  const data = countryCopy[countryKey];
  if (!data || !countryDetail) return;
  currentCountry = countryKey;
  if (detailTitle) detailTitle.textContent = data.name;

  const mkList = (arr) => `<ul class="detail-list">${arr.map((x) => `<li>${x}</li>`).join("")}</ul>`;
  const mkInline = (arr) => arr.map((x) => `<span>${x}</span>`).join("");
  const mkFeatures = (arr) =>
    `<div class="feature-grid">${arr
      .map((f) => `<div class="feature-item"><strong>${f.title}</strong><span>${String(f.desc).replaceAll("\n", "<br/>")}</span></div>`)
      .join("")}</div>`;

  countryDetail.innerHTML = `
    <section class="detail-section detail-hero">
      <h2>${data.heroTitle}</h2>
      <p>${data.heroSubtitle}</p>
      <button class="hero-cta" data-open-form="true">${data.heroBtn}</button>
    </section>

    <section class="detail-section">
      <h3>为什么选择这个国家</h3>
      ${mkList(data.why || [])}
    </section>

    <section class="detail-section">
      <h3>⭐ 产品特色</h3>
      ${mkFeatures(data.features || [])}
    </section>

    <section class="detail-section">
      <h3>适合人群</h3>
      ${mkList(data.fit || [])}
    </section>

    <section class="detail-section">
      <h3>申请路径</h3>
      ${mkList(data.path || [])}
    </section>

    <section class="detail-section">
      <h3>热门专业</h3>
      <div class="cc-tags">${mkInline(data.majors || [])}</div>
    </section>

    <section class="detail-section">
      <h3>毕业发展</h3>
      ${mkList(data.career || [])}
    </section>

    <section class="detail-section">
      <h3>CTA 转化区</h3>
      <div class="cta-area">
        <button class="cta-primary" data-open-form="true">${(data.cta && data.cta[0]) || "免费测评"}</button>
        <div class="cta-row">
          <button class="cta-secondary" data-open-form="true">${(data.cta && data.cta[1]) || "获取1对1方案"}</button>
          <button class="cta-wechat" type="button" id="detailWechat">${(data.cta && data.cta[2]) || "添加顾问咨询"}</button>
        </div>
      </div>
    </section>
  `;

  const detailWechatBtn = document.getElementById("detailWechat");
  if (detailWechatBtn) {
    detailWechatBtn.addEventListener("click", () => {
      alert("请添加顾问微信：Study-Official（演示）");
    });
  }
}

document.getElementById("bottomNav").addEventListener("click", (event) => {
  const target = event.target.closest("[data-target], [data-open-form]");
  if (!target) return;
  if (target.dataset.target) {
    setPage(target.dataset.target);
  }
  if (target.dataset.openForm) openModal();
});

document.querySelectorAll("[data-page-link='school']").forEach((el) =>
  el.addEventListener("click", () => setPage("school"))
);

document.body.addEventListener("click", (event) => {
  const jumpTarget = event.target.closest("[data-target-page]");
  if (!jumpTarget) return;
  event.preventDefault();
  setPage(jumpTarget.dataset.targetPage);
  window.scrollTo({ top: 0, behavior: "smooth" });
});

document.body.addEventListener("click", (event) => {
  const c = event.target.closest("[data-country]");
  if (!c) return;
  event.preventDefault();
  const key = c.dataset.country;
  const regionByCountry = {
    uk: "london",
    hk: "hongkong",
    au: "sydney",
    ca: "toronto",
    nz: "auckland",
    us: "new-york",
  };
  localStorage.setItem("packing:lastCountry", key);
  localStorage.setItem("packing:lastRegion", regionByCountry[key] || "");
  localStorage.setItem("packing:lastUserType", localStorage.getItem("packing:lastUserType") || "研究生");
  renderCountryDetail(key);
  setPage("country");
  window.scrollTo({ top: 0, behavior: "smooth" });
});

document.body.addEventListener("click", (event) => {
  const t = event.target.closest("[data-open-packing='true']");
  if (!t) return;
  event.preventDefault();

  const regionByCountry = {
    uk: "london",
    hk: "hongkong",
    au: "sydney",
    ca: "toronto",
    nz: "auckland",
    us: "new-york",
  };

  const country = localStorage.getItem("packing:lastCountry") || "uk";
  const region =
    localStorage.getItem("packing:lastRegion") || regionByCountry[country] || "london";
  const userType = localStorage.getItem("packing:lastUserType") || "研究生";

  const qs = new URLSearchParams({
    country,
    region,
    userType,
  });

  // local demo path: use index.html so the browser renders HTML
  window.location.href = `./pages/packing-checklist/index.html?${qs.toString()}`;
});

const modalMask = document.getElementById("modalMask");
const closeModalBtn = document.getElementById("closeModal");
const openFormBtn = document.getElementById("openForm");
const stepTip = document.getElementById("stepTip");
const steps = [...document.querySelectorAll(".step")];
const prevStepBtn = document.getElementById("prevStep");
const nextStepBtn = document.getElementById("nextStep");
const intentCountry = document.getElementById("intentCountry");
const gpaOptions = document.getElementById("gpaOptions");
const mockAuth = document.getElementById("mockAuth");
const mobile = document.getElementById("mobile");
const intentError = document.getElementById("intentError");
const mobileError = document.getElementById("mobileError");
const stepProgress = document.getElementById("stepProgress");
const goWechat = document.getElementById("goWechat");
const finishSuccess = document.getElementById("finishSuccess");

let step = 1;

const stepTips = {
  1: "第1步：选择意向国家（可多选）",
  2: "第2步：填写当前学校和年级",
  3: "第3步：选择当前成绩区间",
  4: "第4步：授权手机号，提交需求",
  5: "已提交成功"
};

function updateStepView() {
  steps.forEach((item) => item.classList.toggle("active", Number(item.dataset.step) === step));
  stepTip.textContent = stepTips[step];
  prevStepBtn.style.visibility = step === 1 ? "hidden" : "visible";
  if (step === 4) nextStepBtn.textContent = "提交需求";
  else if (step < 4) nextStepBtn.textContent = "下一步";
  else nextStepBtn.textContent = "完成";

  // update progress bar (step 1~4)
  const p = Math.min(step, 4);
  [...stepProgress.querySelectorAll(".p")].forEach((el) => {
    const s = Number(el.dataset.p);
    el.classList.toggle("active", s <= p);
  });
}

function openModal() {
  modalMask.classList.remove("hidden");
  step = 1;
  intentError.classList.add("hidden");
  mobileError.classList.add("hidden");
  // reset selections (keep input values for convenience? here reset for demo)
  [...intentCountry.querySelectorAll("button")].forEach((b) => b.classList.remove("selected"));
  [...gpaOptions.querySelectorAll("button")].forEach((b) => b.classList.remove("selected"));
  mobile.value = "";
  updateStepView();
  // focus first step area (mobile friendly)
  intentCountry.scrollIntoView({ block: "nearest" });
}

function closeModal() {
  modalMask.classList.add("hidden");
}

openFormBtn.addEventListener("click", openModal);
closeModalBtn.addEventListener("click", closeModal);
modalMask.addEventListener("click", (event) => {
  if (event.target === modalMask) closeModal();
});

document.body.addEventListener("click", (event) => {
  const trigger = event.target.closest("[data-open-form='true']");
  if (trigger) {
    if (trigger.tagName === "A") event.preventDefault();
    openModal();
  }
});

intentCountry.addEventListener("click", (event) => {
  if (event.target.tagName === "BUTTON") {
    event.target.classList.toggle("selected");
  }
});

gpaOptions.addEventListener("click", (event) => {
  if (event.target.tagName === "BUTTON") {
    [...gpaOptions.querySelectorAll("button")].forEach((btn) => btn.classList.remove("selected"));
    event.target.classList.add("selected");
  }
});

mockAuth.addEventListener("click", () => {
  mobile.value = "138****2027";
  mobileError.classList.add("hidden");
});

prevStepBtn.addEventListener("click", () => {
  if (step > 1) {
    step -= 1;
    updateStepView();
  }
});

nextStepBtn.addEventListener("click", () => {
  if (step === 1) {
    const selected = [...intentCountry.querySelectorAll("button.selected")];
    if (selected.length === 0) {
      intentError.classList.remove("hidden");
      return;
    }
    intentError.classList.add("hidden");
    step = 2;
    updateStepView();
    return;
  }

  if (step === 4) {
    if (!mobile.value || mobile.value.trim().length < 6) {
      mobileError.classList.remove("hidden");
      mobile.focus();
      return;
    }

    // success state
    step = 5;
    updateStepView();
    return;
  }

  if (step < 4) {
    step += 1;
    updateStepView();
    return;
  }

  // step 5
  closeModal();
});

goWechat.addEventListener("click", () => {
  alert("请添加顾问微信：Study-Official（演示）\n提交后资深规划师会通过企业微信与您对接。");
  closeModal();
});

finishSuccess.addEventListener("click", closeModal);

const profileWechat = document.getElementById("profileWechat");
if (profileWechat) {
  profileWechat.addEventListener("click", (e) => {
    e.preventDefault();
    alert("请添加顾问微信：Study-Official（演示）");
  });
}

updateStepView();
