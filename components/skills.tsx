import { skills } from "@/lib/content";

export function Skills() {
  return (
    <section id="skills" className="wrap split" aria-labelledby="skills-title">
      <h2 id="skills-title">기술 역량</h2>
      <dl className="entries">
        {skills.map(([area, items]) => (
          <div key={area}>
            <dt>{area}</dt>
            <dd>{items}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
