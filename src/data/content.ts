export type TopicOption =
  | '직장 내 관계'
  | '커리어 전환'
  | '리더십'
  | '기타';

export interface ProgramItem {
  id: string;
  number: string;
  title: string;
  summary: string;
  topicValue: TopicOption;
  target: string;
  coreQuestions: string[];
  outcome: string;
}

export interface ApproachStep {
  number: string;
  title: string;
  duration: string;
  description: string;
}

export interface CredentialGroup {
  category: string;
  items: string[];
}

export type InsightCategory =
  | '커리어·전환'
  | '상사·조직 관계'
  | '의사결정·실행 전략';

export const BLOG_MAIN_URL = 'https://blog.naver.com/yourthinkingpartner/';

export interface InsightArticle {
  id: string;
  category: InsightCategory;
  title: string;
  summary: string;
  /**
   * 각 카드의 네이버 블로그 포스팅 주소 (발행 예정 글은 빈 문자열 가능)
   */
  blogUrl: string;
  featuredInAll?: boolean;
  featuredOrder?: number;
  isComingSoon?: boolean;
}

export const BRAND_ASSETS = {
  heroImage: '/src/assets/images/hero_executive_study_1796205042699.jpg',
  partnerPortrait: '/assets/aistudio/_____2026-11-16_082044_936767bc.png',
  approachImage: '/src/assets/images/approach_clarity_composition_1796205042726.jpg',
};

export const HERO_CONTENT = {
  subLabel: 'Complexity to Clarity',
  headline: '커리어의 기로와 복잡한 관계 속에서,\n현재 상황을 진단하고 실행 전략을 설계합니다.',
  lead:
    '겉도는 위로나 뜬구름 잡는 조언이 아닙니다. 현재 놓인 일터의 상황과 조건을 냉철하게 짚어내고, 흔들리지 않는 판단 기준과 당장 실행할 수 있는 현실적인 대안을 세우는 1:1 전략 파트너십입니다.',
  messageBanner: {
    eyebrow: 'FIRST STEP TO CLARITY',
    urgencyLine1: '혼자 껴안고 버티는 동안,',
    urgencyLine2: '시간과 유리한 타이밍은 조용히 빠져나갑니다.',
    prompt:
      '감정 소모와 망설임이 길어질수록 선택지는 좁아집니다. 20~30분 사전 대화로 지금 겪고 있는 문제의 본질이 무엇인지 짚어보고, 1+3 전략 설계가 지금 나에게 필요한 방식인지 함께 판단해 보세요.',
    checkpoints: [
      '지금 가장 먼저 풀어야 할 고민의 실체 짚기',
      '당장 급한 일과 뒤로 미뤄도 될 변수의 구분',
      '1+3 전략 설계가 지금 나에게 맞는지 적합성 확인',
    ],
    ctaLabel: '사전 대화 신청하기',
    reassurance: '등록 강요 없이 필요 여부만 함께 판단합니다.',
  },
};

export const VALUE_PILLARS = [
  {
    index: '01',
    title: '판단의 명료함',
    description:
      '복잡하게 얽힌 감정의 실타래를 풀어내고, 지금 결정해야 할 핵심 쟁점과 따져볼 리스크를 가려내 흔들리지 않는 판단 기준을 세웁니다.',
  },
  {
    index: '02',
    title: '관계 주도권 회복',
    description:
      '상사·팀원·유관 부서의 입장과 속내를 정확히 읽고, 감정 소모 없이 내 입장을 분명히 전달하며 일의 주도권을 되찾는 대화 전략을 세웁니다.',
  },
  {
    index: '03',
    title: '커리어 선택의 기준',
    description:
      '눈앞의 답답함을 피하려는 임시방편이 아니라, 내 시장 가치와 다음 단계까지 내다보고 이직·잔류·전환의 분명한 선택지를 확정합니다.',
  },
];

