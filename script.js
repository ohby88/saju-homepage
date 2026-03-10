/* ============================================
   운명의 별 - 종합사주 메인 스크립트
   ============================================ */

'use strict';

/* ─── 상수 및 데이터 ─── */
const CHEONGAN = ['甲','乙','丙','丁','戊','己','庚','辛','壬','癸'];
const JIJI      = ['子','丑','寅','卯','辰','巳','午','未','申','酉','戌','亥'];
const CHEONGAN_KR  = ['갑','을','병','정','무','기','경','신','임','계'];
const JIJI_KR      = ['자','축','인','묘','진','사','오','미','신','유','술','해'];
const OHANG_TABLE  = {
  甲:'목', 乙:'목', 丙:'화', 丁:'화',
  戊:'토', 己:'토', 庚:'금', 辛:'금', 壬:'수', 癸:'수',
  子:'수', 丑:'토', 寅:'목', 卯:'목', 辰:'토', 巳:'화',
  午:'화', 未:'토', 申:'금', 酉:'금', 戌:'토', 亥:'수'
};
const OHANG_COLORS = { 목:'ohang-mok', 화:'ohang-hwa', 토:'ohang-to', 금:'ohang-geum', 수:'ohang-su' };
const OHANG_EMOJI  = { 목:'🌳', 화:'🔥', 토:'🌏', 금:'⚙️', 수:'💧' };
const OHANG_NAMES  = { 목:'목(木)', 화:'화(火)', 토:'토(土)', 금:'금(金)', 수:'수(水)' };
const PILLAR_NAMES = ['연주(年柱)','월주(月柱)','일주(日柱)','시주(時柱)'];

const FORTUNE_TEMPLATES = {
  연애: [
    '올해는 인연의 기운이 강합니다. 소개팅이나 모임에 적극적으로 참여하세요.',
    '현재 감정에 솔직해질 시기입니다. 마음속 이야기를 나눠보세요.',
    '연애보다 자기 계발에 집중하면 자연스럽게 좋은 인연을 만납니다.',
    '기존 관계에서 한 단계 발전할 기회가 찾아올 것입니다.'
  ],
  재물: [
    '꾸준한 노력이 결실을 맺는 시기입니다. 투자보다 저축에 집중하세요.',
    '뜻밖의 수입 기회가 생길 수 있으나 급한 투자는 삼가세요.',
    '지출이 늘어날 수 있습니다. 계획적인 소비 습관을 유지하세요.',
    '부업이나 새로운 수익원을 모색해볼 좋은 타이밍입니다.'
  ],
  건강: [
    '몸의 신호에 귀 기울이세요. 무리한 일정은 체력을 소진시킵니다.',
    '규칙적인 운동과 충분한 수면이 올해 건강의 핵심입니다.',
    '소화기와 관련 건강에 유의하세요. 식습관 개선이 도움이 됩니다.',
    '정신적 스트레스 관리가 중요합니다. 명상이나 취미 활동을 권장합니다.'
  ],
  직업: [
    '새로운 프로젝트나 역할을 맡을 기회가 생깁니다. 자신감을 가지세요.',
    '인간관계가 직업 운을 좌우합니다. 주변과의 소통을 활성화하세요.',
    '지금의 자리에서 전문성을 쌓는 것이 장기적으로 유리합니다.',
    '이직이나 창업을 고민한다면 하반기가 더 좋은 시기입니다.'
  ]
};

const OVERALL_MESSAGES = [
  { title: '흘러가는 물처럼 — 유연함이 강점', body: '올해는 변화에 적응하는 능력이 빛을 발하는 해입니다. 고집보다 유연함을, 욕심보다 지혜를 선택할 때 더 큰 결실을 얻게 됩니다. 상반기에 씨앗을 심고 하반기에 거두는 순환의 해이오니, 조급함을 내려놓고 꾸준히 나아가시길 권합니다.' },
  { title: '불꽃처럼 타오르는 — 열정의 한 해', body: '올해는 당신의 열정이 주변을 밝히는 해입니다. 관심 있는 분야에서 두각을 나타낼 기회가 찾아옵니다. 단, 과욕은 금물. 주변의 도움을 받아들이고 협력으로 시너지를 만드세요. 건강 관리에도 신경을 써야 하는 해입니다.' },
  { title: '뿌리 깊은 나무 — 안정과 성장', body: '기반을 다지는 중요한 해입니다. 새로운 시도보다는 지금 있는 자리에서 실력을 키우고 신뢰를 쌓는 것이 미래의 큰 도약을 위한 준비가 됩니다. 가족과 가까운 이들과의 관계가 올해 큰 힘이 되어줄 것입니다.' },
];

