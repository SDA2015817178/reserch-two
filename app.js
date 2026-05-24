const jobs = [
  {
    id: "j1",
    title: "AI 产品经理",
    company: "棱镜科技",
    initials: "LX",
    city: "上海",
    salaryMin: 24,
    salaryMax: 36,
    mode: "hybrid",
    modeLabel: "混合办公",
    level: "mid",
    levelLabel: "1-3 年",
    industry: "互联网",
    postedRank: 9,
    posted: "今天",
    match: 96,
    stage: "可投递",
    tags: ["AI 应用", "B 端产品", "数据分析"],
    pitch: "负责企业智能助手从需求洞察到上线迭代，和算法、设计、销售团队一起打磨高频业务场景。",
    highlights: ["有 0-1 产品经历优先", "熟悉埋点和增长指标", "提供导师制与季度晋升评审"],
    color: "#0f766e"
  },
  {
    id: "j2",
    title: "前端开发工程师",
    company: "晴川云",
    initials: "QC",
    city: "杭州",
    salaryMin: 18,
    salaryMax: 28,
    mode: "onsite",
    modeLabel: "到岗",
    level: "entry",
    levelLabel: "应届 / 1 年内",
    industry: "互联网",
    postedRank: 8,
    posted: "1 天前",
    match: 91,
    stage: "简历筛选",
    tags: ["React", "TypeScript", "设计系统"],
    pitch: "参与云协作平台核心工作台建设，关注组件质量、交互性能和复杂表单体验。",
    highlights: ["要求有完整项目作品", "代码评审文化成熟", "可参与内部开源组件库"],
    color: "#2e6ee8"
  },
  {
    id: "j3",
    title: "数据分析师",
    company: "启明金融",
    initials: "QM",
    city: "深圳",
    salaryMin: 20,
    salaryMax: 32,
    mode: "hybrid",
    modeLabel: "混合办公",
    level: "mid",
    levelLabel: "1-3 年",
    industry: "金融科技",
    postedRank: 7,
    posted: "2 天前",
    match: 88,
    stage: "面试中",
    tags: ["SQL", "风控", "指标体系"],
    pitch: "支持消费金融风控策略，通过用户行为、交易链路和模型表现建立稳定分析框架。",
    highlights: ["熟悉 Python 或 R", "关注业务解释性", "团队有资深风控 mentor"],
    color: "#de5b4d"
  },
  {
    id: "j4",
    title: "品牌内容运营",
    company: "海盐课堂",
    initials: "HY",
    city: "远程",
    salaryMin: 12,
    salaryMax: 20,
    mode: "remote",
    modeLabel: "远程",
    level: "entry",
    levelLabel: "应届 / 1 年内",
    industry: "教育",
    postedRank: 10,
    posted: "今天",
    match: 86,
    stage: "可投递",
    tags: ["小红书", "社群", "课程转化"],
    pitch: "负责学习型内容矩阵和社群转化活动，让课程亮点以更清晰、更可信的方式触达用户。",
    highlights: ["需要内容作品集", "远程弹性时间", "提供选题库和数据复盘模板"],
    color: "#b97914"
  },
  {
    id: "j5",
    title: "智能制造项目助理",
    company: "铸航机器人",
    initials: "ZH",
    city: "北京",
    salaryMin: 14,
    salaryMax: 22,
    mode: "onsite",
    modeLabel: "到岗",
    level: "entry",
    levelLabel: "应届 / 1 年内",
    industry: "智能制造",
    postedRank: 6,
    posted: "3 天前",
    match: 82,
    stage: "可投递",
    tags: ["项目管理", "供应链", "机器人"],
    pitch: "跟进工业机器人交付项目，协调需求确认、排期、物料和客户验收。",
    highlights: ["工科背景加分", "可接触真实产线", "重视文档和沟通能力"],
    color: "#6a5acd"
  },
  {
    id: "j6",
    title: "增长策略实习生",
    company: "折返点",
    initials: "ZD",
    city: "上海",
    salaryMin: 8,
    salaryMax: 12,
    mode: "hybrid",
    modeLabel: "混合办公",
    level: "entry",
    levelLabel: "应届 / 1 年内",
    industry: "互联网",
    postedRank: 5,
    posted: "4 天前",
    match: 78,
    stage: "已收藏",
    tags: ["A/B 测试", "用户增长", "电商"],
    pitch: "协助搭建增长实验、追踪转化漏斗，并把结论沉淀成可复用策略。",
    highlights: ["每周至少 4 天", "会 SQL 加分", "适合转正路径"],
    color: "#0d9488"
  },
  {
    id: "j7",
    title: "高级后端工程师",
    company: "北辰算力",
    initials: "BC",
    city: "北京",
    salaryMin: 35,
    salaryMax: 55,
    mode: "onsite",
    modeLabel: "到岗",
    level: "senior",
    levelLabel: "3 年以上",
    industry: "互联网",
    postedRank: 4,
    posted: "5 天前",
    match: 74,
    stage: "可投递",
    tags: ["Go", "分布式系统", "云原生"],
    pitch: "建设高并发任务调度平台，负责服务治理、资源编排和稳定性优化。",
    highlights: ["要求大规模系统经验", "技术决策空间大", "薪资可谈"],
    color: "#44515f"
  },
  {
    id: "j8",
    title: "学习体验设计师",
    company: "松果研学",
    initials: "SG",
    city: "杭州",
    salaryMin: 16,
    salaryMax: 24,
    mode: "remote",
    modeLabel: "远程",
    level: "mid",
    levelLabel: "1-3 年",
    industry: "教育",
    postedRank: 3,
    posted: "1 周前",
    match: 72,
    stage: "面试中",
    tags: ["课程设计", "用户研究", "服务设计"],
    pitch: "设计线上研学产品的学习路径、任务机制和反馈系统，提升完成率与满意度。",
    highlights: ["需要教育产品案例", "可远程协作", "重视用户访谈能力"],
    color: "#be4b7a"
  }
];