export const PROGRAMS: ProgramItem[] = [
  {
    id: 'career-transition',
    number: '01',
    title: '커리어 전환 판단과 단계별 실행 전략',
    summary:
      '이직·퇴사·직무 전환의 기로에서 혼자만의 생각에 갇히지 않고, 지금 옮겼을 때 얻을 이득과 감수할 대가를 객관적으로 따져 납득할 수 있는 결론과 실행 계획을 만듭니다.',
    topicValue: '커리어 전환',
    target: '뚜렷한 방향 없이 답답함에 떠밀려 움직이기보다, 나만의 커리어 기준에 따라 결정을 내리고 단계별 실행 계획까지 세우고 싶은 직장인',
    coreQuestions: [
      '지금의 막막함은 회사를 옮겨야 풀리는 문제인가, 현재 자리에서 역할을 조정해 풀 문제인가?',
      '이직과 잔류 중 방향을 정했다면, 지금 당장 할 일부터 6~12개월 후의 전환 단계까지 어떤 순서로 밟아갈지 정리되어 있는가?',
    ],
    outcome: '이직·잔류 선택 기준표 및 당장 시작하는 단계별 실행 우선순위',
  },
  {
    id: 'workplace-relationship',
    number: '02',
    title: '상사·팀원 관계 및 조직 내 소통 전략',
    summary:
      '상사 보고·설득이 겉돌거나 팀원 관리와 타 부서 조율에 에너지를 빼앗기는 상황을 짚어냅니다. 나의 소통 패턴과 상대와의 상호작용을 객관적으로 점검해, 감정 소모 없이 원하는 합의를 이끌어내는 대화·협상 전략을 만듭니다.',
    topicValue: '직장 내 관계',
    target: '까다로운 상사 대응, 팀원과의 호흡 문제, 부서 간 이견 조율 때문에 정작 본업에 집중하기 어려운 실무 리더·직장인',
    coreQuestions: [
      '반복되는 소통의 막힘은 상대의 성향 때문인가, 나의 소통 방식과 전달 순서에서 비롯된 것인가?',
      '불필요한 감정 마찰은 줄이면서 내 입장을 분명히 전달하고 필요한 협조를 끌어낼 대화 전략은 무엇인가?',
    ],
    outcome: '나의 소통 패턴 점검 및 핵심 이해관계자별 실전 대화·협상 순서',
  },
  {
    id: 'new-role-strategy',
    number: '03',
    title: '새로운 역할 앞에서의 전략과 포지셔닝',
    summary:
      '승진·리더 보임·새 조직 합류 앞에서 예전 실무 방식 그대로 버티기보다, 달라진 책임과 기대에 맞춰 빠르게 입지를 굳히는 리더십 기준과 초기 90일 실행 우선순위를 세웁니다.',
    topicValue: '리더십',
    target: '승진이나 역할 확대로 책임은 커졌는데, 어디에 힘을 싣고 어떻게 자리 잡아야 할지 고민되는 신임·전환기 리더',
    coreQuestions: [
      '실무자로서 인정받던 방식 중 과감히 내려놓고, 리더로서 새로 세워야 할 판단 기준은 무엇인가?',
      '경영진의 기대와 팀원의 신뢰를 동시에 얻어 역할 초기 90일 안에 주도권을 잡을 핵심 과제는 무엇인가?',
    ],
    outcome: '새 역할에 맞는 리더십 포지셔닝 정의 및 역할 초기 90일 실행 우선순위',
  },
];

export const APPROACH_PREWORK = {
  badge: 'PRE-WORK',
  subtitle: '사전 준비',
  title: '사전 맥락 정리',
  description:
    '본 세션 전 이메일로 사전 질문을 보내 현황을 미리 파악하고, 필요 시 FIRO-B · Birkman · TKI 진단을 함께 진행합니다. 1세션을 시작하기 전에 이미 핵심 쟁점이 압축되어 첫 시간부터 곧바로 본론으로 들어갑니다.',
};

export const APPROACH_STEPS: ApproachStep[] = [
  {
    number: '01',
    title: '상황 진단 및 핵심 쟁점·선택지 정리',
    duration: '90분',
    description:
      '일터의 맥락과 주변 관계·현실 조건을 짚어낸 뒤, 핵심 쟁점을 가르고 비교 가능한 선택지로 좁혀냅니다.',
  },
  {
    number: '02',
    title: '실행 전략 및 행동 시나리오 확정',
    duration: '60분',
    description:
      '좁혀진 선택지별 득실과 리스크를 따져 결론을 내리고, 바로 움직일 수 있는 대화·행동 시나리오와 실행 계획을 확정합니다.',
  },
  {
    number: '03',
    title: '실행 점검 및 계획 수정',
    duration: '60분',
    description:
      '실제 현장에서 움직여 본 뒤 나타난 변수와 반응을 점검하고, 계획과 다음 행동을 현실에 맞게 수정합니다.',
  },
];

