const CIRCLE_NUMS = ['①', '②', '③', '④', '⑤'];
const STORAGE_KEY = 'myeongdoedu_saved_exams_v1';

let curriculumData = null;
let currentExam = null;

const el = (id) => document.getElementById(id);

// 서버 API 또는 정적 호스팅(window.ExamStudioCore + localStorage) 자동 전환 어댑터
function isStaticHost() {
  return Boolean(window.ExamStudioCore);
}

function getLocalSavedMap() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
  } catch {
    return {};
  }
}

function setLocalSavedMap(map) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(map));
}

async function apiRequest(path, options = {}) {
  if (!isStaticHost()) {
    try {
      const res = await fetch(path, options);
      if (res.ok || !window.ExamStudioCore) {
        return await res.json();
      }
    } catch {
      if (!window.ExamStudioCore) throw new Error('서버 연결 실패');
    }
  }

  const core = window.ExamStudioCore;
  const method = (options.method || 'GET').toUpperCase();
  const body = options.body ? JSON.parse(options.body) : {};

  if (path === '/api/curriculum') {
    return {
      subjects: core.SUBJECT_NAMES,
      skills: core.SKILL_DESCRIPTIONS,
      units: core.CURRICULUM_UNITS,
      publishers: core.PUBLISHERS
    };
  }
  if (path.startsWith('/api/publisher-profile')) {
    const q = new URLSearchParams(path.split('?')[1] || '');
    return core.getPublisherProfile(q.get('publisher') || 'standard', (q.get('subject') || 'MA').toUpperCase());
  }
  if (path === '/api/generate' && method === 'POST') {
    return core.generateExam(body);
  }
  if (path === '/api/regenerate-question' && method === 'POST') {
    return core.regenerateSingleQuestion(body.exam, body.questionNumber);
  }
  if (path === '/api/diagnose' && method === 'POST') {
    return core.diagnoseAndRemediate(body.exam, body.responses);
  }
  if (path === '/api/exams' && method === 'GET') {
    const map = getLocalSavedMap();
    const exams = Object.values(map)
      .map((data) => ({
        id: data.id,
        createdAt: data.createdAt,
        schoolName: data.meta?.schoolName,
        year: data.meta?.year,
        grade: data.meta?.grade,
        semester: data.meta?.semester,
        subjectName: data.meta?.subjectName,
        examType: data.meta?.examType,
        dataGrade: data.dataGrade?.grade,
        totalCount: data.meta?.totalCount
      }))
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    return { exams };
  }
  if (path === '/api/exams' && method === 'POST') {
    const map = getLocalSavedMap();
    map[body.id] = body;
    setLocalSavedMap(map);
    return { ok: true, id: body.id };
  }
  if (path.startsWith('/api/exams/')) {
    const id = path.replace('/api/exams/', '');
    const map = getLocalSavedMap();
    if (method === 'GET') return map[id] || null;
    if (method === 'DELETE') {
      delete map[id];
      setLocalSavedMap(map);
      return { ok: true };
    }
  }
  throw new Error(`Unsupported static route: ${path}`);
}

function escapeHtml(str) {
  if (str === null || str === undefined) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

// 탭 전환
document.querySelectorAll('.tab-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    switchTab(btn.dataset.tab);
  });
});

function switchTab(tabName) {
  document.querySelectorAll('.tab-btn').forEach((b) => {
    b.classList.toggle('active', b.dataset.tab === tabName);
  });
  document.querySelectorAll('.tab-panel').forEach((p) => {
    p.classList.toggle('active', p.id === `tab-${tabName}`);
  });
}