const modeText = {
  remote: "远程",
  hybrid: "混合办公",
  onsite: "到岗"
};

const state = {
  keyword: "",
  city: "all",
  salary: 0,
  sort: "match",
  selectedId: jobs[0].id,
  saved: new Set(JSON.parse(localStorage.getItem("offerflow-saved") || '["j6"]')),
  applied: new Set(JSON.parse(localStorage.getItem("offerflow-applied") || "[]"))
};

const elements = {
  searchForm: document.querySelector("#searchForm"),
  keywordInput: document.querySelector("#keywordInput"),
  citySelect: document.querySelector("#citySelect"),
  salarySelect: document.querySelector("#salarySelect"),
  sortSelect: document.querySelector("#sortSelect"),
  jobList: document.querySelector("#jobList"),
  detailPanel: document.querySelector("#detailPanel"),
  trackingList: document.querySelector("#trackingList"),
  emptyState: document.querySelector("#emptyState"),
  resetEmpty: document.querySelector("#resetEmpty"),
  clearFilters: document.querySelector("#clearFilters"),
  resultTitle: document.querySelector("#resultTitle"),
  matchedCount: document.querySelector("#matchedCount"),
  savedCount: document.querySelector("#savedCount"),
  appliedCount: document.querySelector("#appliedCount"),
  interviewCount: document.querySelector("#interviewCount"),
  toast: document.querySelector("#toast")
};

let toastTimer;

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function getCheckedValues(name) {
  return Array.from(document.querySelectorAll(`input[name="${name}"]:checked`)).map((input) => input.value);
}

function persist() {
  localStorage.setItem("offerflow-saved", JSON.stringify([...state.saved]));
  localStorage.setItem("offerflow-applied", JSON.stringify([...state.applied]));
}

function showToast(message) {
  elements.toast.textContent = message;
  elements.toast.classList.add("is-visible");
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => {
    elements.toast.classList.remove("is-visible");
  }, 1800);
}

function getFilteredJobs() {
  const modes = getCheckedValues("mode");
  const levels = getCheckedValues("level");
  const industries = getCheckedValues("industry");
  const keyword = state.keyword.trim().toLowerCase();

  const filtered = jobs.filter((job) => {
    const text = `${job.title} ${job.company} ${job.city} ${job.industry} ${job.tags.join(" ")}`.toLowerCase();
    const keywordMatch = !keyword || text.includes(keyword);
    const cityMatch = state.city === "all" || job.city === state.city;
    const salaryMatch = !state.salary || job.salaryMax >= state.salary;
    const modeMatch = modes.length === 0 || modes.includes(job.mode);
    const levelMatch = levels.length === 0 || levels.includes(job.level);
    const industryMatch = industries.length === 0 || industries.includes(job.industry);

    return keywordMatch && cityMatch && salaryMatch && modeMatch && levelMatch && industryMatch;
  });

  return filtered.sort((a, b) => {
    if (state.sort === "salary") return b.salaryMax - a.salaryMax;
    if (state.sort === "posted") return b.postedRank - a.postedRank;
    return b.match - a.match;
  });
}

