/** 채용 담당자에게 공개할 내용만 둔다. 팀 프로젝트는 본인 기여와 검증 범위를 구분한다. */
export const profile = {
  name: "이민건",
  nameEn: "Mingeon Lee",
  role: "AI Engineer",
  email: "mingun56@gmail.com",
  github: "https://github.com/alsrjs951",
  website: "https://mingeonlee.vercel.app",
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
  graphDemo:
    "https://github.com/alsrjs951/AsterGraph-Front/blob/44b9ce816ed34c3195ec8b790d399766e5d05a2f/tests/knowledge.spec.ts",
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
    role: "시연용 검수·승인 화면 개발",
    problem:
      "감귤 납품 중단의 영향을 추적하는 시연에서 단감 행사를 준비하는 광안점이 연결됐습니다.",
    cause:
      "잘못 연결된 단감 행사 코드도 유효해 코드 목록만 확인해서는 원문과의 불일치를 찾을 수 없었습니다.",
    solution:
      "관계 후보를 원문과 나란히 보여 주고, 불일치를 수정해야 승인할 수 있는 검수 화면을 구현했습니다.",
    highlight:
      "시연용 관계 후보 871건에 의도적으로 넣은 오류 1건의 승인을 막았습니다.",
    outcome:
      "행사 코드를 고친 뒤 영향 매장 2곳(서면점·해운대점)을 확인했습니다.",
    stack: ["React", "TypeScript", "온톨로지", "Playwright"],
    detailTitle: "행사 코드에 따라 달라지는 매장",
    detail: [
      "시연에서는 상품 목록, 행사 계획, 매장 배정표를 연결했습니다. 감귤에 단감 행사 코드 E-08을 붙이면 매장 배정표에서 광안점으로 이어집니다.",
      "검수 화면에서 행사 계획 2행의 E-07로 고친 뒤 첫 버전을 승인했습니다. 공급사의 납품 중단 공지를 반영한 두 번째 버전에서는 서면점과 해운대점이 나오는지, 어떤 원문을 근거로 삼았는지 확인했습니다.",
      "팀은 원문 변경에 따라 일부 관계를 다시 구축하고 저장한 답변에서 당시의 문서 버전까지 추적하는 과정을 검증했습니다.",
    ],
    limit:
      "고정된 예시 자료로 잘못된 관계의 승인이 차단되는지, 수정 후 올바른 매장이 조회되는지 검증했습니다.",
    links: [
      { label: "팀 저장소", url: sources.graph },
      { label: "팀의 변경 이력 검증", url: sources.graphReview },
      { label: "시연 화면 테스트", url: sources.graphDemo },
    ],
  },
  {
    id: "clue",
    title: "CLUE",
    subtitle: "투자 뉴스 검증 AI",
    kind: "트라이톤 본선 · 삼시세끼 팀 6위",
    date: "2026.11 – 12",
    role: "평가 데이터 설계·정책 비교·감사",
    problem:
      "투자 뉴스의 과장된 제목에 AI가 자동으로 경고를 붙여도 되는지 판단해야 했습니다.",
    cause:
      "잘못 붙인 경고만 세면 투자 판단에 큰 영향을 줄 과장을 얼마나 놓쳤는지 알 수 없었습니다.",
    solution:
      "동료와 기사 60건을 각자 판정했습니다. 30건으로 두 정책을 정하고 나머지 30건에서 오탐과 미탐을 비교했습니다.",
    highlight: "두 정책 모두 고위험 기사 12건 중 3건을 놓쳤습니다.",
    outcome:
      "팀은 자동 공개를 보류하고 모든 기사를 사람이 먼저 검토하기로 했습니다.",
    stack: ["Python", "A.X", "평가 데이터 설계", "오류 분석"],
    detailTitle: "자동 공개를 보류한 근거",
    detail: [
      "유사 기사가 서로 다른 평가 단계에 중복으로 들어가지 않도록 원문을 1,040개 그룹으로 묶어 나눴습니다. 두 검토자의 판정은 정책 선택용 기사 30건 모두에서, 최종 검증용 기사 30건 중 29건에서 일치했습니다.",
      "한 정책은 정상 기사에 경고를 잘못 붙이는 일을 줄이는 데, 다른 정책은 파급력이 큰 과장을 놓치지 않는 데 초점을 뒀습니다. 두 정책 모두 사람이 단독으로 검토할 때보다 놓친 사례가 많았습니다.",
      "공개를 중지한 뒤 권한 없이 새로 확정된 건이 있는지 확인하고, 기존 판단과 철회 이력을 점검했습니다.",
    ],
    limit:
      "29/30은 두 검토자의 판정 일치 건수입니다. 검토 시간은 기사별 예상 시간을 합산한 값입니다.",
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
    role: "한국어 검색 파이프라인 개발·평가",
    problem:
      "유사 민원을 찾을 때 벡터 검색에 키워드 검색을 더하자 오히려 관련 문서의 순위가 낮아졌습니다.",
    cause:
      "BM25가 조사까지 포함해 어절 단위로 색인하면서 ‘도로법을’과 ‘도로법은’을 서로 다른 검색어로 처리했습니다.",
    solution:
      "두 검색 순위를 합치는 방식(RRF)은 고정하고 Kiwi로 조사를 분리했습니다. 민원 9,132건에서 같은 질의 100개로 비교했습니다.",
    highlight:
      "LLM 평가에서 하이브리드 검색의 nDCG@10이 0.746에서 0.791로 올랐습니다.",
    outcome: "벡터 단독 검색(0.789)과의 차이는 통계적으로 유의하지 않았습니다.",
    stack: ["Python", "ChromaDB", "BM25", "Kiwi", "FastAPI"],
    detailTitle: "같은 질의로 다시 평가한 방법",
    detail: [
      "형태소 분석을 적용한 뒤 상위 10개에 새로 들어온 문서 198건을 같은 기준으로 추가 채점했습니다. 미채점 문서를 무관한 문서로 간주하면 새 방식에 불리하기 때문입니다.",
      "어절 방식 대비 nDCG@10은 0.045 올랐습니다. 질의별 차이를 2,000회 재표집한 결과 95% 신뢰구간은 +0.024에서 +0.069였습니다.",
      "별도로 질의 주제와 복잡도에 따라 검색 방식을 바꾸는 라우터를 구현했습니다. 순위 개선이 일관되지 않아 검색 방식은 고정하고 주제와 복잡도는 답변 생성 단계에 전달하기로 했습니다.",
    ],
    limit:
      "LLM이 판정한 문서 관련성을 기준으로 검색 순위를 비교했습니다. 최종 답변의 품질과 민원 처리 시간은 측정하지 않았습니다.",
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

export const personalProject = {
  id: "groundtruth",
  title: "GroundTruth Lab",
  kind: "Python · MIT 라이선스",
  role: "오픈소스 검색 검증 도구 설계·배포",
  problem:
    "가상 도서관 검색에서 후보 문서의 순서만 바꿔도 정답이 상위 두 건에서 사라졌습니다.",
  cause:
    "입력 순서와 문서 ID가 고정돼 있어 내용 대신 위치나 ID에 의존하는 함수도 테스트를 통과했습니다.",
  solution:
    "후보 순서와 ID를 따로 바꿔 재검사하고, 실패한 입력을 회귀 테스트로 저장하는 도구를 만들었습니다.",
  highlight:
    "기본 테스트를 통과한 재정렬 함수 3개 중 2개에서 오류를 재현했습니다.",
  outcome:
    "문서 순서 216가지 중 위치 기준으로는 88번 실패했고, 제목 기준으로는 모두 통과했습니다.",
  detailTitle: "재정렬 기준별 실패 횟수",
  detail:
    "가상 도서관에서 질의 3개에 후보 문서를 각각 3개씩 배정했습니다. 질의마다 순서가 6가지여서 전체 조합은 216가지입니다. ID 변경 실험은 별도로 집계했습니다.",
  rows: [
    ["마지막 문서 우선", "88 / 216"],
    ["특정 ID 우선", "24 / 216"],
    ["제목의 질의어 일치 우선", "0 / 216"],
  ],
  links: [
    { label: "공개 예제", url: sources.stress },
    { label: "v0.12.0 배포본", url: sources.release },
  ],
} as const;

export const skills = [
  ["검색·생성", "Python, PyTorch, LangChain, ChromaDB, BM25, Ollama"],
  ["모델 평가", "scikit-learn, nDCG, Recall@k, Macro-F1, pytest"],
  ["서비스 개발", "FastAPI, SQLite, React, Next.js, TypeScript, Playwright"],
  ["개발 환경", "Git, GitHub Actions, Linux, Java, C, C++"],
];

export const education = [
  ["동아대학교 AI학과", "2021.03 입학 · 2027.02 졸업 예정"],
  ["TOPCIT 정기평가", "제23회 · 682점 · 수준 4"],
  ["프로그래밍기능사(구 정보처리기능사)", "한국산업인력공단"],
];
