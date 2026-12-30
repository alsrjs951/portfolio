import { ArrowDown, ArrowUpRight, ChevronDown } from "lucide-react";
import { projects, extraProjects, profile } from "@/lib/content";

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
      <figcaption>두 검토자의 기사 판정 일치도</figcaption>
      {[
        { label: "기준 설정", match: 30 },
        { label: "최종 검증", match: 29 },
      ].map(({ label, match }) => (
        <div key={label} className="review-group">
          <div className="reading">
            <span>{label}</span>
            <b>{match} / 30건 일치</b>
          </div>
          <div className="tiles" aria-hidden="true">
            {Array.from({ length: 30 }, (_, i) => (
              <span key={i} className={i < match ? "same" : "different"} />
            ))}
          </div>
        </div>
      ))}
      <p>두 사람이 각각 읽은 기사 60건 중 한 건에서만 의견이 달랐습니다.</p>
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
        관련 문서가 앞에 나올수록 1에 가까워집니다. 벡터 단독 검색과 형태소 기반
        검색 간 차이는 통계적으로 유의하지 않았습니다.
      </p>
    </figure>
  );
}

const exhibits = {
  astergraph: GraphDemo,
  clue: ReviewComparison,
  civil: Ranking,
};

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
        <p className="project-meta">
          {project.kind} · {project.date}
        </p>
        <p className="purpose">{project.summary}</p>
        <dl className="contribution">
          <div>
            <dt>담당</dt>
            <dd>{project.role}</dd>
          </div>
          <div>
            <dt>{project.resultLabel}</dt>
            <dd>
              <strong>{project.highlight}</strong>
              {project.outcome}
            </dd>
          </div>
        </dl>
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
  return (
    <section className="more-work" aria-labelledby="more-title">
      <h2 id="more-title">개인 프로젝트</h2>
      <div className="additional">
        {extraProjects.map((p) => (
          <article id={p.id} key={p.id} aria-labelledby={`${p.id}-title`}>
            <h3 id={`${p.id}-title`}>{p.title}</h3>
            <p className="project-meta">{p.kind}</p>
            <dl className="contribution">
              <div>
                <dt>구현</dt>
                <dd>{p.role}</dd>
              </div>
              <div>
                <dt>결과</dt>
                <dd>{p.outcome}</dd>
              </div>
            </dl>
            <details className="read-more">
              <summary>
                {p.detailTitle}
                <ChevronDown size={16} aria-hidden />
              </summary>
              <div className="detail-body">
                <p>{p.detail}</p>
                <table>
                  <caption>
                    {p.id === "groundtruth"
                      ? "재정렬 함수별 실패 횟수"
                      : "검색과 답변 보류 결과"}
                  </caption>
                  <thead>
                    <tr>
                      <th scope="col">
                        {p.id === "groundtruth" ? "순위 기준" : "검색 정책"}
                      </th>
                      <th scope="col">
                        {p.id === "groundtruth"
                          ? "실패 / 전체"
                          : "Recall@3 · 보류 성공"}
                      </th>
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
                {p.links.length > 0 && (
                  <div className="sources">
                    <Sources links={p.links} />
                  </div>
                )}
              </div>
            </details>
          </article>
        ))}
      </div>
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