function renderJobCard(job) {
  const saved = state.saved.has(job.id);
  const applied = state.applied.has(job.id);
  const stage = applied ? "已投递" : job.stage;

  return `
    <article class="job-card ${job.id === state.selectedId ? "is-active" : ""}" data-job-id="${job.id}" tabindex="0">
      <div>
        <div class="job-card-header">
          <span class="company-logo" style="background:${job.color}">${escapeHtml(job.initials)}</span>
          <div>
            <div class="job-title-row">
              <h3>${escapeHtml(job.title)}</h3>
              <span class="stage-pill">${escapeHtml(stage)}</span>
            </div>
            <div class="job-meta">
              <span class="meta-item"><svg aria-hidden="true"><use href="#icon-building"></use></svg>${escapeHtml(job.company)}</span>
              <span class="meta-item"><svg aria-hidden="true"><use href="#icon-map"></use></svg>${escapeHtml(job.city)}</span>
              <span>${escapeHtml(modeText[job.mode])}</span>
              <span>${escapeHtml(job.levelLabel)}</span>
            </div>
            <div class="job-tags">
              ${job.tags.map((tag) => `<span class="tag">${escapeHtml(tag)}</span>`).join("")}
            </div>
          </div>
        </div>
      </div>
      <div class="job-actions">
        <button class="save-button ${saved ? "is-saved" : ""}" type="button" data-save-id="${job.id}" aria-label="${saved ? "取消收藏" : "收藏职位"}" title="${saved ? "取消收藏" : "收藏职位"}">
          <svg aria-hidden="true"><use href="#icon-bookmark"></use></svg>
        </button>
        <div class="match">
          <strong>${job.match}%</strong>
          <span class="salary">${job.salaryMin}-${job.salaryMax}k</span>
          <div class="match-bar" aria-hidden="true"><span style="width:${job.match}%"></span></div>
        </div>
      </div>
    </article>
  `;
}

function renderDetails(job) {
  if (!job) {
    elements.detailPanel.innerHTML = `
      <div class="detail-placeholder">
        <img src="assets/job-market-snapshot.svg" alt="职位市场概览">
        <h2>选择一个职位</h2>
        <p>右侧会显示公司、薪资、要求和投递状态。</p>
      </div>
    `;
    return;
  }

  const saved = state.saved.has(job.id);
  const applied = state.applied.has(job.id);

  elements.detailPanel.innerHTML = `
    <div class="detail-head">
      <span class="company-logo" style="background:${job.color}">${escapeHtml(job.initials)}</span>
      <div>
        <h2>${escapeHtml(job.title)}</h2>
        <p class="detail-company">${escapeHtml(job.company)}</p>
        <div class="detail-meta">
          <span>${escapeHtml(job.city)}</span>
          <span>${escapeHtml(job.modeLabel)}</span>
          <span>${escapeHtml(job.levelLabel)}</span>
          <span class="salary">${job.salaryMin}-${job.salaryMax}k</span>
        </div>
      </div>
    </div>

    <div class="detail-tags">
      ${job.tags.map((tag) => `<span class="tag">${escapeHtml(tag)}</span>`).join("")}
    </div>

    <div class="detail-section">
      <h3>岗位摘要</h3>
      <p>${escapeHtml(job.pitch)}</p>
    </div>

    <div class="detail-section">
      <h3>匹配要点</h3>
      <ul class="highlight-list">
        ${job.highlights.map((item) => `
          <li>
            <svg aria-hidden="true"><use href="#icon-check"></use></svg>
            <span>${escapeHtml(item)}</span>
          </li>
        `).join("")}
      </ul>
    </div>

    <div class="detail-actions">
      <button class="primary-button" type="button" data-apply-id="${job.id}">
        <svg aria-hidden="true"><use href="#icon-send"></use></svg>
        ${applied ? "更新投递" : "投递简历"}
      </button>
      <button class="quick-action ${saved ? "is-saved" : ""}" type="button" data-save-id="${job.id}" aria-label="${saved ? "取消收藏" : "收藏职位"}" title="${saved ? "取消收藏" : "收藏职位"}">
        <svg aria-hidden="true"><use href="#icon-bookmark"></use></svg>
      </button>
    </div>
  `;
}