// 교육과정 버전 및 자료 등급 실시간 미리보기
function updatePreviews() {
  const year = Number(el('year').value);
  const grade = Number(el('grade').value);
  const subject = el('subject').value;
  const semester = Number(el('semester').value);

  let ver = '2015 개정 교육과정';
  if (year >= 2027 || (year === 2026 && (grade === 1 || grade === 2)) || (year === 2025 && grade === 1)) {
    ver = '2022 개정 교육과정';
  }
  const skillCode = `${subject}-0${grade}`;
  el('curriculumPreview').textContent = `적용 교육과정: ${ver} | 호출 교과 스킬: ${skillCode}`;

  const past1 = el('hasPastYear1').checked;
  const past2 = el('hasPastYear2').checked;
  const scope = el('hasScope').checked;
  const plan = el('hasEvalPlan').checked;
  const pastCnt = (past1 ? 1 : 0) + (past2 ? 1 : 0);

  let gradeText = 'D등급 (교육과정 기반 표준형 — 학교 범위 미검증)';
  if (pastCnt === 2 && scope && plan) gradeText = 'A등급 (2개년 기출 + 시험범위 + 평가계획)';
  else if (pastCnt === 1 && scope && plan) gradeText = 'B등급 (1개년 기출 + 시험범위 + 평가계획)';
  else if (scope && plan) gradeText = 'C등급 (시험범위 + 평가계획 — 기출 미확보 시 빈도 추정 금지)';
  el('gradePreview').textContent = `자료 입력 상태: ${gradeText} (사용자 표시 기준 · 공식 자료 미확인 · 적중률 아님)`;

  const key = `${subject}/${grade}/${semester}/${ver}`;
  if (el('unitCheckboxes').dataset.plan !== key) {
    renderUnitCheckboxes(subject, grade, semester, ver);
    el('unitCheckboxes').dataset.plan = key;
  }
}

function renderUnitCheckboxes(subject, grade, semester, version) {
  if (!curriculumData) return;
  const units = curriculumData.units?.[subject]?.[grade]?.[semester] || [];
  const box = el('unitCheckboxes');
  box.innerHTML = units
    .map(
      (u, idx) => {
        const types = window.ExamStudioCore.supportedTypes(subject, u.code);
        return `
      <label class="checkbox-label">
        <input type="checkbox" class="unit-check" value="${idx}" ${types.length === 2 ? 'checked' : ''} />
        <span><strong>${escapeHtml(u.unit)}</strong> <span class="muted">${escapeHtml(window.ExamStudioCore.displayStandard(subject, u.code, version))} · ${types.length ? escapeHtml(types.join(' · ')) : '문항 준비 중'}</span></span>
      </label>
    `;
      }
    )
    .join('');
  el('unitPlanRows').innerHTML = units.map((u,index) => {
    const types = window.ExamStudioCore.supportedTypes(subject,u.code);
    return `<div class="unit-plan-row" data-index="${index}" hidden>
      <strong>${escapeHtml(u.unit)}</strong>
      <label>객관식 <input aria-label="${escapeHtml(u.unit)} 객관식 배정" class="plan-mc" type="number" min="0" max="40" value="0" ${types.includes('객관식')?'':'disabled'}></label>
      <label>서술형 <input aria-label="${escapeHtml(u.unit)} 서술형 배정" class="plan-essay" type="number" min="0" max="15" value="0" ${types.includes('서술형')?'':'disabled'}></label>
    </div>`;
  }).join('');
  syncUnitPlan();

}

function syncUnitPlan() {
  const selected = new Set([...document.querySelectorAll('.unit-check:checked')].map(x=>x.value));
  document.querySelectorAll('.unit-plan-row').forEach(row=>{row.hidden=!selected.has(row.dataset.index);});
  el('unitPlanDetails').hidden = !el('useUnitPlan').checked;
  el('mcPoints').disabled = Number(el('mcCount').value) === 0 || Number(el('essayCount').value) === 0;
}
el('unitCheckboxes').addEventListener('change',syncUnitPlan);
el('useUnitPlan').addEventListener('change',syncUnitPlan);
['mcCount','essayCount'].forEach(id=>el(id).addEventListener('input',syncUnitPlan));

['year', 'grade', 'semester', 'subject', 'hasPastYear1', 'hasPastYear2', 'hasScope', 'hasEvalPlan', 'customScope'].forEach((id) => {
  el(id).addEventListener('change', updatePreviews);
});