/* ─── 연도 채우기 ─── */
(function populateYear() {
  const sel = document.getElementById('input-year');
  const cur = new Date().getFullYear();
  for (let y = cur; y >= 1930; y--) {
    const opt = document.createElement('option');
    opt.value = y;
    opt.textContent = y + '년';
    sel.appendChild(opt);
  }
})();

/* ─── 일 채우기 ─── */
function populateDays() {
  const sel   = document.getElementById('input-day');
  const year  = +document.getElementById('input-year').value || 2000;
  const month = +document.getElementById('input-month').value || 1;
  const days  = new Date(year, month, 0).getDate();
  const prev  = +sel.value;
  sel.innerHTML = '<option value="" disabled selected>일 선택</option>';
  for (let d = 1; d <= days; d++) {
    const opt = document.createElement('option');
    opt.value = d;
    opt.textContent = d + '일';
    if (d === prev) opt.selected = true;
    sel.appendChild(opt);
  }
}
document.getElementById('input-year').addEventListener('change', populateDays);
document.getElementById('input-month').addEventListener('change', populateDays);
populateDays();

/* ─── 달력 토글 ─── */
document.querySelectorAll('.calendar-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.calendar-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
  });
});

/* ─── 성별 토글 ─── */
document.querySelectorAll('.gender-option').forEach(opt => {
  opt.addEventListener('click', () => {
    document.querySelectorAll('.gender-option').forEach(o => o.classList.remove('selected'));
    opt.classList.add('selected');
    opt.querySelector('input[type="radio"]').checked = true;
  });
});

/* ─── 네비 스크롤 ─── */
window.addEventListener('scroll', () => {
  document.getElementById('navbar').classList.toggle('scrolled', window.scrollY > 60);
}, { passive: true });

/* ─── 숫자 카운터 애니메이션 ─── */
function animateCounter(el, target, suffix = '', duration = 1800) {
  let start = null;
  const step = ts => {
    if (!start) start = ts;
    const prog = Math.min((ts - start) / duration, 1);
    const ease = 1 - Math.pow(1 - prog, 3);
    el.textContent = Math.floor(ease * target).toLocaleString() + suffix;
    if (prog < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

const counterObserver = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      animateCounter(document.getElementById('counter-user'),   847000, '만+');
      animateCounter(document.getElementById('counter-review'), 124000, '개+');
      animateCounter(document.getElementById('counter-acc'),    92,     '%');
      counterObserver.disconnect();
    }
  });
}, { threshold: 0.3 });
counterObserver.observe(document.getElementById('counter-user'));

