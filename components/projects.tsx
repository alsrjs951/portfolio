import { ArrowDown, ArrowUpRight, ChevronDown } from "lucide-react";
import { projects, personalProject, profile } from "@/lib/content";

type Source = { readonly label: string; readonly url: string };

function Sources({ links }: { links: readonly Source[] }) {
  return links.map(({ label, url }) => (
    <a
      key={url}
      className="text-link"
      href={url}
      target="_blank"
      rel="noopener noreferrer"
    >
      {label} <ArrowUpRight size={15} aria-hidden />
    </a>
  ));
}

function GraphDemo() {
  return (
    <figure className="demo">
      <video
        controls
        muted
        playsInline
        preload="none"
        width={1920}
        height={1080}
        poster="/projects/astergraph.jpg"
        aria-label="AsterGraph 시연. 지식 구축부터 관계 검수, 변경 승인과 매장 조회까지"
        src="/projects/astergraph.mp4"
      >
        <a href="/projects/astergraph.mp4">시연 영상 열기</a>
      </video>
      <figcaption>
        <span>관계 검수와 납품 변경 시연 · 1분 · 무음</span>
        <a
          className="text-link"
          href="/projects/astergraph.mp4"
          target="_blank"
          rel="noopener noreferrer"
        >
          영상 열기 <ArrowUpRight size={15} />
        </a>
      </figcaption>
    </figure>
  );
}

function ReviewComparison() {
  return (
    <figure className="proof review">
      <figcaption>자동 공개 정책 검증 · 기사 30건</figcaption>
      <table>
        <caption className="sr-only">사람 검토와 두 정책의 오류 건수</caption>
        <thead>
          <tr>
            <th scope="col">오류 유형</th>
            <th scope="col">사람 단독</th>
            <th scope="col">두 정책 각각</th>
          </tr>
        </thead>
        <tbody>
          {[
            ["정상 기사 오탐", 15, 0],
            ["고위험 기사 미탐", 12, 3],
            ["저위험 기사 미탐", 3, 1],
          ].map(([label, total, misses]) => (
            <tr key={label}>
              <th scope="row">{label}</th>
              <td>0 / {total}</td>
              <td>
                {misses} / {total}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <p>
        두 정책 모두 예상 검토 시간이 <strong>82.82분</strong>으로, 한도인
        75분을 넘겼습니다.
      </p>
    </figure>
  );
}

function Ranking() {
  return (
    <figure className="proof ranking">
      <figcaption>
        검색 순위 품질 비교 <span>nDCG@10</span>
      </figcaption>
      {[
        { label: "어절 기반 하이브리드", score: 0.746 },
        { label: "벡터 단독", score: 0.789 },
        { label: "형태소 기반 하이브리드", score: 0.791 },
      ].map(({ label, score }) => (
        <div className="rank-row" key={label}>
          <div className="reading">
            <span>{label}</span>
            <b>{score}</b>
          </div>
          <div className="track" aria-hidden="true">
            <span style={{ width: `${score * 100}%` }} />
          </div>
        </div>
      ))}
      <p>
        관련 문서가 상위 10개 결과의 앞쪽에 나올수록 1에 가까워집니다. 어절을
        형태소로 바꾸자 점수가 0.045 올랐습니다.
      </p>
    </figure>
  );
}

const exhibits = {
  astergraph: GraphDemo,
  clue: ReviewComparison,
  civil: Ranking,
};

function ProjectStory({
  project,
}: {
  project: (typeof projects)[number] | typeof personalProject;
}) {
  return (
    <>
      <p className="project-meta">
        <strong>{project.role}</strong>
        <span>
          {project.kind}
          {"date" in project && ` · ${project.date}`}
        </span>
      </p>
      <dl className="contribution">
        <div>
          <dt>문제 발견</dt>
          <dd>{project.problem}</dd>
        </div>
        <div>
          <dt>원인 분석</dt>
          <dd>{project.cause}</dd>
        </div>
        <div>
          <dt>해결 방법</dt>
          <dd>{project.solution}</dd>
        </div>
        <div>
          <dt>정량적 검증</dt>
          <dd>
            <strong>{project.highlight}</strong> {project.outcome}
          </dd>
        </div>
      </dl>
    </>
  );
}

function Project({ project }: { project: (typeof projects)[number] }) {
  const Exhibit = exhibits[project.id];
  return (
    <article
      className="project"
      id={project.id}
      aria-labelledby={`${project.id}-title`}
    >
      <div>
        <h3 id={`${project.id}-title`}>
          {project.title} <span>{project.subtitle}</span>
        </h3>
        <ProjectStory project={project} />
        <p className="stack">{project.stack.join("  ·  ")}</p>
      </div>
      <Exhibit />
      <div className="proof-links">
        <details className="read-more">
          <summary>
            {project.detailTitle}
            <ChevronDown size={16} aria-hidden />
          </summary>
          <div className="detail-body">
            {project.detail.map((line) => (
              <p key={line}>{line}</p>
            ))}
            <p className="note">{project.limit}</p>
            {"decision" in project && <Sources links={[project.decision]} />}
          </div>
        </details>
        <div className="sources">
          <Sources links={project.links} />
          {project.id === "astergraph" && (
            <a
              className="text-link print-video"
              href={`${profile.website}/projects/astergraph.mp4`}
            >
              시연 영상
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

function OtherWork() {
  const p = personalProject;
  return (
    <section className="more-work split" id={p.id} aria-labelledby="more-title">
      <h2 id="more-title">개인 프로젝트</h2>
      <article className="additional" aria-labelledby={`${p.id}-title`}>
        <h3 id={`${p.id}-title`}>{p.title}</h3>
        <ProjectStory project={p} />
        <div className="proof-links">
          <details className="read-more">
            <summary>
              {p.detailTitle}
              <ChevronDown size={16} aria-hidden />
            </summary>
            <div className="detail-body">
              <p>{p.detail}</p>
              <table>
                <caption>재정렬 함수별 실패 횟수</caption>
                <thead>
                  <tr>
                    <th scope="col">순위 기준</th>
                    <th scope="col">실패 / 전체</th>
                  </tr>
                </thead>
                <tbody>
                  {p.rows.map(([label, value]) => (
                    <tr key={label}>
                      <th scope="row">{label}</th>
                      <td>{value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </details>
          <div className="sources">
            <Sources links={p.links} />
          </div>
        </div>
      </article>
    </section>
  );
}

export function Projects() {
  return (
    <div className="wrap">
      <section id="projects" aria-labelledby="projects-title">
        <div className="section-heading">
          <h2 id="projects-title">주요 프로젝트</h2>
          <nav aria-label="프로젝트 바로가기">
            {projects.map(({ id, title }) => (
              <a href={`#${id}`} key={id}>
                {title} <ArrowDown size={14} />
              </a>
            ))}
          </nav>
        </div>
        {projects.map((project) => (
          <Project project={project} key={project.id} />
        ))}
      </section>
      <OtherWork />
    </div>
  );
}
