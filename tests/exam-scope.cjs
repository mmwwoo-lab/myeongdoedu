const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');

const file = path.join(__dirname, '../public/exam-studio/engine-bundle.js');
const src = fs.readFileSync(file, 'utf8');
assert.equal(src, fs.readFileSync(path.join(__dirname, '../exam-studio/engine-bundle.js'), 'utf8'));
const window = {};
vm.runInNewContext(src, { window });
const core = window.ExamStudioCore;
const input = { year: 2026, subject: 'MA', grade: 2, semester: 2, selectedUnitIndices: [2], mcCount: 4, essayCount: 1, scope: '피타고라스 정리만' };
const expected = ['5 cm', '12 cm', '17 cm', '24 cm', '21 cm'];
const exam = core.generateExam(input);
assert.equal(exam.meta.totalScore, 100);
assert.equal(exam.questions.length, expected.length);
assert.match(exam.meta.scopeStatus, /학교 시험 범위 미검증/);
assert.equal(exam.meta.scopeMemo, input.scope);
assert.match(exam.meta.scopeText, /피타고라스 정리/);
assert.equal(exam.dataGrade.grade, 'D');
assert.equal(exam.verification.passedAllAuto, true);
for (let i=0;i<exam.questions.length;i++) {
  const q=exam.questions[i];
  assert.equal(q.code, '[9수03-13]');
  assert.equal(q.choices.length ? q.choices[q.answer-1] : q.answer, expected[i]);
  assert.doesNotMatch(q.stem, /일차함수|연립방정식/);
}
assert.match(exam.questions[4].explanation, /29² − 20² = 441/);
assert.equal(exam.questions[4].rubric.reduce((n,r)=>n+r.ratio, 0), 1);
const replacement=core.regenerateSingleQuestion(exam,1).updatedQuestion;
assert.equal(replacement.templateCode,'[9수03-13]');
assert.equal(core.diagnoseAndRemediate(exam,{}).remediationQuestions[0].code,'[9수03-13]');
for (const units of [[0],[1],[3],[0,2],[2,3]]) {
  assert.throws(()=>core.generateExam({...input,selectedUnitIndices:units}), /문항 준비 중/);
}
for (const units of [[],[99],[2,99]]) {
  assert.throws(()=>core.generateExam({...input,selectedUnitIndices:units}), /단원을 하나 이상 선택/);
}
assert.throws(()=>core.generateExam({...input,mcCount:0,essayCount:0}), /문항 수/);
let cases=0;
for (const [subject,grades] of Object.entries(core.CURRICULUM_UNITS)) {
 for (const [grade, semesters] of Object.entries(grades)) {
  for (const [semester, units] of Object.entries(semesters)) {
   units.forEach((u,idx)=>{
    for (const type of ['객관식','서술형']) {
      const req={...input, subject, grade, semester, selectedUnitIndices:[idx], mcCount:+(type==='객관식'), essayCount:+(type==='서술형')};
      if (core.supportedTypes(subject,u.code).includes(type)) {
        const generated=core.generateExam(req);
        assert.equal(generated.questions[0].templateCode,u.code);
        assert.equal(generated.verification.passedAllAuto,true);
      } else assert.throws(()=>core.generateExam(req), /문항 준비 중/);
      cases++;
    }
   });
  }
 }
}
console.log(`PASS: ${cases} unit/type cases; exact answers 4 MC + 1 essay; empty, invalid and mixed ranges; replacement and remediation`);
