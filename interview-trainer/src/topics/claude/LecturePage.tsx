import { CodeBlock, L, SectionTitle } from "../InterviewBlocks";
import { DOMAIN_INFO } from "../assessment/ccdvf/types";
import PixelMap from "./PixelMap";
import { Rich } from "./Rich";
import type { Lecture } from "./types";

export default function LecturePage({ lecture }: { lecture: Lecture }) {
  return (
    <div className="lecture">
      <div className="explain" style={{ margin: "0 0 16px", fontSize: 16 }}>
        <Rich t={lecture.idea} />{" "}
        <span className="badge"><L ru="Вес на экзамене" en="Exam weight" />: {DOMAIN_INFO[lecture.domain].weight}%</span>
      </div>

      <SectionTitle en="How it works: watch the parcel">Как это работает: следите за письмом</SectionTitle>
      <PixelMap map={lecture.map} />

      <SectionTitle en="The essentials">Главное</SectionTitle>
      {lecture.sections.map((section) => (
        <div className="card" key={section.title.en}>
          <h3><Rich t={section.title} /></h3>
          <ul>{section.points.map((point) => <li key={point.en}><Rich t={point} /></li>)}</ul>
        </div>
      ))}

      <SectionTitle en="Ready-made examples">Готовые примеры</SectionTitle>
      {lecture.examples.map((example) => (
        <div className="card" key={example.title.en}>
          <h3><Rich t={example.title} /></h3>
          {example.bad && <>
            <p>❌ <L ru="Так не надо" en="Not like this" /></p>
            <div className="lecture-bad"><CodeBlock ru={example.bad.ru} en={example.bad.en} /></div>
            <p>✅ <L ru="Так надо" en="Like this" /></p>
          </>}
          <div className="lecture-good"><CodeBlock ru={example.code.ru} en={example.code.en} /></div>
          <p className="hint"><Rich t={example.note} /></p>
        </div>
      ))}

      <SectionTitle en="Exam traps">Ловушки на экзамене</SectionTitle>
      {lecture.traps.map((trap) => (
        <div className="card" key={trap.wrong.en}>
          <p>❌ <Rich t={trap.wrong} /></p>
          <p>✅ <Rich t={trap.right} /></p>
        </div>
      ))}

      <SectionTitle en="Check yourself">Проверьте себя</SectionTitle>
      {lecture.check.map((item) => (
        <details className="qa-item" key={item.q.en}>
          <summary><span><Rich t={item.q} /></span></summary>
          <div className="qa-body"><Rich t={item.a} /></div>
        </details>
      ))}

      <p className="read-more">
        📚 {lecture.links.map((link, i) => (
          <span key={link.url}>{i > 0 && " · "}<a href={link.url} target="_blank" rel="noreferrer">{link.title}</a></span>
        ))}
      </p>
      <p><a href="#as-ccdvf">🎓 <L ru="Проверить себя на мок-экзамене CCDV-F" en="Test yourself on the CCDV-F mock exam" /></a></p>
    </div>
  );
}