el('subject').addEventListener('change', () => {
  renderPublisherOptions();
  updatePublisherGuide();
});

el('publisher').addEventListener('change', updatePublisherGuide);

function renderPublisherOptions() {
  if (!curriculumData || !curriculumData.publishers) return;
  const subject = el('subject').value;
  const prevVal = el('publisher').value;
  const available = curriculumData.publishers.filter((p) => p.subjects.includes(subject));
  el('publisher').innerHTML = available
    .map((p) => `<option value="${p.id}">${escapeHtml(p.name)}</option>`)
    .join('');
  if (available.some((p) => p.id === prevVal)) {
    el('publisher').value = prevVal;
  }
}

async function updatePublisherGuide() {
  const publisher = el('publisher').value || 'standard';
  const subject = el('subject').value;
  const profile = await apiRequest(`/api/publisher-profile?publisher=${encodeURIComponent(publisher)}&subject=${encodeURIComponent(subject)}`);

  el('pubGuideBadge').textContent = profile.name;
  el('pubGuideBadge').className = `status-pill ${profile.id === 'standard' ? 'neutral' : 'ok'}`;

  const samplesHtml =
    profile.sampleByUnit && profile.sampleByUnit.length > 0
      ? `<div class="sample-unit-list">
          ${profile.sampleByUnit
            .map(
              (s) => `
            <div class="sample-unit-item">
              <div class="unit-tag">${escapeHtml(s.unitHint)}</div>
              <div><strong>출제 포인트:</strong> ${escapeHtml(s.point)}</div>
              <div class="sample-q">${escapeHtml(s.sampleQ)}</div>
            </div>
          `
            )
            .join('')}
        </div>`
      : '<p class="muted" style="font-size:12.5px;">출판사를 선택(비상교육, 천재교육, 미래엔, 동아출판 등)하면 단원별 출제 포인트와 참고 문제가 표시됩니다.</p>';

  el('publisherGuideContent').innerHTML = `
    <div class="pub-summary">
      <p><strong>문제 성향:</strong> ${escapeHtml(profile.tendency)}</p>
      <p><strong>핵심 출제 초점:</strong> ${escapeHtml(profile.focus)}</p>
    </div>
    ${samplesHtml}
  `;
}

// 초기 데이터 로드
async function init() {
  curriculumData = await apiRequest('/api/curriculum');
  renderPublisherOptions();
  updatePreviews();
  updatePublisherGuide();
  loadSavedList();
}

