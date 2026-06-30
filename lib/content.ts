/**
 * 포트폴리오 콘텐츠 데이터
 * --------------------------------------------------------------------------
 * 이 파일 하나만 수정하면 사이트 전체 내용이 바뀝니다.
 * (마인크래프트 섹션 등 "추가 예정" 항목은 placeholder 표시를 두었습니다.)
 */

export const profile = {
  name: "이민건",
  nameEn: "Mingeon Lee",
  role: "AI 개발자",
  // 한 줄 핵심 소개
  tagline: "외부 서버 없이 현장에서 동작하는 LLM·RAG 시스템을 만듭니다.",
  // Hero 보조 설명
  intro:
    "동아대학교 AI학과 4학년. 보안과 프라이버시가 중요한 환경에서도 클라우드에 의존하지 않고 똑똑하게 동작하는 온디바이스 AI에 집중하고 있습니다.",
  status: "국내 IT 기업 취업·인턴 준비 중",
  university: "동아대학교 AI학과",
  grade: "4학년 재학 중",
  location: "부산, 대한민국",
  email: "mingun56@gmail.com",
  github: "https://github.com/alsrjs951",
} as const;

/** Hero에 표시되는 핵심 관심 분야 */
export const focusAreas = ["온디바이스 AI", "LLM", "RAG", "정보 검색 (IR)"];

/** Hero 우측 비주얼: 실제로 구현한 RAG 검색 파이프라인 흐름 */
export const pipeline = {
  caption: "내가 구현한 RAG 검색(Retrieval) 파이프라인",
  steps: [
    { label: "BM25 + Dense", sub: "Hybrid Search" },
    { label: "RRF Fusion", sub: "결과 융합" },
    { label: "Cross-Encoder", sub: "Rerank" },
    { label: "LLM Filter", sub: "관련성 검증" },
    { label: "Answer", sub: "근거 기반 답변" },
  ],
};

export const about = {
  paragraphs: [
    "중학생 때 마인크래프트 플러그인을 만들며 처음 코드를 작성했습니다. '내가 만든 것이 실제로 동작한다'는 그때의 즐거움이 지금까지도 저를 개발로 이끄는 원동력입니다.",
    "동아대학교 AI학과에서 LLM과 RAG, 그리고 외부 서버 없이 로컬에서 동작하는 온디바이스 AI에 집중하고 있습니다. 보안과 프라이버시가 중요한 공공·기업 환경에서, 클라우드에 의존하지 않고도 똑똑하게 동작하는 AI 시스템에 관심이 많습니다.",
    "졸업 프로젝트에서는 공공 민원 AI 시스템의 검색(Retrieval) 파이프라인을 직접 설계·구현하며, '검색 품질이 곧 답변 품질을 결정한다'는 것을 체감했습니다. 모델을 가져다 쓰는 것을 넘어, 시스템이 왜 그렇게 동작하는지 파고드는 것을 좋아합니다.",
  ],
  facts: [
    { label: "소속", value: "동아대학교 AI학과" },
    { label: "학년", value: "4학년 (2027 졸업 예정)" },
    { label: "관심 분야", value: "온디바이스 RAG · LLM" },
    { label: "위치", value: "부산, 대한민국" },
  ],
};

export type SkillGroup = { title: string; items: string[] };

export const skillGroups: SkillGroup[] = [
  { title: "Languages", items: ["Python", "Java", "C", "C++"] },
  {
    title: "AI · RAG",
    items: [
      "PyTorch",
      "Transformers",
      "sentence-transformers",
      "LangChain",
      "ChromaDB",
      "BM25 (bm25s)",
      "Ollama",
      "scikit-learn",
    ],
  },
  { title: "Backend", items: ["FastAPI", "Pydantic", "Uvicorn"] },
  { title: "Web · 협업", items: ["React", "Next.js", "TypeScript", "Git / GitHub"] },
  { title: "기타", items: ["kiwipiepy (한국어 형태소)", "pytest", "Linux"] },
];

export type Project = {
  title: string;
  titleEn?: string;
  type: string;
  status: string;
  period?: string;
  description: string;
  role?: string;
  highlights: string[];
  stack: string[];
  note?: string;
  repo?: string;
  repoUrl?: string;
};