/* ─── IntersectionObserver reveal ─── */
const revealObs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('visible');
      revealObs.unobserve(e.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(el => revealObs.observe(el));

/* ─── 플로팅 문자 생성 ─── */
(function createFloating() {
  const signs = ['木','火','土','金','水','甲','乙','丙','丁','戊','己','庚','辛','壬','癸','子','丑','寅','卯','辰','巳','午','未','申','酉','戌','亥','☯','★','◆'];
  const container = document.getElementById('floating-signs');
  if (!container) return;
  for (let i = 0; i < 18; i++) {
    const el = document.createElement('div');
    el.className = 'fsign';
    el.textContent = signs[Math.floor(Math.random() * signs.length)];
    const L = Math.random() * 96;
    const D = 12 + Math.random() * 22;
    const Del = Math.random() * 12;
    const S = 0.6 + Math.random() * 1.4;
    el.style.cssText = `left:${L}%;bottom:-5%;font-size:${S}rem;animation-duration:${D}s;animation-delay:${Del}s;`;
    container.appendChild(el);
  }
})();

/* ─── 사주 계산 핵심 로직 ─── */
function calcSaju(year, month, day, hour) {
  // 천간 지지 계산 (갑자년=1984 기준)
  const BASE_YEAR = 4;   // 1984 = 甲子 → (1984-4)%60 == 0
  const yOffset = (year - BASE_YEAR + 6000) % 60;
  const yCG = CHEONGAN[yOffset % 10];
  const yJJ = JIJI[yOffset % 12];

  // 월주 (인월=1월, 오프셋+1)
  const mBase = ((year - 1984) * 12 + (month - 1) * 1 + 2 + 6000) % 60;
  const mCG = CHEONGAN[mBase % 10];
  const mJJ = JIJI[(month + 1) % 12]; // simplified

  // 일주 (기준일: 1900.1.1 = 甲戌 = index 10)
  const base = new Date(1900, 0, 1);
  const cur  = new Date(year, month - 1, day);
  const diff = Math.round((cur - base) / 86400000);
  const dOff = (10 + diff + 6000 * 60) % 60;
  const dCG  = CHEONGAN[dOff % 10];
  const dJJ  = JIJI[dOff % 12];

  // 시주
  let hCG = '', hJJ = '';
  if (hour >= 0) {
    const hIdx = Math.floor(((hour + 1) % 24) / 2);
    const hBase = (dOff % 5) * 2;
    hCG = CHEONGAN[(hBase + hIdx) % 10];
    hJJ = JIJI[hIdx];
  }

  return [
    { sky: yCG, earth: yJJ },
    { sky: mCG, earth: mJJ },
    { sky: dCG, earth: dJJ },
    hour >= 0 ? { sky: hCG, earth: hJJ } : null
  ];
}

function calcOhang(pillars) {
  const counts = { 목:0, 화:0, 토:0, 금:0, 수:0 };
  pillars.forEach(p => {
    if (!p) return;
    if (OHANG_TABLE[p.sky])   counts[OHANG_TABLE[p.sky]]++;
    if (OHANG_TABLE[p.earth]) counts[OHANG_TABLE[p.earth]]++;
  });
  const total = Object.values(counts).reduce((a,b) => a+b, 0) || 1;
  return { counts, percents: Object.fromEntries(Object.entries(counts).map(([k,v]) => [k, Math.round(v/total*100)])) };
}

function seededRand(seed) {
  let s = seed;
  return () => { s = (s * 16807 + 0) % 2147483647; return (s - 1) / 2147483646; };
}

/* ─── 결과 렌더링 ─── */
function renderResult(data) {
  const { name, gender, year, month, day, hour, pillars, ohang } = data;
  const rand = seededRand((year * 31 + month * 7 + day + (hour >= 0 ? hour : 0)) * 100 + gender.charCodeAt(0));

  // 이름 배지
  const displayName = name ? `${name}님의` : '나의';
  document.getElementById('result-name-badge').innerHTML = `🌟 ${displayName} 종합 사주 분석 완료`;
  document.getElementById('result-main-title').textContent = `${displayName} 사주팔자 분석 결과`;
  document.getElementById('result-sub-desc').textContent = `${year}년 ${month}월 ${day}일 ${hour>=0? hour+'시':''}생 · ${gender}성`;

  // 사주 차트
  const chartEl = document.getElementById('saju-chart');
  chartEl.innerHTML = '';
  const pillarData = pillars.filter(Boolean);
  const pillarsToShow = hour >= 0 ? pillars : pillars.slice(0,3);

  const headerRow = document.createElement('div');
  headerRow.setAttribute('role','row');
  headerRow.style.cssText = 'display:contents;';

  pillarsToShow.forEach((p, i) => {
    if (!p) return;
    const col = document.createElement('div');
    col.className = 'saju-pillar';
    col.setAttribute('role','cell');

    const cgEl = document.createElement('div');
    cgEl.className = 'saju-char sky';
    cgEl.style.animationDelay = `${i*0.15}s`;
    cgEl.textContent = p.sky;
    cgEl.innerHTML = `${p.sky}<span class="char-tooltip">${PILLAR_NAMES[i]} 천간 · ${OHANG_NAMES[OHANG_TABLE[p.sky]] || ''}</span>`;

    const jjEl = document.createElement('div');
    jjEl.className = 'saju-char earth';
    jjEl.style.animationDelay = `${i*0.15 + 0.08}s`;
    jjEl.innerHTML = `${p.earth}<span class="char-tooltip">${PILLAR_NAMES[i]} 지지 · ${OHANG_NAMES[OHANG_TABLE[p.earth]] || ''}</span>`;

    const lbEl = document.createElement('div');
    lbEl.className = 'pillar-label';
    lbEl.textContent = ['연주','월주','일주','시주'][i];

    col.appendChild(cgEl);
    col.appendChild(jjEl);
    col.appendChild(lbEl);
    chartEl.appendChild(col);
  });

  // 오행 바
  const ohangEl = document.getElementById('ohang-bars');
  ohangEl.innerHTML = '';
  ['목','화','토','금','수'].forEach(oh => {
    const pct = ohang.percents[oh] || 0;
    const row = document.createElement('div');
    row.className = 'ohang-row';
    row.innerHTML = `
      <div class="ohang-name ${OHANG_COLORS[oh]}">${OHANG_EMOJI[oh]} ${OHANG_NAMES[oh]}</div>
      <div class="ohang-bar-bg">
        <div class="ohang-bar-fill ${OHANG_COLORS[oh].replace('ohang-','ohang-bar-')}" data-pct="${pct}" style="width:0%"></div>
      </div>
      <div class="ohang-pct">${pct}%</div>`;
    ohangEl.appendChild(row);
  });
  setTimeout(() => {
    document.querySelectorAll('.ohang-bar-fill').forEach(bar => {
      bar.style.width = bar.dataset.pct + '%';
    });
  }, 300);

  // 운세 카드
  const cardArea = document.getElementById('fortune-cards');
  cardArea.innerHTML = '';
  const categories = [
    { id:'fc-love',   icon:'💕', title:'연애운', scores:[68,75,82,91,62,78], desc: FORTUNE_TEMPLATES.연애 },
    { id:'fc-money',  icon:'💰', title:'재물운', scores:[77,65,88,72,83,70], desc: FORTUNE_TEMPLATES.재물 },
    { id:'fc-health', icon:'💚', title:'건강운', scores:[85,79,71,90,66,83], desc: FORTUNE_TEMPLATES.건강 },
    { id:'fc-work',   icon:'💼', title:'직업운', scores:[73,88,65,80,91,76], desc: FORTUNE_TEMPLATES.직업 },
  ];
  categories.forEach((cat, ci) => {
    const score = cat.scores[Math.floor(rand() * cat.scores.length)];
    const stars = Math.round(score / 20);
    const desc  = cat.desc[Math.floor(rand() * cat.desc.length)];
    const card  = document.createElement('div');
    card.className = `fortune-card ${cat.id} reveal`;
    card.innerHTML = `
      <div class="card-icon">${cat.icon}</div>
      <div class="card-header">
        <div class="card-title">${cat.title}</div>
        <div class="card-stars">${[...Array(5)].map((_,i) => `<span class="star${i>=stars?' empty':''}">${i<stars?'★':'★'}</span>`).join('')}</div>
      </div>
      <div class="card-score">${score}점</div>
      <p class="card-desc">${desc}</p>`;
    card.style.animationDelay = `${ci * 0.1}s`;
    cardArea.appendChild(card);
    revealObs.observe(card);
  });

  // 총운 카드
  const totalScore = Math.floor(65 + rand() * 27);
  const overallMsg = OVERALL_MESSAGES[Math.floor(rand() * OVERALL_MESSAGES.length)];
  const overallEl = document.getElementById('overall-card');
  overallEl.innerHTML = `
    <div class="oc-header">
      <div class="oc-title">⭐ 2026년 총운 분석</div>
      <div class="oc-year">병오년(丙午年)</div>
    </div>
    <div class="oc-body">
      <div class="oc-score-ring" style="--score:${totalScore/100}">
        <div class="oc-score-num">${totalScore}</div>
      </div>
      <div class="oc-text">
        <h4>「 ${overallMsg.title} 」</h4>
        <p>${overallMsg.body}</p>
      </div>
    </div>`;

  // 월별 운세
  const monthlyEl = document.getElementById('monthly-grid');
  monthlyEl.innerHTML = '';
  const mScores = Array.from({length:12}, () => Math.floor(45 + rand() * 50));
  const maxM = Math.max(...mScores);
  const minM = Math.min(...mScores);
  mScores.forEach((sc, i) => {
    const h = Math.round((sc / 100) * 80);
    const cls = sc === maxM ? 'highlight' : sc === minM ? 'low' : '';
    const col = document.createElement('div');
    col.className = 'month-col';
    col.innerHTML = `
      <div class="month-bar-wrap"><div class="month-bar ${cls}" data-h="${h}" style="height:0"></div></div>
      <div class="month-label">${i+1}월</div>
      <div class="month-score">${sc}</div>`;
    monthlyEl.appendChild(col);
  });
  setTimeout(() => {
    document.querySelectorAll('.month-bar').forEach(bar => {
      bar.style.height = bar.dataset.h + 'px';
    });
  }, 600);

  // 결과 섹션 표시
  const resultSec = document.getElementById('result-section');
  resultSec.classList.add('visible');
  setTimeout(() => {
    resultSec.scrollIntoView({ behavior: 'smooth', block: 'start' });
    // reveal 재관찰
    resultSec.querySelectorAll('.reveal:not(.visible)').forEach(el => revealObs.observe(el));
  }, 200);
}

/* ─── 로딩 모달 ─── */
function showLoading() {
  const modal = document.getElementById('loading-modal');
  const bar   = document.getElementById('modal-bar');
  const step  = document.getElementById('modal-step');
  const desc  = document.getElementById('modal-desc');
  const steps = [
    [10, '생년월일 천간·지지 산출 중...'],
    [30, '오행 기운 분석 중...'],
    [50, '연주·월주·일주·시주 계산 중...'],
    [70, '연애·재물·건강·직업운 해석 중...'],
    [88, '총운 및 월별 운세 생성 중...'],
    [100, '분석 완료!'],
  ];
  modal.classList.add('open');
  let idx = 0;
  return new Promise(resolve => {
    const tick = setInterval(() => {
      if (idx >= steps.length) {
        clearInterval(tick);
        setTimeout(() => { modal.classList.remove('open'); resolve(); }, 400);
        return;
      }
      const [pct, msg] = steps[idx++];
      bar.style.width = pct + '%';
      step.textContent = msg;
      if (pct >= 88) desc.innerHTML = '모든 계산이 완료되었습니다.<br />결과를 불러오는 중입니다.';
    }, 480);
  });
}

/* ─── 폼 제출 ─── */
document.getElementById('saju-input-form').addEventListener('submit', async (e) => {
  e.preventDefault();

  const year  = +document.getElementById('input-year').value;
  const month = +document.getElementById('input-month').value;
  const day   = +document.getElementById('input-day').value;
  const hour  = +document.getElementById('input-hour').value;
  const name  = document.getElementById('input-name').value.trim();
  const gender = document.querySelector('input[name="gender"]:checked')?.value || '남';

  if (!year || !month || !day) {
    const firstEmpty = !year ? 'input-year' : !month ? 'input-month' : 'input-day';
    document.getElementById(firstEmpty).focus();
    document.getElementById(firstEmpty).style.borderColor = '#E05C40';
    setTimeout(() => document.getElementById(firstEmpty).style.borderColor = '', 2000);
    return;
  }

  const btn = document.getElementById('saju-submit');
  btn.disabled = true;
  btn.innerHTML = '<span class="spinner"></span> 분석 중...';

  const pillars = calcSaju(year, month, day, hour);
  const ohang   = calcOhang(pillars);

  await showLoading();

  renderResult({ name, gender, year, month, day, hour, pillars, ohang });

  btn.disabled = false;
  btn.innerHTML = '<span class="btn-icon">☯</span> 다시 분석하기';
});

/* ─── FAQ 아코디언 ─── */
document.querySelectorAll('.faq-question').forEach(q => {
  q.addEventListener('click', () => {
    const item = q.parentElement;
    const isOpen = item.classList.contains('open');
    document.querySelectorAll('.faq-item.open').forEach(i => {
      i.classList.remove('open');
      i.querySelector('.faq-question').setAttribute('aria-expanded','false');
      i.querySelector('.faq-answer').hidden = true;
    });
    if (!isOpen) {
      item.classList.add('open');
      q.setAttribute('aria-expanded','true');
      item.querySelector('.faq-answer').hidden = false;
    }
  });
  q.addEventListener('keydown', ev => { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); q.click(); } });
});

/* ─── 모바일 햄버거 메뉴 ─── */
(function mobileMenu() {
  const burger = document.getElementById('hamburger');
  const links  = document.querySelector('.nav-links');
  if (!burger || !links) return;
  burger.addEventListener('click', () => {
    const open = links.style.display === 'flex';
    links.style.display = open ? '' : 'flex';
    links.style.flexDirection = 'column';
    links.style.position = 'fixed';
    links.style.top = '70px';
    links.style.left = '0'; links.style.right = '0';
    links.style.background = 'rgba(8,12,30,0.98)';
    links.style.padding = '20px 32px 28px';
    links.style.gap = '18px';
    links.style.borderBottom = '1px solid rgba(201,162,39,0.2)';
    burger.setAttribute('aria-expanded', String(!open));
  });
  document.querySelectorAll('.nav-links a').forEach(a => {
    a.addEventListener('click', () => { links.style.display = ''; });
  });
})();

console.log('%c운명의 별 ✨', 'color:#C9A227;font-size:22px;font-weight:bold;');
console.log('%c사주명리학 서비스에 오신 것을 환영합니다.', 'color:#9A97B0;');