// 시험 출제 실행
el('btnGenerate').addEventListener('click', async () => {
  const selectedUnitIndices = Array.from(document.querySelectorAll('.unit-check:checked')).map((c) => Number(c.value));
  const payload = {
    region: el('region').value,
    schoolName: el('schoolName').value,
    year: Number(el('year').value),
    grade: Number(el('grade').value),
    semester: Number(el('semester').value),
    subject: el('subject').value,
    examType: el('examType').value,
    durationMinutes: Number(el('durationMinutes').value),
    publisher: el('publisher').value,
    textbook: el('textbook').value,
    goalMode: el('goalMode').value,
    mcCount: Number(el('mcCount').value),
    essayCount: Number(el('essayCount').value),
    isFreeSemester: el('isFreeSemester').checked,
    hasEvalPlan: el('hasEvalPlan').checked,
    hasScope: el('hasScope').checked,
    hasPastYear1: el('hasPastYear1').checked,
    hasPastYear2: el('hasPastYear2').checked,
    scope: el('customScope').value,
    selectedUnitIndices,
    mcPoints: el('mcPoints').value === '' ? 70 : Number(el('mcPoints').value),
    unitPlan: el('useUnitPlan').checked ? [...document.querySelectorAll('.unit-plan-row:not([hidden])')].map(row=>({
      index:Number(row.dataset.index),mc:Number(row.querySelector('.plan-mc').value),essay:Number(row.querySelector('.plan-essay').value)
    })) : null
  };

  const errorNotice = el('generationNotice');
  errorNotice.textContent = '';
  el('btnGenerate').disabled = true;
  el('btnGenerate').textContent = '출제 및 검수 진행 중...';
  try {
    currentExam = await apiRequest('/api/generate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    renderAllExamViews();
    switchTab('blueprint');
  } catch (error) {
    currentExam = null;
    el('headerGradeBadge').textContent = '출제 대기';
    el('headerGradeBadge').className = 'status-pill neutral';
    el('headerVerifyBadge').textContent = '총점 0점';
    el('headerVerifyBadge').className = 'status-pill neutral';
    el('btnSaveExam').disabled = true;
    el('btnPrintCurrent').disabled = true;
    ['blueprint', 'paper', 'answer', 'diagnose'].forEach((name) => {
      el(`${name}Empty`).classList.remove('hidden');
      el(`${name}Content`).classList.add('hidden');
    });
    errorNotice.textContent = error.message || '출제하지 못했습니다.';
  } finally {
    el('btnGenerate').disabled = false;
    el('btnGenerate').textContent = '정기고사 예상문제 일괄 출제 실행';
  }
});

function renderAllExamViews() {
  if (!currentExam) return;

  // 헤더 상태 업데이트
  el('headerGradeBadge').textContent = `${currentExam.dataGrade.grade}등급 · ${currentExam.meta.curriculumVersion}`;
  el('headerGradeBadge').className = 'status-pill ok';
  el('headerVerifyBadge').textContent = `총 ${currentExam.meta.totalCount}문항 · ${currentExam.meta.totalScore}점`;
  el('headerVerifyBadge').className = `status-pill ${currentExam.verification.passedAllAuto ? 'ok' : 'err'}`;
  el('btnSaveExam').disabled = false;
  el('btnPrintCurrent').disabled = false;

  ['blueprint', 'paper', 'answer', 'diagnose'].forEach((name) => {
    el(`${name}Empty`).classList.add('hidden');
    el(`${name}Content`).classList.remove('hidden');
  });

  renderBlueprintAndVerify();
  renderExamPaper();
  renderAnswerSheet();
  renderDiagnoseInputs();
  el('diagnoseResultArea').classList.add('hidden');
}

function renderBlueprintAndVerify() {
  el('bpGradeSummary').textContent = `${currentExam.dataGrade.label} — ${currentExam.dataGrade.note}`;
  el('evidenceTableBody').innerHTML = currentExam.evidenceTable
    .map(
      (ev) => `
      <tr>
        <td><strong>${escapeHtml(ev.id)}</strong></td>
        <td>${escapeHtml(ev.step)}</td>
        <td>${escapeHtml(ev.title)}<br><span class="muted">${escapeHtml(ev.url)}</span></td>
        <td>${escapeHtml(ev.status)}</td>
      </tr>
    `
    )
    .join('');

  el('verificationList').innerHTML = currentExam.verification.checks
    .map(
      (chk) => `
      <li>
        <div>
          <strong>${escapeHtml(chk.name)}</strong>
          <div class="muted" style="font-size:12px">${escapeHtml(chk.detail)}</div>
        </div>
        <span class="status-pill ${chk.passed ? 'ok' : 'warn'}">${chk.passed ? '통과' : '미검수'}</span>
      </li>
    `
    )
    .join('');

  const pubInfo = currentExam.meta.publisherProfile
    ? ` | [출판사 성향 (${currentExam.meta.publisherProfile.name})] ${currentExam.meta.publisherProfile.tendency}`
    : '';
  el('subjectRuleNote').textContent = `[교과 특화 규칙 (${currentExam.meta.skillCode})] ${currentExam.meta.subjectRule}${pubInfo}`;
  el('bpTotalBadge').textContent = `총 ${currentExam.meta.totalCount}문항 · ${currentExam.meta.totalScore}점 (${currentExam.meta.durationMinutes}분)`;

  const m = currentExam.meta;
  const difficultySummary = ['하','중','상'].map(level=>level+' '+currentExam.questions.filter(q=>q.difficulty===level).length).join(' / ');
  el('bpPlanSummary').textContent = `${m.customPlan ? '교사 설계표' : '자동 배정'} · 객관식 ${m.mcPoints}점 / 서술형 ${m.essayPoints}점 · 예상 풀이 ${m.estimatedMinutes}분 (설계 참고값) · 실제 배정 난이도 ${difficultySummary}${m.estimatedMinutes > m.durationMinutes ? ' · 설정한 시험 시간보다 깁니다.' : ''}`;
  el('blueprintTableBody').innerHTML = currentExam.questions
    .map(
      (q) => `
      <tr>
        <td><strong>${q.number}</strong></td>
        <td>${escapeHtml(q.unit)}</td>
        <td>${escapeHtml(q.code)}</td>
        <td>${escapeHtml(q.domain)}</td>
        <td>${escapeHtml(q.type)}</td>
        <td>${escapeHtml(q.difficulty)}</td>
        <td>${q.score}점</td>
        <td>약 ${q.minutes}분</td>
        <td>${escapeHtml(q.sourceId)}</td>
        <td class="no-print">
          <button class="btn secondary small" onclick="regenerateQuestion(${q.number})">문항 교체</button>
        </td>
      </tr>
    `
    )
    .join('');
}

window.regenerateQuestion = async (questionNumber) => {
  const data = await apiRequest('/api/regenerate-question', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ exam: currentExam, questionNumber })
  });
  if (data.exam) {
    currentExam = data.exam;
    renderAllExamViews();
  }
};

