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
const domains = ['기본 계산','개념 이해','도형 해석·적용','정리의 역·판별','비교·오류 논박'];
const exam = core.generateExam(input);
assert.equal(exam.meta.totalScore, 100);
assert.equal(exam.questions.length, domains.length);
assert.match(exam.meta.scopeStatus, /학교 시험 범위 미검증/);
assert.equal(exam.meta.scopeMemo, input.scope);
assert.match(exam.meta.scopeText, /피타고라스 정리/);
assert.equal(exam.dataGrade.grade, 'D');
assert.equal(exam.verification.passedAllAuto, true);
for (let i=0;i<exam.questions.length;i++) {
  const q=exam.questions[i];
  assert.equal(q.code, '[9수03-15]');
  assert.equal(q.domain, domains[i]);
  if (q.type === '객관식') assert.equal(Object.keys(q.distractorReasons).length,4);
  assert.doesNotMatch(q.stem, /일차함수|연립방정식/);
}
assert.equal(exam.questions[0].choices[exam.questions[0].answer-1],'5 cm');
assert.equal(exam.questions[2].choices[exam.questions[2].answer-1],'15 cm');
assert.match(exam.questions[4].explanation, /30² = 900/);
assert.deepEqual(Array.from(exam.questions[4].rubric,r=>r.points),[6,12,12]);
assert.equal(core.generateExam({...input,year:2025}).questions[0].code,'[9수04-16]');
assert.equal(core.displayStandard('MA','[9수04-03]','2022 개정 교육과정'),'[9수04-05~06]');
assert.equal(core.displayStandard('MA','[9수02-11]','2022 개정 교육과정','객관식'),'[9수02-16]');
assert.equal(core.displayStandard('EN','[9영03-01]','2022 개정 교육과정'),'공식 코드 미확인');
assert.equal(exam.questions[2].diagram.ab,8);
assert.equal(exam.questions[2].diagram.bc,17);
assert.match(core.generateExam({...input,goalMode:'advanced'}).questions[3].stem,/둘러싸는 테이프/);
assert.notEqual(core.generateExam({...input,goalMode:'advanced'}).questions[3].stem,exam.questions[3].stem);
const design = core.generateExam({...input, unitPlan:[{index:2,mc:4,essay:1}], mcPoints:60, durationMinutes:12});
assert.equal(design.meta.mcPoints,60);
assert.equal(design.meta.essayPoints,40);
assert.equal(design.questions[4].score,40);
assert.equal(design.meta.estimatedMinutes,11);
assert.throws(()=>core.generateExam({...input,unitPlan:[{index:2,mc:3,essay:1}]}),/합계/);
assert.throws(()=>core.generateExam({...input,mcPoints:3}),/최소 1점/);
const specific = core.diagnoseAndRemediate(exam,{1:{studentAnswer:exam.questions[0].choices.indexOf('7 cm')+1}});
assert.match(specific.itemResults[0].errorType,/두 변의 길이를 그대로 더함/);
assert.equal(specific.itemResults[1].errorType,'미응답');
assert.equal(exam.questions[4].rubric.reduce((n,r)=>n+r.ratio, 0), 1);
const replacement=core.regenerateSingleQuestion(exam,1).updatedQuestion;
assert.equal(replacement.templateCode,'[9수03-13]');
assert.equal(core.diagnoseAndRemediate(exam,{}).remediationQuestions[0].code,'[9수03-15]');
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

for (const goalMode of ['standard','target60','advanced']) {
 const large=core.generateExam({...input,mcCount:40,essayCount:15,goalMode});
 assert.equal(large.verification.passedAllAuto,true);
 assert.equal(new Set(large.questions.map(x=>x.stem)).size,55);
 for(let i=1;i<=55;i++) {
   const q=core.regenerateSingleQuestion(large,i).updatedQuestion;
   assert.equal(q.code,'[9수03-15]');
   assert.equal(large.verification.passedAllAuto,true);
 }
}
console.log('PASS: 165 replacements, 3 difficulty modes, actual task variation, versions, blueprint, misconception labels, rubric totals');
