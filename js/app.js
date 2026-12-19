// Main Interactive Application Logic — Hospital Information Center Engineer Prep
(function () {
  'use strict';

  const STORAGE_KEY = 'hit_interview_prep_v1';
  const I18N = window.I18N;
  const JD = window.JD_DATA;
  const QUESTIONS = window.QUESTIONS_DATA;
  const DOMAIN = window.DOMAIN_DATA;
  const PROMPTS = window.PROMPT_ENGINE;

  const defaultState = {
    lang: 'dual',
    theme: 'light',
    qStatus: {},
    qNotes: {},
    qChecks: {},
    fcKnown: {},
    mockHistory: [],
    promptCfg: {
      lang: 'bilingual',
      mode: 'panel',
      level: 'standard',
      major: '澳大利亚国立大学（ANU）计算机硕士（AI与软件工程方向）；本科英语学士（专八 TEM-8、商务英语翻译中级）',
      stack: 'Java & SQL（最顺手的工程主力）, Python, TypeScript / JavaScript, PostgreSQL (含 pgvector), SQLAlchemy, FastAPI, RESTful API, JWT, WebSocket, PyTorch, nanoGPT, Hugging Face Datasets, sentence-transformers, React Native / Expo, Git, Docker / Compose, JUnit, CI/CD',
      project: '① Stuverse 跨校全栈团队平台（以简历全栈为基：React Native + FastAPI + PostgreSQL/pgvector + JWT + Docker Compose；本人深耕最深：多对多建表 + Posts 分页/屏蔽校验/逻辑软删除 + 60s SHA-256 Ticket 全栈 WebSocket 实时推送与前端 ChatProvider 未读红点 + 核心 PR 联调集成）；② ANU 机器学习实验（NanoGPT `train.bin/val.bin` 17 组配比 ~90h，全量 PPL 26.34→21.23 及 4 类误差分析；Flow Matching sinusoidal time embedding + Euler ODE D=2/8/32 稳定性对比及 MeanFlow 延伸）；③ 智源 BAAI 实习（开发网页内容监控系统 + FlagOS/国创中心跨部门对接 + 非洲联盟外籍专家英文接待）；④ 建行北京分行 2 年（跨行支付金融系统测试验收与流程梳理 + 一线服务）；⑤ 简历 Java 课程作业备考（UniSocial-Secure & GenericLink-Java）',
      hitExp: 'no'
    }
  };

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return structuredClone(defaultState);
      const parsed = JSON.parse(raw);
      const mergedPromptCfg = { ...defaultState.promptCfg, ...(parsed.promptCfg || {}) };
      if (!mergedPromptCfg.major) mergedPromptCfg.major = defaultState.promptCfg.major;
      if (
        !mergedPromptCfg.project ||
        mergedPromptCfg.project.includes('JWT 鉴权 + sentence-transformers') ||
        mergedPromptCfg.project.includes('推荐与 Docker 为队友主写')
      ) {
        mergedPromptCfg.project = defaultState.promptCfg.project;
      }
      if (
        mergedPromptCfg.stack === 'Python, SQL, PyTorch, LangChain' ||
        mergedPromptCfg.stack === 'Java & SQL（最顺手的工程主力）, PostgreSQL, Python（团队全栈/监控脚本/课程实验）, TypeScript / React Native, FastAPI, SQLAlchemy, WebSocket, PyTorch, Hugging Face Datasets, Git / PR Review, JUnit 5' ||
        (mergedPromptCfg.stack && mergedPromptCfg.stack.startsWith('Java（工程主力）'))
      ) {
        mergedPromptCfg.stack = defaultState.promptCfg.stack;
      }
      return {
        ...structuredClone(defaultState),
        ...parsed,
        promptCfg: mergedPromptCfg
      };
    } catch {
      return structuredClone(defaultState);
    }
  }

  const state = loadState();
  window.APP_LANG = state.lang;

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch { /* ignore quota errors */ }
  }

  // Runtime UI state (non-persisted)
  const ui = {
    tab: 'dashboard',
    // Question bank filters
    qSearch: '',
    qTrack: 'all',
    qReq: 'all',
    qStatusFilter: 'all',
    selectedQId: QUESTIONS[0].id,
    revealedAnswers: {},
    // Practice timer
    timerRemaining: QUESTIONS[0].timeSec || 120,
    timerRunning: false,
    timerInterval: null,
    // Domain hub
    domainSubtab: 'arch',
    selectedArchNodeId: 'his',
    fcFilter: 'all',
    fcFlipped: {},
    // Mock simulator
    mockSession: null, // { presetKey, presetName, items: [{question, answer, rating, elapsedSec}], idx, probeShown, hintsShown, finished, qStartTs }
    mockTimerInterval: null,
    mockRemaining: 120,
    // 6-Minute Post-PPT Sprint simulator
    sprint6Session: null, // { setName, items: [{question, answer, rating, elapsedSec}], idx, probeShown, answerShown, finished, qElapsed, totalLeft }
    sprint6Interval: null,
    // Speech recognition
    recognition: null,
    recordingTarget: null // 'question' | 'mock' | 'sprint6' | null
  };

  // ================= UTILITIES =================
  function t(key) {
    return I18N.t(I18N.ui[key], state.lang);
  }
  function bi(obj, opts) {
    return I18N.renderBilingual(obj, state.lang, opts);
  }
  function esc(str) {
    return I18N.escapeHtml(str);
  }

  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById('toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 2400);
  }

  async function copyText(text, customMsg) {
    try {
      await navigator.clipboard.writeText(text);
      showToast(customMsg || t('copiedToast'));
    } catch {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
      showToast(customMsg || t('copiedToast'));
    }
  }

  function formatTime(sec) {
    const s = Math.max(0, Math.floor(sec));
    const m = Math.floor(s / 60);
    const r = s % 60;
    return `${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}`;
  }

  function stopAllTimersAndVoice() {
    if (ui.timerInterval) {
      clearInterval(ui.timerInterval);
      ui.timerInterval = null;
      ui.timerRunning = false;
    }
    if (ui.mockTimerInterval) {
      clearInterval(ui.mockTimerInterval);
      ui.mockTimerInterval = null;
    }
    if (ui.sprint6Interval) {
      clearInterval(ui.sprint6Interval);
      ui.sprint6Interval = null;
    }
    stopVoice();
  }

  // ================= SPEECH TO TEXT =================
  function startOrToggleVoice(target, langCode, onTranscriptAppend) {
    if (ui.recognition && ui.recordingTarget === target) {
      stopVoice();
      return;
    }
    stopVoice();

    const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRec) {
      showToast(t('voiceUnsupported'));
      return;
    }
    const rec = new SpeechRec();
    rec.lang = langCode;
    rec.continuous = true;
    rec.interimResults = false;

    rec.onresult = (event) => {
      let added = '';
      for (let i = event.resultIndex; i < event.results.length; i++) {
        if (event.results[i].isFinal) {
          added += event.results[i][0].transcript;
        }
      }
      if (added) onTranscriptAppend(added);
    };
    rec.onerror = () => {
      stopVoice();
    };
    rec.onend = () => {
      ui.recognition = null;
      ui.recordingTarget = null;
      updateVoiceButtons();
    };

    try {
      rec.start();
      ui.recognition = rec;
      ui.recordingTarget = target;
      updateVoiceButtons();
    } catch {
      showToast(t('voiceUnsupported'));
    }
  }

  function stopVoice() {
    if (ui.recognition) {
      try { ui.recognition.stop(); } catch { /* ignore */ }
      ui.recognition = null;
      ui.recordingTarget = null;
      updateVoiceButtons();
    }
  }

  function updateVoiceButtons() {
    document.querySelectorAll('.voice-btn').forEach((btn) => {
      const target = btn.dataset.voiceTarget;
      const isRec = ui.recordingTarget === target;
      btn.classList.toggle('recording', isRec);
      btn.textContent = isRec ? `● ${t('voiceStop')}` : `🎙 ${t('voiceStart')}`;
    });
  }

  // ================= CHROME RENDERING =================
  function applyTheme() {
    document.documentElement.setAttribute('data-theme', state.theme);
    const icon = document.getElementById('theme-icon');
    if (icon) icon.textContent = state.theme === 'dark' ? '☀' : '☾';
  }

  function syncHeaderText() {
    document.getElementById('ui-brand-title').textContent = t('brandTitle');
    document.getElementById('ui-brand-sub').textContent = t('brandSub');
    document.getElementById('nav-dashboard').textContent = t('navDashboard');
    document.getElementById('nav-sprint6').textContent = t('navSprint6');
    document.getElementById('nav-questions').textContent = t('navQuestions');
    document.getElementById('nav-mock').textContent = t('navMock');
    document.getElementById('nav-domain').textContent = t('navDomain');
    document.getElementById('nav-prompt').textContent = t('navPrompt');
    document.getElementById('footer-reset-btn').textContent = t('resetProgress');

    document.querySelectorAll('.lang-btn').forEach((b) => {
      b.classList.toggle('active', b.dataset.lang === state.lang);
    });
    document.querySelectorAll('.nav-tab').forEach((b) => {
      b.classList.toggle('active', b.dataset.tab === ui.tab);
    });
  }

  function switchTab(tab, opts = {}) {
    stopAllTimersAndVoice();
    ui.tab = tab;
    if (opts.qTrack) ui.qTrack = opts.qTrack;
    if (opts.qReq) {
      ui.qReq = opts.qReq;
      ui.qTrack = 'all';
    }
    if (tab === 'questions') {
      const filtered = getFilteredQuestions();
      if (filtered.length && !filtered.some((q) => q.id === ui.selectedQId)) {
        ui.selectedQId = filtered[0].id;
      }
      const curQ = QUESTIONS.find((q) => q.id === ui.selectedQId);
      ui.timerRemaining = curQ ? curQ.timeSec : 120;
    }
    syncHeaderText();
    renderMain();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // ================= VIEW 1: DASHBOARD =================
  function renderDashboard() {
    const totalQ = QUESTIONS.length;
    const masteredQ = QUESTIONS.filter((q) => state.qStatus[q.id] === 'mastered').length;
    const practicedQ = QUESTIONS.filter((q) => state.qStatus[q.id] === 'mastered' || state.qStatus[q.id] === 'review' || (state.qNotes[q.id] && state.qNotes[q.id].trim())).length;
    const knownFc = DOMAIN.flashcards.filter((c) => state.fcKnown[c.id]).length;
    const mockCount = state.mockHistory.length;

    const reqProgressHtml = JD.requirements.map((req) => {
      const qs = QUESTIONS.filter((q) => q.req === req.id);
      const done = qs.filter((q) => state.qStatus[q.id] === 'mastered').length;
      const pct = qs.length ? Math.round((done / qs.length) * 100) : 0;
      return `
        <div class="progress-row">
          <div class="progress-meta">
            <span>${req.num} · ${esc(I18N.t(req.shortTitle, state.lang))}</span>
            <span>${done} / ${qs.length} (${pct}%)</span>
          </div>
          <div class="progress-bar-bg">
            <div class="progress-bar-fill" style="width:${pct}%"></div>
          </div>
        </div>
      `;
    }).join('');

    const jdCardsHtml = JD.requirements.map((req) => {
      const count = QUESTIONS.filter((q) => q.req === req.id).length;
      const done = QUESTIONS.filter((q) => q.req === req.id && state.qStatus[q.id] === 'mastered').length;
      return `
        <article class="jd-card">
          <div class="jd-card-top">
            <span class="jd-num">REQ ${req.num}</span>
            <span class="badge badge-${req.color}">${esc(I18N.t(req.badge, state.lang))} · ${done}/${count}</span>
          </div>
          <div class="jd-original">${bi(req.original)}</div>
          <div>
            <div class="jd-block-label">${esc(t('jdProbeLabel'))}</div>
            <div class="jd-block-text">${bi(req.probe)}</div>
          </div>
          <div>
            <div class="jd-block-label">${esc(t('jdStrategyLabel'))}</div>
            <div class="jd-block-text">${bi(req.strategy)}</div>
          </div>
          <div class="kw-row">
            ${req.keywords.map((k) => `<span class="kw-chip">${esc(k)}</span>`).join('')}
          </div>
          <div>
            <button class="btn btn-soft btn-sm jd-drill-btn" data-req="${req.id}">${esc(t('jdDrillBtn'))}</button>
          </div>
        </article>
      `;
    }).join('');

    const sprintHtml = JD.sprintPlan.map((sp) => `
      <div class="sprint-item" data-tab="${sp.actionTab}" data-filter="${sp.actionFilter || ''}">
        <div class="sprint-num">${sp.step}</div>
        <div>
          <div class="sprint-title">${bi(sp.title)}</div>
          <div class="sprint-desc">${bi(sp.desc)}</div>
        </div>
      </div>
    `).join('');

    return `
      <section class="hero-card">
        <div class="hero-tag">✚ ${esc(t('heroTag'))}</div>
        <h1 class="hero-heading">${bi(I18N.ui.heroHeading)}</h1>
        <p class="hero-desc">${esc(t('heroDesc'))}</p>
        <div class="hero-actions">
          <button class="btn hero-btn-white" id="hero-start-sprint6">${esc(t('ctaStartSprint6'))}</button>
          <button class="btn hero-btn-ghost" id="hero-start-mock">⏱ ${esc(t('ctaStartMock'))}</button>
          <button class="btn hero-btn-ghost" id="hero-open-prompt">🤖 ${esc(t('ctaOpenPrompt'))}</button>
          <button class="btn hero-btn-ghost" id="hero-browse-q">💬 ${esc(t('ctaBrowseQ'))}</button>
        </div>
      </section>

      <section class="stats-grid">
        <div class="stat-card">
          <div class="stat-label">${esc(t('statMastered'))}</div>
          <div class="stat-value">${masteredQ} <span class="stat-sub">/ ${totalQ}</span></div>
        </div>
        <div class="stat-card">
          <div class="stat-label">${esc(t('statPracticed'))}</div>
          <div class="stat-value">${practicedQ} <span class="stat-sub">/ ${totalQ}</span></div>
        </div>
        <div class="stat-card">
          <div class="stat-label">${esc(t('statFlashcards'))}</div>
          <div class="stat-value">${knownFc} <span class="stat-sub">/ ${DOMAIN.flashcards.length}</span></div>
        </div>
        <div class="stat-card">
          <div class="stat-label">${esc(t('statMocks'))}</div>
          <div class="stat-value">${mockCount}</div>
        </div>
      </section>

      <div class="section-header">
        <div>
          <h2 class="section-title">${esc(t('sectionJdTitle'))}</h2>
          <p class="section-sub">${esc(t('sectionJdSub'))}</p>
        </div>
      </div>
      <section class="jd-grid">${jdCardsHtml}</section>

      <section class="dash-lower">
        <div class="card">
          <h3 class="section-title" style="margin-bottom:16px;">${esc(t('sectionRadarTitle'))}</h3>
          ${reqProgressHtml}
        </div>
        <div class="card">
          <h3 class="section-title" style="margin-bottom:14px;">${esc(t('sectionSprintTitle'))}</h3>
          <div class="sprint-list">${sprintHtml}</div>
        </div>
      </section>
    `;
  }

  // ================= VIEW 1.5: 6-MINUTE POST-PPT Q&A SPRINT =================
  function startSprint6Session(setId) {
    stopAllTimersAndVoice();
    let pool = [];
    let setName = '';
    const shuffle = (arr) => [...arr].sort(() => Math.random() - 0.5);

    if (setId === 'random') {
      const q1 = shuffle(QUESTIONS.filter((q) => ['q41', 'q42', 'q45', 'q36', 'q38'].includes(q.id)))[0];
      const q2 = shuffle(QUESTIONS.filter((q) => q.track === 'code_data'))[0];
      const q3 = shuffle(QUESTIONS.filter((q) => ['q32', 'q33', 'q34', 'q35', 'q40', 'q43', 'q07', 'q08'].includes(q.id)))[0];
      const q4 = shuffle(QUESTIONS.filter((q) => ['q31', 'q37', 'q39', 'q44', 'q18', 'q23'].includes(q.id)))[0];
      pool = [q1, q2, q3, q4].filter(Boolean);
      setName = state.lang === 'en' ? 'Random 6-Min Panel Set' : '随机 6 分钟快问实战卷';
    } else {
      const found = JD.sprint6Sets.find((s) => s.id === setId) || JD.sprint6Sets[0];
      pool = found.qIds.map((id) => QUESTIONS.find((q) => q.id === id)).filter(Boolean);
      setName = I18N.t(found.badge, state.lang);
    }

    ui.sprint6Session = {
      setName,
      items: pool.map((q) => ({ question: q, answer: '', rating: 0, elapsedSec: 0 })),
      idx: 0,
      probeShown: false,
      answerShown: false,
      finished: false,
      qElapsed: 0,
      totalLeft: 360
    };

    ui.sprint6Interval = setInterval(() => {
      const sess = ui.sprint6Session;
      if (!sess || sess.finished) return;
      sess.totalLeft = Math.max(0, sess.totalLeft - 1);
      sess.qElapsed += 1;

      const gEl = document.getElementById('s6-global-clock');
      const qEl = document.getElementById('s6-q-clock');
      const pEl = document.getElementById('s6-pace-pill');
      if (gEl) {
        gEl.textContent = formatTime(sess.totalLeft);
        gEl.className = 's6-big-clock ' + (sess.totalLeft === 0 ? 'over' : sess.totalLeft <= 60 ? 'warn' : '');
      }
      if (qEl) {
        qEl.textContent = formatTime(sess.qElapsed);
        qEl.className = 's6-big-clock ' + (sess.qElapsed > 90 ? 'over' : sess.qElapsed > 65 ? 'warn' : '');
      }
      if (pEl) {
        const cls = sess.qElapsed > 90 ? 'over' : sess.qElapsed > 65 ? 'wrap' : 'good';
        const txt = sess.qElapsed > 90 ? t('s6PaceOver') : sess.qElapsed > 65 ? t('s6PaceWrap') : t('s6PaceGood');
        pEl.className = 's6-pace-pill ' + cls;
        pEl.textContent = txt;
      }
    }, 1000);

    renderMain();
  }

  function renderSprint6View() {
    const sess = ui.sprint6Session;
    if (!sess) {
      const blueprintHtml = JD.sprint6Blueprint.map((bp) => `
        <div class="s6-slot-card">
          <div class="s6-slot-head">
            <span class="badge badge-teal">${bp.qNum}</span>
            <span class="s6-slot-time">${bp.slot}</span>
          </div>
          <div style="font-weight:700;font-size:13.8px;margin-bottom:5px;">${bi(bp.title)}</div>
          <div style="font-size:12.6px;color:var(--text-secondary);">${bi(bp.desc)}</div>
        </div>
      `).join('');

      const rulesHtml = JD.sprint6Rules.map((r) => `
        <div class="s6-rule-item">${bi(r)}</div>
      `).join('');

      const setsHtml = JD.sprint6Sets.map((s) => `
        <div class="preset-card">
          <span class="badge badge-teal">06:00 · 4 Qs</span>
          <div style="font-size:12px;font-weight:700;color:var(--primary);">${esc(I18N.t(s.badge, state.lang))}</div>
          <div class="preset-title" style="font-size:15.5px;">${bi(s.title)}</div>
          <div class="preset-desc">${bi(s.desc)}</div>
          <button class="btn btn-primary s6-start-btn" data-set-id="${s.id}">🔥 ${esc(t('s6StartSet'))}</button>
        </div>
      `).join('');

      return `
        <section class="s6-banner">
          <span class="badge" style="background:rgba(255,255,255,0.18);color:#fff;">4 MIN PPT + 6 MIN Q&amp;A · 10-MINUTE LIVE FORMAT</span>
          <h1>🔥 ${esc(t('s6Title'))}</h1>
          <p>${esc(t('s6Sub'))}</p>
        </section>

        <div class="s6-blueprint-grid">${blueprintHtml}</div>

        <div class="card" style="margin-bottom:20px;">
          <strong style="font-size:14.5px;">⚡ ${state.lang === 'en' ? '4 Ironclad Rules for 6-Minute Q&A' : '6 分钟评委提问 · 防超时防翻车 4 条铁律'}</strong>
          <div class="s6-rules-grid">${rulesHtml}</div>
        </div>

        <div class="preset-grid" style="margin-top:0;">
          ${setsHtml}
          <div class="preset-card">
            <span class="badge badge-indigo">06:00 · RANDOM 4 Qs</span>
            <div style="font-size:12px;font-weight:700;color:var(--indigo);">${state.lang === 'en' ? 'Randomized Drill' : '随机高压盲抽卷'}</div>
            <div class="preset-title" style="font-size:15.5px;">${state.lang === 'en' ? 'Random 4-Slot 6-Min Simulation' : '随机抽取 4 题（实担 + SQL + 医院AI + 动机/应急）'}</div>
            <div class="preset-desc">${state.lang === 'en' ? 'Generates a fresh 4-question 6-minute gauntlet every click to train improvisation under real time pressure.' : '每次点击随机重组 4 轮高频追问，专门训练临场反应与 75 秒准时收口。'}</div>
            <button class="btn btn-accent s6-start-btn" data-set-id="random">🎲 ${esc(t('s6StartSet'))}</button>
          </div>
        </div>
      `;
    }

    if (sess.finished) {
      const totalUsed = 360 - sess.totalLeft;
      const rated = sess.items.filter((i) => i.rating > 0);
      const avg = rated.length ? (rated.reduce((s, i) => s + i.rating, 0) / rated.length).toFixed(1) : '-';
      const overCnt = sess.items.filter((i) => i.elapsedSec > 90).length;

      return `
        <div class="mock-stage">
          <div class="card">
            <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;">
              <div>
                <span class="badge badge-emerald">6-MIN SPRINT COMPLETE</span>
                <h2 style="margin:6px 0 0;">${esc(sess.setName)} · ${state.lang === 'en' ? 'Pacing & Content Debrief' : '节奏与内容复盘'}</h2>
              </div>
              <button class="btn btn-secondary btn-sm" id="s6-back-btn">${state.lang === 'en' ? 'Back to Sets' : '返回套卷选择'}</button>
            </div>

            <div class="report-summary-grid">
              <div class="stat-card">
                <div class="stat-label">${state.lang === 'en' ? 'Total Time Used / 06:00' : '总用时 / 06:00'}</div>
                <div class="stat-value" style="color:${totalUsed > 360 ? 'var(--danger)' : 'var(--primary)'};">${formatTime(totalUsed)}</div>
              </div>
              <div class="stat-card">
                <div class="stat-label">${state.lang === 'en' ? 'Questions > 90s' : '单题超 90 秒题数'}</div>
                <div class="stat-value" style="color:${overCnt > 0 ? 'var(--warning)' : 'var(--success)'};">${overCnt} <span class="stat-sub">/ ${sess.items.length}</span></div>
              </div>
              <div class="stat-card">
                <div class="stat-label">${state.lang === 'en' ? 'Avg Self-Rating' : '平均自评'}</div>
                <div class="stat-value">${avg} <span class="stat-sub">/ 5</span></div>
              </div>
            </div>

            <div style="margin-bottom:18px;">
              <button class="btn btn-primary" id="s6-export-prompt-btn" style="width:100%;padding:12px;">
                🤖 ${esc(t('s6ExportPrompt'))}
              </button>
            </div>

            <div style="display:flex;flex-direction:column;gap:12px;">
              ${sess.items.map((it, idx) => {
                const paceBadge = it.elapsedSec > 90
                  ? `<span class="badge badge-red">${it.elapsedSec}s · ${state.lang === 'en' ? 'Over 90s' : '超时'}</span>`
                  : it.elapsedSec > 65
                  ? `<span class="badge badge-amber">${it.elapsedSec}s · ${state.lang === 'en' ? 'Tight' : '紧凑'}</span>`
                  : `<span class="badge badge-emerald">${it.elapsedSec}s · ${state.lang === 'en' ? 'Ideal' : '节奏佳'}</span>`;
                return `
                  <div class="info-box" style="margin-bottom:0;">
                    <div class="info-box-title">
                      <span>Q${idx + 1} · ${it.question.id.toUpperCase()}</span>
                      <span style="display:flex;gap:6px;">${paceBadge}<span class="badge badge-teal">${it.rating || '-'}/5</span></span>
                    </div>
                    <div style="font-weight:700;margin-bottom:6px;">${bi(it.question.title)}</div>
                    <div style="font-size:13px;color:var(--text-secondary);white-space:pre-wrap;">${esc(it.answer || (state.lang === 'en' ? '(No notes recorded)' : '（未填写作答笔记）'))}</div>
                  </div>
                `;
              }).join('')}
            </div>
          </div>
        </div>
      `;
    }

    const cur = sess.items[sess.idx];
    const q = cur.question;
    const isLast = sess.idx === sess.items.length - 1;
    const paceCls = sess.qElapsed > 90 ? 'over' : sess.qElapsed > 65 ? 'wrap' : 'good';
    const paceTxt = sess.qElapsed > 90 ? t('s6PaceOver') : sess.qElapsed > 65 ? t('s6PaceWrap') : t('s6PaceGood');

    return `
      <div class="mock-stage">
        <div class="mock-topbar">
          <div>
            <span class="badge badge-teal">${esc(sess.setName)}</span>
            <strong style="margin-left:8px;">${esc(t('mockProgress').replace('{cur}', sess.idx + 1).replace('{total}', sess.items.length))}</strong>
          </div>
          <button class="btn btn-danger-soft btn-sm" id="s6-abort-btn">${esc(t('mockAbortBtn'))}</button>
        </div>

        <div class="s6-dual-timer">
          <div class="s6-timer-box">
            <div>
              <div style="font-size:11.5px;font-weight:700;color:var(--text-muted);">${esc(t('s6GlobalLeft'))}</div>
              <div style="font-size:12px;color:var(--text-secondary);">4+6 Hard Limit</div>
            </div>
            <div class="s6-big-clock ${sess.totalLeft === 0 ? 'over' : sess.totalLeft <= 60 ? 'warn' : ''}" id="s6-global-clock">${formatTime(sess.totalLeft)}</div>
          </div>
          <div class="s6-timer-box">
            <div>
              <div style="font-size:11.5px;font-weight:700;color:var(--text-muted);">${esc(t('s6QuestionElapsed'))}</div>
              <span class="s6-pace-pill ${paceCls}" id="s6-pace-pill">${esc(paceTxt)}</span>
            </div>
            <div class="s6-big-clock ${sess.qElapsed > 90 ? 'over' : sess.qElapsed > 65 ? 'warn' : ''}" id="s6-q-clock">${formatTime(sess.qElapsed)}</div>
          </div>
        </div>

        <div class="card">
          <div style="margin-bottom:10px;display:flex;gap:6px;flex-wrap:wrap;">
            <span class="badge badge-blue">${q.req.toUpperCase()}</span>
            ${freqBadge(q.freq)}
          </div>
          <h2 class="q-detail-title">${bi(q.title)}</h2>

          <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:14px;">
            <button class="btn btn-soft btn-sm" id="s6-probe-btn">🔍 ${esc(t('mockRevealProbe'))}</button>
            <button class="btn btn-secondary btn-sm" id="s6-answer-btn">✨ ${esc(t('s6ShortAnswerBtn'))}</button>
          </div>

          ${sess.probeShown ? `
            <div class="info-box pitfall">
              <div class="info-box-title">🔍 ${esc(t('followUpsTitle'))}</div>
              ${renderFollowUps(q, false)}
            </div>
          ` : ''}

          ${sess.answerShown ? `
            <div class="info-box intent">
              <div class="info-box-title">✨ ${esc(t('modelAnswerTitle'))}</div>
              <div class="model-answer-body" style="border-top:none;padding-top:4px;margin-top:0;">${bi(q.answer)}</div>
              ${renderAltAnswers(q)}
            </div>
          ` : ''}

          <textarea class="notes-area" id="s6-answer-input" style="min-height:130px;" placeholder="${esc(t('notesPlaceholder'))}">${esc(cur.answer)}</textarea>

          <div class="practice-actions" style="margin-top:14px;">
            <button class="btn btn-secondary btn-sm voice-btn" data-voice-target="sprint6" id="s6-voice-btn">🎙 ${esc(t('voiceStart'))}</button>
            <div class="rating-group">
              <span style="font-size:12.5px;color:var(--text-muted);font-weight:600;">${esc(t('mockSelfScoreLabel'))}</span>
              ${[1, 2, 3, 4, 5].map((n) => `<button class="rate-btn s6-rate-btn ${cur.rating === n ? 'active' : ''}" data-rate="${n}">${n}</button>`).join('')}
            </div>
          </div>

          <div style="display:flex;justify-content:flex-end;margin-top:18px;padding-top:14px;border-top:1px solid var(--border);">
            <button class="btn btn-primary" id="s6-next-btn">${esc(isLast ? t('mockFinishBtn') : t('mockNextBtn'))}</button>
          </div>
        </div>
      </div>
    `;
  }

  function bindSprint6Events() {
    document.querySelectorAll('.s6-start-btn').forEach((btn) => {
      btn.addEventListener('click', () => startSprint6Session(btn.dataset.setId));
    });

    const sess = ui.sprint6Session;
    if (!sess) return;

    document.getElementById('s6-abort-btn')?.addEventListener('click', () => {
      stopAllTimersAndVoice();
      ui.sprint6Session = null;
      renderMain();
    });
    document.getElementById('s6-back-btn')?.addEventListener('click', () => {
      ui.sprint6Session = null;
      renderMain();
    });
    document.getElementById('s6-export-prompt-btn')?.addEventListener('click', () => {
      const prompt = PROMPTS.buildSprint6Debrief(sess.setName, sess.items, 360 - sess.totalLeft, state.lang);
      copyText(prompt);
    });

    if (sess.finished) return;
    const cur = sess.items[sess.idx];

    document.getElementById('s6-answer-input')?.addEventListener('input', (e) => {
      cur.answer = e.target.value;
    });
    document.getElementById('s6-probe-btn')?.addEventListener('click', () => {
      sess.probeShown = !sess.probeShown;
      renderMain();
    });
    document.getElementById('s6-answer-btn')?.addEventListener('click', () => {
      sess.answerShown = !sess.answerShown;
      renderMain();
    });
    document.querySelectorAll('.s6-rate-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        cur.rating = Number(btn.dataset.rate);
        document.querySelectorAll('.s6-rate-btn').forEach((b) => b.classList.toggle('active', Number(b.dataset.rate) === cur.rating));
      });
    });
    document.getElementById('s6-voice-btn')?.addEventListener('click', () => {
      startOrToggleVoice('sprint6', state.lang === 'en' ? 'en-US' : 'zh-CN', (chunk) => {
        cur.answer = (cur.answer ? cur.answer + ' ' : '') + chunk;
        const ta = document.getElementById('s6-answer-input');
        if (ta) ta.value = cur.answer;
      });
    });
    document.getElementById('s6-next-btn')?.addEventListener('click', () => {
      stopVoice();
      cur.elapsedSec = Math.max(1, sess.qElapsed);
      if (sess.idx < sess.items.length - 1) {
        sess.idx += 1;
        sess.probeShown = false;
        sess.answerShown = false;
        sess.qElapsed = 0;
        renderMain();
      } else {
        sess.finished = true;
        if (ui.sprint6Interval) clearInterval(ui.sprint6Interval);
        const rated = sess.items.filter((i) => i.rating > 0);
        const avg = rated.length ? (rated.reduce((s, i) => s + i.rating, 0) / rated.length).toFixed(1) : '-';
        state.mockHistory.push({
          date: new Date().toLocaleDateString(),
          preset: `[6-Min] ${sess.setName}`,
          count: sess.items.length,
          avgRating: avg
        });
        saveState();
        renderMain();
      }
    });
  }

  function renderFollowUps(q, defaultOpen) {
    if (!Array.isArray(q.followUps) || q.followUps.length === 0) return '';
    const sumLabel = state.lang === 'en'
      ? 'Reference Answer'
      : (state.lang === 'zh' ? '参考回答' : '参考回答 / Reference Answer');
    return `
      <ul class="followup-list followup-qa-list">
        ${q.followUps.map((fu) => `
          <li class="followup-item">
            <div class="followup-q">${bi(fu)}</div>
            ${fu.answer ? `
              <details class="followup-ans-details"${defaultOpen ? ' open' : ''}>
                <summary class="followup-ans-toggle">💡 ${esc(sumLabel)}</summary>
                <div class="followup-ans-body">${bi(fu.answer)}</div>
              </details>
            ` : ''}
          </li>
        `).join('')}
      </ul>
    `;
  }

  function renderAltAnswers(q) {
    if (!Array.isArray(q.altAnswers) || q.altAnswers.length === 0) return '';
    return q.altAnswers.map((alt) => `
      <div class="alt-answer-block">
        <div class="alt-answer-label">💡 ${bi(alt.label)}</div>
        ${alt.note ? `<div class="alt-answer-note">${bi(alt.note)}</div>` : ''}
        <div class="model-answer-body alt-answer-body">${bi({ zh: alt.zh, en: alt.en })}</div>
      </div>
    `).join('');
  }

  // ================= VIEW 2: QUESTION BANK =================
  function getFilteredQuestions() {
    const q = ui.qSearch.trim().toLowerCase();
    return QUESTIONS.filter((item) => {
      if (ui.qTrack !== 'all' && item.track !== ui.qTrack) return false;
      if (ui.qReq !== 'all' && item.req !== ui.qReq) return false;
      const st = state.qStatus[item.id] || 'todo';
      if (ui.qStatusFilter !== 'all' && st !== ui.qStatusFilter) return false;
      if (q) {
        const hayParts = [
          item.title.zh, item.title.en,
          item.intent.zh, item.intent.en,
          item.answer.zh, item.answer.en
        ];
        if (Array.isArray(item.altAnswers)) {
          item.altAnswers.forEach((a) => {
            hayParts.push(a.label?.zh || '', a.label?.en || '', a.note?.zh || '', a.note?.en || '', a.zh || '', a.en || '');
          });
        }
        if (Array.isArray(item.followUps)) {
          item.followUps.forEach((fu) => {
            hayParts.push(fu.zh || '', fu.en || '', fu.answer?.zh || '', fu.answer?.en || '');
          });
        }
        if (!hayParts.join(' ').toLowerCase().includes(q)) return false;
      }
      return true;
    });
  }

  function freqBadge(freq) {
    if (freq === 'must') return `<span class="badge badge-red">${state.lang === 'en' ? 'Must-Know' : '必考'}</span>`;
    if (freq === 'high') return `<span class="badge badge-amber">${state.lang === 'en' ? 'High-Freq' : '高频'}</span>`;
    return `<span class="badge badge-slate">${state.lang === 'en' ? 'Bonus' : '进阶'}</span>`;
  }

  function renderQuestionListHtml(list) {
    if (!list.length) {
      return `<div style="padding:20px;color:var(--text-muted);font-size:13.5px;">${esc(t('emptyQuestions'))}</div>`;
    }
    return list.map((item) => {
      const st = state.qStatus[item.id] || 'todo';
      const active = item.id === ui.selectedQId ? 'active' : '';
      const reqObj = JD.requirements.find((r) => r.id === item.req);
      return `
        <button class="q-list-item ${active}" data-qid="${item.id}">
          <div class="q-list-meta">
            <span style="display:flex;align-items:center;gap:6px;">
              <span class="status-dot ${st}"></span>
              <span class="badge badge-teal" style="font-size:10.5px;">REQ ${reqObj ? reqObj.num : ''}</span>
              ${freqBadge(item.freq)}
            </span>
            <span style="font-size:11.5px;color:var(--text-muted);font-family:var(--font-mono);">${item.id.toUpperCase()}</span>
          </div>
          <div class="q-list-title">${esc(I18N.t(item.title, state.lang === 'en' ? 'en' : 'zh'))}</div>
        </button>
      `;
    }).join('');
  }

  function renderQuestionDetailHtml(list) {
    const q = list.find((x) => x.id === ui.selectedQId) || list[0];
    if (!q) {
      return `<div class="q-detail-panel"><p style="color:var(--text-muted)">${esc(t('emptyQuestions'))}</p></div>`;
    }
    ui.selectedQId = q.id;
    const idx = list.findIndex((x) => x.id === q.id);
    const st = state.qStatus[q.id] || 'todo';
    const trackObj = JD.tracks.find((tr) => tr.id === q.track);
    const reqObj = JD.requirements.find((r) => r.id === q.req);
    const checks = state.qChecks[q.id] || [];
    const revealed = !!ui.revealedAnswers[q.id];
    const noteVal = state.qNotes[q.id] || '';
    const timerCls = ui.timerRemaining === 0 ? 'done' : (ui.timerRemaining <= 30 ? 'warn' : '');

    return `
      <div class="q-detail-panel">
        <div class="q-detail-top">
          <div class="q-detail-badges">
            <span class="badge badge-teal">REQ ${reqObj ? reqObj.num : ''} · ${esc(reqObj ? I18N.t(reqObj.shortTitle, state.lang) : '')}</span>
            <span class="badge badge-blue">${esc(trackObj ? I18N.t(trackObj.name, state.lang) : '')}</span>
            ${freqBadge(q.freq)}
          </div>
          <div class="q-status-group" role="group">
            <button class="q-status-btn ${st === 'todo' ? 'active-todo' : ''}" data-set-status="todo">${esc(t('statusTodo'))}</button>
            <button class="q-status-btn ${st === 'review' ? 'active-review' : ''}" data-set-status="review">${esc(t('statusReview'))}</button>
            <button class="q-status-btn ${st === 'mastered' ? 'active-mastered' : ''}" data-set-status="mastered">${esc(t('statusMastered'))}</button>
          </div>
        </div>

        <h2 class="q-detail-title">${bi(q.title)}</h2>

        <div class="info-box intent">
          <div class="info-box-title">🎯 ${esc(t('intentTitle'))}</div>
          <div>${bi(q.intent)}</div>
        </div>

        <div class="info-box">
          <div class="info-box-title">📋 ${esc(t('frameworkTitle'))}</div>
          <ul class="checklist">
            ${q.framework.map((pt, i) => `
              <li>
                <input type="checkbox" class="fw-check" data-idx="${i}" ${checks[i] ? 'checked' : ''} />
                <div>${bi(pt)}</div>
              </li>
            `).join('')}
          </ul>
        </div>

        <div class="practice-pad">
          <div class="practice-pad-head">
            <strong style="font-size:13.5px;">⏱ ${esc(t('practicePadTitle'))}</strong>
            <div class="timer-cluster">
              <span class="timer-display ${timerCls}" id="q-timer-display">${formatTime(ui.timerRemaining)}</span>
              <button class="btn btn-primary btn-sm" id="q-timer-toggle">${ui.timerRunning ? '⏸ Pause' : '▶ Start'}</button>
              <button class="btn btn-secondary btn-sm" id="q-timer-reset">↻</button>
              <button class="btn btn-secondary btn-sm q-timer-preset" data-sec="60">1m</button>
              <button class="btn btn-secondary btn-sm q-timer-preset" data-sec="120">2m</button>
              <button class="btn btn-secondary btn-sm q-timer-preset" data-sec="180">3m</button>
            </div>
          </div>
          <textarea class="notes-area" id="q-notes-input" placeholder="${esc(t('notesPlaceholder'))}">${esc(noteVal)}</textarea>
          <div class="practice-actions">
            <button class="btn btn-secondary btn-sm voice-btn" data-voice-target="question" id="q-voice-btn">🎙 ${esc(t('voiceStart'))}</button>
            <button class="btn btn-soft btn-sm" id="q-copy-eval-btn">🤖 ${esc(t('copyEvalPrompt'))}</button>
          </div>
        </div>

        <div class="info-box" style="margin-top:16px;">
          <div class="info-box-title">
            <span>✨ ${esc(t('modelAnswerTitle'))}</span>
            <button class="btn btn-soft btn-sm" id="q-toggle-answer-btn">
              ${esc(revealed ? t('toggleHideAnswer') : t('toggleShowAnswer'))}
            </button>
          </div>
          ${revealed ? `<div class="model-answer-body">${bi(q.answer)}</div>${renderAltAnswers(q)}` : ''}
        </div>

        <div class="info-box">
          <div class="info-box-title">🔍 ${esc(t('followUpsTitle'))}</div>
          ${renderFollowUps(q, true)}
        </div>

        <div class="info-box pitfall">
          <div class="info-box-title">⚠ ${esc(t('pitfallsTitle'))}</div>
          <div>${bi(q.pitfalls)}</div>
        </div>

        <div class="q-nav-footer">
          <button class="btn btn-secondary btn-sm" id="q-prev-btn" ${idx <= 0 ? 'disabled' : ''}>${esc(t('prevQuestion'))}</button>
          <span style="font-size:12.5px;color:var(--text-muted);">${idx + 1} / ${list.length}</span>
          <button class="btn btn-secondary btn-sm" id="q-next-btn" ${idx >= list.length - 1 ? 'disabled' : ''}>${esc(t('nextQuestion'))}</button>
        </div>
      </div>
    `;
  }

  function renderQuestionsView() {
    const list = getFilteredQuestions();
    const trackPills = [
      `<button class="track-pill ${ui.qTrack === 'all' ? 'active' : ''}" data-track="all">${esc(t('filterAll'))} (${QUESTIONS.length})</button>`,
      ...JD.tracks.map((tr) => {
        const cnt = QUESTIONS.filter((q) => q.track === tr.id).length;
        return `<button class="track-pill ${ui.qTrack === tr.id ? 'active' : ''}" data-track="${tr.id}">${tr.icon} ${esc(I18N.t(tr.name, state.lang))} (${cnt})</button>`;
      })
    ].join('');

    const reqOptions = [
      `<option value="all">${esc(t('filterReqAll'))}</option>`,
      ...JD.requirements.map((r) => `<option value="${r.id}" ${ui.qReq === r.id ? 'selected' : ''}>REQ ${r.num} · ${esc(I18N.t(r.shortTitle, state.lang))}</option>`)
    ].join('');

    return `
      <div class="q-toolbar">
        <input type="search" class="search-input" id="q-search-input" value="${esc(ui.qSearch)}" placeholder="${esc(t('qSearchPlaceholder'))}" />
        <select class="select-input" id="q-req-select">${reqOptions}</select>
        <select class="select-input" id="q-status-select">
          <option value="all" ${ui.qStatusFilter === 'all' ? 'selected' : ''}>${esc(t('filterStatusAll'))}</option>
          <option value="todo" ${ui.qStatusFilter === 'todo' ? 'selected' : ''}>${esc(t('statusTodo'))}</option>
          <option value="review" ${ui.qStatusFilter === 'review' ? 'selected' : ''}>${esc(t('statusReview'))}</option>
          <option value="mastered" ${ui.qStatusFilter === 'mastered' ? 'selected' : ''}>${esc(t('statusMastered'))}</option>
        </select>
      </div>

      <div class="track-pills">${trackPills}</div>

      <div class="q-workspace">
        <aside class="q-list-panel">
          <div class="q-list-header" id="q-list-count">${esc(t('showingCount').replace('{n}', list.length))}</div>
          <div class="q-list-scroll" id="q-list-container">${renderQuestionListHtml(list)}</div>
        </aside>
        <div id="q-detail-container">${renderQuestionDetailHtml(list)}</div>
      </div>
    `;
  }

  function refreshQuestionContainersOnly() {
    const list = getFilteredQuestions();
    const cntEl = document.getElementById('q-list-count');
    const listEl = document.getElementById('q-list-container');
    const detEl = document.getElementById('q-detail-container');
    if (cntEl) cntEl.textContent = t('showingCount').replace('{n}', list.length);
    if (listEl) listEl.innerHTML = renderQuestionListHtml(list);
    if (detEl) detEl.innerHTML = renderQuestionDetailHtml(list);
    bindQuestionDetailEvents();
  }

  // ================= VIEW 3: MOCK INTERVIEW SIMULATOR =================
  function buildMockPool(presetKey) {
    const pick = (ids) => ids.map((id) => QUESTIONS.find((q) => q.id === id)).filter(Boolean);
    const shuffle = (arr) => [...arr].sort(() => Math.random() - 0.5);

    if (presetKey === 'standard') {
      const q1 = QUESTIONS.find((q) => q.id === 'q27');
      const q2 = shuffle(QUESTIONS.filter((q) => q.track === 'resume_deep'))[0];
      const q3 = shuffle(QUESTIONS.filter((q) => q.track === 'code_data'))[0];
      const q4 = shuffle(QUESTIONS.filter((q) => q.track === 'ai_poc'))[0];
      const q5 = shuffle(QUESTIONS.filter((q) => q.track === 'hit_domain'))[0];
      const q6 = shuffle(QUESTIONS.filter((q) => q.track === 'problem_solving' || q.track === 'service_comm'))[0];
      return [q1, q2, q3, q4, q5, q6].filter(Boolean);
    }
    if (presetKey === 'resume') {
      const core = pick(['q31', 'q32']);
      const rest = shuffle(QUESTIONS.filter((q) => q.track === 'resume_deep' && q.id !== 'q31' && q.id !== 'q32')).slice(0, 3);
      return [...core, ...rest].filter(Boolean);
    }
    if (presetKey === 'tech') {
      const code = shuffle(QUESTIONS.filter((q) => q.track === 'code_data')).slice(0, 2);
      const ai = shuffle(QUESTIONS.filter((q) => q.track === 'ai_poc')).slice(0, 2);
      const sec = QUESTIONS.find((q) => q.id === 'q15');
      return [...code, ...ai, sec].filter(Boolean);
    }
    if (presetKey === 'scenario') {
      const prob = shuffle(QUESTIONS.filter((q) => q.track === 'problem_solving')).slice(0, 3);
      const svc = shuffle(QUESTIONS.filter((q) => q.track === 'service_comm')).slice(0, 2);
      return [...prob, ...svc];
    }
    if (presetKey === 'english') {
      return pick(['q28', 'q29', 'q30', 'q07']);
    }
    return shuffle(QUESTIONS).slice(0, 5);
  }

  function startMockSession(presetKey) {
    stopAllTimersAndVoice();
    const nameMap = {
      standard: t('mockPresetStandard'),
      resume: t('mockPresetResume'),
      tech: t('mockPresetTech'),
      scenario: t('mockPresetScenario'),
      english: t('mockPresetEnglish')
    };
    const pool = buildMockPool(presetKey);
    ui.mockSession = {
      presetKey,
      presetName: nameMap[presetKey] || presetKey,
      items: pool.map((q) => ({ question: q, answer: '', rating: 0, elapsedSec: 0 })),
      idx: 0,
      probeShown: false,
      hintsShown: false,
      finished: false,
      qStartTs: Date.now()
    };
    ui.mockRemaining = pool[0].timeSec || 120;
    startMockCountdown();
    renderMain();
  }

  function startMockCountdown() {
    if (ui.mockTimerInterval) clearInterval(ui.mockTimerInterval);
    ui.mockTimerInterval = setInterval(() => {
      if (!ui.mockSession || ui.mockSession.finished) return;
      ui.mockRemaining = Math.max(0, ui.mockRemaining - 1);
      const disp = document.getElementById('mock-timer-display');
      if (disp) {
        disp.textContent = formatTime(ui.mockRemaining);
        disp.className = 'timer-display ' + (ui.mockRemaining === 0 ? 'done' : ui.mockRemaining <= 30 ? 'warn' : '');
      }
    }, 1000);
  }

  function renderMockView() {
    if (!ui.mockSession) {
      const historyHtml = state.mockHistory.length ? `
        <div class="card" style="margin-top:22px;">
          <h3 style="margin:0 0 12px;font-size:15.5px;">📈 ${state.lang === 'en' ? 'Recent Mock Sessions' : '最近模拟记录'}</h3>
          <div style="display:flex;flex-direction:column;gap:8px;">
            ${state.mockHistory.slice(-5).reverse().map((h) => `
              <div style="display:flex;justify-content:space-between;align-items:center;padding:9px 12px;border-radius:8px;background:var(--surface-alt);font-size:13px;">
                <strong>${esc(h.preset)}</strong>
                <span style="color:var(--text-muted);">${esc(h.date)} · ${h.count} Qs · Avg ${h.avgRating}/5</span>
              </div>
            `).join('')}
          </div>
        </div>
      ` : '';

      return `
        <div class="section-header" style="margin-top:0;">
          <div>
            <h1 class="section-title">⏱ ${esc(t('mockTitle'))}</h1>
            <p class="section-sub">${esc(t('mockSub'))}</p>
          </div>
        </div>
        <div class="preset-grid">
          <div class="preset-card">
            <span class="badge badge-emerald">★ 15 MIN · 5 Qs</span>
            <div class="preset-title">${esc(t('mockPresetResume'))}</div>
            <div class="preset-desc">${esc(t('mockPresetResumeDesc'))}</div>
            <button class="btn btn-primary mock-launch-btn" data-preset="resume">${esc(t('mockStartBtn'))}</button>
          </div>
          <div class="preset-card">
            <span class="badge badge-teal">20 MIN · 6 Qs</span>
            <div class="preset-title">${esc(t('mockPresetStandard'))}</div>
            <div class="preset-desc">${esc(t('mockPresetStandardDesc'))}</div>
            <button class="btn btn-primary mock-launch-btn" data-preset="standard">${esc(t('mockStartBtn'))}</button>
          </div>
          <div class="preset-card">
            <span class="badge badge-blue">15 MIN · 5 Qs</span>
            <div class="preset-title">${esc(t('mockPresetTech'))}</div>
            <div class="preset-desc">${esc(t('mockPresetTechDesc'))}</div>
            <button class="btn btn-primary mock-launch-btn" data-preset="tech">${esc(t('mockStartBtn'))}</button>
          </div>
          <div class="preset-card">
            <span class="badge badge-amber">15 MIN · 5 Qs</span>
            <div class="preset-title">${esc(t('mockPresetScenario'))}</div>
            <div class="preset-desc">${esc(t('mockPresetScenarioDesc'))}</div>
            <button class="btn btn-primary mock-launch-btn" data-preset="scenario">${esc(t('mockStartBtn'))}</button>
          </div>
          <div class="preset-card">
            <span class="badge badge-indigo">10 MIN · 4 Qs</span>
            <div class="preset-title">${esc(t('mockPresetEnglish'))}</div>
            <div class="preset-desc">${esc(t('mockPresetEnglishDesc'))}</div>
            <button class="btn btn-primary mock-launch-btn" data-preset="english">${esc(t('mockStartBtn'))}</button>
          </div>
        </div>
        ${historyHtml}
      `;
    }

    const sess = ui.mockSession;
    if (sess.finished) {
      const rated = sess.items.filter((i) => i.rating > 0);
      const avg = rated.length ? (rated.reduce((s, i) => s + i.rating, 0) / rated.length).toFixed(1) : '-';
      const totalTime = sess.items.reduce((s, i) => s + i.elapsedSec, 0);

      return `
        <div class="mock-stage">
          <div class="card">
            <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;">
              <div>
                <span class="badge badge-emerald">COMPLETED</span>
                <h2 style="margin:6px 0 0;">${esc(t('mockReportTitle'))} · ${esc(sess.presetName)}</h2>
              </div>
              <button class="btn btn-secondary btn-sm" id="mock-restart-btn">${esc(t('mockRestart'))}</button>
            </div>

            <div class="report-summary-grid">
              <div class="stat-card">
                <div class="stat-label">${state.lang === 'en' ? 'Questions Completed' : '完成题数'}</div>
                <div class="stat-value">${sess.items.length}</div>
              </div>
              <div class="stat-card">
                <div class="stat-label">${state.lang === 'en' ? 'Avg Self-Rating' : '平均自评分'}</div>
                <div class="stat-value">${avg} <span class="stat-sub">/ 5</span></div>
              </div>
              <div class="stat-card">
                <div class="stat-label">${state.lang === 'en' ? 'Total Duration' : '总计用时'}</div>
                <div class="stat-value">${formatTime(totalTime)}</div>
              </div>
            </div>

            <div style="margin-bottom:18px;">
              <button class="btn btn-primary" id="mock-export-prompt-btn" style="width:100%;padding:12px;">
                🤖 ${esc(t('mockExportPrompt'))}
              </button>
            </div>

            <div style="display:flex;flex-direction:column;gap:12px;">
              ${sess.items.map((it, idx) => `
                <div class="info-box" style="margin-bottom:0;">
                  <div class="info-box-title">
                    <span>Q${idx + 1} · ${it.question.req.toUpperCase()} (${it.elapsedSec}s)</span>
                    <span class="badge badge-teal">${state.lang === 'en' ? 'Self' : '自评'}: ${it.rating || '-'}/5</span>
                  </div>
                  <div style="font-weight:700;margin-bottom:6px;">${bi(it.question.title)}</div>
                  <div style="font-size:13px;color:var(--text-secondary);white-space:pre-wrap;">${esc(it.answer || (state.lang === 'en' ? '(No written notes)' : '（未填写文字记录）'))}</div>
                </div>
              `).join('')}
            </div>
          </div>
        </div>
      `;
    }

    const cur = sess.items[sess.idx];
    const q = cur.question;
    const isLast = sess.idx === sess.items.length - 1;
    const timerCls = ui.mockRemaining === 0 ? 'done' : (ui.mockRemaining <= 30 ? 'warn' : '');

    return `
      <div class="mock-stage">
        <div class="mock-topbar">
          <div>
            <span class="badge badge-teal">${esc(sess.presetName)}</span>
            <strong style="margin-left:8px;">${esc(t('mockProgress').replace('{cur}', sess.idx + 1).replace('{total}', sess.items.length))}</strong>
          </div>
          <div style="display:flex;align-items:center;gap:10px;">
            <span class="timer-display ${timerCls}" id="mock-timer-display">${formatTime(ui.mockRemaining)}</span>
            <button class="btn btn-danger-soft btn-sm" id="mock-abort-btn">${esc(t('mockAbortBtn'))}</button>
          </div>
        </div>

        <div class="card">
          <div style="margin-bottom:10px;display:flex;gap:6px;flex-wrap:wrap;">
            <span class="badge badge-blue">${q.req.toUpperCase()}</span>
            ${freqBadge(q.freq)}
          </div>
          <h2 class="q-detail-title">${bi(q.title)}</h2>

          <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:14px;">
            <button class="btn btn-soft btn-sm" id="mock-probe-btn">🔍 ${esc(t('mockRevealProbe'))}</button>
            <button class="btn btn-secondary btn-sm" id="mock-hints-btn">💡 ${esc(t('mockPeekHints'))}</button>
          </div>

          ${sess.probeShown ? `
            <div class="info-box pitfall">
              <div class="info-box-title">🔍 ${esc(t('followUpsTitle'))}</div>
              ${renderFollowUps(q, false)}
            </div>
          ` : ''}

          ${sess.hintsShown ? `
            <div class="info-box intent">
              <div class="info-box-title">📋 ${esc(t('frameworkTitle'))}</div>
              <ul class="followup-list">
                ${q.framework.map((f) => `<li>${bi(f)}</li>`).join('')}
              </ul>
            </div>
          ` : ''}

          <textarea class="notes-area" id="mock-answer-input" style="min-height:140px;" placeholder="${esc(t('notesPlaceholder'))}">${esc(cur.answer)}</textarea>

          <div class="practice-actions" style="margin-top:14px;">
            <button class="btn btn-secondary btn-sm voice-btn" data-voice-target="mock" id="mock-voice-btn">🎙 ${esc(t('voiceStart'))}</button>
            <div class="rating-group">
              <span style="font-size:12.5px;color:var(--text-muted);font-weight:600;">${esc(t('mockSelfScoreLabel'))}</span>
              ${[1, 2, 3, 4, 5].map((n) => `<button class="rate-btn ${cur.rating === n ? 'active' : ''}" data-rate="${n}">${n}</button>`).join('')}
            </div>
          </div>

          <div style="display:flex;justify-content:flex-end;margin-top:18px;padding-top:14px;border-top:1px solid var(--border);">
            <button class="btn btn-primary" id="mock-next-btn">${esc(isLast ? t('mockFinishBtn') : t('mockNextBtn'))}</button>
          </div>
        </div>
      </div>
    `;
  }

  // ================= VIEW 4: HEALTHCARE IT × AI DOMAIN HUB =================
  function renderDomainView() {
    let bodyHtml = '';

    if (ui.domainSubtab === 'arch') {
      let selectedNode = null;
      JD.architectureLayers.forEach((l) => {
        l.nodes.forEach((n) => {
          if (n.id === ui.selectedArchNodeId) selectedNode = { ...n, layerTag: l.tag, level: l.level };
        });
      });
      if (!selectedNode) selectedNode = { ...JD.architectureLayers[1].nodes[0], layerTag: JD.architectureLayers[1].tag, level: 'L2' };

      bodyHtml = `
        <div class="arch-layout">
          <div class="arch-stack">
            ${JD.architectureLayers.map((layer) => `
              <div class="arch-layer">
                <div class="arch-layer-head">
                  <span class="arch-level">${layer.level}</span>
                  <span class="arch-layer-title">${esc(I18N.t(layer.tag, state.lang))}</span>
                </div>
                <div class="arch-nodes">
                  ${layer.nodes.map((node) => `
                    <button class="arch-node-btn ${node.id === selectedNode.id ? 'active' : ''}" data-arch-node="${node.id}">
                      ${esc(I18N.t(node.title, state.lang === 'en' ? 'en' : 'zh'))}
                    </button>
                  `).join('')}
                </div>
              </div>
            `).join('')}
          </div>

          <div class="card arch-detail-sticky">
            <span class="badge badge-teal">${selectedNode.level} · ${esc(I18N.t(selectedNode.layerTag, state.lang))}</span>
            <h3 style="margin:10px 0 12px;font-size:18px;">${bi(selectedNode.title)}</h3>
            <div class="info-box">
              <div class="info-box-title">${state.lang === 'en' ? 'System Role & Clinical Scope' : '核心定位与业务流转'}</div>
              <div>${bi(selectedNode.role)}</div>
            </div>
            <div class="info-box intent" style="margin-bottom:0;">
              <div class="info-box-title">💡 ${state.lang === 'en' ? 'Interview Scoring Tip' : '面试高频加分话术'}</div>
              <div>${bi(selectedNode.interviewTip)}</div>
            </div>
          </div>
        </div>
      `;
    } else if (ui.domainSubtab === 'cards') {
      const cats = [
        { id: 'all', zh: '全部 (24)', en: 'All (24)' },
        { id: 'hit', zh: '医院核心系统', en: 'Core HIT' },
        { id: 'standard', zh: '标准与编码', en: 'Standards' },
        { id: 'security', zh: '安全与合规', en: 'Security & Ops' },
        { id: 'ai', zh: 'AI 验证与部署', en: 'AI PoC & LLM' }
      ];
      const cards = DOMAIN.flashcards.filter((c) => ui.fcFilter === 'all' || c.cat === ui.fcFilter);
      const knownCount = DOMAIN.flashcards.filter((c) => state.fcKnown[c.id]).length;

      bodyHtml = `
        <div class="fc-controls">
          <div class="track-pills" style="margin-bottom:0;">
            ${cats.map((c) => `<button class="track-pill fc-cat-btn ${ui.fcFilter === c.id ? 'active' : ''}" data-fc-cat="${c.id}">${esc(I18N.t(c, state.lang))}</button>`).join('')}
          </div>
          <span class="badge badge-emerald">${esc(t('statFlashcards'))}: ${knownCount} / ${DOMAIN.flashcards.length}</span>
        </div>
        <div class="fc-grid">
          ${cards.map((c) => {
            const flipped = !!ui.fcFlipped[c.id];
            const known = !!state.fcKnown[c.id];
            return `
              <div class="fc-card ${flipped ? 'flipped' : ''} ${known ? 'known' : ''}" data-fc-id="${c.id}">
                ${!flipped ? `
                  <div>
                    <div style="display:flex;justify-content:space-between;align-items:center;">
                      <span class="badge badge-slate">${c.cat.toUpperCase()}</span>
                      ${known ? `<span class="badge badge-emerald">✓</span>` : ''}
                    </div>
                    <div class="fc-term">${esc(c.term)}</div>
                    <div class="fc-full">${bi(c.full)}</div>
                  </div>
                  <div class="fc-hint">↻ ${esc(t('cardFlipHint'))}</div>
                ` : `
                  <div>
                    <div style="font-weight:800;color:var(--primary);margin-bottom:6px;">${esc(c.term)}</div>
                    <div class="fc-back-explain">${bi(c.explain)}</div>
                    <div class="fc-back-pitch">${bi(c.pitch)}</div>
                  </div>
                  <div class="fc-foot">
                    <button class="btn btn-primary btn-sm fc-mark-btn" data-fc-mark="${c.id}" data-val="1" style="flex:1;">${esc(t('cardKnow'))}</button>
                    <button class="btn btn-secondary btn-sm fc-mark-btn" data-fc-mark="${c.id}" data-val="0" style="flex:1;">${esc(t('cardReview'))}</button>
                  </div>
                `}
              </div>
            `;
          }).join('')}
        </div>
      `;
    } else {
      bodyHtml = `
        <div class="drill-stack">
          ${DOMAIN.drills.map((d) => `
            <article class="card">
              <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:8px;">
                <span class="badge badge-teal">${esc(I18N.t(d.badge, state.lang))}</span>
                <button class="btn btn-secondary btn-sm copy-drill-btn" data-drill-id="${d.id}">📋 Copy Code / Blueprint</button>
              </div>
              <h3 style="margin:0 0 8px;font-size:17px;">${bi(d.title)}</h3>
              <p style="margin:0 0 10px;font-size:13.8px;color:var(--text-secondary);">${bi(d.summary)}</p>
              <pre class="code-block"><code>${esc(d.code)}</code></pre>
              <ul class="followup-list">
                ${d.takeaways.map((tk) => `<li>${bi(tk)}</li>`).join('')}
              </ul>
            </article>
          `).join('')}
        </div>
      `;
    }

    return `
      <div class="section-header" style="margin-top:0;">
        <div>
          <h1 class="section-title">🏥 ${esc(t('domainTitle'))}</h1>
          <p class="section-sub">${esc(t('domainSub'))}</p>
        </div>
      </div>

      <div class="subtabs">
        <button class="subtab-btn ${ui.domainSubtab === 'arch' ? 'active' : ''}" data-domain-tab="arch">🗺 ${esc(t('tabArch'))}</button>
        <button class="subtab-btn ${ui.domainSubtab === 'cards' ? 'active' : ''}" data-domain-tab="cards">🗂 ${esc(t('tabCards'))}</button>
        <button class="subtab-btn ${ui.domainSubtab === 'drills' ? 'active' : ''}" data-domain-tab="drills">💻 ${esc(t('tabDrills'))}</button>
      </div>

      ${bodyHtml}
    `;
  }

  // ================= VIEW 5: AI PROMPT STUDIO =================
  function renderPromptView() {
    const cfg = state.promptCfg;
    const generated = PROMPTS.generate(cfg);

    return `
      <div class="section-header" style="margin-top:0;">
        <div>
          <h1 class="section-title">🤖 ${esc(t('promptTitle'))}</h1>
          <p class="section-sub">${esc(t('promptSub'))}</p>
        </div>
      </div>

      <div class="prompt-layout">
        <div class="card">
          <h3 style="margin:0 0 14px;font-size:16px;">${esc(t('promptConfigTitle'))}</h3>

          <div class="form-group">
            <label class="form-label" for="p-lang">${esc(t('cfgLang'))}</label>
            <select class="form-select" id="p-lang">
              <option value="bilingual" ${cfg.lang === 'bilingual' ? 'selected' : ''}>中英双语混合（推荐 / Bilingual）</option>
              <option value="zh" ${cfg.lang === 'zh' ? 'selected' : ''}>纯中文（Chinese Only）</option>
              <option value="en" ${cfg.lang === 'en' ? 'selected' : ''}>全英文（English Only）</option>
            </select>
          </div>

          <div class="form-group">
            <label class="form-label" for="p-mode">${esc(t('cfgMode'))}</label>
            <select class="form-select" id="p-mode">
              <option value="sprint6" ${cfg.mode === 'sprint6' ? 'selected' : ''}>🔥 6分钟评委高压快问官（4+6 实景模式 · 推荐）</option>
              <option value="panel" ${cfg.mode === 'panel' ? 'selected' : ''}>三合一面试官组（主任+技术+人事 / 3-in-1 Panel）</option>
              <option value="resume" ${cfg.mode === 'resume' ? 'selected' : ''}>★ 简历与项目高压深挖官（Stuverse/NanoGPT/智源/建行）</option>
              <option value="tech" ${cfg.mode === 'tech' ? 'selected' : ''}>硬核技术官（编程/SQL + AI 验证 / Tech & AI）</option>
              <option value="scenario" ${cfg.mode === 'scenario' ? 'selected' : ''}>临床应急与沟通压力官（Ops & Scenarios）</option>
              <option value="english" ${cfg.mode === 'english' ? 'selected' : ''}>双语口语教练（English Coach）</option>
            </select>
          </div>

          <div class="form-group">
            <label class="form-label" for="p-level">${esc(t('cfgLevel'))}</label>
            <select class="form-select" id="p-level">
              <option value="gentle" ${cfg.level === 'gentle' ? 'selected' : ''}>温和引导（Gentle Coaching）</option>
              <option value="standard" ${cfg.level === 'standard' ? 'selected' : ''}>标准校招（Standard Panel）</option>
              <option value="stress" ${cfg.level === 'stress' ? 'selected' : ''}>高压深挖（Stress Deep-Dive）</option>
            </select>
          </div>

          <div class="form-group">
            <label class="form-label" for="p-hitexp">${esc(t('cfgHitExp'))}</label>
            <select class="form-select" id="p-hitexp">
              <option value="no" ${cfg.hitExp === 'no' ? 'selected' : ''}>${esc(t('hitExpNo'))}</option>
              <option value="yes" ${cfg.hitExp === 'yes' ? 'selected' : ''}>${esc(t('hitExpYes'))}</option>
            </select>
          </div>

          <div class="form-group">
            <label class="form-label" for="p-major">${esc(t('cfgMajor'))}</label>
            <input type="text" class="form-input" id="p-major" value="${esc(cfg.major)}" placeholder="例如：计算机科学 / 生物医学工程 2027 届硕士" />
          </div>

          <div class="form-group">
            <label class="form-label" for="p-stack">${esc(t('cfgStack'))}</label>
            <input type="text" class="form-input" id="p-stack" value="${esc(cfg.stack)}" placeholder="例如：Python, SQL, PyTorch, LangChain, vLLM" />
          </div>

          <div class="form-group" style="margin-bottom:0;">
            <label class="form-label" for="p-project">${esc(t('cfgProject'))}</label>
            <textarea class="form-textarea" id="p-project" rows="3" placeholder="例如：做过本地知识库 RAG 问答原型，或医疗影像分类/SQL 数据清洗项目...">${esc(cfg.project)}</textarea>
          </div>
        </div>

        <div style="display:flex;flex-direction:column;gap:16px;">
          <div class="card">
            <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:12px;">
              <strong>System Prompt · Ready to Paste</strong>
              <div style="display:flex;gap:8px;flex-wrap:wrap;">
                <button class="btn btn-primary btn-sm" id="btn-copy-prompt">📋 ${esc(t('btnCopyPrompt'))}</button>
                <button class="btn btn-secondary btn-sm" id="btn-download-prompt">⬇ ${esc(t('btnDownloadPrompt'))}</button>
              </div>
            </div>
            <pre class="prompt-preview" id="prompt-preview-code">${esc(generated)}</pre>
          </div>

          <div class="card">
            <h3 style="margin:0 0 4px;font-size:15.5px;">⚡ ${esc(t('commandsTitle'))}</h3>
            <div class="cmd-grid">
              ${PROMPTS.commands.map((c) => {
                const cmdText = cfg.lang === 'en' ? c.enCmd : c.cmd;
                return `
                  <div class="cmd-card" data-cmd="${esc(cmdText)}">
                    <div class="cmd-code">${esc(cmdText)}</div>
                    <div class="cmd-desc">${bi({ zh: c.zh, en: c.en })}</div>
                  </div>
                `;
              }).join('')}
            </div>
          </div>
        </div>
      </div>
    `;
  }

  // ================= MAIN RENDER & EVENT BINDING =================
  function renderMain() {
    const root = document.getElementById('app-root');
    if (ui.tab === 'dashboard') {
      root.innerHTML = renderDashboard();
      bindDashboardEvents();
    } else if (ui.tab === 'sprint6') {
      root.innerHTML = renderSprint6View();
      bindSprint6Events();
    } else if (ui.tab === 'questions') {
      root.innerHTML = renderQuestionsView();
      bindQuestionToolbarEvents();
      bindQuestionDetailEvents();
    } else if (ui.tab === 'mock') {
      root.innerHTML = renderMockView();
      bindMockEvents();
    } else if (ui.tab === 'domain') {
      root.innerHTML = renderDomainView();
      bindDomainEvents();
    } else if (ui.tab === 'prompt') {
      root.innerHTML = renderPromptView();
      bindPromptEvents();
    }
  }

  function bindDashboardEvents() {
    document.getElementById('hero-start-sprint6')?.addEventListener('click', () => switchTab('sprint6'));
    document.getElementById('hero-start-mock')?.addEventListener('click', () => {
      switchTab('mock');
      startMockSession('standard');
    });
    document.getElementById('hero-open-prompt')?.addEventListener('click', () => switchTab('prompt'));
    document.getElementById('hero-browse-q')?.addEventListener('click', () => switchTab('questions'));

    document.querySelectorAll('.jd-drill-btn').forEach((btn) => {
      btn.addEventListener('click', () => switchTab('questions', { qReq: btn.dataset.req }));
    });
    document.querySelectorAll('.sprint-item').forEach((el) => {
      el.addEventListener('click', () => {
        const tab = el.dataset.tab;
        const filter = el.dataset.filter;
        switchTab(tab, filter ? { qTrack: filter, qReq: 'all' } : {});
      });
    });
  }

  function bindQuestionToolbarEvents() {
    document.getElementById('q-search-input')?.addEventListener('input', (e) => {
      ui.qSearch = e.target.value;
      refreshQuestionContainersOnly();
    });
    document.getElementById('q-req-select')?.addEventListener('change', (e) => {
      ui.qReq = e.target.value;
      refreshQuestionContainersOnly();
    });
    document.getElementById('q-status-select')?.addEventListener('change', (e) => {
      ui.qStatusFilter = e.target.value;
      refreshQuestionContainersOnly();
    });
    document.querySelectorAll('.track-pill').forEach((btn) => {
      btn.addEventListener('click', () => {
        ui.qTrack = btn.dataset.track;
        document.querySelectorAll('.track-pill').forEach((p) => p.classList.toggle('active', p.dataset.track === ui.qTrack));
        refreshQuestionContainersOnly();
      });
    });
  }

  function bindQuestionDetailEvents() {
    document.querySelectorAll('.q-list-item').forEach((btn) => {
      btn.addEventListener('click', () => {
        stopAllTimersAndVoice();
        ui.selectedQId = btn.dataset.qid;
        const curQ = QUESTIONS.find((q) => q.id === ui.selectedQId);
        ui.timerRemaining = curQ ? curQ.timeSec : 120;
        refreshQuestionContainersOnly();
      });
    });

    const curQ = QUESTIONS.find((q) => q.id === ui.selectedQId);
    if (!curQ) return;

    document.querySelectorAll('.q-status-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.qStatus[curQ.id] = btn.dataset.setStatus;
        saveState();
        refreshQuestionContainersOnly();
      });
    });

    document.querySelectorAll('.fw-check').forEach((chk) => {
      chk.addEventListener('change', () => {
        const idx = Number(chk.dataset.idx);
        if (!state.qChecks[curQ.id]) state.qChecks[curQ.id] = [];
        state.qChecks[curQ.id][idx] = chk.checked;
        saveState();
      });
    });

    document.getElementById('q-notes-input')?.addEventListener('input', (e) => {
      state.qNotes[curQ.id] = e.target.value;
      saveState();
    });

    document.getElementById('q-toggle-answer-btn')?.addEventListener('click', () => {
      ui.revealedAnswers[curQ.id] = !ui.revealedAnswers[curQ.id];
      refreshQuestionContainersOnly();
    });

    document.getElementById('q-copy-eval-btn')?.addEventListener('click', () => {
      const prompt = PROMPTS.buildSingleQuestionCritique(curQ, state.qNotes[curQ.id] || '', state.lang);
      copyText(prompt);
    });

    document.getElementById('q-voice-btn')?.addEventListener('click', () => {
      const isEnglishQ = curQ.id === 'q28' || curQ.id === 'q29' || curQ.id === 'q30' || state.lang === 'en';
      startOrToggleVoice('question', isEnglishQ ? 'en-US' : 'zh-CN', (chunk) => {
        const ta = document.getElementById('q-notes-input');
        const nextVal = (state.qNotes[curQ.id] ? state.qNotes[curQ.id] + ' ' : '') + chunk;
        state.qNotes[curQ.id] = nextVal;
        if (ta) ta.value = nextVal;
        saveState();
      });
    });

    // Timer controls
    document.getElementById('q-timer-toggle')?.addEventListener('click', () => {
      if (ui.timerRunning) {
        clearInterval(ui.timerInterval);
        ui.timerInterval = null;
        ui.timerRunning = false;
      } else {
        if (ui.timerRemaining <= 0) ui.timerRemaining = curQ.timeSec || 120;
        ui.timerRunning = true;
        ui.timerInterval = setInterval(() => {
          ui.timerRemaining = Math.max(0, ui.timerRemaining - 1);
          const disp = document.getElementById('q-timer-display');
          if (disp) {
            disp.textContent = formatTime(ui.timerRemaining);
            disp.className = 'timer-display ' + (ui.timerRemaining === 0 ? 'done' : ui.timerRemaining <= 30 ? 'warn' : '');
          }
          if (ui.timerRemaining === 0) {
            clearInterval(ui.timerInterval);
            ui.timerInterval = null;
            ui.timerRunning = false;
            const tBtn = document.getElementById('q-timer-toggle');
            if (tBtn) tBtn.textContent = '▶ Start';
          }
        }, 1000);
      }
      const tBtn = document.getElementById('q-timer-toggle');
      if (tBtn) tBtn.textContent = ui.timerRunning ? '⏸ Pause' : '▶ Start';
    });

    document.getElementById('q-timer-reset')?.addEventListener('click', () => {
      if (ui.timerInterval) clearInterval(ui.timerInterval);
      ui.timerInterval = null;
      ui.timerRunning = false;
      ui.timerRemaining = curQ.timeSec || 120;
      refreshQuestionContainersOnly();
    });

    document.querySelectorAll('.q-timer-preset').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (ui.timerInterval) clearInterval(ui.timerInterval);
        ui.timerInterval = null;
        ui.timerRunning = false;
        ui.timerRemaining = Number(btn.dataset.sec);
        refreshQuestionContainersOnly();
      });
    });

    const list = getFilteredQuestions();
    const curIdx = list.findIndex((x) => x.id === curQ.id);
    document.getElementById('q-prev-btn')?.addEventListener('click', () => {
      if (curIdx > 0) {
        stopAllTimersAndVoice();
        ui.selectedQId = list[curIdx - 1].id;
        ui.timerRemaining = list[curIdx - 1].timeSec || 120;
        refreshQuestionContainersOnly();
      }
    });
    document.getElementById('q-next-btn')?.addEventListener('click', () => {
      if (curIdx < list.length - 1) {
        stopAllTimersAndVoice();
        ui.selectedQId = list[curIdx + 1].id;
        ui.timerRemaining = list[curIdx + 1].timeSec || 120;
        refreshQuestionContainersOnly();
      }
    });
  }

  function bindMockEvents() {
    document.querySelectorAll('.mock-launch-btn').forEach((btn) => {
      btn.addEventListener('click', () => startMockSession(btn.dataset.preset));
    });

    const sess = ui.mockSession;
    if (!sess) return;

    document.getElementById('mock-abort-btn')?.addEventListener('click', () => {
      stopAllTimersAndVoice();
      ui.mockSession = null;
      renderMain();
    });

    document.getElementById('mock-restart-btn')?.addEventListener('click', () => {
      ui.mockSession = null;
      renderMain();
    });

    document.getElementById('mock-export-prompt-btn')?.addEventListener('click', () => {
      const prompt = PROMPTS.buildFullMockDebrief(sess.presetName, sess.items, state.lang);
      copyText(prompt);
    });

    if (sess.finished) return;

    const cur = sess.items[sess.idx];
    document.getElementById('mock-answer-input')?.addEventListener('input', (e) => {
      cur.answer = e.target.value;
    });

    document.getElementById('mock-probe-btn')?.addEventListener('click', () => {
      sess.probeShown = !sess.probeShown;
      renderMain();
    });
    document.getElementById('mock-hints-btn')?.addEventListener('click', () => {
      sess.hintsShown = !sess.hintsShown;
      renderMain();
    });

    document.querySelectorAll('.rate-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        cur.rating = Number(btn.dataset.rate);
        document.querySelectorAll('.rate-btn').forEach((b) => b.classList.toggle('active', Number(b.dataset.rate) === cur.rating));
      });
    });

    document.getElementById('mock-voice-btn')?.addEventListener('click', () => {
      const isEn = sess.presetKey === 'english' || state.lang === 'en';
      startOrToggleVoice('mock', isEn ? 'en-US' : 'zh-CN', (chunk) => {
        cur.answer = (cur.answer ? cur.answer + ' ' : '') + chunk;
        const ta = document.getElementById('mock-answer-input');
        if (ta) ta.value = cur.answer;
      });
    });

    document.getElementById('mock-next-btn')?.addEventListener('click', () => {
      stopVoice();
      cur.elapsedSec = Math.max(1, Math.round((Date.now() - sess.qStartTs) / 1000));
      if (sess.idx < sess.items.length - 1) {
        sess.idx += 1;
        sess.probeShown = false;
        sess.hintsShown = false;
        sess.qStartTs = Date.now();
        ui.mockRemaining = sess.items[sess.idx].question.timeSec || 120;
        renderMain();
      } else {
        sess.finished = true;
        if (ui.mockTimerInterval) clearInterval(ui.mockTimerInterval);
        const rated = sess.items.filter((i) => i.rating > 0);
        const avg = rated.length ? (rated.reduce((s, i) => s + i.rating, 0) / rated.length).toFixed(1) : '-';
        state.mockHistory.push({
          date: new Date().toLocaleDateString(),
          preset: sess.presetName,
          count: sess.items.length,
          avgRating: avg
        });
        saveState();
        renderMain();
      }
    });
  }

  function bindDomainEvents() {
    document.querySelectorAll('.subtab-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        ui.domainSubtab = btn.dataset.domainTab;
        renderMain();
      });
    });

    document.querySelectorAll('.arch-node-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        ui.selectedArchNodeId = btn.dataset.archNode;
        renderMain();
      });
    });

    document.querySelectorAll('.fc-cat-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        ui.fcFilter = btn.dataset.fcCat;
        renderMain();
      });
    });

    document.querySelectorAll('.fc-card').forEach((card) => {
      card.addEventListener('click', (e) => {
        if (e.target.closest('.fc-mark-btn')) return;
        const id = card.dataset.fcId;
        ui.fcFlipped[id] = !ui.fcFlipped[id];
        renderMain();
      });
    });

    document.querySelectorAll('.fc-mark-btn').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const id = btn.dataset.fcMark;
        const val = btn.dataset.val === '1';
        if (val) state.fcKnown[id] = true;
        else delete state.fcKnown[id];
        ui.fcFlipped[id] = false;
        saveState();
        renderMain();
      });
    });

    document.querySelectorAll('.copy-drill-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const drill = DOMAIN.drills.find((d) => d.id === btn.dataset.drillId);
        if (drill) copyText(drill.code);
      });
    });
  }

  function bindPromptEvents() {
    const updatePreviewOnly = () => {
      saveState();
      const pre = document.getElementById('prompt-preview-code');
      if (pre) pre.textContent = PROMPTS.generate(state.promptCfg);
    };

    document.getElementById('p-lang')?.addEventListener('change', (e) => {
      state.promptCfg.lang = e.target.value;
      saveState();
      renderMain(); // Also updates command chip language
    });
    document.getElementById('p-mode')?.addEventListener('change', (e) => {
      state.promptCfg.mode = e.target.value;
      updatePreviewOnly();
    });
    document.getElementById('p-level')?.addEventListener('change', (e) => {
      state.promptCfg.level = e.target.value;
      updatePreviewOnly();
    });
    document.getElementById('p-hitexp')?.addEventListener('change', (e) => {
      state.promptCfg.hitExp = e.target.value;
      updatePreviewOnly();
    });
    document.getElementById('p-major')?.addEventListener('input', (e) => {
      state.promptCfg.major = e.target.value;
      updatePreviewOnly();
    });
    document.getElementById('p-stack')?.addEventListener('input', (e) => {
      state.promptCfg.stack = e.target.value;
      updatePreviewOnly();
    });
    document.getElementById('p-project')?.addEventListener('input', (e) => {
      state.promptCfg.project = e.target.value;
      updatePreviewOnly();
    });

    document.getElementById('btn-copy-prompt')?.addEventListener('click', () => {
      copyText(PROMPTS.generate(state.promptCfg));
    });

    document.getElementById('btn-download-prompt')?.addEventListener('click', () => {
      const content = PROMPTS.generate(state.promptCfg);
      const blob = new Blob([content], { type: 'text/markdown;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'AI_INTERVIEW_PROMPT_Hospital_IT.md';
      a.click();
      URL.revokeObjectURL(url);
      showToast(state.lang === 'en' ? 'Downloaded .md prompt!' : '已下载 AI 面试 Prompt (.md)');
    });

    document.querySelectorAll('.cmd-card').forEach((card) => {
      card.addEventListener('click', () => {
        copyText(card.dataset.cmd, `${state.lang === 'en' ? 'Copied command' : '已复制指令'}: ${card.dataset.cmd}`);
      });
    });
  }

  // ================= BOOTSTRAP =================
  function init() {
    applyTheme();
    syncHeaderText();

    document.getElementById('brand-home')?.addEventListener('click', () => switchTab('dashboard'));
    document.querySelectorAll('.nav-tab').forEach((btn) => {
      btn.addEventListener('click', () => switchTab(btn.dataset.tab));
    });

    document.querySelectorAll('.lang-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.lang = btn.dataset.lang;
        window.APP_LANG = state.lang;
        saveState();
        syncHeaderText();
        renderMain();
      });
    });

    document.getElementById('theme-toggle')?.addEventListener('click', () => {
      state.theme = state.theme === 'dark' ? 'light' : 'dark';
      saveState();
      applyTheme();
    });

    document.getElementById('footer-reset-btn')?.addEventListener('click', () => {
      if (window.confirm(t('resetConfirm'))) {
        localStorage.removeItem(STORAGE_KEY);
        window.location.reload();
      }
    });

    renderMain();
  }

  document.addEventListener('DOMContentLoaded', init);
})();