function questionDiagram(q) {
  if (!Number.isFinite(q.diagram?.ab) || !Number.isFinite(q.diagram?.bc)) return '';
  const {ab,bc}=q.diagram;
  return `<svg viewBox="0 0 254 137" width="235" height="126" style="max-width:100%;height:auto" role="img" aria-label="A가 직각인 삼각형 ABC. AB ${ab}cm, BC ${bc}cm, AC는 미지수">
    <path d="M37 20 V109 H191 Z M37 96 h13 v13" fill="none" stroke="#172331" stroke-width="2"/>
    <g fill="#172331" font-size="14"><text x="16" y="115">A</text><text x="25" y="16">B</text><text x="197" y="116">C</text>
    <text x="1" y="62">${ab} cm</text><text x="122" y="53">${bc} cm</text><text x="100" y="130">AC = ?</text></g>
  </svg>`;
}

function renderExamPaper() {
  const m = currentExam.meta;
  const twoCol = el('toggleTwoCol').checked;

  const qHtml = currentExam.questions
    .map((q) => {
      const passageHtml = q.passage ? `<div class="q-passage">${escapeHtml(q.passage)}</div>` : '';
      let bodyHtml = '';
      if (q.type === '객관식') {
        bodyHtml = `<ul class="q-choices">${q.choices
          .map((c, idx) => `<li>${CIRCLE_NUMS[idx]} ${escapeHtml(c)}</li>`)
          .join('')}</ul>`;
      } else {
        bodyHtml = `<div class="essay-box">서술형 답안 작성란 (${q.score}점)</div>`;
      }
      return `
        <div class="q-block">
          <div class="q-stem">${q.number}. ${escapeHtml(q.stem)} <span class="q-score">[${q.score}점 · ${escapeHtml(q.difficulty)}]</span></div>
          ${passageHtml}
          ${questionDiagram(q)}
          ${bodyHtml}
        </div>
      `;
    })
    .join('');

  el('examPaperSheet').innerHTML = `
    <div class="exam-header-box">
      <div class="exam-header-top">
        <h2 class="exam-title">${m.year}학년도 ${m.semester}학기 ${escapeHtml(m.examType)} — ${escapeHtml(m.subjectName)}</h2>
        <span class="exam-badge">예상문제 (${currentExam.dataGrade.grade}등급)</span>
      </div>
      <div class="exam-meta-line">
        <span>학교: ${escapeHtml(m.schoolName)} (${m.grade}학년)</span>
        <span>교과서: ${escapeHtml(m.textbook || '표준형')}</span>
        <span>교육과정: ${escapeHtml(m.curriculumVersion)}</span>
        <span>문항: 총 ${m.totalCount}문항 (객관식 ${m.mcCount} · 서술형 ${m.essayCount}) / ${m.totalScore}점 (${m.durationMinutes}분)</span>
      </div>
      <div class="exam-meta-line" style="margin-top:4px; color:#475569;">
        <span>출제 단원(${escapeHtml(m.scopeStatus)}): ${escapeHtml(m.scopeText)}</span>
        ${m.scopeMemo ? `<span>참고 메모(자동 반영 안 함): ${escapeHtml(m.scopeMemo)}</span>` : ''}
      </div>
    </div>
    <div class="exam-notice">${escapeHtml(currentExam.notice)}</div>
    <div class="exam-questions-container ${twoCol ? 'two-col' : ''}">
      ${qHtml}
    </div>
  `;
}

