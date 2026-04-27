import { Package, Gavel, Truck } from './icons';

const icons = [Package, Gavel, Truck];

export default function HowItWorks({ t }) {
  return (
    <section className="section" id="how">
      <div className="container">
        <div className="section-header">
          <div className="section-eyebrow">{t.how.eyebrow}</div>
          <h2 className="section-h2">{t.how.h2}</h2>
          <p className="section-lede">{t.how.lede}</p>
        </div>
        <div className="steps">
          {t.how.steps.map((s, i) => {
            const Ic = icons[i];
            return (
              <div key={i} className="step">
                <div className="step-num">{s.num}</div>
                <div className="step-icon"><Ic size={24} /></div>
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