export const APPROACH_OPTIONAL_EXTENSIONS = [
  {
    title: '1:1 코칭',
    description:
      '1+3 전략 설계와는 별개로 1:1 코칭으로 먼저 시작하실 수 있으며, 1+3 전략 설계를 마친 뒤 지속적인 실행 습관 정착과 심화 탐색을 위해 1:1 연계 코칭으로 이어가실 수도 있습니다. 구체적인 진행 방식은 사전 대화나 과정 완료 후 별도 안내를 통해 조율합니다.',
  },
];

export const PARTNER_PRINCIPLES = [
  {
    title: '판단과 강요 없는 수평적 파트너십',
    description:
      '정답을 일방적으로 내리거나 특정 선택을 떠밀지 않습니다. 날카로운 질문과 현실적인 기준을 통해 스스로 납득하고 밀고 나갈 수 있는 결론을 세우도록 돕습니다.',
  },
  {
    title: '현재 진단과 미래 실행 집중',
    description:
      '지나간 일을 되풀이해 곱씹는 데 시간을 쓰지 않습니다. 지금 서 있는 지점을 냉철하게 짚고, 앞으로 움직일 현실적 선택지와 실행 순서를 설계하는 데 집중합니다.',
  },
  {
    title: '철저한 비밀 보장',
    description:
      '대화에서 나눈 조직 내부 사정, 인물 정보, 커리어 고민은 어떤 형태로도 외부에 공개되거나 활용되지 않습니다. 오직 내 편에서 마음 놓고 속내를 꺼내며 판단을 정리할 수 있는 독립된 공간입니다.',
  },
];

export interface AcademicRecord {
  degree: string;
  institution: string;
}

/**
 * [Credentials Data]
 * 추후 대표 파트너의 성함, 경력, 보유 자격, 학력 등을 손쉽게 수정할 수 있도록 구조화되어 있습니다.
 */
export const CREDENTIALS_PROFILE = {
  eyebrow: 'CREDENTIALS',
  name: '박원영 (Wonyoung Park)',
  role: 'Partner In Thinking',
  headline: '23년 다국적 기업 현장 경험과\n코칭·진단 전문성을 결합한\n실행 중심 전략 파트너',
  summary:
    '23년간 다국적 기업 현업 리더십과 임원급 의사결정 현장을 거치며 비즈니스가 실제로 움직이는 원리와 선택에 따른 손익을 직접 다뤄왔습니다.\n거창한 이론이 아니라 현업에서 바로 써먹을 수 있는 현실적 전략과 흔들리지 않는 판단 기준을 함께 만듭니다.',
  highlightStats: [
    { label: '다국적 기업·조직 현장 실전 경력', value: '23 Years' },
    { label: '핵심 전문 영역', value: '비즈니스 시스템·조직 관계,\n리더십 및 변화 관리' },
    { label: '파트너십 방식', value: '1:1 비공개 전략 세션' },
  ],
  credentialGroups: [
    {
      category: 'Field Experience · 조직 및 비즈니스 실전 경력',
      items: [
        '생명과학·소비재·의료·식음료 등 다국적 기업에서 23년간 인사이트, 브랜드·전략 및 변화 관리 리딩',
        '다국적 기업 임원(조직·전략 자문 역할)으로서 조직의 핵심 의사결정 지원 및 리더십·이해관계 조율',
        '유관 부서 간 이해충돌을 풀어내는 협업 구조 설계와 현업 성과로 이어지는 실행 체계 구축',
      ],
    },
    {
      category: 'Certifications & Tools · 전문 코칭 및 진단 자격',
      items: [
        '전문 코칭 자격 보유 (Certified Associate Coach, KAC)',
        '조직·갈등·인간관계 진단 자격 보유 (Birkman®, TKI®, FIRO-B®)',
        '교육·퍼실리테이션 자격 보유:\nCertified Leader Championship Orientation Trainer & FTTE\u00A0Instructor',
        '문제해결 방법론 자격 보유:\nCertified Problem Solving Process Advanced Practitioner, Certified\u00A0Green\u00A0Belt',
      ],
    },
  ],
  academicSection: {
    category: 'Academic Background',
    items: [
      {
        degree: '건축학 학사',
        institution: '서울대학교',
      },
      {
        degree: 'Master of Science, Engineering & Project Management',
        institution: 'UC Berkeley',
      },
      {
        degree: '심리학 학사',
        institution: '중앙대학교',
      },
    ] as AcademicRecord[],
  },
};