el('toggleTwoCol').addEventListener('change', () => {
  if (currentExam) renderExamPaper();
});

function renderAnswerSheet() {
  const m = currentExam.meta;
  const mcQuestions = currentExam.questions.filter((q) => q.type === '객관식');
  const essayQuestions = currentExam.questions.filter((q) => q.type === '서술형');

  const quickTable = `
    <h3>1. 객관식 빠른 정답표</h3>
    <table class="data-table" style="margin-bottom:20px;">
      <thead><tr><th>문항</th>${mcQuestions.map((q) => `<th>${q.number}</th>`).join('')}</tr></thead>
      <tbody><tr><td><strong>정답</strong></td>${mcQuestions.map((q) => `<td>${CIRCLE_NUMS[q.answer - 1]}</td>`).join('')}</tr></tbody>
    </table>
  `;

  const detailHtml = currentExam.questions
    .map((q) => {
      const ansText = q.type === '객관식' ? `${CIRCLE_NUMS[q.answer - 1]} ${q.choices[q.answer - 1]}` : q.answer;
      const rubricHtml =
        q.rubric && q.rubric.length > 0
          ? `<table class="data-table" style="margin-top:6px;">
              <thead><tr><th>채점 단계</th><th>핵심어 및 채점 기준</th><th>부분점수</th></tr></thead>
              <tbody>
                ${q.rubric
                  .map(
                    (r) => `<tr>
                      <td>${escapeHtml(r.step)}</td>
                      <td>${escapeHtml(r.criteria)}</td>
                      <td>${r.points}점 (${Math.round(r.ratio * 100)}%)</td>
                    </tr>`
                  )
                  .join('')}
              </tbody>
            </table>`
          : '';
      return `
        <div class="q-block" style="border-bottom:1px solid #e2e8f0; padding-bottom:12px;">
          <div><strong>[${q.number}번]</strong> (${escapeHtml(q.unit)} · ${escapeHtml(q.code)} · ${q.score}점)</div>
          <div style="margin:4px 0; color:#1d4ed8;"><strong>정답:</strong> ${escapeHtml(ansText)}</div>
          <div style="font-size:12.5px; white-space:pre-line;"><strong>해설:</strong> ${escapeHtml(q.explanation)}</div>
          <div style="font-size:12px; color:#b45309; margin-top:4px;"><strong>오답 원인 분석:</strong> ${escapeHtml(q.wrongAnalysis)}</div>
          ${q.distractorReasons ? `<ul>${q.choices.filter(c=>q.distractorReasons[c]).map(c=>`<li>${escapeHtml(c)}: ${escapeHtml(q.distractorReasons[c])}</li>`).join('')}</ul>` : ''}
          ${rubricHtml}
          ${q.markingNote ? `<p><strong>채점 유의:</strong> ${escapeHtml(q.markingNote)}</p>` : ''}
        </div>
      `;
    })
    .join('');

  el('answerSheet').innerHTML = `
    <div class="exam-header-box">
      <div class="exam-header-top">
        <h2 class="exam-title">[정답·해설 및 채점표] ${m.year}학년도 ${m.semester}학기 ${escapeHtml(m.subjectName)}</h2>
        <span class="exam-badge">예상문제 해설</span>
      </div>
      <div class="exam-meta-line">
        <span>${escapeHtml(m.schoolName)} 중학교 ${m.grade}학년</span>
        <span>총점: ${m.totalScore}점 (서술형 부분점수 기준 포함)</span>
      </div>
    </div>
    ${mcQuestions.length > 0 ? quickTable : ''}
    <h3>2. 문항별 해설, 오답 원인 및 ${essayQuestions.length > 0 ? '서술형 채점표' : '상세 풀이'}</h3>
    ${detailHtml}
  `;
}

