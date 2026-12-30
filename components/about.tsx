import { education } from "@/lib/content";

export function About() {
  return (
    <section className="wrap split" id="about" aria-labelledby="about-title">
      <h2 id="about-title">소개·학력</h2>
      <div>
        <p>
          부산에서 공부하는 AI 개발자 이민건입니다. 중학생 때 마인크래프트
          플러그인을 만들며 코딩을 시작했습니다. 대학에서는 관광지 추천
          웹사이트를 팀으로 만들며 코드 리뷰를 익혔고, 졸업 프로젝트에서 한국어
          검색을 맡았습니다.
        </p>
        <p>
          지금은 외부로 문서를 보내기 어려운 환경에서 쓸 수 있는 온디바이스 AI에
          관심이 있습니다. 작업자가 설비 매뉴얼이나 정비 이력을 찾을 때 답변의
          출처와 적용 조건까지 확인할 수 있는 서비스를 만들고 싶습니다.
        </p>
        <dl id="education" className="entries">
          {education.map(([title, detail]) => (
            <div key={title}>
              <dt>{title}</dt>
              <dd>{detail}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