export interface ClientOutcomeCase {
  context: string;
  role: string;
  before: string;
  after: string;
}

export const CLIENT_OUTCOME_CASES: ClientOutcomeCase[] = [
  {
    context: '관계 & 리더십',
    role: '글로벌 기업 임원',
    before:
      '조직 내 대인 관계와 팀 운영 과제 앞에서 감정 소모만 커지고, 어디서부터 문제를 풀어야 할지 막막했습니다.',
    after:
      '상대방의 행동 패턴과 조직 역학을 객관적으로 가려내 대응 기준을 세웠고, 핵심 안건을 짚어내는 대화 순서와 역할을 재정비해 불필요한 마찰 없이 팀 운영의 주도권을 되찾았습니다.',
  },
  {
    context: '커리어 전환 & 실행',
    role: '스타트업 창업 준비 중',
    before:
      '새로운 시작과 프로젝트를 앞두고 과거 경험에 발목이 잡힌 채 막연한 부담감으로 실행을 미루고 있었습니다.',
    after:
      '감당해야 할 현실 변수와 막연한 걱정을 구분해 의사결정 기준을 세우고, 지나간 경력을 다음 사업에 쓸 핵심 역량으로 재정리한 뒤 당장 검증할 1순위 실행 과제부터 곧바로 착수해 짧은 기간 안에 실질적인 진전을 만들었습니다.',
  },
];