// 오답 진단 입력 폼
function renderDiagnoseInputs() {
  el('responseInputs').innerHTML = currentExam.questions
    .map((q) => {
      if (q.type === '객관식') {
        return `
          <div class="resp-item">
            <strong>${q.number}번 (객관식 · ${q.score}점)</strong>
            <select class="resp-mc" data-q="${q.number}">
              <option value="0">미응답</option>
              ${[1, 2, 3, 4, 5].map((n) => `<option value="${n}">${CIRCLE_NUMS[n - 1]} ${n}번</option>`).join('')}
            </select>
          </div>
        `;
      }
      return `
        <div class="resp-item">
          <strong>${q.number}번 (서술형 · ${q.score}점)</strong>
          <input type="number" class="resp-essay" data-q="${q.number}" min="0" max="${q.score}" value="${q.score}" />
        </div>
      `;
    })
    .join('');
}

el('btnAutoFillSample').addEventListener('click', () => {
  if (!currentExam) return;
  document.querySelectorAll('.resp-mc').forEach((sel, idx) => {
    const q = currentExam.questions.find((x) => x.number === Number(sel.dataset.q));
    // 약 25% 문항을 의도적 오답으로 설정
    sel.value = idx % 4 === 1 ? String((q.answer % 5) + 1) : String(q.answer);
  });
  document.querySelectorAll('.resp-essay').forEach((inp, idx) => {
    const q = currentExam.questions.find((x) => x.number === Number(inp.dataset.q));
    inp.value = idx % 2 === 0 ? String(Math.floor(q.score * 0.5)) : String(q.score);
  });
});

el('btnRunDiagnose').addEventListener('click', async () => {
  if (!currentExam) return;
  const responses = {};
  document.querySelectorAll('.resp-mc').forEach((sel) => {
    responses[sel.dataset.q] = { studentAnswer: Number(sel.value) };
  });
  document.querySelectorAll('.resp-essay').forEach((inp) => {
    responses[inp.dataset.q] = { earnedScore: Number(inp.value) };
  });

  const data = await apiRequest('/api/diagnose', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ exam: currentExam, responses })
  });
  renderDiagnoseResults(data);
});

