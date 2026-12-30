/** 채용 담당자에게 공개할 내용만 둔다. 팀 프로젝트는 본인 기여와 검증 범위를 구분한다. */
export const profile = {
  name: "이민건",
  nameEn: "Mingeon Lee",
  role: "AI Engineer",
  email: "mingun56@gmail.com",
  github: "https://github.com/alsrjs951",
  website: "https://portfolio-five-gold-43.vercel.app",
  summary:
    "지식그래프와 RAG로 업무에 필요한 근거를 찾고, AI가 내놓은 답을 검증합니다.",
};

const teamRepo = "https://github.com/Hangi-n42/AsterGraph";
// The team's default branch no longer contains the civil affairs workbench.
const civilRef = "9ddaf81eea8548777f6ac174e7fc3e4b49bbd069";
const clueRef = "e19c377a68d1687d54679118c045f864d8f7a3ca";
const groundTruth = "https://github.com/alsrjs951/groundtruth-check";

export const sources = {
  graph: teamRepo,
  graphReview: `${teamRepo}/pull/678`,
  news: "https://www.newsworks.co.kr/news/articleView.html?idxno=907412",
  roles: `https://github.com/Hangi-n42/Trustworthy_Clickbait_AI/blob/${clueRef}/docs/final_round/TEAM_EXECUTION_PLAN.md`,
  clue: `https://github.com/Hangi-n42/Trustworthy_Clickbait_AI/blob/${clueRef}/docs/final_round/evidence/IMPLEMENTATION.md`,
  evaluationCode: `${teamRepo}/commit/e77df6169e4630a1c95a44e99288412e1a9a3dc5`,
  civil: `${teamRepo}/tree/${civilRef}`,
  retrieval: `${teamRepo}/blob/${civilRef}/reports/retrieval/v3/ndcg_eval_civil.md`,
  routing: `${teamRepo}/blob/${civilRef}/docs/40_delivery/BE2_fixed_hybrid_search_answer_adaptive_handoff.md`,
  release: `${groundTruth}/releases/tag/v0.12.0`,
  stress: `${groundTruth}/blob/v0.12.0/examples/stress/README.md`,
};

export const projects = [
  {
    id: "astergraph",
    title: "AsterGraph",
    subtitle: "기업 지식그래프",
    kind: "졸업 팀 프로젝트",
    date: "2026.11",
    summary:
      "마트의 상품·행사·매장 정보를 지식그래프로 연결해 납품 변경의 영향과 답변에 쓰인 문서 버전을 추적합니다.",
    role: "원문과 관계 후보를 대조하고 오류를 수정한 뒤 승인 이력을 확인할 수 있는 시연용 검수 화면을 구현했습니다.",
    resultLabel: "시연 결과",
    highlight: "관계 후보 871건 중 테스트용 오류 1건을 수정하고",
    outcome: " 감귤 납품 중단의 영향을 받는 서면점과 해운대점을 찾았습니다.",
    stack: ["React", "TypeScript", "온톨로지", "Playwright"],
    detailTitle: "검수에서 조회까지",
    detail: [
      "팀은 원문 변경 시 영향을 받는 부분만 다시 구축하고, 저장한 답변에서 인용된 원문과 사용 버전까지 거슬러 올라갈 수 있는지 검증했습니다.",
      "별도 시연에서는 상품 목록, 행사 계획, 매장 배정표를 연결하면 공급사 18곳, 상품 386개, 행사 98개, 매장 13곳이 하나의 그래프를 이룹니다.",
      "감귤 상품에 잘못 연결된 행사 E-08을 원문 2행과 대조해 E-07로 수정해야 승인할 수 있게 했습니다. 이후 납품 중단 공지를 반영한 버전에서 서면점과 해운대점까지 근거를 따라갈 수 있습니다.",
    ],
    limit:
      "시연에 사용한 개체와 관계는 고정된 예시 자료입니다. 오류 1건을 의도적으로 넣어 승인 전에 걸러지는지 확인했습니다.",
    links: [
      { label: "팀 저장소", url: sources.graph },
      { label: "변경 이력 검증 기록", url: sources.graphReview },
    ],
  },
  {
    id: "clue",
    title: "CLUE",
    subtitle: "투자 뉴스 검증 AI",
    kind: "TRAITHON 2026 · 삼시세끼 팀",
    date: "2026.12",
    summary:
      "투자 뉴스 제목이 본문의 조건을 생략하거나 내용을 과장했는지 원문 근거와 함께 검토하는 서비스입니다.",
    role: "평가 데이터를 분할하고 기사 60건을 동료와 교차 검토했습니다. 자동 공개 정책을 비교하고 승인·철회 이력을 점검했습니다.",
    resultLabel: "팀 성과",
    highlight: "제2회 트라이톤 최종 6위.",
    outcome:
      " 자동 공개 정책이 놓친 고위험 사례 3건을 찾아냈습니다. 팀은 모든 기사를 사람이 먼저 검토하는 방침을 유지했습니다.",
    stack: ["Python", "A.X", "평가 데이터 설계", "오류 분석"],
    detailTitle: "자동 공개를 보류한 이유",
    detail: [
      "중복을 제거한 원문 그룹 1,040개를 용도별로 나눴습니다. 이 중 공통 표본 60건은 두 명이 각각 판정해 총 120건의 판단을 기록했습니다.",
      "기준을 정한 뒤 따로 남겨둔 기사 30건으로 정책을 한 번 검증했습니다. 오탐은 없었지만 파급력이 큰 사례 3건을 놓쳤고, 예상 검토 시간도 75분 한도를 넘었습니다.",
    ],
    limit:
      "최종 표본의 29건 일치는 두 검토자가 같은 판정을 내린 횟수입니다. 모델 정확도와는 별개의 지표입니다.",
    links: [
      { label: "결선 보도", url: sources.news },
      { label: "본선 역할 분담표", url: sources.roles },
      { label: "검증 보고서", url: sources.clue },
    ],
  },
  {
    id: "civil",
    title: "AI 민원 처리 시스템",
    subtitle: "온디바이스 RAG",
    kind: "졸업 팀 프로젝트",
    date: "2026.03 – 06",
    summary:
      "담당자가 유사 민원과 기존 답변을 찾아 답변 초안을 작성하도록 돕는 로컬 AI 시스템입니다.",
    role: "RAG 검색 파이프라인을 구현했습니다. BM25와 벡터 검색 결과를 RRF로 합치고, Kiwi로 조사를 분리해 검색 순위 변화를 비교했습니다.",
    resultLabel: "실험 결과",
    highlight: "하이브리드 검색 nDCG@10을 0.746에서 0.791로",
    outcome:
      " 높였습니다. 민원 9,132건에서 질의 100개의 검색 결과를 LLM으로 채점했습니다.",
    stack: ["Python", "ChromaDB", "BM25", "Kiwi", "FastAPI"],
    detailTitle: "검색 오류와 실험 조건",
    detail: [
      "‘도로법을’과 ‘도로법은’을 서로 다른 검색어로 처리하면서 관련 문서가 밀려났습니다. Kiwi로 조사와 핵심 단어를 분리한 뒤 같은 질의로 다시 검색했습니다.",
      "형태소 분석으로 새로 찾은 문서까지 관련성을 다시 채점한 뒤 상위 10개 문서의 순위를 비교했습니다. 어절 방식 대비 nDCG@10은 0.045 올랐습니다.",
      "질의의 주제와 복잡도에 따라 검색 방식을 고르는 라우터도 구현했습니다. 순위 개선 효과가 일관되지 않아 검색 방식은 고정하고, 주제와 복잡도는 답변 생성 단계에 전달하기로 했습니다.",
    ],
    limit:
      "이 실험은 검색 순위를 비교했습니다. 실제 민원 처리 시간과 최종 답변 품질은 평가 범위에서 제외했습니다.",
    decision: {
      label: "검색과 답변 생성의 역할을 나눈 이유",
      url: sources.routing,
    },
    links: [
      { label: "검색 실험 보고서", url: sources.retrieval },
      { label: "평가 코드", url: sources.evaluationCode },
      { label: "민원 시스템 코드", url: sources.civil },
    ],
  },
] as const;

