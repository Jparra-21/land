import { Gavel, Shield, Star } from './icons';

const iconMap = { gavel: Gavel, shield: Shield, star: Star };

export default function Pillars({ t }) {
  return (
    <section className="section alt">
      <div className="container">
        <div className="section-header">
          <div className="section-eyebrow">{t.pillars.eyebrow}</div>
          <h2 className="section-h2">{t.pillars.h2}</h2>
          <p className="section-lede">{t.pillars.lede}</p>
        </div>
        <div className="steps">
          {t.pillars.items.map((it, i) => {
            const Ic = iconMap[it.icon];
            return (
              <div key={i} className="step">
                <div className="step-icon"><Ic size={22} /></div>
                <h3>{it.title}</h3>
                <p>{it.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