function renderDiagnoseResults(data) {
  el('diagnoseResultArea').classList.remove('hidden');

  const pr = data.parentReport;
  el('parentReportBox').innerHTML = `
    <p class="highlight-text">${escapeHtml(pr.title)}</p>
    <p><strong>${escapeHtml(pr.summary)}</strong></p>
    <div style="margin:10px 0;">
      <strong>다음 학습 계획:</strong>
      <ul>
        ${Array.isArray(pr.nextPlan) ? pr.nextPlan.map((p) => `<li>${escapeHtml(p)}</li>`).join('') : `<li>${escapeHtml(pr.nextPlan)}</li>`}
      </ul>
    </div>
    <p class="muted small-note">${escapeHtml(pr.disclaimer)}</p>
  `;

  el('weakAreaBox').innerHTML =
    data.weakAreas.length === 0
      ? '<p class="status-pill ok">취약 성취기준이 발견되지 않았습니다.</p>'
      : `<table class="data-table">
          <thead><tr><th>단원</th><th>성취기준</th><th>오답 수</th><th>오류 유형</th></tr></thead>
          <tbody>
            ${data.weakAreas
              .map(
                (w) => `<tr>
                  <td>${escapeHtml(w.unit)}</td>
                  <td>${escapeHtml(w.code)}</td>
                  <td>${w.wrongCount}문항</td>
                  <td>${escapeHtml(w.errorTypes.join(', '))}</td>
                </tr>`
              )
              .join('')}
          </tbody>
        </table>`;

  el('remediationBox').innerHTML =
    data.remediationQuestions.length === 0
      ? '<p class="muted">오답 문항이 없어 보완 출제가 필요하지 않습니다.</p>'
      : data.remediationQuestions
          .map((q) => {
            const ans = q.type === '객관식' ? `${CIRCLE_NUMS[q.answer - 1]} ${q.choices[q.answer - 1]}` : q.answer;
            return `
              <div class="q-block" style="border-bottom:1px solid #e2e8f0; padding-bottom:12px;">
                <div class="q-stem">[보완 ${q.number}] (${escapeHtml(q.unit)} · ${escapeHtml(q.code)}) ${escapeHtml(q.stem)}</div>
                ${q.passage ? `<div class="q-passage">${escapeHtml(q.passage)}</div>` : ''}
                ${q.choices.length > 0 ? `<ul class="q-choices">${q.choices.map((c, i) => `<li>${CIRCLE_NUMS[i]} ${escapeHtml(c)}</li>`).join('')}</ul>` : ''}
                <div style="margin-top:6px; font-size:12.5px; color:#1d4ed8;"><strong>정답:</strong> ${escapeHtml(ans)}</div>
                <div style="font-size:12px; color:#475569;"><strong>해설:</strong> ${escapeHtml(q.explanation)}</div>
              </div>
            `;
          })
          .join('');
}

// 인쇄 버튼
el('btnPrintCurrent').addEventListener('click', () => {
  const activeTab = document.querySelector('.tab-btn.active')?.dataset.tab;
  if (activeTab !== 'paper' && activeTab !== 'answer') {
    switchTab('paper');
  }
  setTimeout(() => window.print(), 100);
});

// 저장 및 불러오기
el('btnSaveExam').addEventListener('click', async () => {
  if (!currentExam) return;
  const res = await apiRequest('/api/exams', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(currentExam)
  });
  if (res && res.ok) {
    alert('현재 시험지가 저장되었습니다.');
    loadSavedList();
  }
});

async function loadSavedList() {
  const data = await apiRequest('/api/exams');
  const list = data.exams || [];
  el('savedList').innerHTML =
    list.length === 0
      ? '<p class="muted">저장된 시험지가 없습니다.</p>'
      : list
          .map(
            (item) => `
          <div class="saved-row">
            <div>
              <strong>${escapeHtml(item.schoolName)} ${item.year}학년도 ${item.grade}학년 ${item.semester}학기 ${escapeHtml(item.subjectName)} (${escapeHtml(item.examType)})</strong>
              <div class="muted" style="font-size:12px;">자료등급: ${escapeHtml(item.dataGrade)}등급 · ${item.totalCount}문항 · 저장일: ${new Date(item.createdAt).toLocaleString()}</div>
            </div>
            <div class="btn-group">
              <button class="btn secondary small" onclick="loadSavedExam('${item.id}')">불러오기</button>
              <button class="btn secondary small" onclick="deleteSavedExam('${item.id}')">삭제</button>
            </div>
          </div>
        `
          )
          .join('');
}

window.loadSavedExam = async (id) => {
  el('savedNotice').textContent = '';
  const loaded = await apiRequest(`/api/exams/${id}`);
  if (loaded && loaded.meta?.scopeVersion !== 3) {
    el('savedNotice').textContent = '이전 시험지는 범위 검증 기준이 달라 여기서 열지 않습니다. 새로 출제해 주세요.';
    return;
  }
  if (loaded) {
    currentExam = loaded;
    renderAllExamViews();
    switchTab('paper');
  }
};

window.deleteSavedExam = async (id) => {
  await apiRequest(`/api/exams/${id}`, { method: 'DELETE' });
  loadSavedList();
};

el('btnRefreshSaved').addEventListener('click', loadSavedList);

init().catch(err => { console.error(err); alert('초기화 오류: ' + err.message); });