function renderTracking() {
  const tracked = jobs.filter((job) => state.applied.has(job.id) || state.saved.has(job.id) || job.stage === "面试中");

  if (tracked.length === 0) {
    elements.trackingList.innerHTML = '<p class="tracking-empty">暂无追踪中的职位。</p>';
    return;
  }

  elements.trackingList.innerHTML = tracked.slice(0, 5).map((job) => {
    const stage = state.applied.has(job.id) ? "已投递" : job.stage;
    return `
      <div class="tracking-item">
        <strong>${escapeHtml(job.title)}</strong>
        <div class="tracking-meta">
          <span>${escapeHtml(job.company)}</span>
          <span>${escapeHtml(stage)}</span>
        </div>
      </div>
    `;
  }).join("");
}

function renderStats(filteredJobs) {
  const interviewCount = jobs.filter((job) => job.stage === "面试中").length;

  elements.matchedCount.textContent = filteredJobs.length;
  elements.savedCount.textContent = state.saved.size;
  elements.appliedCount.textContent = state.applied.size;
  elements.interviewCount.textContent = interviewCount;
  elements.resultTitle.textContent = `${filteredJobs.length} 个职位`;
}

function render() {
  const filteredJobs = getFilteredJobs();
  const selectedStillVisible = filteredJobs.some((job) => job.id === state.selectedId);

  if (!selectedStillVisible && filteredJobs.length > 0) {
    state.selectedId = filteredJobs[0].id;
  }

  elements.jobList.innerHTML = filteredJobs.map(renderJobCard).join("");
  elements.emptyState.hidden = filteredJobs.length !== 0;

  const selectedJob = jobs.find((job) => job.id === state.selectedId);
  renderDetails(selectedStillVisible || filteredJobs.length > 0 ? selectedJob : null);
  renderTracking();
  renderStats(filteredJobs);
}

function resetFilters() {
  state.keyword = "";
  state.city = "all";
  state.salary = 0;
  state.sort = "match";
  elements.keywordInput.value = "";
  elements.citySelect.value = "all";
  elements.salarySelect.value = "0";
  elements.sortSelect.value = "match";
  document.querySelectorAll('.filter-panel input[type="checkbox"]').forEach((input) => {
    input.checked = true;
  });
  render();
}

elements.searchForm.addEventListener("submit", (event) => {
  event.preventDefault();
  state.keyword = elements.keywordInput.value;
  state.city = elements.citySelect.value;
  state.salary = Number(elements.salarySelect.value);
  render();
});

elements.keywordInput.addEventListener("input", () => {
  state.keyword = elements.keywordInput.value;
  render();
});

elements.citySelect.addEventListener("change", () => {
  state.city = elements.citySelect.value;
  render();
});

elements.salarySelect.addEventListener("change", () => {
  state.salary = Number(elements.salarySelect.value);
  render();
});

elements.sortSelect.addEventListener("change", () => {
  state.sort = elements.sortSelect.value;
  render();
});

document.querySelectorAll('.filter-panel input[type="checkbox"]').forEach((input) => {
  input.addEventListener("change", render);
});

elements.jobList.addEventListener("click", (event) => {
  const saveButton = event.target.closest("[data-save-id]");
  if (saveButton) {
    toggleSaved(saveButton.dataset.saveId);
    return;
  }

  const card = event.target.closest("[data-job-id]");
  if (card) {
    state.selectedId = card.dataset.jobId;
    render();
  }
});

elements.jobList.addEventListener("keydown", (event) => {
  if (event.key !== "Enter" && event.key !== " ") return;
  const card = event.target.closest("[data-job-id]");
  if (!card) return;
  event.preventDefault();
  state.selectedId = card.dataset.jobId;
  render();
});

elements.detailPanel.addEventListener("click", (event) => {
  const saveButton = event.target.closest("[data-save-id]");
  if (saveButton) {
    toggleSaved(saveButton.dataset.saveId);
    return;
  }

  const applyButton = event.target.closest("[data-apply-id]");
  if (applyButton) {
    state.applied.add(applyButton.dataset.applyId);
    persist();
    render();
    showToast("已记录投递状态");
  }
});

function toggleSaved(id) {
  if (state.saved.has(id)) {
    state.saved.delete(id);
    showToast("已取消收藏");
  } else {
    state.saved.add(id);
    showToast("已加入收藏");
  }
  persist();
  render();
}

elements.clearFilters.addEventListener("click", resetFilters);
elements.resetEmpty.addEventListener("click", resetFilters);

render();