export const extraProjects = [
  {
    id: "groundtruth",
    title: "GroundTruth Lab",
    kind: "오픈소스 · Python",
    role: "검색 결과의 순서와 문서 ID를 바꿔 재정렬 함수의 오류를 재현하는 도구를 만들고 MIT 라이선스로 배포했습니다.",
    outcome:
      "가상 도서관 예제에서 기본 테스트를 통과한 함수 3개 중 2개의 오류를 찾았습니다. 마지막 문서를 먼저 보여주는 함수는 216가지 순서 중 88가지에서 실패했습니다.",
    detailTitle: "순서별 실패 비교",
    detail:
      "가상 질의 3개에 후보 문서가 각각 3개씩 있습니다. 각 질의의 후보 순서를 바꿔 가능한 216개 조합을 모두 검사했습니다. 이 수치는 공개 예제에만 해당합니다.",
    rows: [
      ["마지막 문서 우선", "88 / 216"],
      ["특정 ID 우선", "24 / 216"],
      ["제목의 질의어 일치 우선", "0 / 216"],
    ],
    links: [
      { label: "공개 예제", url: sources.stress },
      { label: "v0.12.0 배포본", url: sources.release },
    ],
  },
  {
    id: "supportmate",
    title: "상담메이트 AI",
    kind: "개인 프로젝트 · FastAPI",
    role: "한국어 상담 문의 24만 건으로 17가지 의도를 분류하는 LinearSVC 모델을 학습하고, 유사 답변을 추천하는 API를 구현했습니다.",
    outcome:
      "별도 문의 6만 건에서 분류 정확도 88.1%, Macro-F1 0.757을 기록했습니다. 검색 실험에서는 답변을 보류해야 하는 질문 20건을 모두 걸러냈습니다.",
    detailTitle: "문의 분류와 답변 보류 평가",
    detail:
      "예시 Q&A 40건과 질문 105건으로 TF-IDF 검색을 평가했습니다. 답변 가능한 85건 중 81건은 상위 3개 안에 정답이 있었습니다. 나머지 20건은 권한이나 최신 정보 확인 등이 필요한 질문입니다.",
    rows: [
      ["보류 규칙 없음", "95.3% · 0/20"],
      ["점수 기준 0.2", "85.9% · 8/20"],
      ["유형별 보류 규칙", "95.3% · 20/20"],
    ],
    links: [],
  },
] as const;

export const skills = [
  ["검색·생성", "Python, PyTorch, LangChain, ChromaDB, BM25, Ollama"],
  ["모델 평가", "scikit-learn, nDCG, Recall@k, Macro-F1, pytest"],
  ["서비스 개발", "FastAPI, SQLite, React, Next.js, TypeScript, Playwright"],
  ["개발 환경", "Git, GitHub Actions, Linux, Java, C, C++"],
];

export const education = [
  ["동아대학교 AI학과", "2021.03 입학 · 2027.02 졸업 예정"],
  ["TOPCIT 정기평가", "제23회 · 682점 · 수준 4"],
  ["정보처리기능사", "한국산업인력공단"],
];