export const INSIGHT_ARTICLES: InsightArticle[] = [
  // =========================================================================
  // ① 커리어·전환 (총 3개)
  // =========================================================================
  {
    id: 'workload-overload-dilemma',
    category: '커리어·전환',
    title: '일은 나한테만 몰리고 좋은 기회는 왜 비켜갈까? 직장인 업무 과부하와 커리어 딜레마',
    summary:
      '쌓이는 업무와 한정된 자원 앞에서 무작정 버티는 대신, 무엇을 남기고 무엇을 조정할지 우선순위를 다시 세우는 현실적인 선택 기준을 다룹니다.',
    blogUrl: 'https://blog.naver.com/yourthinkingpartner/224426979395',
    featuredInAll: true,
    featuredOrder: 1,
  },
  {
    id: 'how-to-start-hard-decisions',
    category: '커리어·전환',
    title: '어려운 결정을 시작하는 법',
    summary:
      '이직·전환·새 도전처럼 기회비용이 큰 결정일수록 완벽한 확신을 기다리다 멈추기 쉽습니다. 결정을 감당 가능한 작은 행동 단위로 나누어 먼저 움직이며 현실의 답을 구체화하는 법을 다룹니다.',
    blogUrl: 'https://blog.naver.com/yourthinkingpartner/224246641421',
  },
  {
    id: 'stay-or-leave-crossroads',
    category: '커리어·전환',
    title: '떠나야 할 때인가, 머물러야 할 때인가: 이직과 잔류의 기로에서',
    summary:
      '이직과 잔류의 기로에서 마음이 지치고 흔들릴 때, 먼저 숨을 고르며 현실의 변수를 차분히 구분해 보는 글입니다. 새 일 도전·매너리즘·관계 피로·성장 한계라는 갈림길 앞에서 떠밀린 반응이 아닌 나만의 판단 기준을 세우도록 돕습니다.',
    blogUrl: 'https://blog.naver.com/yourthinkingpartner/224503668014',
    featuredInAll: true,
    featuredOrder: 4,
  },

  // =========================================================================
  // ② 상사·조직 관계 (총 4개)
  // =========================================================================
  {
    id: 'upward-communication-ambiguous-orders',
    category: '상사·조직 관계',
    title: '상사의 모호한 지시, 실무자를 위한 스마트한 역방향 커뮤니케이션 법',
    summary:
      '불명확한 지시 앞에서 눈치와 추측으로 움직이기보다, 실행 전에 기대 결과와 우선순위를 명료하게 확인하고 맞물리는 역방향 소통 기준을 정리합니다.',
    blogUrl: 'https://blog.naver.com/yourthinkingpartner/224427004899',
    featuredInAll: true,
    featuredOrder: 2,
  },
  {
    id: 'working-with-incompetent-leader',
    category: '상사·조직 관계',
    title: '엇박자 나는 상사와 일하는 법: 중간관리자가 스스로를 지키는 3가지 현실 전략',
    summary:
      "바꿀 수 없는 상사의 역량에 에너지를 소모하기보다 내가 주도할 수 있는 일의 규칙을 만드는 전략을 제시합니다. '답 요청' 대신 '승인 구조' 만들기, 문서화·공식화로 경계 지키기, 전략적 네트워킹으로 입지를 넓히는 세 가지 방법을 다룹니다.",
    blogUrl: 'https://blog.naver.com/yourthinkingpartner/224438890917',
  },
  {
    id: 'communication-with-leader-evaluation',
    category: '상사·조직 관계',
    title: '리더와의 커뮤니케이션: 평가를 잘 받고 싶다면',
    summary:
      '리더가 놓치기 쉬운 중간 과정과 고민의 맥락을 짧고 명확하게 공유하는 소통 습관을 제안합니다. 5분 이내 간결한 진행 공유, 다른 의견 앞에서의 한 호흡 여유, 고민의 흔적을 담은 질문이 평가와 신뢰에 미치는 영향을 짚습니다.',
    blogUrl: 'https://blog.naver.com/yourthinkingpartner/224499327416',
  },
  {
    id: 'hr-true-role-workplace',
    category: '상사·조직 관계',
    title: '직장에서 척을 지지 말아야 할 부서: 인사(HR)의 진짜 역할',
    summary:
      '보상·육성·조직문화와 인사·평가 흐름에 맞닿아 있는 HR의 다각적 역할을 짚으며, 불필요한 감정 대립을 피하고 조직 맥락 속에서 현실적인 접점을 가져가야 할 이유를 다룹니다.',
    blogUrl: 'https://blog.naver.com/yourthinkingpartner/224499513365',
  },

  // =========================================================================
  // ③ 의사결정·실행 전략 (총 4개)
  // =========================================================================
  {
    id: 'why-problems-get-complex',
    category: '의사결정·실행 전략',
    title: '왜 문제는 계속 복잡해지는가, 그리고 어떻게 단순하게 볼 것인가',
    summary:
      '얽힌 변수와 이해관계 속에서 판단이 멈출 때, 감정의 소음을 걷어내고 핵심 쟁점과 선택지를 선명하게 구조화하는 사고 프레임을 다룹니다.',
    blogUrl: 'https://blog.naver.com/yourthinkingpartner/224231589774',
    featuredInAll: true,
    featuredOrder: 3,
  },
  {
    id: 'leader-imposter-syndrome-women',
    category: '의사결정·실행 전략',
    title: '리더와 가면 증후군 II - 왜 여성 리더에게 더 자주 나타날까',
    summary:
      '여성 리더에게 잦은 가면 증후군은 개인의 취약함보다 조직 내 기대 구조와 이중 잣대, 과도한 책임감·완벽주의가 맞물린 결과입니다. 증명의 굴레에 갇히기보다 외부 피드백과 역할 재정의를 통해 스스로를 소진시키지 않는 기준을 세우는 관점을 전합니다.',
    blogUrl: 'https://blog.naver.com/yourthinkingpartner/224218018533',
  },
  {
    id: 'preparation-vs-action-first',
    category: '의사결정·실행 전략',
    title: '준비가 먼저일까, 행동이 먼저일까',
    summary:
      "완벽한 준비가 될 때까지 기다리다 실행이 늦어지는 패턴을 짚고, 큰 톱니바퀴를 움직이기 위한 '가장 작은 톱니바퀴(작은 실행)'를 찾는 접근을 다룹니다. 지금 필요한 것이 추가 준비인지, 당장 가능한 작은 움직임인지 스스로 점검하게 합니다.",
    blogUrl: 'https://blog.naver.com/yourthinkingpartner/224224977184',
  },
  {
    id: 'leader-center-in-turmoil',
    category: '의사결정·실행 전략',
    title: '혼란의 시기에 리더가 중심을 지키기 위한 법',
    summary:
      '조직의 불확실성과 변화가 커질수록 흔들림은 팀 전체로 번지기 쉽습니다. 압박 속에서도 판단의 기준점을 세우고 일관된 방향을 유지하는 원칙을 살핍니다.',
    blogUrl: 'https://blog.naver.com/yourthinkingpartner/224356732184',
  },
];