export const projects: Project[] = [
  {
    title: "AI 민원 처리 시스템",
    titleEn: "On-Device Civil Affairs AI System",
    type: "졸업 팀 프로젝트",
    status: "진행 중",
    period: "2026 ~",
    description:
      "민원 데이터를 구조화하고, 유사 민원 검색과 RAG 기반 답변 초안 생성을 지원하며, 공공기관 담당자가 민원 급증·반복 패턴을 관제할 수 있도록 돕는 로컬 중심(온디바이스) 민원 AI 시스템입니다.",
    role: "RAG 파이프라인의 검색(Retrieval) 파트 담당",
    highlights: [
      "BM25(bm25s)와 Dense 임베딩(ChromaDB) 검색을 RRF로 융합한 하이브리드 검색 파이프라인 구현",
      "Cross-Encoder 재순위(Rerank)와 LLM 관련성 필터를 더해 검색 정확도 향상",
      "질의 복잡도에 따라 검색 전략을 바꾸는 적응형 라우터(Adaptive Router) 설계",
      "kiwipiepy 기반 한국어 토크나이징으로 한국어 민원 검색 품질 개선",
      "ARES-lite 기반 평가 프레임워크로 검색·답변 품질을 정량 측정",
    ],
    stack: [
      "Python",
      "FastAPI",
      "ChromaDB",
      "sentence-transformers",
      "LangChain",
      "BM25 (bm25s)",
      "kiwipiepy",
      "Ollama",
      "PyTorch",
      "pytest",
    ],
    note: "외부 클라우드 없이 Ollama 로컬 LLM(EXAONE 3.5)으로 동작하는 온디바이스 설계",
    repo: "Hangi-n42/Civil-Complaints-System",
    repoUrl: "https://github.com/Hangi-n42/Civil-Complaints-System",
  },
  {
    title: "상담메이트 AI",
    titleEn: "SupportMate AI",
    type: "개인 프로젝트",
    status: "진행 중",
    description:
      "한국어 고객 문의를 자동 분류하고, 유사 Q/A 검색으로 상담원에게 답변 초안을 추천하는 고객센터 Copilot입니다. 완전 자동 응답이 아닌, 상담원을 보조하는 Human-in-the-loop 방식으로 설계했습니다.",
    role: "기획 · 설계 · 개발 (개인)",
    highlights: [
      "문의 의도 분류 · 감성 분석 · 유사 Q/A 검색 · 답변 추천을 하나의 파이프라인으로 구성",
      "공통 Protocol 인터페이스로 규칙 기반 → 머신러닝 → 임베딩/벡터 DB까지 단계적 고도화가 가능하도록 설계",
      "FastAPI 백엔드 + Streamlit 데모로 즉시 실행 가능한 MVP 스캐폴드 구축",
      "RAG · LLM 기반 답변 생성으로 확장 진행 예정",
    ],
    stack: ["Python", "FastAPI", "Streamlit", "scikit-learn", "pytest", "ruff"],
    note: "현재 MVP 스캐폴드 단계 · RAG/LLM 고도화 진행 중",
    repo: "alsrjs951/SupportMate-AI",
    repoUrl: "https://github.com/alsrjs951/SupportMate-AI",
  },
];

/**
 * 마인크래프트 섹션 — 개발의 시작점이자 원동력.
 * TODO(이민건): 아래 cards의 details 배열에 구체적인 내용을 채워주세요.
 */
export const minecraft = {
  intro:
    "제 개발의 시작은 게임이었습니다. 중학생 때 마인크래프트 플러그인 개발을 처음 접하며 개발자의 세계에 입문했고, 그 경험은 지금까지도 다른 개발 공부를 '지루한 일'이 아니라 즐거운 도전으로 느끼게 해주는 소중한 원동력입니다.",
  cards: [
    {
      tag: "개발의 시작",
      title: "플러그인 개발",
      description:
        "중학생 때 시작한 첫 개발 경험. 서버 플러그인을 직접 만들며 프로그래밍에 입문했고, '코드로 무언가를 만드는 즐거움'을 처음 알게 되었습니다.",
      status: "상세 내용 추가 예정",
      details: [
        // TODO: 예) "만든 플러그인 이름 / 기능",
        // TODO: 예) "사용 언어 · API (Java + Spigot/Bukkit/Paper)",
        // TODO: 예) "관련 GitHub 레포 링크",
      ] as string[],
    },
    {
      tag: "준비 중",
      title: "서버 운영",
      description:
        "곧 새로운 마인크래프트 서버를 운영할 계획입니다. '현대 시대의 회사'를 컨셉으로 한 서버를 기획·준비하고 있습니다.",
      status: "준비 중 · 상세 내용 추가 예정",
      details: [
        // TODO: 예) "서버 컨셉 상세 · 콘텐츠 기획",
        // TODO: 예) "사용 기술 · 운영 규모",
        // TODO: 예) "오픈 일정 / 서버 주소",
      ] as string[],
    },
  ],
  footnote: "이 섹션은 계속 업데이트됩니다.",
};

export type Experience = {
  period: string;
  title: string;
  org: string;
  description: string;
  tag?: string;
};

export const experiences: Experience[] = [
  {
    period: "4학년 · 2026 ~",
    title: "졸업 프로젝트 — 공공 민원 온디바이스 RAG 시스템",
    org: "동아대학교 AI학과 · 팀 프로젝트",
    description:
      "팀으로 진행 중인 졸업 작품에서 RAG 검색(Retrieval) 파이프라인을 담당하고 있습니다. 하이브리드 검색·재순위·적응형 라우팅을 직접 구현하며 검색 품질 개선에 집중하고 있습니다.",
    tag: "진행 중",
  },
  {
    period: "3학년",
    title: "팀 프로젝트 수업 — 관광지 추천 웹사이트 개발",
    org: "동아대학교 AI학과",
    description:
      "첫 팀 프로젝트로 관광지 추천 웹사이트를 개발했습니다. 결과물 자체보다, 처음으로 팀을 이뤄 GitHub 기반 협업 워크플로우(브랜치·PR·코드 리뷰)에 익숙해진 것이 가장 큰 수확이었습니다.",
    tag: "첫 팀 협업",
  },
];

export const education = {
  school: "동아대학교",
  major: "AI학과",
  period: "2021.03 ~ 2027.02 (졸업 예정)",
  detail: "4학년 재학 중 · 온디바이스 AI, LLM, RAG 중심으로 학습하고 있습니다.",
  location: "부산",
};

export type Credential = {
  title: string;
  issuer: string;
  detail: string;
  highlight?: string;
};

export const credentials: Credential[] = [
  {
    title: "TOPCIT 정기평가",
    issuer: "과학기술정보통신부 · 23회 정기평가",
    detail: "IT 비즈니스 역량 종합 평가",
    highlight: "682점 · 수준 4",
  },
  {
    title: "정보처리기능사",
    issuer: "한국산업인력공단 (국가기술자격)",
    detail: "정보처리 분야 국가기술자격 취득",
  },
];
