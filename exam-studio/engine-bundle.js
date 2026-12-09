// 자동 생성 파일: 브라우저 정적 호스팅(GitHub Pages)용 내장 엔진
(function (global) {
  'use strict';
// 명도재 교육 AX 중학교 정기고사 성취기준 및 교과 규칙 데이터 (NCIC 2022 개정 / 2015 개정 기준)

const SUBJECT_NAMES = {
  KR: '국어',
  EN: '영어',
  MA: '수학',
  SO: '사회',
  SC: '과학'
};

const SKILL_DESCRIPTIONS = {
  KR: {
    rule: '독창적인 지문으로 문학·읽기·문법·매체를 평가. 근거 문장과 표현 효과를 확인하고 서술형은 핵심어와 근거별 부분점수 설정. 오답은 화자·서술자 혼동, 근거 없는 추론 등을 활용.',
    1: { code: 'KR-01', topics: '시·소설의 인물과 사건, 품사, 중심 내용' },
    2: { code: 'KR-02', topics: '표현 효과, 담화, 설명·논증, 매체' },
    3: { code: 'KR-03', topics: '작품 해석, 문장 구조, 비판적 읽기' }
  },
  EN: {
    rule: '교과서 단원별 의사소통 기능·어휘·문법을 확인. 독창적 지문으로 빈칸, 배열, 내용 일치, 어법을 평가. 영작의 타당한 대안 답안을 인정. 듣기는 실제 음원 또는 명시된 대본 필요.',
    1: { code: 'EN-01', topics: '기초 문장·시제·조동사·의사소통' },
    2: { code: 'EN-02', topics: '부정사·동명사·비교·접속사·독해' },
    3: { code: 'EN-03', topics: '관계사·분사·수동태·완료형·복합 독해' }
  },
  MA: {
    rule: '계산·개념·적용·추론을 균형 있게 배치. 독립 검산, 정의역·단위·도형 조건 확인. 서술형은 식 설정·과정·답을 분리 채점. 오답은 부호·분배법칙 등 실제 오류 유형으로 설계.',
    1: { code: 'MA-01', topics: '소인수분해·정수와 유리수·문자와 식·좌표 / 도형·자료' },
    2: { code: 'MA-02', topics: '식 계산·부등식·연립방정식·일차함수 / 도형·닮음·확률' },
    3: { code: 'MA-03', topics: '제곱근·인수분해·이차방정식·이차함수 / 삼각비·원·통계' }
  },
  SO: {
    rule: '사회·역사 편성 및 이수 학년을 먼저 확인. 지도·통계·그래프의 출처·기준연도 명시. 자료 해석, 원인과 결과, 개념 적용을 평가. 가상 자료는 가상 표시. 정치적 편향 방지.',
    1: { code: 'SO-01', topics: '지역·자연환경·인간과 사회' },
    2: { code: 'SO-02', topics: '사회현상·문화·정치·경제 기초' },
    3: { code: 'SO-03', topics: '사회제도·경제·법·국제사회' }
  },
  SC: {
    rule: '물리·화학·생명·지구과학의 실제 단원 확인. 실험 변인, 자료 해석, 결론 타당성, 단위 및 계산 검증. 가상 실험 데이터는 명시. 서술형은 과학 개념과 근거 연결을 평가.',
    1: { code: 'SC-01', topics: '물질의 상태·힘·빛·생물다양성' },
    2: { code: 'SC-02', topics: '물질 구성·전기와 자기·생물 구조와 기능' },
    3: { code: 'SC-03', topics: '화학 반응·운동과 에너지·유전·지구와 우주' }
  }
};

// 학년도와 학년에 따른 교육과정 판별 (공통 실행 규정 1항)
// 2025 중1, 2026 중1·2, 2027 전 학년은 2022 개정 적용; 이전 학년은 2015 개정 적용
function resolveCurriculumVersion(year, grade) {
  const y = Number(year);
  const g = Number(grade);
  if (y >= 2027) return '2022 개정 교육과정';
  if (y === 2026 && (g === 1 || g === 2)) return '2022 개정 교육과정';
  if (y === 2025 && g === 1) return '2022 개정 교육과정';
  return '2015 개정 교육과정';
}

// 자료 등급 산정 (공통 실행 규정 4항)
// A=2개년 기출+범위+계획, B=1개년+범위+계획, C=범위+계획, D=교육과정 기반(기타 불완전 자료 포함)
function resolveDataGrade({ hasPastYear1, hasPastYear2, hasScope, hasEvalPlan }) {
  const pastCount = (hasPastYear1 ? 1 : 0) + (hasPastYear2 ? 1 : 0);
  if (pastCount === 2 && hasScope && hasEvalPlan) {
    return { grade: 'A', label: 'A등급 (2개년 기출 + 시험범위 + 평가계획)', note: '사용자가 표시한 자료의 입력 상태입니다. 실제 자료나 적중률을 확인한 것이 아닙니다.' };
  }
  if (pastCount === 1 && hasScope && hasEvalPlan) {
    return { grade: 'B', label: 'B등급 (1개년 기출 + 시험범위 + 평가계획)', note: '사용자가 표시한 자료의 입력 상태입니다. 실제 자료나 적중률을 확인한 것이 아닙니다.' };
  }
  if (hasScope && hasEvalPlan) {
    return { grade: 'C', label: 'C등급 (시험범위 + 평가계획)', note: '사용자가 표시한 자료의 입력 상태입니다. 실제 자료나 출제 빈도를 확인한 것이 아닙니다.' };
  }
  return { grade: 'D', label: 'D등급 (교육과정 기반 표준형)', note: '학교 자료를 자동 조회하지 않습니다. 선택한 단원의 내장 문항으로 출제합니다.' };
}

// 단원 및 성취기준 매핑 (교과 × 학년 × 학기)
const CURRICULUM_UNITS = {
  KR: {
    1: {
      1: [
        { unit: '1. 비유와 상징의 표현', code: '[9국05-01]', standard: '문학 작품에 드러난 비유와 상징의 표현 효과를 파악하고 감상한다.', domain: '문학' },
        { unit: '2. 이야기의 구조와 갈등', code: '[9국05-02]', standard: '인물, 사건, 배경의 유기적 관계를 중심으로 서사 갈등을 이해한다.', domain: '문학' },
        { unit: '3. 품사의 종류와 특성', code: '[9국04-02]', standard: '품사의 분류 기준을 이해하고 단어의 문법적 특성을 탐구한다.', domain: '문법' },
        { unit: '4. 요약하며 읽기', code: '[9국02-02]', standard: '글의 중심 내용과 세부 정보를 구분하여 구조적으로 요약한다.', domain: '읽기' }
      ],
      2: [
        { unit: '1. 공감하며 대화하기', code: '[9국01-01]', standard: '상대의 처지와 감정을 고려하여 공감적으로 듣기와 말하기를 한다.', domain: '화법' },
        { unit: '2. 매체 자료의 표현 방식', code: '[9국06-01]', standard: '매체 자료의 표현 방식과 의도를 비판적으로 수용한다.', domain: '매체' },
        { unit: '3. 단어의 의미 관계', code: '[9국04-03]', standard: '유의, 반의, 상하, 다의 관계 등 단어의 의미 관계를 탐구한다.', domain: '문법' },
        { unit: '4. 성장과 성찰의 문학', code: '[9국05-03]', standard: '작품 속 인물의 삶과 자신의 경험을 관련지어 성찰한다.', domain: '문학' }
      ]
    },
    2: {
      1: [
        { unit: '1. 시의 화자와 표현 효과', code: '[9국05-01]', standard: '시적 화자의 태도와 어조, 반어·역설 등의 표현 효과를 분석한다.', domain: '문학' },
        { unit: '2. 담화의 개념과 특성', code: '[9국04-01]', standard: '담화의 구성 요소와 맥락에 따른 의미 해석 원리를 이해한다.', domain: '문법' },
        { unit: '3. 설명 방법과 글의 구조', code: '[9국02-03]', standard: '대상의 특성에 맞는 설명 방법을 파악하며 글을 읽는다.', domain: '읽기' },
        { unit: '4. 서술자의 시점과 효과', code: '[9국05-02]', standard: '서술자의 위치와 관점이 작품의 분위기와 주제에 미치는 영향을 파악한다.', domain: '문학' }
      ],
      2: [
        { unit: '1. 논증 방법과 타당성', code: '[9국02-04]', standard: '주장과 근거의 타당성 및 논증 방식을 평가하며 읽는다.', domain: '읽기' },
        { unit: '2. 매체 정보의 신뢰성', code: '[9국06-02]', standard: '매체 자료의 출처와 정보의 신뢰성을 검증하여 수용한다.', domain: '매체' },
        { unit: '3. 한글 창제 원리와 음운', code: '[9국04-02]', standard: '국어 음운 체계와 한글의 창제 원리를 이해한다.', domain: '문법' },
        { unit: '4. 풍자와 해학의 미학', code: '[9국05-04]', standard: '작품에 나타난 풍자와 해학의 표현 방식과 사회 비판 의식을 파악한다.', domain: '문학' }
      ]
    },
    3: {
      1: [
        { unit: '1. 문학 작품의 다각적 해석', code: '[9국05-05]', standard: '근거의 타당성을 바탕으로 작품을 다양한 관점에서 해석한다.', domain: '문학' },
        { unit: '2. 문장의 짜임과 구조', code: '[9국04-04]', standard: '홑문장과 겹문장의 짜임을 분석하고 문장 성분의 호응을 이해한다.', domain: '문법' },
        { unit: '3. 관점의 차이와 비판적 읽기', code: '[9국02-05]', standard: '동일한 화제에 대한 글쓴이의 관점 차이를 비교하며 비판적으로 읽는다.', domain: '읽기' },
        { unit: '4. 논설문 작성과 근거 구성', code: '[9국03-04]', standard: '타당한 근거를 들어 설득력 있는 주장을 구성한다.', domain: '쓰기' }
      ],
      2: [
        { unit: '1. 통일성 있는 담화와 글', code: '[9국03-05]', standard: '문단 간 응집성과 통일성을 갖추어 글을 점검하고 고쳐 쓴다.', domain: '쓰기' },
        { unit: '2. 문법 요소의 활용', code: '[9국04-05]', standard: '높임, 피동·사동, 시제 표현의 문법적 기능과 효과를 이해한다.', domain: '문법' },
        { unit: '3. 시대적 배경과 문학', code: '[9국05-06]', standard: '작품이 창작된 사회·문화적 배경을 바탕으로 주제를 깊이 이해한다.', domain: '문학' },
        { unit: '4. 협상과 토의의 전략', code: '[9국01-04]', standard: '갈등 상황에서 합리적 대안을 도출하는 협상 전략을 적용한다.', domain: '화법' }
      ]
    }
  },
  EN: {
    1: {
      1: [
        { unit: 'Lesson 1. My Daily Routine', code: '[9영03-01]', standard: '일상생활에 관한 짧은 글에서 현재시제와 빈도부사의 쓰임을 이해한다.', domain: '읽기·어법' },
        { unit: 'Lesson 2. School Life & Friends', code: '[9영02-01]', standard: '친교 및 소개를 위한 기본 의사소통 표현을 상황에 맞게 사용한다.', domain: '의사소통' },
        { unit: 'Lesson 3. Fun Activities', code: '[9영04-01]', standard: '현재진행형과 조동사 can을 활용하여 능력과 동작을 문장으로 표현한다.', domain: '쓰기·어법' },
        { unit: 'Lesson 4. Special Days', code: '[9영03-02]', standard: '과거시제 문장을 통해 지난 경험과 사실의 세부 내용을 파악한다.', domain: '읽기' }
      ],
      2: [
        { unit: 'Lesson 5. Healthy Habits', code: '[9영04-02]', standard: '조동사 must/should를 사용하여 의무와 조언을 문장으로 작성한다.', domain: '쓰기·어법' },
        { unit: 'Lesson 6. Exploring Nature', code: '[9영03-03]', standard: '미래시제(will / be going to)가 포함된 안내문의 핵심 정보를 파악한다.', domain: '읽기' },
        { unit: 'Lesson 7. Food Around the World', code: '[9영02-02]', standard: '음식 주문과 제안 표현을 대화 맥락에 맞게 이해한다.', domain: '의사소통' },
        { unit: 'Lesson 8. Dream Big', code: '[9영03-04]', standard: '목적어에 따른 to부정사와 동명사의 기초 쓰임을 구별한다.', domain: '어법·읽기' }
      ]
    },
    2: {
      1: [
        { unit: 'Lesson 1. New Challenges', code: '[9영03-01]', standard: 'to부정사의 명사적·형용사적·부사적 용법을 문맥에서 구별한다.', domain: '어법·읽기' },
        { unit: 'Lesson 2. Better Together', code: '[9영04-01]', standard: '동명사와 4형식·5형식 문장 구조를 활용하여 문장을 작성한다.', domain: '쓰기·어법' },
        { unit: 'Lesson 3. World Cultures', code: '[9영03-02]', standard: '원급·비교급·최상급 표현을 활용해 대상의 차이를 비교하는 글을 이해한다.', domain: '읽기' },
        { unit: 'Lesson 4. Green Earth', code: '[9영02-01]', standard: '원인과 조건을 나타내는 접속사(because, if, when)를 포함한 대화를 이해한다.', domain: '의사소통·어법' }
      ],
      2: [
        { unit: 'Lesson 5. Smart Technology', code: '[9영03-03]', standard: '명사절 접속사 that과 간접의문문의 어순을 정확히 파악한다.', domain: '어법·읽기' },
        { unit: 'Lesson 6. Art & Stories', code: '[9영03-04]', standard: '주격 관계대명사(who, which, that)가 수식하는 내용을 정확히 독해한다.', domain: '읽기' },
        { unit: 'Lesson 7. Science in Life', code: '[9영04-02]', standard: '현재완료(경험·계속)의 기본 형태와 의미를 문장에 적용한다.', domain: '쓰기·어법' },
        { unit: 'Lesson 8. Future Careers', code: '[9영03-05]', standard: '글의 흐름에 맞는 연결어 추론과 세부 내용 일치 여부를 판단한다.', domain: '읽기' }
      ]
    },
    3: {
      1: [
        { unit: 'Lesson 1. Voices of Youth', code: '[9영03-01]', standard: '관계대명사(목적격·소유격·what)와 관계부사의 문법적 기능을 파악한다.', domain: '어법·읽기' },
        { unit: 'Lesson 2. Power of Empathy', code: '[9영04-01]', standard: '현재분사와 과거분사의 수식 관계를 구별하여 문장을 완성한다.', domain: '쓰기·어법' },
        { unit: 'Lesson 3. Global Issues', code: '[9영03-02]', standard: '수동태(be+p.p.)와 시제 결합 구조를 이해하고 설명문을 독해한다.', domain: '읽기' },
        { unit: 'Lesson 4. Turning Points', code: '[9영03-03]', standard: '현재완료와 과거완료 시제를 통해 사건의 선후 관계를 추론한다.', domain: '어법·읽기' }
      ],
      2: [
        { unit: 'Lesson 5. Media Literacy', code: '[9영03-04]', standard: '분사구문과 접속사의 전환 관계를 이해하고 글의 요지를 파악한다.', domain: '읽기' },
        { unit: 'Lesson 6. Imagine the Future', code: '[9영04-02]', standard: '가정법 과거(If S+과거동사, S+would+동사원형)를 활용해 영작한다.', domain: '쓰기·어법' },
        { unit: 'Lesson 7. Cultural Heritage', code: '[9영03-05]', standard: '복합 관계사 및 강조 구문이 포함된 장문의 논리 구조를 파악한다.', domain: '읽기' },
        { unit: 'Lesson 8. Stepping Forward', code: '[9영02-02]', standard: '조언·동의·유감 표현을 포함한 담화의 목적과 세부 내용을 파악한다.', domain: '의사소통' }
      ]
    }
  },
  MA: {
    1: {
      1: [
        { unit: 'Ⅰ. 소인수분해', code: '[9수01-01]', standard: '소인수분해의 뜻을 알고 자연수를 소인수분해하여 최대공약수와 최소공배수를 구한다.', domain: '계산·이해' },
        { unit: 'Ⅱ. 정수와 유리수', code: '[9수01-03]', standard: '정수와 유리수의 사칙계산 원리를 이해하고 혼합 계산을 정확히 수행한다.', domain: '계산' },
        { unit: 'Ⅲ. 문자와 식', code: '[9수02-01]', standard: '문자를 사용하여 식을 간단히 나타내고 일차방정식을 풀어 실생활 문제를 해결한다.', domain: '적용·추론' },
        { unit: 'Ⅳ. 좌표평면과 그래프', code: '[9수02-04]', standard: '순서쌍과 좌표를 이해하고 정비례·반비례 관계의 그래프를 해석한다.', domain: '이해·해석' }
      ],
      2: [
        { unit: 'Ⅴ. 기본 도형과 작도', code: '[9수03-01]', standard: '점, 선, 면, 각의 성질과 평행선의 동위각·엇각 성질을 이용해 각을 구한다.', domain: '이해·추론' },
        { unit: 'Ⅵ. 평면도형의 성질', code: '[9수03-04]', standard: '다각형의 내각·외각의 크기 합과 부채꼴의 호의 길이·넓이를 구한다.', domain: '계산·적용' },
        { unit: 'Ⅶ. 입체도형의 성질', code: '[9수03-06]', standard: '다면체와 회전체의 성질을 이해하고 기둥·뿔·구의 겉넓이와 부피를 구한다.', domain: '계산·적용' },
        { unit: 'Ⅷ. 자료의 정리와 해석', code: '[9수04-01]', standard: '줄기와 잎 그림, 도수분포표, 히스토그램, 상대도수 분포를 해석한다.', domain: '자료해석' }
      ]
    },
    2: {
      1: [
        { unit: 'Ⅰ. 유리수와 순환소수', code: '[9수01-05]', standard: '유한소수와 순환소수의 판별 조건을 이해하고 순환소수를 분수로 나타낸다.', domain: '계산·이해' },
        { unit: 'Ⅱ. 식의 계산', code: '[9수02-06]', standard: '지수법칙을 이해하고 단항식·다항식의 사칙계산을 정확히 수행한다.', domain: '계산' },
        { unit: 'Ⅲ. 일차부등식과 연립방정식', code: '[9수02-08]', standard: '일차부등식과 연립일차방정식을 풀고 실생활 활용 문제를 해결한다.', domain: '적용·추론' },
        { unit: 'Ⅳ. 일차함수와 그래프', code: '[9수02-11]', standard: '일차함수의 기울기, x절편, y절편을 구하고 연립방정식의 해와 연결한다.', domain: '이해·추론' }
      ],
      2: [
        { unit: 'Ⅴ. 삼각형과 사각형의 성질', code: '[9수03-08]', standard: '이등변삼각형, 직각삼각형의 합동과 평행사변형의 성질을 증명·적용한다.', domain: '추론·증명' },
        { unit: 'Ⅵ. 도형의 닮음', code: '[9수03-11]', standard: '삼각형의 닮음 조건과 평행선 사이의 선분 길이 비를 활용해 길이를 구한다.', domain: '적용·추론' },
        { unit: 'Ⅶ. 피타고라스 정리', code: '[9수03-13]', standard: '피타고라스 정리를 이해하고 직각삼각형의 변의 길이를 구한다.', domain: '계산·적용' },
        { unit: 'Ⅷ. 확률', code: '[9수04-03]', standard: '경우의 수와 확률의 기본 성질을 이해하고 사건의 확률을 구한다.', domain: '이해·적용' }
      ]
    },
    3: {
      1: [
        { unit: 'Ⅰ. 제곱근과 실수', code: '[9수01-07]', standard: '제곱근의 성질과 무리수의 개념을 이해하고 근호를 포함한 식을 계산한다.', domain: '계산·이해' },
        { unit: 'Ⅱ. 다항식의 곱셈과 인수분해', code: '[9수02-13]', standard: '곱셈 공식과 인수분해 공식을 활용해 식을 변형하고 계산한다.', domain: '계산' },
        { unit: 'Ⅲ. 이차방정식', code: '[9수02-15]', standard: '인수분해, 근의 공식, 판별식을 이용해 이차방정식을 풀고 활용한다.', domain: '적용·추론' },
        { unit: 'Ⅳ. 이차함수와 그래프', code: '[9수02-17]', standard: '이차함수의 꼭짓점, 축, 최댓값·최솟값(범위 조건)을 구하고 해석한다.', domain: '이해·추론' }
      ],
      2: [
        { unit: 'Ⅴ. 삼각비', code: '[9수03-14]', standard: '직각삼각형에서 삼각비(sin, cos, tan)의 값을 구하고 거리·높이를 측정한다.', domain: '계산·적용' },
        { unit: 'Ⅵ. 원의 성질', code: '[9수03-16]', standard: '원의 현, 접선, 원주각의 성질을 이용해 각의 크기와 선분 길이를 구한다.', domain: '추론·적용' },
        { unit: 'Ⅶ. 대푯값과 산포도', code: '[9수04-04]', standard: '평균·중앙값·최빈값과 분산·표준편차를 구하고 자료의 분포를 비교한다.', domain: '자료해석' },
        { unit: 'Ⅷ. 상관관계', code: '[9수04-06]', standard: '산점도를 그려 두 변량 사이의 양·음의 상관관계를 해석한다.', domain: '자료해석' }
      ]
    }
  },
  SO: {
    1: {
      1: [
        { unit: '1. 내가 사는 세계와 지도', code: '[9사(지리)01-01]', standard: '위도·경도와 축척을 활용해 지리적 위치와 시차를 파악한다.', domain: '자료해석' },
        { unit: '2. 열대·건조 기후와 인간 생활', code: '[9사(지리)02-01]', standard: '기후 그래프를 해석하고 자연환경에 적응한 주민 생활을 설명한다.', domain: '개념적용' },
        { unit: '3. 온대·한대 기후와 지형', code: '[9사(지리)02-02]', standard: '계절풍과 해안·산지 지형의 형성 원인과 생활 모습을 연결한다.', domain: '원인·결과' },
        { unit: '4. 사회화와 자아 정체성', code: '[9사(일사)01-01]', standard: '사회화 기관의 유형과 사회적 지위·역할 갈등을 분석한다.', domain: '개념적용' }
      ],
      2: [
        { unit: '5. 문화의 이해와 다양성', code: '[9사(일사)02-01]', standard: '자문화 중심주의·문화 사대주의·문화 상대주의 태도를 구별한다.', domain: '비판·적용' },
        { unit: '6. 자연재해와 인간', code: '[9사(지리)03-01]', standard: '지진·화산·태풍 등 자연재해의 발생 원인과 대응 방안을 설명한다.', domain: '원인·결과' },
        { unit: '7. 자원의 분포와 이동', code: '[9사(지리)04-01]', standard: '에너지 자원의 편재성에 따른 자원 갈등과 신재생 에너지를 탐구한다.', domain: '자료해석' },
        { unit: '8. 사회 집단과 차별 해소', code: '[9사(일사)03-01]', standard: '내집단·외집단 및 사회적 편견·차별의 원인과 해결 방안을 제시한다.', domain: '개념적용' }
      ]
    },
    2: {
      1: [
        { unit: '1. 인권과 헌법의 기본 원리', code: '[9사(일사)04-01]', standard: '기본권의 종류와 기본권 제한의 헌법적 한계를 사례에 적용한다.', domain: '개념적용' },
        { unit: '2. 민주 정치와 정부 형태', code: '[9사(일사)05-01]', standard: '대통령제와 의원내각제의 특징 및 삼권분립의 견제와 균형을 비교한다.', domain: '비교·분석' },
        { unit: '3. 지방 자치와 시민 참여', code: '[9사(일사)06-01]', standard: '지방 의회와 지방 자치 단체의 역할 및 주민 참여 제도를 이해한다.', domain: '개념적용' },
        { unit: '4. 인구 분포와 인구 문제', code: '[9사(지리)05-01]', standard: '인구 피라미드 통계를 해석하여 저출산·고령화 대책을 분석한다.', domain: '자료해석' }
      ],
      2: [
        { unit: '5. 도시화와 도시 내부 구조', code: '[9사(지리)06-01]', standard: '도시 성장 과정과 도심·부도심·주거 지역의 기능 분화를 파악한다.', domain: '자료해석' },
        { unit: '6. 선거와 정당 제도', code: '[9사(일사)06-02]', standard: '민주 선거의 4대 원칙과 정당·이익집단·시민단체의 기능을 비교한다.', domain: '비교·분석' },
        { unit: '7. 시장 가격과 수요·공급', code: '[9사(일사)07-01]', standard: '수요·공급 법칙을 바탕으로 균형 가격과 거래량 변동을 분석한다.', domain: '자료해석' },
        { unit: '8. 산업 입지와 세계화', code: '[9사(지리)07-01]', standard: '다국적 기업의 공간적 분업과 지역 경제 변화를 설명한다.', domain: '원인·결과' }
      ]
    },
    3: {
      1: [
        { unit: '1. 국민 경제와 물가·실업', code: '[9사(일사)08-01]', standard: '국내총생산(GDP)의 의미와 인플레이션·실업의 경제적 영향을 분석한다.', domain: '자료해석' },
        { unit: '2. 국제 거래와 환율 변동', code: '[9사(일사)09-01]', standard: '환율 상승·하락이 수출입 기업과 소비자에게 미치는 영향을 추론한다.', domain: '원인·결과' },
        { unit: '3. 법의 분류와 재판 절차', code: '[9사(일사)10-01]', standard: '민사 재판과 형사 재판의 당사자 및 절차를 구별하여 적용한다.', domain: '개념적용' },
        { unit: '4. 근로자의 권리와 법적 보호', code: '[9사(일사)10-02]', standard: '근로기준법상 근로자의 권리와 부당 해고 구제 절차를 파악한다.', domain: '개념적용' }
      ],
      2: [
        { unit: '5. 생애 주기와 자산 관리', code: '[9사(일사)11-01]', standard: '예금·주식·채권의 안전성·수익성·유동성을 비교해 자산 배분을 설계한다.', domain: '자료해석' },
        { unit: '6. 국제 사회의 행위 주체와 갈등', code: '[9사(일사)12-01]', standard: '국가·국제기구·비정부기구의 역할과 영토·환경 분쟁 해결 노력을 분석한다.', domain: '원인·결과' },
        { unit: '7. 지속 가능한 발전과 환경', code: '[9사(지리)08-01]', standard: '기후 변화와 생태 위기에 대응하는 국제 협약과 지속가능발전 목표를 설명한다.', domain: '개념적용' },
        { unit: '8. 통일과 동아시아 평화', code: '[9사(지리)09-01]', standard: '한반도의 지정학적 위치와 통일 이후 국토 공간 변화를 전망한다.', domain: '비교·분석' }
      ]
    }
  },
  SC: {
    1: {
      1: [
        { unit: '1. 생물의 다양성과 분류', code: '[9과01-01]', standard: '생물다양성의 세 가지 수준과 생물 분류 체계를 이해하고 보전 방안을 설명한다.', domain: '개념이해' },
        { unit: '2. 여러 가지 힘과 평형', code: '[9과02-01]', standard: '중력, 탄성력, 마찰력, 부력의 크기와 방향을 이해하고 힘의 평형 조건을 찾는다.', domain: '계산·적용' },
        { unit: '3. 기체의 성질과 보일·샤를 법칙', code: '[9과03-01]', standard: '압력·온도 변화에 따른 기체 부피 변화를 입자 운동 모형으로 해석한다.', domain: '실험·자료해석' },
        { unit: '4. 물질의 상태 변화와 열에너지', code: '[9과04-01]', standard: '상태 변화 시 열에너지 출입과 가열·냉각 곡선의 수평 구간 의미를 설명한다.', domain: '자료해석' }
      ],
      2: [
        { unit: '5. 빛과 파동', code: '[9과05-01]', standard: '빛의 반사·굴절, 빛의 합성 및 소리의 세기·높낮이·맵시를 파동 요소로 해석한다.', domain: '개념·적용' },
        { unit: '6. 지권의 변화와 암석', code: '[9과06-01]', standard: '화성암·퇴적암·변성암의 생성 과정과 판 구조론에 따른 지진대·화산대를 설명한다.', domain: '자료해석' },
        { unit: '7. 광물의 특성과 토양', code: '[9과06-02]', standard: '광물의 굳기, 조흔색, 자성, 염산 반응 실험 결과를 비교하여 광물을 구별한다.', domain: '실험설계' },
        { unit: '8. 과학과 나의 진로·탐구', code: '[9과07-01]', standard: '과학적 탐구 과정에서 조작 변인, 통제 변인, 종속 변인을 구분한다.', domain: '실험설계' }
      ]
    },
    2: {
      1: [
        { unit: '1. 물질의 구성과 이온', code: '[9과08-01]', standard: '원소·원자·분자·이온을 구분하고 앙금 생성 반응과 불꽃 반응 색을 해석한다.', domain: '실험·자료해석' },
        { unit: '2. 전기와 자기', code: '[9과09-01]', standard: '옴의 법칙(V=IR)과 저항의 직렬·병렬 연결, 전류에 의한 자기장 방향을 구한다.', domain: '계산·적용' },
        { unit: '3. 태양계와 달의 운동', code: '[9과10-01]', standard: '지구의 자전·공전에 의한 천체의 일주·연주 운동과 달의 위상 변화를 설명한다.', domain: '자료해석' },
        { unit: '4. 식물과 에너지', code: '[9과11-01]', standard: '광합성에 필요한 요소와 산물을 실험 변인 통제를 통해 검증하고 호흡과 비교한다.', domain: '실험설계' }
      ],
      2: [
        { unit: '5. 동물과 에너지(소화·순환·호흡·배설)', code: '[9과12-01]', standard: '소화 효소의 작용과 혈액 순환 경로, 폐포 기체 교환 원리를 통합적으로 이해한다.', domain: '개념적용' },
        { unit: '6. 물질의 특성(밀도·용해도·끓는점)', code: '[9과13-01]', standard: '밀도, 용해도 곡선, 끓는점 차이를 이용해 혼합물을 분리하는 원리를 설명한다.', domain: '계산·자료해석' },
        { unit: '7. 수권과 해수의 순환', code: '[9과14-01]', standard: '해수의 염분비 일정 법칙과 연직 수온 분포(혼합층·수온약층·심해층)를 해석한다.', domain: '자료해석' },
        { unit: '8. 열과 우리 생활', code: '[9과15-01]', standard: '전도·대류·복사 및 비열(Q=cmΔT)과 열평형 원리를 계산에 적용한다.', domain: '계산·적용' }
      ]
    },
    3: {
      1: [
        { unit: '1. 화학 반응의 규칙과 에너지 변화', code: '[9과16-01]', standard: '질량 보존 법칙, 일정 성분비 법칙, 기체 반응 법칙을 화학 반응식으로 계산한다.', domain: '계산·자료해석' },
        { unit: '2. 기권과 날씨', code: '[9과17-01]', standard: '포화 수증기량 곡선으로 이슬점·상대습도를 구하고 기압과 전선 통과 날씨를 예측한다.', domain: '계산·자료해석' },
        { unit: '3. 운동과 에너지', code: '[9과18-01]', standard: '등속 운동과 자유 낙하 운동 그래프를 해석하고 일과 역학적 에너지 보존을 계산한다.', domain: '계산·적용' },
        { unit: '4. 자극과 반응', code: '[9과19-01]', standard: '뉴런의 자극 전달 경로와 눈·귀의 조절 작용, 호르몬의 항상성 유지 원리를 설명한다.', domain: '개념적용' }
      ],
      2: [
        { unit: '5. 생식과 유전', code: '[9과20-01]', standard: '체세포 분열과 감수 분열을 비교하고 멘델의 유전 원리와 가계도를 분석한다.', domain: '자료해석·추론' },
        { unit: '6. 에너지 전환과 보존', code: '[9과21-01]', standard: '역학적 에너지와 전기 에너지(소비 전력 W=VIt) 전환 과정의 효율을 계산한다.', domain: '계산·적용' },
        { unit: '7. 별과 우주', code: '[9과22-01]', standard: '연주시차를 이용한 별의 거리 측정과 별의 색·표면 온도, 우주 팽창을 설명한다.', domain: '개념·자료해석' },
        { unit: '8. 과학기술과 인류 문명', code: '[9과23-01]', standard: '친환경 에너지와 신소재의 과학적 원리 및 사회적 영향을 근거를 들어 평가한다.', domain: '개념적용' }
      ]
    }
  }
};


// 중학교 주요 교과서 출판사별 문제성향 및 단원별 참고 문제 데이터

const PUBLISHERS = [
  { id: 'standard', name: '표준형 (출판사 미지정)', subjects: ['KR', 'EN', 'MA', 'SO', 'SC'] },
  { id: 'visang', name: '비상교육', subjects: ['KR', 'EN', 'MA', 'SO', 'SC'] },
  { id: 'chunjae', name: '천재교육', subjects: ['KR', 'EN', 'MA', 'SO', 'SC'] },
  { id: 'miraen', name: '미래엔', subjects: ['KR', 'EN', 'MA', 'SO', 'SC'] },
  { id: 'donga', name: '동아출판', subjects: ['KR', 'EN', 'MA', 'SO', 'SC'] },
  { id: 'jihak', name: '지학사', subjects: ['KR', 'MA', 'SO', 'SC'] },
  { id: 'ybm', name: 'YBM', subjects: ['EN'] },
  { id: 'ne', name: 'NE능률', subjects: ['EN'] }
];

// 출판사 × 교과별 문제성향 및 단원별 참고 문제
const PUBLISHER_PROFILES = {
  visang: {
    KR: {
      tendency: '학습 활동과 연계된 단계적 사고력 평가 및 실생활 매체·쓰기 통합형 출제 성향',
      focus: '작품의 표현 효과와 근거 문장을 짝짓는 문항, 학습 활동 변형 서술형 비중 높음',
      sampleByUnit: [
        { unitHint: '1단원 (문학·표현)', point: '시·소설 속 비유/상징 표현이 주제를 드러내는 방식 서술', sampleQ: '[참고] 작품 속 밑줄 친 소재가 화자의 정서를 드러내는 효과를 <조건>에 맞게 서술하시오.' },
        { unitHint: '2단원 (읽기·요약)', point: '문단별 중심 문장 연결과 글의 구조 도식화', sampleQ: '[참고] 글의 전개 방식에 따라 각 문단의 핵심 내용을 빈칸에 알맞게 정리하시오.' },
        { unitHint: '3단원 (문법·매체)', point: '품사·문장 성분의 실제 예문 적용 및 매체 비판적 읽기', sampleQ: '[참고] <보기>의 대화에서 밑줄 친 단어의 품사가 다른 하나를 고르시오.' }
      ]
    },
    EN: {
      tendency: '교과서 대화문(Listen & Talk) 변형과 본문 핵심 문법의 실용적 적용 강조',
      focus: '대화 빈칸 추론, 본문 내용 일치·불일치, 조건부 영작 서술형 빈출',
      sampleByUnit: [
        { unitHint: 'Lesson 1~2', point: '일상 의사소통 기능 표현 및 기본 시제·조동사 구별', sampleQ: '[참고] 대화의 흐름상 빈칸에 들어갈 제안/조언 표현으로 가장 적절한 것은?' },
        { unitHint: 'Lesson 3~4', point: '본문 세부 정보 파악 및 핵심 문법 어법 오류 수정', sampleQ: '[참고] 본문의 밑줄 친 부분 중 어법상 어색한 것을 찾아 바르게 고치시오.' }
      ]
    },
    MA: {
      tendency: '개념 원리 이해 → 실생활 탐구 활동 → 과정 중심 서술형으로 이어지는 구조',
      focus: '단순 계산보다 조건 해석·그래프/도형 성질 연결 및 풀이 과정 서술 중시',
      sampleByUnit: [
        { unitHint: '수·식 단원', point: '계산 과정에서의 부호·분배법칙 오류 점검 및 문장제 식 세우기', sampleQ: '[참고] 다음 실생활 상황에서 미지수 x를 정하고 일차방정식(또는 연립방정식)을 세워 해를 구하시오.' },
        { unitHint: '함수·도형 단원', point: '그래프의 기울기·절편 해석 및 도형 성질의 논리적 근거 서술', sampleQ: '[참고] 두 도형이 닮음(또는 합동)인 조건을 쓰고, 선분 AB의 길이를 구하는 과정을 서술하시오.' }
      ]
    },
    SO: {
      tendency: '지도·도표·사례 카드 등 시각 자료 해석과 개념 적용을 결합한 탐구형 성향',
      focus: '교과서 내 탐구 활동 자료의 수치·지역 변형 문항 및 원인-결과 서술형',
      sampleByUnit: [
        { unitHint: '지리·환경 영역', point: '기후 그래프·인구 피라미드 해석과 주민 생활 연결', sampleQ: '[참고] 제시된 기후 그래프의 강수량·기온 분포를 근거로 해당 지역의 가옥 구조를 설명하시오.' },
        { unitHint: '일반사회 영역', point: '민주 정치 원리·시장 가격 변동을 실제 사회 사례에 적용', sampleQ: '[참고] 다음 뉴스 사례에서 나타난 수요·공급 변화가 균형 가격에 미친 영향을 서술하시오.' }
      ]
    },
    SC: {
      tendency: '교과서 탐구 실험의 변인 통제·결과 해석 및 그래프 변환 문항 비중이 높음',
      focus: '실험 과정의 오개념 판별, 단위 환산, 과학 개념과 실험 근거 연결 서술형',
      sampleByUnit: [
        { unitHint: '물리·화학 영역', point: '힘·전기·화학 반응 법칙의 실험 데이터 표 해석 및 계산', sampleQ: '[참고] 실험 결과 표에서 질량(또는 전압) 변화에 따른 그래프를 해석하고 관계식을 구하시오.' },
        { unitHint: '생명·지구 영역', point: '광합성·호흡·달의 운동·기권 변화의 대조군 비교', sampleQ: '[참고] 실험 장치 A와 B의 차이를 조작 변인과 관련지어 서술하시오.' }
      ]
    }
  },
  chunjae: {
    KR: {
      tendency: '교과서 제재의 충실한 내용 확인과 기본 개념·핵심 어휘의 정확한 변별을 중시',
      focus: '작품 내 구절의 의미 파악, 문법 개념의 체계적 분류, 표준형 객관식 다수',
      sampleByUnit: [
        { unitHint: '1~2단원', point: '인물의 심리 변화 및 갈등 양상, 설명·논증 방법 구별', sampleQ: '[참고] 이 글의 서술자가 사건을 바라보는 태도로 가장 적절한 것은?' },
        { unitHint: '3~4단원', point: '단어의 의미 관계·문장 구조의 정확한 문법적 판별', sampleQ: '[참고] <보기>의 문장과 짜임이 같은 것을 고르시오.' }
      ]
    },
    EN: {
      tendency: '핵심 어휘·숙어 숙지 및 본문 문장 구조의 정확한 문법 판단을 평가하는 정석형',
      focus: '어법 선택형, 우리말에 맞는 배열 영작, 본문 순서 배열 및 연결어 추론',
      sampleByUnit: [
        { unitHint: 'Lesson 1~2', point: '핵심 문법(to부정사/동명사/관계사)의 쓰임 구별', sampleQ: '[참고] 밑줄 친 to부정사와 용법이 같은 것을 <보기>에서 고르시오.' },
        { unitHint: 'Lesson 3~4', point: '주어진 단어를 활용한 조건 영작 및 글의 흐름 파악', sampleQ: '[참고] 주어진 문장이 들어가기에 가장 적절한 곳을 본문에서 찾으시오.' }
      ]
    },
    MA: {
      tendency: '기본·표준 유형의 탄탄한 숙달도와 단계별 난이도(하-중-상) 변별력이 뚜렷한 성향',
      focus: '계산 정확성, 대표 유형의 변형 적용, 고난도 1~2문항의 복합 추론 출제',
      sampleByUnit: [
        { unitHint: '대수·방정식', point: '혼합 계산·인수분해·방정식 풀이의 빠르고 정확한 연산', sampleQ: '[참고] 다음 식을 간단히 하여 a + b의 값을 구하시오.' },
        { unitHint: '기하·함수', point: '함수 그래프 교점 및 도형의 성질 응용 계산', sampleQ: '[참고] 두 일차함수의 그래프와 x축으로 둘러싸인 삼각형의 넓이를 구하시오.' }
      ]
    },
    SO: {
      tendency: '교과서 본문 개념의 명확한 이해와 자료(지도·통계)의 기본 해석 능력 평가',
      focus: '개념 정의 비교(예: 문화 태도, 정부 형태, 재판 종류) 및 통계 수치 판독',
      sampleByUnit: [
        { unitHint: '1~2단원', point: '핵심 사회·지리 개념의 비교 및 사례 연결', sampleQ: '[참고] 다음 글에 나타난 문화 이해 태도의 특징으로 옳은 것은?' },
        { unitHint: '3~4단원', point: '헌법·경제 기본 원리의 정확한 옳고 그름 판별', sampleQ: '[참고] 민사 재판과 형사 재판의 차이점을 당사자와 목적 중심으로 서술하시오.' }
      ]
    },
    SC: {
      tendency: '교과서 필수 개념과 대표 실험 모식도의 정확한 이해를 묻는 균형 잡힌 출제',
      focus: '공식 적용 계산(밀도, 옴의 법칙, 위치에너지 등)과 실험 기구·과정 이해',
      sampleByUnit: [
        { unitHint: '물질·에너지', point: '기본 물리량 단위 환산 및 비례·반비례 그래프 판독', sampleQ: '[참고] 그림과 같이 연결된 회로에서 전체 저항과 각 저항에 흐르는 전류를 구하시오.' },
        { unitHint: '생명·지구', point: '핵심 용어와 현상의 인과관계 연결', sampleQ: '[참고] 지구의 자전으로 인해 나타나는 천체의 겉보기 운동 방향을 설명하시오.' }
      ]
    }
  },
  miraen: {
    KR: {
      tendency: '새로운 낯선 지문·자료와의 연계 및 비판적 읽기·창의적 쓰기 역량을 중시하는 성향',
      focus: '교과서 작품과 외부 지문의 공통점·차이점 비교, 매체 자료의 신뢰성 평가',
      sampleByUnit: [
        { unitHint: '문학 영역', point: '외부 시·수필과의 표현 기법 및 정서 비교', sampleQ: '[참고] <보기>의 시와 본문 작품의 공통된 표현상의 특징을 서술하시오.' },
        { unitHint: '읽기·매체', point: '주장의 타당성 비판 및 카드뉴스·영상 매체 의도 분석', sampleQ: '[참고] 제시된 매체 자료에서 신뢰성을 저해하는 요소를 두 가지 찾아 쓰시오.' }
      ]
    },
    EN: {
      tendency: '지문의 주제·요지·흐름 파악 등 독해력 비중이 높고 통합 사고형 문항을 선호',
      focus: '빈칸 추론, 글의 목적/분위기 파악, 요약문 완성 및 맥락 기반 영작',
      sampleByUnit: [
        { unitHint: '독해·어휘', point: '문맥상 낱말의 쓰임이 적절하지 않은 것 찾기 및 요약문 빈칸', sampleQ: '[참고] 윗글의 내용을 한 문장으로 요약할 때 빈칸 (A), (B)에 들어갈 말로 적절한 것은?' },
        { unitHint: '어법·쓰기', point: '분사·관계사·가정법 등 핵심 문법의 독해 내 기능 파악', sampleQ: '[참고] 밑줄 친 부분의 의미를 우리말로 구체적으로 서술하시오.' }
      ]
    },
    MA: {
      tendency: '수학적 의사소통과 융합 문제(생활·통계·그래프 해석) 및 서술형 논리 전개 중시',
      focus: '자료 해석형 문항, 잘못된 풀이를 찾아 바르게 고치는 오류 수정형 문항 빈출',
      sampleByUnit: [
        { unitHint: '자료·함수', point: '실생활 그래프 해석 및 잘못된 풀이 과정 오류 찾기', sampleQ: '[참고] 다음 학생의 풀이 과정에서 처음 틀린 부분을 찾고, 바른 해를 구하시오.' },
        { unitHint: '도형·대수', point: '여러 단원의 개념을 연결하는 통합 추론 문항', sampleQ: '[참고] 주어진 조건을 만족하는 도형의 넓이를 이차방정식을 세워 구하시오.' }
      ]
    },
    SO: {
      tendency: '시사·실생활 자료와 그래프·지도를 결합해 원인과 해결 방안을 추론하는 성향',
      focus: '갈등 상황의 합리적 대안 제시 서술형 및 복합 통계표 비교 분석',
      sampleByUnit: [
        { unitHint: '사회·경제', point: '물가·환율·실업 등 경제 지표 변화에 따른 영향 추론', sampleQ: '[참고] 원/달러 환율 상승이 국내 수출 기업과 해외여행객에게 미치는 영향을 각각 서술하시오.' },
        { unitHint: '지리·국제', point: '지속 가능한 발전 및 국제 분쟁 사례 분석', sampleQ: '[참고] 제시된 에너지 소비 통계를 바탕으로 지역 간 갈등 원인을 설명하시오.' }
      ]
    },
    SC: {
      tendency: '실생활 과학 원리 적용 및 탐구 설계·결론 도출의 타당성을 묻는 사고력 중심',
      focus: '가설 설정 → 변인 통제 → 결론 도출의 과학적 탐구 과정 단계별 평가',
      sampleByUnit: [
        { unitHint: '탐구 설계', point: '가설 검증을 위한 실험 설계 및 대조군 설정 이유 서술', sampleQ: '[참고] 실험에서 빛의 세기 외의 조건을 동일하게 유지해야 하는 이유를 변인 용어를 사용하여 서술하시오.' },
        { unitHint: '융합 해석', point: '에너지 전환·화학 반응·기상 현상의 복합 자료 해석', sampleQ: '[참고] 일기도의 등압선과 전선 배치를 보고 향후 기온과 날씨 변화를 예측하시오.' }
      ]
    }
  },
  donga: {
    KR: {
      tendency: '지문 내 세부 근거 확인과 서술형 모범 답안의 조건 충족 여부를 엄격히 평가하는 성향',
      focus: '글의 세부 내용 일치, 담화 맥락 해석, 어휘·문법의 정확한 용례 구별',
      sampleByUnit: [
        { unitHint: '문학·읽기', point: '본문 내 근거 문장 찾기 및 중심 내용 요약', sampleQ: '[참고] 글쓴이가 제시한 문제 해결 방안 두 가지를 본문에서 찾아 서술하시오.' },
        { unitHint: '문법', point: '음운·품사·문장 요소의 예외 사례까지 꼼꼼히 확인', sampleQ: '[참고] 다음 중 높임 표현이 바르게 사용되지 않은 문장은?' }
      ]
    },
    EN: {
      tendency: '문법 규칙의 정확한 암기·적용과 문장 전환(능동/수동, 시제, 간접의문문) 출제 비중 높음',
      focus: '어법상 옳은 문장 개수 고르기, 문장 전환 서술형, 핵심 숙어 빈칸',
      sampleByUnit: [
        { unitHint: '어법·전환', point: '수동태·간접의문문·분사구문 등 문장 구조 전환', sampleQ: '[참고] 주어진 능동태 문장을 수동태 문장으로 바꾸어 쓰시오. (단, 행위자 생략 금지)' },
        { unitHint: '독해', point: '지칭 추론 및 세부 내용 일치 여부 판별', sampleQ: '[참고] 밑줄 친 부분이 가리키는 대상이 나머지 넷과 다른 것은?' }
      ]
    },
    MA: {
      tendency: '개념의 정의·성질을 정확히 묻는 참/거짓 판별 문항과 꼼꼼한 계산 연습을 요구',
      focus: '옳은 것 모두 고르기(ㄱ, ㄴ, ㄷ), 조건 누락 함정 방지(정의역·양수 조건 등)',
      sampleByUnit: [
        { unitHint: '개념 판별', point: '유리수·실수·도형 성질의 합답형(ㄱ, ㄴ, ㄷ) 진위 판별', sampleQ: '[참고] 다음 중 옳은 설명만을 <보기>에서 있는 대로 고른 것은?' },
        { unitHint: '방정식·함수', point: '미지수 조건(자연수·정수 등)을 활용한 해의 개수 구하기', sampleQ: '[참고] 일차부등식을 만족시키는 자연수 x의 개수를 구하시오.' }
      ]
    },
    SO: {
      tendency: '교과서 서술의 핵심 키워드와 제도·법·역사적 배경의 정확한 연결을 평가',
      focus: '제도 비교표 빈칸 채우기, 법적 절차 순서 배열, 자료 출처 기반 사실 확인',
      sampleByUnit: [
        { unitHint: '정치·법', point: '선거 원칙·기본권 제한 요건·근로자 권리 구제 절차', sampleQ: '[참고] 부당 해고를 당한 근로자가 구제를 신청할 수 있는 기관과 절차를 서술하시오.' },
        { unitHint: '지리·경제', point: '도시 내부 구조 분화 및 산업 입지 조건 비교', sampleQ: '[참고] 도심과 주변 지역의 지가 및 인구 공동화 현상을 비교하여 설명하시오.' }
      ]
    },
    SC: {
      tendency: '단원별 핵심 법칙과 실험 결과의 정량적 계산 및 개념 정의를 꼼꼼히 확인',
      focus: '화학식·반응식 계수 맞추기, 그래프 수치 읽기, 힘·운동 계산 문항',
      sampleByUnit: [
        { unitHint: '화학·물리', point: '일정 성분비 법칙 질량비 계산 및 운동 그래프 면적/기울기 해석', sampleQ: '[참고] 시간-속력 그래프에서 이동 거리를 구하고 운동의 종류를 쓰시오.' },
        { unitHint: '생명·지구', point: '소화 효소·순환 경로·유전 가계도 분석', sampleQ: '[참고] 혈액 순환 경로 중 폐순환과 온몸 순환의 목적을 비교 서술하시오.' }
      ]
    }
  },
  jihak: {
    KR: {
      tendency: '인문·문학적 감상과 논리적 글쓰기 과정을 균형 있게 평가하는 성향',
      focus: '작품의 시점·어조 변화 파악, 논설문의 타당한 근거 구성 평가',
      sampleByUnit: [
        { unitHint: '문학·쓰기', point: '서술자의 관점이 독자에게 미치는 효과 및 설득 전략', sampleQ: '[참고] 1인칭 주인공 시점을 사용했을 때 얻을 수 있는 효과를 서술하시오.' }
      ]
    },
    MA: {
      tendency: '원리 탐구와 단계별 응용 문제의 조화, 도형·함수 시각화 문항 강조',
      focus: '도형의 작도·합동·닮음 근거 서술 및 함수 그래프 해석',
      sampleByUnit: [
        { unitHint: '도형·함수', point: '도형의 성질을 이용한 각도와 넓이 추론', sampleQ: '[참고] 평행사변형의 대각선 성질을 이용하여 색칠한 부분의 넓이를 구하시오.' }
      ]
    },
    SO: {
      tendency: '지역 사례와 역사·사회적 맥락을 연결하는 통합적 자료 해석 성향',
      focus: '지역별 자연환경과 생활 모습 비교, 사회 문제의 다각적 원인 분석',
      sampleByUnit: [
        { unitHint: '지리·사회', point: '자연재해·기후 변화 대응 및 지역 사회 참여 방안', sampleQ: '[참고] 자연재해 피해를 줄이기 위한 개인적·사회적 대책을 각각 서술하시오.' }
      ]
    },
    SC: {
      tendency: '일상 현상 속 과학 원리 발견과 실험 결과의 인과관계 서술 중시',
      focus: '상태 변화·열에너지·전기·생물 다양성의 생활 사례 연결',
      sampleByUnit: [
        { unitHint: '과학 탐구', point: '생활 속 과학 현상의 원리를 입자 모형으로 설명', sampleQ: '[참고] 물이 얼 때 부피가 변하는 현상을 입자 배열과 관련지어 서술하시오.' }
      ]
    }
  },
  ybm: {
    EN: {
      tendency: '풍부한 의사소통 표현과 실용 독해, 핵심 문법의 문맥 내 자연스러운 활용 평가',
      focus: '대화 흐름 완성, 장문 독해 세부 내용 파악, 조건에 맞춘 1~2문장 영작',
      sampleByUnit: [
        { unitHint: '의사소통·독해', point: '상황별 적절한 응답 고르기 및 글의 주제·제목 추론', sampleQ: '[참고] 다음 글의 제목으로 가장 적절한 것을 고르시오.' },
        { unitHint: '문법·영작', point: '관계대명사·완료형·비교 표현을 활용한 문장 완성', sampleQ: '[참고] 두 문장을 관계대명사를 사용하여 한 문장으로 연결하시오.' }
      ]
    }
  },
  ne: {
    EN: {
      tendency: '어휘·어법의 정확한 구별과 논리적 글의 순서·삽입·요약 독해 문항 비중이 높음',
      focus: '글의 순서 배열(A)-(B)-(C), 어법상 틀린 것 모두 고르기, 핵심어 영작',
      sampleByUnit: [
        { unitHint: '독해·논리', point: '연결어와 지시어를 단서로 글의 순서 배열하기', sampleQ: '[참고] 주어진 글 다음에 이어질 글의 순서로 가장 적절한 것은?' },
        { unitHint: '어법·서술형', point: '핵심 구문(분사·수동태·가정법)을 활용한 조건부 서술형', sampleQ: '[참고] 우리말 뜻에 맞게 <조건>의 단어를 변형하여 문장을 완성하시오.' }
      ]
    }
  }
};

function getPublisherProfile(publisherId, subject) {
  const pub = PUBLISHERS.find((p) => p.id === publisherId) || PUBLISHERS[0];
  if (pub.id === 'standard') {
    return {
      id: 'standard',
      name: pub.name,
      tendency: '국가교육과정(NCIC) 성취기준 중심의 표준 균형 출제 (특정 출판사 편향 없음)',
      focus: '기본 개념·계산·자료해석·서술형의 표준 비율 유지',
      sampleByUnit: []
    };
  }
  const profile = PUBLISHER_PROFILES[pub.id]?.[subject];
  if (!profile) {
    return {
      id: pub.id,
      name: pub.name,
      tendency: `${pub.name} 교과서의 표준 단원 구성 및 성취기준 기반 출제`,
      focus: '교과서 핵심 개념 확인 및 서술형 과정 평가',
      sampleByUnit: []
    };
  }
  return {
    id: pub.id,
    name: pub.name,
    ...profile
  };
}


// 명도재 교육 AX 중학교 정기고사 문항 생성 엔진 (교과별 특화 규칙 반영)

function randInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function shuffleChoices(correctText, distractors) {
  const unique = [];
  const seen = new Set([correctText]);
  for (const d of distractors) {
    if (!seen.has(d)) {
      seen.add(d);
      unique.push(d);
    }
  }
  while (unique.length < 4) {
    unique.push(`${correctText} (변형 오류 ${unique.length + 1})`);
  }
  const items = [
    { text: correctText, isCorrect: true },
    ...unique.slice(0, 4).map((t) => ({ text: t, isCorrect: false }))
  ];
  for (let i = items.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [items[i], items[j]] = [items[j], items[i]];
  }
  const answerIndex = items.findIndex((x) => x.isCorrect) + 1;
  return {
    choices: items.map((x) => x.text),
    answer: answerIndex
  };
}

// 수학 동적 문항 생성기 (학년별)
function generateMathQuestion(grade, unitObj, difficulty, type, variantSeed = 0) {
  const g = Number(grade);
  const tag = variantSeed > 0 ? ` [변형 ${variantSeed}]` : '';

  if (type === '서술형') {
    if (g === 1) {
      const a = randInt(2, 5);
      const b = randInt(3, 9);
      const xAns = randInt(3, 8);
      const rhs = a * (xAns + 2) - b;
      return {
        stem: `일차방정식 ${a}(x + 2) - ${b} = ${rhs} 를 푸는 과정을 단계별로 서술하시오.${tag}`,
        passage: null,
        choices: [],
        answer: `x = ${xAns}`,
        explanation: `1) 분배법칙으로 괄호를 풀면 ${a}x + ${2 * a} - ${b} = ${rhs}\n2) 좌변을 정리하면 ${a}x + ${2 * a - b} = ${rhs}\n3) 상수항을 이항하면 ${a}x = ${rhs - (2 * a - b)}\n4) 양변을 ${a}로 나누면 x = ${xAns}`,
        wrongAnalysis: '분배법칙 적용 시 괄호 안의 상수항에 곱셈을 누락하거나 이항 시 부호 반전을 잊는 오류가 빈번함.',
        rubric: [
          { step: '1단계(식 변형)', criteria: `분배법칙을 정확히 적용하여 ${a}x + ${2 * a - b} = ${rhs} 로 정리함`, ratio: 0.4 },
          { step: '2단계(이항 및 정리)', criteria: `상수항을 이항하여 ${a}x = ${a * xAns} 를 도출함`, ratio: 0.3 },
          { step: '3단계(최종 해)', criteria: `x = ${xAns} 를 정확히 구함`, ratio: 0.3 }
        ],
        keywords: [`${a}x`, `${a * xAns}`, `x = ${xAns}`]
      };
    }
    if (g === 2) {
      const x = randInt(2, 6);
      const y = randInt(1, 5);
      const c1 = 2 * x + y;
      const c2 = x - y;
      return {
        stem: `연립방정식 { 2x + y = ${c1}, x - y = ${c2} } 의 해 (x, y)를 구하고, 그 해가 일차함수 y = ax - 1 의 그래프 위에 있을 때 상수 a의 값을 구하는 과정을 서술하시오.${tag}`,
        passage: null,
        choices: [],
        answer: `x = ${x}, y = ${y}, a = ${(y + 1) % x === 0 ? (y + 1) / x : `${y + 1}/${x}`}`,
        explanation: `1) 두 식을 변끼리 더하면 3x = ${c1 + c2} 이므로 x = ${x}\n2) x = ${x}를 x - y = ${c2}에 대입하면 y = ${y}\n3) (${x}, ${y})를 y = ax - 1에 대입하면 ${y} = ${x}a - 1, 따라서 ${x}a = ${y + 1} 이므로 a = ${y + 1}/${x}`,
        wrongAnalysis: '가감법 적용 시 부호 실수 또는 순서쌍 (x, y)의 x, y 좌표를 바뀌어 대입하는 오류.',
        rubric: [
          { step: '1단계(연립방정식 풀이)', criteria: `가감법 또는 대입법으로 x = ${x}, y = ${y} 를 구함`, ratio: 0.5 },
          { step: '2단계(일차함수 대입)', criteria: `구한 해를 y = ax - 1에 대입하여 식을 세움`, ratio: 0.25 },
          { step: '3단계(상수 a 도출)', criteria: `상수 a의 값을 정확한 분수 또는 정수로 구함`, ratio: 0.25 }
        ],
        keywords: [`x=${x}`, `y=${y}`, `a=`]
      };
    }
    // 중3 서술형
    const r1 = randInt(1, 4);
    const r2 = r1 + randInt(2, 5);
    const sum = r1 + r2;
    const prod = r1 * r2;
    return {
      stem: `이차방정식 x² - ${sum}x + ${prod} = 0 의 두 근을 α, β (α < β)라 할 때, α, β의 값을 각각 구하고, 이차함수 y = x² - ${sum}x + ${prod} 의 최솟값을 구하는 과정을 서술하시오.${tag}`,
      passage: null,
      choices: [],
      answer: `α = ${r1}, β = ${r2}, 최솟값 = ${prod - (sum * sum) / 4}`,
      explanation: `1) (x - ${r1})(x - ${r2}) = 0 이므로 α = ${r1}, β = ${r2}\n2) 완전제곱식으로 변형하면 y = (x - ${sum}/2)² + (${prod - (sum * sum) / 4})\n3) x = ${sum}/2 일 때 최솟값은 ${prod - (sum * sum) / 4}`,
      wrongAnalysis: '인수분해 부호 반전 오류 또는 꼭짓점의 x좌표와 최솟값(y좌표)을 혼동하는 오류.',
      rubric: [
        { step: '1단계(두 근 구하기)', criteria: `인수분해를 통해 α = ${r1}, β = ${r2} 를 정확히 구함`, ratio: 0.4 },
        { step: '2단계(표준형 변형)', criteria: `이차함수를 y = (x - p)² + q 꼴로 변형함`, ratio: 0.3 },
        { step: '3단계(최솟값 도출)', criteria: `최솟값 ${prod - (sum * sum) / 4} 을 정확히 서술함`, ratio: 0.3 }
      ],
      keywords: [`${r1}`, `${r2}`, `${prod - (sum * sum) / 4}`]
    };
  }

  // 객관식
  if (g === 1) {
    if (difficulty === '하') {
      const a = randInt(2, 5);
      const b = randInt(2, 4);
      const val = Math.pow(2, a) * Math.pow(3, b);
      const { choices, answer } = shuffleChoices(
        `2^${a} × 3^${b}`,
        [`2^${a - 1} × 3^${b + 1}`, `2^${a + 1} × 3^${b - 1}`, `2^${a + 2} × 3^${b}`, `2^${a} × 3^${b + 2}`]
      );
      return {
        stem: `자연수 ${val}을(를) 소인수분해한 결과로 옳은 것은?${tag}`,
        passage: null,
        choices,
        answer,
        explanation: `${val}을 소수 2와 3으로 계속 나누면 2를 ${a}번, 3을 ${b}번 곱한 2^${a} × 3^${b}가 된다.`,
        wrongAnalysis: '합성수(4, 9 등)를 소인수로 남기거나 지수를 1씩 잘못 세는 오류를 선지로 구성함.',
        rubric: []
      };
    }
    const p = randInt(-6, -2);
    const q = randInt(3, 8);
    const ansVal = p * q + Math.abs(p);
    const { choices, answer } = shuffleChoices(
      `${ansVal}`,
      [`${-p * q + Math.abs(p)}`, `${p * q - Math.abs(p)}`, `${p + q}`, `${ansVal + 2}`]
    );
    return {
      stem: `a = ${p}, b = ${q} 일 때, 식 ab + |a| 의 값은?${tag}`,
      passage: null,
      choices,
      answer,
      explanation: `ab = (${p}) × ${q} = ${p * q}, |a| = |${p}| = ${Math.abs(p)} 이므로 ab + |a| = ${p * q} + ${Math.abs(p)} = ${ansVal}.`,
      wrongAnalysis: '음수의 절댓값 부호 처리 오류 및 음수 곱셈 부호 실수를 오답으로 설계함.',
      rubric: []
    };
  }

  if (g === 2) {
    const m = randInt(2, 5);
    const n = randInt(-6, 6) || 3;
    const x0 = randInt(1, 4);
    const y0 = m * x0 + n;
    const { choices, answer } = shuffleChoices(
      `기울기 ${m}, y절편 ${n}`,
      [`기울기 ${-m}, y절편 ${n}`, `기울기 ${m}, y절편 ${-n}`, `기울기 ${m + 2}, y절편 ${n}`, `기울기 ${m + 1}, y절편 ${n - 1}`]
    );
    return {
      stem: `일차함수 y = ${m}x ${n >= 0 ? '+ ' + n : '- ' + Math.abs(n)} 의 그래프에 대한 설명 중 기울기와 y절편을 바르게 짝지은 것은? (단, 그래프는 점 (${x0}, ${y0})을 지난다.)${tag}`,
      passage: null,
      choices,
      answer,
      explanation: `일차함수 y = ax + b에서 x의 계수 a=${m}이 기울기이고, 상수항 b=${n}이 y절편이다. 대입 검산: ${m}×(${x0}) + (${n}) = ${y0}.`,
      wrongAnalysis: '기울기와 y절편의 부호를 반대로 읽거나 두 값을 맞바꿔 해석하는 오류.',
      rubric: []
    };
  }

  // 중3 객관식
  const k = randInt(2, 6);
  const m = randInt(2, 5);
  const inside = k * k * m;
  const { choices, answer } = shuffleChoices(
    `${k}√${m}`,
    [`${m}√${k}`, `${k * k}√${m}`, `${k + 1}√${m}`, `√${k + m}`]
  );
  return {
    stem: `제곱근 √${inside} 을(를) a√b (a, b는 자연수, b는 가장 작은 자연수) 꼴로 간단히 나타낸 것은?${tag}`,
    passage: null,
    choices,
    answer,
    explanation: `${inside} = ${k}² × ${m} 이므로 √${inside} = √(${k}² × ${m}) = ${k}√${m} 이다.`,
    wrongAnalysis: '제곱인 인수를 근호 밖으로 꺼낼 때 제곱을 그대로 꺼내거나(k²√m) 계수와 근호 안의 수를 뒤바꾸는 오류.',
    rubric: []
  };
}

// 과학 동적 문항 생성기
function generateScienceQuestion(grade, unitObj, difficulty, type, variantSeed = 0) {
  const g = Number(grade);
  const tag = variantSeed > 0 ? ` [변형 ${variantSeed}]` : '';

  if (type === '서술형') {
    if (g === 1) {
      const m = randInt(2, 6) * 10;
      const v = randInt(2, 5) * 5;
      return {
        stem: `[가상 실험] 질량이 ${m}g인 고체 물체를 눈금실린더에 넣었더니 물의 부피가 ${v}mL만큼 증가하였다. 이 물체의 밀도(g/cm³)를 구하는 식과 값(필요하면 소수 셋째 자리에서 반올림)을 쓰고, 같은 물질로 만든 질량 ${m * 2}g인 물체의 밀도는 어떻게 되는지 과학적 근거를 들어 서술하시오.${tag}`,
        passage: null,
        choices: [],
        answer: `밀도 = ${m}/${v} = ${(m / v).toFixed(2).replace(/\.00$/, '')} g/cm³, 질량이 2배가 되어도 밀도는 물질의 특성이므로 변하지 않고 같다.`,
        explanation: `1mL = 1cm³이므로 부피는 ${v}cm³이다. 밀도 = 질량/부피 = ${m}/${v} g/cm³. 밀도는 물질의 고유한 특성이므로 질량과 부피가 같은 비율로 커져도 일정하다.`,
        wrongAnalysis: '질량이 커지면 밀도도 함께 커진다고 오해하거나 단위(mL와 cm³) 변환을 누락하는 오류.',
        rubric: [
          { step: '1단계(밀도 계산식 및 단위)', criteria: `밀도 = 질량/부피 식과 단위(g/cm³)를 정확히 표기함`, ratio: 0.4 },
          { step: '2단계(수치 계산)', criteria: `${(m / v).toFixed(2).replace(/\.00$/, '')} 값을 정확히 산출함`, ratio: 0.3 },
          { step: '3단계(물질의 특성 서술)', criteria: `밀도는 물질의 고유 특성이므로 양이 늘어도 일정함을 설명함`, ratio: 0.3 }
        ],
        keywords: ['질량/부피', 'g/cm³', '물질의 특성', '변하지 않는다']
      };
    }
    if (g === 2) {
      const r = randInt(2, 6) * 2;
      const i = randInt(1, 4);
      const v = r * i;
      return {
        stem: `[가상 실험] 저항이 ${r}Ω인 니크롬선에 ${v}V의 전압을 걸어 주었을 때 회로에 흐르는 전류의 세기(A)를 옴의 법칙을 이용해 구하고, 만약 전압을 2배로 높일 때 전류의 변화를 서술하시오.${tag}`,
        passage: null,
        choices: [],
        answer: `전류 I = V/R = ${v}/${r} = ${i}A, 전압을 2배로 높이면 전류도 2배(${2 * i}A)가 된다.`,
        explanation: `옴의 법칙 V = IR 에서 I = V/R = ${v}V / ${r}Ω = ${i}A이다. 저항이 일정할 때 전류는 전압에 비례하므로 전압이 2배가 되면 전류는 ${2 * i}A가 된다.`,
        wrongAnalysis: 'V=IR 공식을 I=VR로 잘못 변형하거나 단위(A, V, Ω)를 누락하는 오류.',
        rubric: [
          { step: '1단계(옴의 법칙 적용)', criteria: `I = V/R 식을 세워 ${i}A를 정확히 구함`, ratio: 0.5 },
          { step: '2단계(비례 관계 설명)', criteria: `저항 일정 시 전류와 전압의 비례 관계를 언급함`, ratio: 0.25 },
          { step: '3단계(변화 후 전류값)', criteria: `전류가 2배(${2 * i}A)가 됨을 제시함`, ratio: 0.25 }
        ],
        keywords: ['I = V/R', `${i}A`, '비례', `${2 * i}A`]
      };
    }
    // 중3 서술형
    const cu = randInt(2, 5) * 4;
    const o = cu / 4;
    const cuo = cu + o;
    return {
      stem: `[가상 실험] 구리(${cu}g)를 공기 중에서 완전히 가열하였더니 산화구리(II) ${cuo}g이 생성되었다. 이 실험에서 반응한 산소의 질량과 구리:산소의 질량비를 구하고, 이를 통해 성립하는 화학 반응 법칙의 이름을 서술하시오.${tag}`,
      passage: null,
      choices: [],
      answer: `산소의 질량: ${o}g, 구리:산소 질량비 = 4:1, 성립하는 법칙: 질량 보존 법칙 및 일정 성분비 법칙`,
      explanation: `질량 보존 법칙에 의해 산소의 질량 = ${cuo} - ${cu} = ${o}g. 따라서 구리:산소 = ${cu}:${o} = 4:1이며 이는 일정 성분비 법칙을 보여준다.`,
      wrongAnalysis: '반응 전후 기체(산소)가 결합해 질량이 증가한 것을 질량 보존 법칙 위배로 오해하는 오류.',
      rubric: [
        { step: '1단계(산소 질량 계산)', criteria: `${cuo} - ${cu} = ${o}g을 구함`, ratio: 0.35 },
        { step: '2단계(질량비 산출)', criteria: `구리:산소 = 4:1을 간단한 정수비로 제시함`, ratio: 0.35 },
        { step: '3단계(법칙 명시)', criteria: `일정 성분비 법칙(및 질량 보존 법칙)을 정확히 서술함`, ratio: 0.3 }
      ],
      keywords: [`${o}g`, '4:1', '일정 성분비 법칙']
    };
  }

  // 과학 객관식
  if (g === 1) {
    const p1 = randInt(1, 3);
    const v1 = randInt(4, 8) * 10;
    const p2 = p1 * 2;
    const v2 = v1 / 2;
    const { choices, answer } = shuffleChoices(
      `${v2} mL`,
      [`${v1 * 2} mL`, `${v1} mL`, `${v2 / 2} mL`, `${v1 - p2} mL`]
    );
    return {
      stem: `[가상 실험] 일정한 온도에서 피스톤 속 기체에 가하는 압력이 ${p1}기압일 때 기체의 부피가 ${v1}mL였다. 온도를 유지한 채 압력을 ${p2}기압으로 높였을 때 기체의 부피는?${tag}`,
      passage: null,
      choices,
      answer,
      explanation: `보일 법칙에 따라 온도가 일정할 때 기체의 부피는 압력에 반비례한다(P₁V₁ = P₂V₂). ${p1}×${v1} = ${p2}×V₂ 이므로 V₂ = ${v2}mL.`,
      wrongAnalysis: '압력과 부피를 비례 관계로 착각(2배 증가)하거나 압력 변화와 무관하게 일정하다고 오해하는 오류.',
      rubric: []
    };
  }

  if (g === 2) {
    const m = randInt(2, 5) * 100;
    const dt = randInt(5, 15);
    const c = 1; // 물의 비열 1 kcal/(kg·℃) -> 1000g 기준
    const q = (m / 1000) * c * dt;
    const { choices, answer } = shuffleChoices(
      `${q.toFixed(1).replace(/\.0$/, '')} kcal`,
      [`${(q / 2).toFixed(2).replace(/0+$/, '').replace(/\.$/, '')} kcal`, `${q * 2} kcal`, `${q * 10} kcal`, `${q * 100} kcal`]
    );
    return {
      stem: `[가상 실험] 물 ${m}g(비열 1 kcal/(kg·℃))의 온도를 ${dt}℃ 높이는 데 필요한 열량은?${tag}`,
      passage: null,
      choices,
      answer,
      explanation: `질량 ${m}g = ${m / 1000}kg. 열량 Q = cmΔT = 1 × ${m / 1000} × ${dt} = ${q.toFixed(1).replace(/\.0$/, '')} kcal.`,
      wrongAnalysis: 'g을 kg으로 환산하지 않고 그대로 곱해 1000배 큰 값을 선택하는 단위 오류를 오답으로 구성.',
      rubric: []
    };
  }

  // 중3 과학 객관식
  const mass = randInt(2, 5);
  const h = randInt(5, 10);
  const ep = 9.8 * mass * h;
  const { choices, answer } = shuffleChoices(
    `${ep.toFixed(1).replace(/\.0$/, '')} J`,
    [`${(mass * h).toFixed(1).replace(/\.0$/, '')} J`, `${(9.8 * mass).toFixed(1).replace(/\.0$/, '')} J`, `${(ep * 2).toFixed(1).replace(/\.0$/, '')} J`, `${(ep / 2).toFixed(1).replace(/\.0$/, '')} J`]
  );
  return {
    stem: `질량이 ${mass}kg인 물체를 지면으로부터 ${h}m 높이까지 들어 올렸을 때, 이 물체가 가지는 중력에 의한 위치 에너지는? (단, 중력 가속도 상수는 9.8로 계산한다.)${tag}`,
    passage: null,
    choices,
    answer,
    explanation: `중력에 의한 위치 에너지 Ep = 9.8mh = 9.8 × ${mass} × ${h} = ${ep.toFixed(1).replace(/\.0$/, '')} J.`,
    wrongAnalysis: '중력 상수 9.8을 곱하지 않고 질량과 높이만 곱하는 오류(m×h)를 대표 오답으로 구성.',
    rubric: []
  };
}

// 국어, 영어, 사회 문항 템플릿 풀 (독창적 지문 + 교과 특화 규칙 반영)
const STATIC_TEMPLATES = {
  KR: {
    객관식: [
      {
        stem: '다음 글의 화자(또는 서술자)의 태도와 표현 효과에 대한 설명으로 가장 적절한 것은?',
        passage: '겨울 바람이 창문을 두드릴 때마다 나는 낡은 책상 위 작은 화분을 바라보았다. 마른 흙 사이로 고개를 내민 연두빛 새싹은 마치 추위를 이겨낸 작은 깃발 같았다.',
        correct: '비유적 표현(직유)을 통해 어려운 환경 속에서도 꺾이지 않는 생명력을 강조하고 있다.',
        distractors: [
          '반어적 표현을 사용하여 대상에 대한 냉소적인 태도를 드러내고 있다.',
          '과거와 현재를 역전시켜 독자에게 혼란과 긴장감을 유발하고 있다.',
          '음성 상징어를 반복하여 경쾌하고 흥겨운 분위기를 형성하고 있다.',
          '객관적 통계 수치를 제시하여 주장의 신뢰성을 높이고 있다.'
        ],
        explanation: '"마치 ~ 작은 깃발 같았다"에서 직유법이 사용되었으며, 연두빛 새싹의 강인한 생명력을 형상화하고 있다.',
        wrongAnalysis: '표현 기법(직유 vs 반어) 혼동 및 서술자/화자의 긍정적 정서를 부정적으로 오독한 선지를 배치함.'
      },
      {
        stem: '다음 글의 중심 내용과 글의 전개 방식에 대한 설명으로 옳은 것은?',
        passage: '우리가 매일 사용하는 플라스틱 빨대는 가볍고 편리하지만, 자연에서 분해되는 데 수백 년이 걸린다. 이에 따라 최근 여러 카페에서는 종이 빨대나 다회용 컵 사용을 권장하며 일회용품 줄이기 운동을 실천하고 있다.',
        correct: '문제 상황을 먼저 제시한 뒤, 이에 대한 해결 노력 사례를 설명하고 있다.',
        distractors: [
          '서로 대립하는 두 집단의 주장을 절충하여 새로운 법안을 제안하고 있다.',
          '대상의 외양을 공간의 이동 순서에 따라 묘사하고 있다.',
          '필자의 어린 시절 체험을 통해 플라스틱의 우수성을 예찬하고 있다.',
          '전문가의 인터뷰만을 나열하여 원인을 유보하고 있다.'
        ],
        explanation: '첫 문장에서 플라스틱 분해 기간이라는 환경 문제를 제시하고, 둘째 문장에서 대체재 사용이라는 해결 노력을 설명한다.',
        wrongAnalysis: '근거 없는 추론(예찬, 법안 제안 등)과 설명 방법 혼동을 오답으로 설계함.'
      },
      {
        stem: '다음 문장에서 밑줄 친 단어들의 문법적 특성에 대한 설명으로 가장 적절한 것은?',
        passage: '철수는 [새] 운동화를 신고 공원을 [매우] 빠르게 달렸다.',
        correct: '"새"는 체언을 꾸며 주는 관형사이고, "매우"는 용언(또는 다른 부사)을 꾸며 주는 부사이다.',
        distractors: [
          '"새"와 "매우"는 모두 문장에서 활용을 하는 가변어이다.',
          '"새"는 주어의 동작을 나타내는 동사이고, "매우"는 조사이다.',
          '"새"는 문장 내 위치가 자유롭지만, "매우"는 반드시 문장 맨 앞에만 온다.',
          '"새"와 "매우"는 모두 감정을 나타내는 감탄사에 해당한다.'
        ],
        explanation: '관형사 "새"는 뒤의 체언 "운동화"를 수식하며, 부사 "매우"는 뒤의 부사 "빠르게"를 수식하는 불변어(수식언)이다.',
        wrongAnalysis: '품사 분류 기준(가변어/불변어, 수식 대상) 혼동을 활용한 오답 구성.'
      }
    ],
    서술형: [
      {
        stem: '다음 글에서 글쓴이가 주장하는 바와 그 주장을 뒷받침하는 핵심 근거 두 가지를 본문에서 찾아 서술하시오.',
        passage: '학교 도서관은 단순한 책 보관 공간이 아니라 학생들의 사고력이 자라는 배움터이다. 따라서 점심시간 개방을 확대해야 한다. 첫째, 학생들이 수업 외 시간에 자율적으로 독서할 수 있는 기회가 늘어난다. 둘째, 친구들과 책을 매개로 토론하며 소통 역량을 기를 수 있기 때문이다.',
        answer: '주장: 학교 도서관의 점심시간 개방을 확대해야 한다. 근거: ① 학생들의 자율적 독서 기회 증가, ② 책을 매개로 한 토론 및 소통 역량 함양.',
        explanation: '문단의 두 번째 문장에 주장이 명시되어 있고, "첫째", "둘째" 표지를 통해 두 가지 근거가 제시되어 있다.',
        wrongAnalysis: '주장만 쓰고 근거를 누락하거나, 근거 1개만 서술하는 경우 부분점수 차감.',
        rubric: [
          { step: '1단계(핵심 주장)', criteria: '도서관 점심시간 개방 확대 주장을 정확히 서술함', ratio: 0.4 },
          { step: '2단계(근거 1)', criteria: '자율적 독서 기회 증가 근거를 포함함', ratio: 0.3 },
          { step: '3단계(근거 2)', criteria: '토론 및 소통 역량 함양 근거를 포함함', ratio: 0.3 }
        ],
        keywords: ['점심시간 개방', '자율적 독서', '소통']
      }
    ]
  },
  EN: {
    객관식: [
      {
        stem: '다음 대화의 빈칸에 들어갈 말로 가장 적절한 것은?',
        passage: 'A: You look tired today. What happened?\nB: I stayed up late last night to finish my science project.\nA: _______________________. You need some rest.',
        correct: 'Why don\'t you take a short nap after lunch?',
        distractors: [
          'Congratulations on winning the first prize!',
          'How much did you pay for the new shoes?',
          'I am looking forward to seeing the movie tomorrow.',
          'Could you tell me the way to the subway station?'
        ],
        explanation: '과학 과제 때문에 늦게 자서 피곤하다는 B에게 점심 후 낮잠을 자는 게 어떻겠냐고 제안하는 흐름이 가장 자연스럽다.',
        wrongAnalysis: '맥락과 무관한 축하·길 묻기·쇼핑 표현을 오답으로 배치함.'
      },
      {
        stem: '다음 글의 밑줄 친 (A)~(E) 중 어법상 옳지 않은 것은?',
        passage: 'Last weekend, Mina (A)[visited] her grandmother in the countryside. She (B)[helped] her grandmother plant vegetables in the garden. It (C)[was] hard work, but Mina felt very (D)[happily] because she could spend time with her family. She hopes (E)[to visit] again next month.',
        correct: '(D) happily → happy',
        distractors: [
          '(A) visited',
          '(B) helped',
          '(C) was',
          '(E) to visit'
        ],
        explanation: '감각동사(feel) 뒤에는 부사가 아니라 주격 보어 역할을 하는 형용사(happy)가 와야 한다.',
        wrongAnalysis: '시제 일치((A), (C)) 및 사역/준사역(help+O+동사원형), hope+to부정사 구조를 정상 선지로 두고 형용사/부사 보어 구별을 평가함.'
      },
      {
        stem: '다음 글의 내용과 일치하지 않는 것은?',
        passage: 'The Green Club at Hanguk Middle School started a bike-to-school campaign in April. Over 50 students joined the campaign during the first week. The club members also made posters to encourage students to save energy and reduce air pollution.',
        correct: '첫째 주에 참여한 학생은 50명 미만이었다.',
        distractors: [
          '한국중학교의 환경 동아리가 캠페인을 시작했다.',
          '자전거 등교 캠페인은 4월에 시작되었다.',
          '동아리 부원들은 포스터를 제작하였다.',
          '포스터는 에너지 절약과 대기오염 감소를 장려하기 위한 것이다.'
        ],
        explanation: '"Over 50 students joined"는 50명이 넘는 학생이 참여했음을 의미하므로 50명 미만이라는 진술은 일치하지 않는다.',
        wrongAnalysis: '수량 표현(over vs under) 및 세부 정보 오독을 유도함.'
      }
    ],
    서술형: [
      {
        stem: '다음 우리말과 같은 뜻이 되도록 주어진 단어를 모두 배열하여 영어 문장을 완성하시오. (필요시 단어 형태 변형 가능, 타당한 대안 답안 인정)\n"나는 내일 도서관에 가서 책을 빌릴 계획이다."\n[계획하다: plan / 빌리다: borrow / 가다: go / 도서관: library]',
        passage: null,
        answer: 'I plan to go to the library and borrow a book (or books) tomorrow. / I am planning to go to the library to borrow books tomorrow.',
        explanation: 'plan은 목적어로 to부정사를 취하므로 "plan to go"로 연결하며, 목적을 나타내는 to borrow 또는 등위접속사 and를 사용할 수 있다.',
        wrongAnalysis: 'plan 뒤에 동명사(-ing)를 쓰거나 시제/전치사(to the library)를 누락하는 오류.',
        rubric: [
          { step: '1단계(동사 및 목적어 구조)', criteria: 'I plan to go (또는 planning to go) 구조를 정확히 사용함', ratio: 0.4 },
          { step: '2단계(장소 및 목적 표현)', criteria: 'to the library 및 borrow a book/books를 문법적으로 연결함', ratio: 0.4 },
          { step: '3단계(시간 부사 및 철자)', criteria: 'tomorrow 위치와 철자·마침표가 정확함', ratio: 0.2 }
        ],
        keywords: ['plan to', 'library', 'borrow', 'tomorrow']
      }
    ]
  },
  SO: {
    객관식: [
      {
        stem: '[가상 통계 자료] 다음 표는 가상의 A국가 연령별 인구 비율 변화를 나타낸 것이다. 이 자료에 대한 해석으로 가장 옳은 것은? (출처: 명도재 가상 인구통계, 2025년 기준)',
        passage: '• 2005년: 유소년층(0~14세) 22% / 청장년층(15~64세) 69% / 노년층(65세 이상) 9%\n• 2025년: 유소년층(0~14세) 11% / 청장년층(15~64세) 68% / 노년층(65세 이상) 21%',
        correct: '저출산과 고령화가 동시에 진행되어 노년 부양비가 증가하고 있다.',
        distractors: [
          '유소년층 비율이 증가하여 초등학교 신설 수요가 급증할 것이다.',
          '2025년 기준 A국은 아직 고령화 사회에도 진입하지 않았다.',
          '청장년층의 비율이 두 배 이상 급증하여 노동력 공급이 과잉 상태이다.',
          '노년층 비율 감소로 인해 연금 지출 부담이 크게 줄어들었다.'
        ],
        explanation: '유소년층은 22%→11%로 절반 감소(저출산)하고, 노년층은 9%→21%로 급증(고령화·초고령사회 진입)하였다.',
        wrongAnalysis: '통계 수치의 증가/감소 방향을 반대로 읽거나 고령화 기준(7%, 14%, 20%)을 잘못 적용한 선지로 구성함.'
      },
      {
        stem: '민주주의 국가에서 권력 분립(삼권분립)을 채택하는 가장 핵심적인 목적은 무엇인가?',
        passage: null,
        correct: '국가 권력의 집중과 남용을 방지하여 국민의 자유와 권리를 보장하기 위함이다.',
        distractors: [
          '행정부 수반이 법률 제정과 재판까지 신속하게 일괄 처리하기 위함이다.',
          '특정 정당이 의회와 사법부를 영구적으로 통제할 수 있도록 하기 위함이다.',
          '국민의 직접 선거 없이 모든 정책을 관료들이 결정하도록 하기 위함이다.',
          '지방 자치 단체의 권한을 폐지하고 중앙 집권을 강화하기 위함이다.'
        ],
        explanation: '입법부(국회), 행정부(정부), 사법부(법원)가 서로 견제와 균형을 이룸으로써 권력 남용을 막고 기본권을 수호한다.',
        wrongAnalysis: '효율성/권력 집중을 목적으로 오해하는 선지 배치.'
      },
      {
        stem: '다음 사례에서 나타나는 시장 가격 변동 요인과 결과로 옳은 것은?',
        passage: '올여름 극심한 폭염으로 배추 생산량이 크게 감소한 반면, 김장철을 맞아 배추를 찾는 소비자는 늘어났다.',
        correct: '공급 감소와 수요 증가가 동시에 발생하여 배추의 균형 가격이 상승한다.',
        distractors: [
          '공급 증가와 수요 감소로 인해 배추의 균형 가격이 하락한다.',
          '공급은 불변이고 수요만 감소하여 거래량이 감소한다.',
          '가격이 하락하여 시장에 배추의 초과 공급이 발생한다.',
          '생산 비용 감소로 인해 배추의 균형 가격이 변동 없이 유지된다.'
        ],
        explanation: '생산량 감소는 공급 곡선의 좌측 이동(공급 감소), 소비자 증가는 수요 곡선의 우측 이동(수요 증가)을 유발해 균형 가격이 상승한다.',
        wrongAnalysis: '수요와 공급의 이동 방향을 반대로 해석하는 오류를 오답으로 구성함.'
      }
    ],
    서술형: [
      {
        stem: '[가상 자료] B시는 도심의 교통 혼잡과 대기 오염을 줄이기 위해 평일 출퇴근 시간대 승용차 진입을 제한하고 대중교통 환승 할인을 확대하는 정책을 시행하려 한다. 이 정책의 긍정적 효과와 예상되는 시민 불편(또는 한계)을 각각 1가지씩 서술하시오.',
        passage: null,
        answer: '긍정적 효과: 도심 차량 통행량 감소로 대기 오염 물질 배출이 줄고 대중교통 이용률이 높아진다. 예상되는 한계: 자가용 출퇴근 시민이나 대중교통 접근성이 낮은 외곽 지역 주민의 이동 불편이 발생할 수 있다.',
        explanation: '정책의 환경적·교통적 편익과 함께 형평성·접근성 측면의 보완 필요성을 균형 있게 서술해야 한다.',
        wrongAnalysis: '긍정적 효과만 서술하고 한계/불편 측면을 누락하거나 편향된 주장을 서술하는 경우 감점.',
        rubric: [
          { step: '1단계(긍정적 효과)', criteria: '교통 혼잡 완화 또는 대기 오염 감소 효과를 근거와 함께 서술함', ratio: 0.5 },
          { step: '2단계(불편/한계점)', criteria: '자가용 이용자 불편 또는 외곽 지역 대중교통 접근성 문제를 서술함', ratio: 0.5 }
        ],
        keywords: ['대기 오염', '교통 혼잡', '대중교통', '불편']
      }
    ]
  }
};

// Only explicitly reviewed unit/type pairs can generate an exam.
const UNIT_TEMPLATES = {
  MA: {
    '[9수01-01]': { 객관식: { kind: 'math', grade: 1, difficulty: '하' } },
    '[9수02-01]': { 서술형: { kind: 'math', grade: 1 } },
    '[9수02-11]': { 객관식: { kind: 'math', grade: 2 }, 서술형: { kind: 'math', grade: 2 } },
    '[9수03-13]': { 객관식: { kind: 'pythagoras' }, 서술형: { kind: 'pythagoras' } }
  },
  SC: {
    '[9과03-01]': { 객관식: { kind: 'science', grade: 1 } },
    '[9과09-01]': { 서술형: { kind: 'science', grade: 2 } },
    '[9과13-01]': { 서술형: { kind: 'science', grade: 1 } },
    '[9과15-01]': { 객관식: { kind: 'science', grade: 2 } },
    '[9과16-01]': { 서술형: { kind: 'science', grade: 3 } },
    '[9과18-01]': { 객관식: { kind: 'science', grade: 3 } }
  }
};

function supportedTypes(subject, code) {
  return Object.keys(UNIT_TEMPLATES[subject]?.[code] || {});
}

// The legacy key selects content; it is not a published achievement standard.
const OFFICIAL_STANDARD = {
  '2022': {
    MA: {
      '[9수01-01]': '9수01-01', '[9수02-01]': '9수02-04',
      '[9수01-05]': '9수01-06', '[9수02-06]': '9수02-08~10',
      '[9수02-08]': '9수02-11~13',
      '[9수02-11]': { unit: '9수02-14~18', 객관식: '9수02-16', 서술형: '9수02-16' },
      '[9수03-08]': '9수03-09~11', '[9수03-11]': '9수03-12~14',
      '[9수03-13]': '9수03-15', '[9수04-03]': '9수04-05~06'
    },
    SC: {
      '[9과03-01]': '9과06-02', '[9과09-01]': '9과14-02',
      '[9과13-01]': '9과08-01', '[9과15-01]': '9과03-03',
      '[9과16-01]': '9과16-03·04', '[9과18-01]': '9과19-03'
    }
  },
  '2015': {
    MA: {
      '[9수01-01]': '9수01-01', '[9수02-01]': '9수02-05',
      '[9수01-05]': '9수01-06', '[9수02-06]': '9수02-06~08',
      '[9수02-08]': '9수02-09~11',
      '[9수02-11]': { unit: '9수03-04~08', 객관식: '9수03-06', 서술형: '9수03-06' },
      '[9수03-08]': '9수04-10~12', '[9수03-11]': '9수04-13~15',
      '[9수03-13]': '9수04-16', '[9수04-03]': '9수05-04~05'
    }
  }
};

function displayStandard(subject, unitKey, version, type) {
  const record = OFFICIAL_STANDARD[String(version).slice(0,4)]?.[subject]?.[unitKey];
  const code = typeof record === 'object' ? record[type || 'unit'] : record;
  return code ? `[${code}]` : '공식 코드 미확인';
}

function pythagorasQuestion(number, type, difficulty, variantSeed) {
  const triples = [[3,4,5], [5,12,13], [8,15,17], [7,24,25], [20,21,29], [12,35,37], [9,40,41], [28,45,53], [11,60,61], [16,63,65]];
  const variant = number - 1 + variantSeed;
  const [a,b,c] = triples[variant % triples.length].map(n => n * (1 + Math.floor(variant / triples.length)));
  const sq = x => x*x;
  const calc = `${a}² + ${b}² = ${sq(a)+sq(b)} = ${c}²`;
  const numeric = (stem, domain, target, distractors, explanation, proof, diagram) => {
    const {choices,answer} = shuffleChoices(`${target} cm`, distractors.map(([n]) => `${n} cm`));
    const distractorReasons = Object.fromEntries(distractors.map(([n,why]) => [`${n} cm`, why]));
    return { stem, domain, target, choices, answer, explanation, proof, diagram, distractorReasons,
      wrongAnalysis: '선택한 오답을 기준으로 어떤 식을 세웠는지 돌아보세요.', rubric: [] };
  };
  const result = (stem, domain, correct, distractors, explanation, proof) => ({
    stem, domain, ...shuffleChoices(correct, distractors.map(([answer]) => answer)),
    explanation, proof, distractorReasons: Object.fromEntries(distractors),
    wrongAnalysis: '변의 길이 자체가 아니라 제곱의 관계를 비교해야 합니다.', rubric: []
  });
  if (type === '객관식') {
    if (difficulty === '하' && number % 2) {
      return numeric(`직각을 끼는 두 변이 ${a}cm, ${b}cm인 직각삼각형의 빗변은 몇 cm인가?`, '기본 계산', c,
        [[a+b,'두 변의 길이를 그대로 더함'],[sq(c),'제곱근을 구하지 않음'],[b-a,'두 변의 길이를 그대로 뺌'],[a*b,'두 변의 길이를 곱함']],
        `${calc}이므로 빗변은 ${c}cm이다.`, {kind:'hypot',a,b,c});
    }
    if (difficulty === '하') {
      const correct = '빗변 길이의 제곱은 나머지 두 변 길이의 제곱의 합이다.';
      return result(`가장 긴 변이 ${c}cm인 직각삼각형에서 항상 성립하는 관계는?`, '개념 이해', correct,
        [['빗변 길이는 나머지 두 변 길이의 합이다.','길이와 제곱의 관계를 혼동함'],
         ['빗변 길이의 제곱은 나머지 두 변 길이의 제곱의 곱이다.','덧셈 대신 곱셈으로 이해함'],
         ['빗변 길이의 제곱은 나머지 두 변 길이의 제곱의 차이다.','빗변을 구할 때 뺄셈을 사용함'],
         ['세 변의 길이의 제곱은 모두 같다.','직각삼각형과 정삼각형을 혼동함']],
        '직각을 마주 보는 빗변의 제곱이, 직각을 끼는 두 변의 제곱의 합이다.', {kind:'hypot', a,b,c, correct});
    }
    if (difficulty === '중' && number % 2) {
      return numeric(`그림의 삼각형 ABC는 A에서 직각이다. AB가 ${a}cm, BC가 ${c}cm일 때 AC의 길이는?`, '도형 해석·적용', b,
        [[c-a,'길이를 그대로 뺌'],[a+c,'두 길이를 그대로 더함'],[sq(b),'제곱근을 구하지 않음'],[sq(a)+sq(c),'빗변을 구하는 식을 잘못 적용함']],
        `직각을 마주 보는 BC가 빗변이므로 AC² = ${c}² − ${a}² = ${sq(b)}. 따라서 AC는 ${b}cm이다.`,
        {kind:'leg',a,b,c}, {ab:a,bc:c});
    }
    if (difficulty === '중') {
      const correct = '직각삼각형이다. 짧은 두 변의 제곱의 합이 가장 긴 변의 제곱과 같다.';
      return result(`세 변이 ${b}cm, ${c}cm, ${a}cm인 삼각형에 대한 옳은 판단은?`, '정리의 역·판별', correct,
        [['직각삼각형이다. 가장 긴 변이 있기만 하면 된다.','가장 긴 변이 있다는 사실을 판별 근거로 삼음'],
         ['직각삼각형이 아니다. 짧은 두 변 길이의 합은 가장 긴 변과 다르다.','길이의 합을 비교함'],
         ['직각삼각형이 아니다. 가장 짧은 변을 빗변으로 계산해야 한다.','빗변을 잘못 판단함'],
         ['각도가 주어지지 않아 판단할 수 없다.','세 변만으로 판별할 수 있는 정리의 역을 적용하지 못함']],
        `${calc}이다. 피타고라스 정리의 역에 따라 직각삼각형이다.`, {kind:'hypot',a,b,c,correct});
    }
    return numeric(`가로가 ${a}cm이고 대각선이 ${c}cm인 직사각형을 한 바퀴 둘러싸는 테이프 길이는?`, '두 단계 문제 해결', 2*(a+b),
      [[a+b,'가로·세로를 한 번씩만 더함'],[2*(a+c),'대각선을 세로로 사용함'],[2*(c-a+a),'세로를 대각선에서 가로를 뺀 값으로 잘못 계산함'],[2*(a+sq(b)),'세로의 제곱을 세로 길이로 사용함']],
      `세로는 √(${c}² − ${a}²) = ${b}cm이므로 둘레는 2 × (${a} + ${b}) = ${2*(a+b)}cm이다.`, {kind:'perimeter',a,b,c});
  }

  const mark = (step,criteria,ratio) => ({step,criteria,ratio});
  if (difficulty === '하') {
    return {
      stem: `직각삼각형 ABC에서 A가 직각이고 AB=${a}cm, AC=${b}cm이다. 빗변의 이름, 구하는 식, 길이를 차례로 쓰시오.`,
      domain:'기본 계산·설명', choices:[], answer:`BC, ${c} cm`, explanation:`BC가 직각을 마주 보는 변이고 ${calc}이므로 BC=${c}cm이다.`,
      wrongAnalysis:'빗변 판별과 식을 따로 채점합니다.',
      rubric:[mark('빗변 찾기','BC를 빗변으로 확인함',.2),mark('식과 계산',`BC² = ${a}² + ${b}²를 세우면 이 단계 절반, 계산까지 맞으면 전부`,.5),mark('결론',`길이 ${c}cm를 씀. 단위만 누락하면 이 단계 절반`,.3)],
      markingNote:'풀이 없이 정답만 쓰면 확인 가능한 단계만 채점합니다. 같은 근거의 다른 풀이도 인정합니다.', proof:{kind:'hypot',a,b,c}
    };
  }
  if (difficulty === '중') {
    return {
      stem:`세 변이 ${b}cm, ${c}cm, ${a}cm인 삼각형이 직각삼각형인지 판별하시오. 가장 긴 변과 두 제곱의 비교를 밝혀 설명하시오.`,
      domain:'정리의 역·판별', choices:[], answer:'직각삼각형이다.', explanation:`가장 긴 변은 ${c}cm이고 ${calc}이다. 따라서 피타고라스 정리의 역으로 직각삼각형이다.`,
      wrongAnalysis:'세 변의 길이가 주어지면 가장 긴 변의 제곱을 나머지 두 제곱의 합과 비교합니다.',
      rubric:[mark('판별 기준',`가장 긴 변 ${c}cm를 찾음`,.2),mark('계산',`${a}² + ${b}²와 ${c}²를 비교하는 식만 맞으면 이 단계 절반, 계산까지 맞으면 전부`,.4),mark('근거와 결론','두 값이 같아 직각이라는 이유와 결론을 설명함. 판단만 쓰면 이 단계의 1/4',.4)],
      markingNote:'정리의 이름이 없어도 동일한 수학적 근거를 밝히면 인정합니다.',proof:{kind:'hypot',a,b,c}
    };
  }
  const non = c+1;
  return {
    stem:`세 변이 ${a}cm, ${b}cm, ${c}cm인 삼각형 P와 세 변이 ${a}cm, ${b}cm, ${non}cm인 삼각형 Q가 있다. 민수는 “짧은 두 변이 같으므로 둘 다 직각삼각형이다”라고 말했다. 두 삼각형을 각각 판별하고 민수의 주장이 잘못된 이유를 설명하시오.`,
    domain:'비교·오류 논박', choices:[], answer:'P는 직각삼각형, Q는 직각삼각형이 아니다.',
    explanation:`P는 ${calc}이고 피타고라스 정리의 역이 성립한다. Q는 ${a}² + ${b}² = ${sq(c)}이지만 ${non}² = ${sq(non)}이므로 직각삼각형이면 성립해야 할 등식을 만족하지 않는다.`,
    wrongAnalysis:'두 변만 같아서는 충분하지 않습니다. 삼각형별로 가장 긴 변까지 비교해야 합니다.',
    rubric:[mark('판별 기준','가장 긴 변의 제곱과 나머지 두 변의 제곱의 합을 비교하겠다고 설명함',.2),mark('P와 Q를 각각 검산','P와 Q 각각 절반. 각 경우 식만 맞고 계산이 틀리면 그 몫의 절반',.4),mark('결론 및 반박','P와 Q의 올바른 판단은 각각 이 단계의 1/4. 두 변만으로는 부족하다는 근거 설명은 나머지 절반',.4)],
    markingNote:'결론만 쓰면 마지막 단계의 해당 몫만 인정합니다. 넓이 관계 등 동등한 정당화도 인정합니다.',proof:{kind:'contrast',a,b,c,non}
  };
}

function buildQuestionItem({ number, subject, grade, unitObj, difficulty, type, score, sourceId, curriculumVersion, variantSeed = 0 }) {
  const template = UNIT_TEMPLATES[subject]?.[unitObj.code]?.[type];
  if (!template) throw new Error(`${unitObj.unit}: ${type} 문항 준비 중입니다.`);
  const templateDifficulty = template.kind === 'pythagoras' ? difficulty : (template.difficulty || '하');
  const payload = template.kind === 'pythagoras'
    ? pythagorasQuestion(number, type, templateDifficulty, variantSeed)
    : template.kind === 'science'
      ? generateScienceQuestion(template.grade, unitObj, templateDifficulty, type, variantSeed)
      : generateMathQuestion(template.grade, unitObj, templateDifficulty, type, variantSeed);

  return {
    number,
    unit: unitObj.unit,
    code: displayStandard(subject, unitObj.code, curriculumVersion, type),
    unitKey: unitObj.code,
    standard: unitObj.standard,
    domain: unitObj.domain,
    type,
    difficulty: templateDifficulty,
    minutes: template.kind === 'pythagoras' ? ({하:1,중:2,상:3}[templateDifficulty] + (type === '서술형' ? 2 : 0)) : (type === '서술형' ? 4 : 2),
    score,
    sourceId,
    templateCode: unitObj.code,
    ...payload,
    rubric: addRubricPoints(payload.rubric, score)
  };
}


// 정수 문항수 난이도 배분 (하/중/상)
function allocateDifficulties(totalCount, goalMode) {
  let ratios = { 하: 0.4, 중: 0.4, 상: 0.2 };
  if (goalMode === 'target60') ratios = { 하: 0.6, 중: 0.3, 상: 0.1 };
  if (goalMode === 'advanced') ratios = { 하: 0.2, 중: 0.4, 상: 0.4 };

  const low = Math.round(totalCount * ratios.하);
  const mid = Math.round(totalCount * ratios.중);
  let high = totalCount - low - mid;
  if (high < 0) high = 0;

  const list = [];
  for (let i = 0; i < low; i++) list.push('하');
  for (let i = 0; i < mid; i++) list.push('중');
  for (let i = 0; i < high; i++) list.push('상');
  while (list.length < totalCount) list.push('중');
  return list.slice(0, totalCount);
}

// 총점 100점 정확히 배분 (객관식 70점, 서술형 30점 기본 / 문항수 비율에 맞춰 정수 조정)
function allocateScores(mcCount, essayCount, mcTarget = 70, essayTarget = 30) {
  const distribute = (count, target) => {
    if (count <= 0) return [];
    const base = Math.floor(target / count);
    const rem = target % count;
    const arr = [];
    for (let i = 0; i < count; i++) {
      arr.push(base + (i < rem ? 1 : 0));
    }
    return arr;
  };

  if (mcCount === 0 && essayCount === 0) return { mcScores: [], essayScores: [] };
  if (essayCount === 0) return { mcScores: distribute(mcCount, 100), essayScores: [] };
  if (mcCount === 0) return { mcScores: [], essayScores: distribute(essayCount, 100) };

  // 기본 20문항/5문항이면 70/30, 비율이 크게 다르면 비례 배분하되 기본값 존중
  const mcScores = distribute(mcCount, mcTarget);
  const essayScores = distribute(essayCount, essayTarget);
  return { mcScores, essayScores };
}

function generateExam(input) {
  const region = (input.region || '대구').trim();
  const schoolName = (input.schoolName || 'GN중학교').trim();
  const year = Number(input.year || 2026);
  const grade = Number(input.grade || 2);
  const semester = Number(input.semester || 1);
  const subject = (input.subject || 'MA').toUpperCase();
  const examType = input.examType || '중간고사';
  const publisherId = (input.publisher || 'standard').trim();
  const publisherProfile = getPublisherProfile(publisherId, subject);
  const textbook = (input.textbook || publisherProfile.name).trim();
  const goalMode = input.goalMode || 'standard'; // standard | target60 | advanced
  const customScope = (input.scope || '').trim();
  const isFreeSemester = Boolean(input.isFreeSemester);

  const mcCount = Math.max(0, Math.min(40, Number(input.mcCount ?? 20)));
  const essayCount = Math.max(0, Math.min(15, Number(input.essayCount ?? 5)));
  const totalCount = mcCount + essayCount;
  const durationMinutes = Number(input.durationMinutes || 45);

  const hasPastYear1 = Boolean(input.hasPastYear1);
  const hasPastYear2 = Boolean(input.hasPastYear2);
  const hasScope = Boolean(input.hasScope);
  const hasEvalPlan = Boolean(input.hasEvalPlan);

  // AX-02: 교육과정 버전 판별
  const curriculumVersion = resolveCurriculumVersion(year, grade);
  // AX-04 & 자료 등급
  const dataGradeInfo = resolveDataGrade({ hasPastYear1, hasPastYear2, hasScope, hasEvalPlan });
  const skillInfo = SKILL_DESCRIPTIONS[subject]?.[grade] || { code: `${subject}-0${grade}`, topics: '' };
  const subjectRule = SKILL_DESCRIPTIONS[subject]?.rule || '';

  // 단원 목록 확보
  const allUnits = CURRICULUM_UNITS[subject]?.[grade]?.[semester] || [];
  const indices = Array.isArray(input.selectedUnitIndices) ? [...new Set(input.selectedUnitIndices.map(Number))] : [];
  if (!indices.length || indices.some((idx) => !Number.isInteger(idx) || !allUnits[idx])) {
    throw new Error('출제할 단원을 하나 이상 선택해 주세요.');
  }
  if (!Number.isInteger(mcCount) || !Number.isInteger(essayCount) || totalCount < 1) throw new Error('출제 문항 수를 확인해 주세요.');
  const activeUnits = indices.map((idx) => allUnits[idx]);
  const duration = durationMinutes;
  if (!Number.isInteger(duration) || duration < 1 || duration > 240) throw new Error('시험 시간을 1~240분 사이 정수로 입력해 주세요.');
  const requestedTypes = [['객관식',mcCount],['서술형',essayCount]];
  const customPlan = Array.isArray(input.unitPlan);
  let slots = [];
  if (customPlan) {
    const plan = new Map(input.unitPlan.map(r => [Number(r.index), r]));
    if (plan.size !== indices.length || indices.some(idx => !plan.has(idx))) {
      throw new Error('출제 설계표는 선택한 단원마다 문항 수를 입력해 주세요.');
    }
    for (const [type,count] of requestedTypes) {
      const counts = indices.map(idx => Number(plan.get(idx)[type === '객관식' ? 'mc' : 'essay']));
      if (counts.some(n => !Number.isInteger(n) || n < 0 || n > 40) || counts.reduce((a,b)=>a+b,0) !== count) {
        throw new Error(`설계표의 ${type} 합계가 위에서 설정한 ${count}문항과 일치해야 합니다.`);
      }
      counts.forEach((n,i)=>{for(let j=0;j<n;j++) slots.push({type,unit:activeUnits[i]});});
    }
  } else {
    const missing = activeUnits.flatMap(u => requestedTypes
      .filter(([type,count]) => count > 0 && !supportedTypes(subject,u.code).includes(type))
      .map(([type]) => `${u.unit} (${type})`));
    if (missing.length) throw new Error(`문항 준비 중: ${missing.join(', ')}. 다른 단원 문제로 대체하지 않습니다.`);
    slots = Array.from({length:totalCount},(_,i)=>({type:i<mcCount?'객관식':'서술형',unit:activeUnits[i%activeUnits.length]}));
  }
  const unsupported = slots.filter(({unit,type})=>!supportedTypes(subject,unit.code).includes(type));
  if (unsupported.length) throw new Error(`문항 준비 중: ${[...new Set(unsupported.map(({unit,type})=>`${unit.unit} (${type})`))].join(', ')}. 다른 단원 문제로 대체하지 않습니다.`);
  if (activeUnits.some(u => !slots.some(slot=>slot.unit.code===u.code))) throw new Error('선택한 모든 단원에 한 문항 이상 배정해 주세요.');
  const mcPoints = mcCount && essayCount ? Number(input.mcPoints ?? 70) : (mcCount ? 100 : 0);
  if (!Number.isInteger(mcPoints) || mcPoints < mcCount || 100-mcPoints < essayCount) throw new Error('유형별 배점은 각 문항에 최소 1점씩 배정되도록 입력해 주세요.');

  const scopeStatus = '선택 단원 · 학교 시험 범위 미검증';
  const scopeText = activeUnits.map((u) => u.unit).join(', ');

  // AX-01~05: 자료 근거표
  const todayStr = new Date().toISOString().slice(0, 10);
  const evidenceTable = [
    {
      id: 'SRC-01',
      step: 'AX-01 학교 정보공시',
      title: `${region} ${schoolName} 교수학습 및 평가계획`,
      url: 'https://www.schoolinfo.go.kr/',
      checkedAt: todayStr,
      status: hasEvalPlan ? '사용자 표시(원문 미확인)' : '미확보(표준형 적용)',
      permission: '공공누리 / 학교알리미 공개자료'
    },
    {
      id: 'SRC-02',
      step: 'AX-02 국가교육과정',
      title: `NCIC ${curriculumVersion} 중학교 ${SUBJECT_NAMES[subject]} 성취기준`,
      url: 'https://www.ncic.re.kr/',
      checkedAt: todayStr,
      status: '교과별 확인된 코드만 표시(학교 범위 미검증)',
      permission: '국가교육과정정보센터 공개 고시'
    },
    {
      id: 'SRC-03',
      step: 'AX-04 기출분석(직전 1년)',
      title: `${year - 1}학년도 ${schoolName} ${grade}학년 ${semester}학기 ${examType}`,
      url: '합법적 공개자료 검색 기준',
      checkedAt: todayStr,
      status: hasPastYear1 ? '사용자 표시(원문 미확인)' : '미확보(빈도 추정 금지)',
      permission: hasPastYear1 ? '학교 공개 기출' : '비공개·유출 자료 사용 금지'
    },
    {
      id: 'SRC-04',
      step: 'AX-04 기출분석(직전 2년)',
      title: `${year - 2}학년도 ${schoolName} ${grade}학년 ${semester}학기 ${examType}`,
      url: '합법적 공개자료 검색 기준',
      checkedAt: todayStr,
      status: hasPastYear2 ? '사용자 표시(원문 미확인)' : '미확보(빈도 추정 금지)',
      permission: hasPastYear2 ? '학교 공개 기출' : '비공개·유출 자료 사용 금지'
    },
    {
      id: 'SRC-05',
      step: '교과서·출판사 성향',
      title: `${publisherProfile.name} (${SUBJECT_NAMES[subject]}) 출제 성향 및 단원별 참고 기준`,
      url: '내장 출판사 성향 프로파일',
      checkedAt: todayStr,
      status: publisherProfile.id === 'standard' ? '표준형 적용' : '출판사 성향 반영',
      permission: '교과서 단원 성향 참고용(원문 복제 금지 준수)'
    }
  ];

  // AX-06: 난이도 및 배점 배분
  const difficulties = allocateDifficulties(totalCount, goalMode);
  const { mcScores, essayScores } = allocateScores(mcCount, essayCount, mcPoints, 100-mcPoints);

  const questions = [];
  for (let i = 0; i < totalCount; i++) {
    const isEssay = i >= mcCount;
    const type = isEssay ? '서술형' : '객관식';
    const score = isEssay ? essayScores[i - mcCount] : mcScores[i];
    const unitObj = slots[i].unit;
    const difficulty = difficulties[i];
    const sourceId = '내장 예제';

    const q = buildQuestionItem({
      number: i + 1,
      subject,
      grade,
      unitObj,
      difficulty,
      type,
      score,
      sourceId,
      curriculumVersion,
      variantSeed: 0
    });
    questions.push(q);
  }

  // AX-07 & AX-08: 자동 품질 검수
  const verification = verifyExam({ questions, activeUnits, subject, examType });

  return {
    id: `exam_${Date.now()}`,
    createdAt: new Date().toISOString(),
    notice: '본 시험지는 명도재 교육 AX 스킬집 규정에 따라 생성된 [예상문제]입니다. 실제 학교 시험과 다를 수 있으며 개인정보를 수집하지 않습니다.',
    meta: {
      region,
      schoolName,
      year,
      grade,
      semester,
      subject,
      subjectName: SUBJECT_NAMES[subject],
      skillCode: skillInfo.code,
      skillTopics: skillInfo.topics,
      subjectRule,
      examType: isFreeSemester ? `${examType} (자유학기 단원 형성평가 대체)` : examType,
      isFreeSemester,
      textbook,
      publisherProfile,
      curriculumVersion,
      goalMode,
      durationMinutes,
      totalCount,
      mcCount,
      essayCount,
      totalScore: questions.reduce((acc, q) => acc + q.score, 0),
      scopeStatus,
      scopeText,
      scopeMemo: customScope,
      scopeCodes: activeUnits.map((u) => u.code),
      scopeVersion: 3,
      customPlan,
      estimatedMinutes: questions.reduce((n,q)=>n+q.minutes,0),
      mcPoints, essayPoints: 100-mcPoints
    },
    dataGrade: dataGradeInfo,
    evidenceTable,
    questions,
    verification
  };
}

function addRubricPoints(rubric, score) {
  if (!rubric?.length) return [];
  const raw = rubric.map(r => r.ratio * score * 10);
  const allocated = raw.map(Math.floor);
  const order = raw.map((n,i) => i).sort((a,b) => (raw[b]-allocated[b])-(raw[a]-allocated[a]));
  const remaining = score * 10 - allocated.reduce((a,b)=>a+b,0);
  for (let i=0;i<remaining;i++) allocated[order[i % order.length]]++;
  return rubric.map((r,i) => ({...r, points:allocated[i]/10}));
}

function verifyProof(q) {
  const f = q.proof;
  if (!f) return null;
  const {a,b,c} = f;
  if (a*a+b*b !== c*c || !(a+b>c && c>b && b>a)) return false;
  if (f.kind === 'contrast') return f.non < a+b && f.non*f.non !== a*a+b*b;
  if (q.type !== '객관식') return true;
  const expected = f.correct || `${f.kind === 'leg' ? Math.sqrt(c*c-a*a) : f.kind === 'perimeter' ? 2*(a+Math.sqrt(c*c-a*a)) : Math.sqrt(a*a+b*b)} cm`;
  return q.choices.filter(c => c === expected).length === 1 && q.choices[q.answer-1] === expected;
}

function verifyExam({ questions, activeUnits = [], subject }) {
  const totalScore = questions.reduce((sum, q) => sum + q.score, 0);
  const mcValid = questions
    .filter((q) => q.type === '객관식')
    .every((q) => Array.isArray(q.choices) && q.choices.length === 5 && new Set(q.choices).size === 5 && q.answer >= 1 && q.answer <= 5);
  const essayValid = questions
    .filter((q) => q.type === '서술형')
    .every((q) => Array.isArray(q.rubric) && q.rubric.length > 0 && Math.abs(q.rubric.reduce((n,r)=>n+r.points,0)-q.score)<1e-7);
  const selectedCodes = new Set(activeUnits.map((u) => u.code));
  const seenCodes = new Set(questions.map((q) => q.unitKey));
  const scopeValid = selectedCodes.size > 0 &&
    [...selectedCodes].every((code) => seenCodes.has(code)) &&
    questions.every((q) => selectedCodes.has(q.unitKey) && q.templateCode === q.unitKey &&
      supportedTypes(subject, q.unitKey).includes(q.type));

  const validatedProofs = questions.map(verifyProof).filter(x => x !== null);
  const noBadProof = validatedProofs.every(Boolean);
  const checks = [
    { name: '배점 합계 100점 검증', passed: totalScore === 100, detail: `현재 총점: ${totalScore}점` },
    { name: '선택 단원과 문항 유형 대조', passed: scopeValid, detail: '프로그램의 단원별 문항 틀과 대조합니다. 학교 범위나 공식 성취기준 적합성을 인증하지 않습니다.' },
    { name: '객관식 선지 형식 및 정답 번호', passed: mcValid, detail: '선지 5개, 문구 중복 여부 및 정답 번호 형식 확인' },
    { name: '서술형 핵심어·부분점수 채점표', passed: essayValid, detail: '모든 서술형 문항 단계별 부분점수 기준 포함' },
    { name: '피타고라스 정답·수치 검산', passed: validatedProofs.length > 0 && noBadProof, detail: validatedProofs.length ? `${validatedProofs.length}문항 계산 조건과 정답을 검산했습니다. 서술형의 표현과 판별 근거는 교사 확인이 필요합니다.` : '이 검산이 적용되는 문항이 없습니다.' },
    { name: '출제자 외 독립 인적 검수', passed: false, detail: '미검수 (최종 사용 전 교사·검수자 확인 필요)' }
  ];

  return {
    passedAllAuto: totalScore === 100 && mcValid && essayValid && scopeValid && noBadProof,
    checks
  };
}

function regenerateSingleQuestion(exam, questionNumber) {
  if (exam.meta.scopeVersion !== 3) throw new Error('이전 시험지는 범위가 검증되지 않았습니다. 새로 출제해 주세요.');
  const idx = exam.questions.findIndex((q) => q.number === Number(questionNumber));
  if (idx === -1) return null;
  const oldQ = exam.questions[idx];
  const seed = Math.floor(Math.random() * 100) + 1;
  const unitObj = {
    unit: oldQ.unit,
    code: oldQ.unitKey,
    standard: oldQ.standard,
    domain: oldQ.domain
  };
  const newQ = buildQuestionItem({
    number: oldQ.number,
    subject: exam.meta.subject,
    grade: exam.meta.grade,
    unitObj,
    difficulty: oldQ.difficulty,
    type: oldQ.type,
    score: oldQ.score,
    sourceId: oldQ.sourceId,
    curriculumVersion: exam.meta.curriculumVersion,
    variantSeed: seed
  });
  exam.questions[idx] = newQ;
  exam.verification = verifyExam({ questions: exam.questions, subject: exam.meta.subject, activeUnits: exam.meta.scopeCodes.map((code) => ({ code })) });
  return { exam, updatedQuestion: newQ };
}

// AX-09 & AX-10: 오답 분석, 보완 문항 재출제 및 학부모 학습진단
function diagnoseAndRemediate(exam, responses) {
  if (exam.meta.scopeVersion !== 3) throw new Error('이전 시험지는 범위가 검증되지 않았습니다. 새로 출제해 주세요.');
  // responses: { [questionNumber]: { studentAnswer: number|string, earnedScore?: number } }
  let totalEarned = 0;
  const itemResults = [];
  const weakMap = new Map();

  for (const q of exam.questions) {
    const resp = responses[q.number] || {};
    let earned = 0;
    let isCorrect = false;
    let errorType = '정상';

    if (q.type === '객관식') {
      const chosen = Number(resp.studentAnswer);
      isCorrect = chosen === q.answer;
      earned = isCorrect ? q.score : 0;
      if (!isCorrect) {
        if (!chosen) errorType = '미응답';
        else if (q.distractorReasons?.[q.choices[chosen-1]]) errorType = '가능한 오답 원인: ' + q.distractorReasons[q.choices[chosen-1]];
        else if (q.domain.includes('계산')) errorType = '계산·부호 오류';
        else if (q.domain.includes('자료') || q.domain.includes('실험')) errorType = '자료해석 오류';
        else errorType = '개념·선지 오독';
      }
    } else {
      const rawScore = Number(resp.earnedScore ?? 0);
      earned = Math.max(0, Math.min(q.score, rawScore));
      isCorrect = earned === q.score;
      if (!isCorrect) {
        errorType = earned === 0 ? '핵심 개념 미서술' : '서술 근거 일부 누락';
      }
    }

    totalEarned += earned;
    itemResults.push({
      number: q.number,
      unit: q.unit,
      code: q.code,
      domain: q.domain,
      type: q.type,
      maxScore: q.score,
      earnedScore: earned,
      isCorrect,
      errorType
    });

    if (!isCorrect) {
      const key = `${q.code}|${q.unit}`;
      if (!weakMap.has(key)) {
        weakMap.set(key, { code: q.code, unit: q.unit, standard: q.standard, domain: q.domain, unitKey: q.unitKey, count: 0, errorTypes: new Set(), sampleQ: q });
      }
      const entry = weakMap.get(key);
      entry.count += 1;
      entry.errorTypes.add(errorType);
    }
  }

  // 취약 성취기준별 동일 성취기준 보완 문항 생성 (최대 5문항)
  const remediationQuestions = [];
  let remIdx = 1;
  for (const entry of weakMap.values()) {
    if (remIdx > 5) break;
    const remQ = buildQuestionItem({
      number: remIdx,
      subject: exam.meta.subject,
      grade: exam.meta.grade,
      unitObj: { unit: entry.unit, code: entry.unitKey, standard: entry.standard, domain: entry.domain },
      difficulty: entry.sampleQ.difficulty,
      type: entry.sampleQ.type,
      score: entry.sampleQ.score,
      sourceId: 'AX-09 보완출제',
      curriculumVersion: exam.meta.curriculumVersion,
      variantSeed: remIdx + 10
    });
    remediationQuestions.push(remQ);
    remIdx += 1;
  }

  // AX-10: 학부모 학습진단 리포트
  const weakAreas = Array.from(weakMap.values()).map((w) => ({
    unit: w.unit,
    code: w.code,
    wrongCount: w.count,
    errorTypes: Array.from(w.errorTypes)
  }));

  const parentReport = {
    title: `${exam.meta.schoolName} ${exam.meta.grade}학년 ${exam.meta.semester}학기 ${exam.meta.subjectName} 학습진단 리포트`,
    disclaimer: '본 진단은 예상문제 연습 결과에 기반한 학습 참고 자료이며, 실제 학교 성적을 예측하지 않습니다. 개인정보는 저장·수집하지 않습니다.',
    summary: `총 ${exam.meta.totalScore}점 만점 중 ${totalEarned}점 (${Math.round((totalEarned / exam.meta.totalScore) * 100)}%)을 획득하였습니다.`,
    weakAreas,
    nextPlan: weakAreas.length === 0
      ? '전 영역에서 우수한 성취를 보였습니다. 심화 서술형 문항과 시간 배분(45분) 연습을 유지하세요.'
      : weakAreas.map((w, i) => `${i + 1}. [${w.unit}] (${w.errorTypes.join(', ')}) — 성취기준 ${w.code} 핵심 개념 복습 후 아래 보완 문항을 재풀이하세요.`)
  };

  return {
    totalEarned,
    totalMax: exam.meta.totalScore,
    itemResults,
    weakAreas,
    remediationQuestions,
    parentReport
  };
}



  global.ExamStudioCore = {
    SUBJECT_NAMES: SUBJECT_NAMES,
    SKILL_DESCRIPTIONS: SKILL_DESCRIPTIONS,
    CURRICULUM_UNITS: CURRICULUM_UNITS,
    PUBLISHERS: PUBLISHERS,
    getPublisherProfile: getPublisherProfile,
    generateExam: generateExam,
    supportedTypes: supportedTypes,
    displayStandard: displayStandard,
    regenerateSingleQuestion: regenerateSingleQuestion,
    diagnoseAndRemediate: diagnoseAndRemediate
  };
})(window);
