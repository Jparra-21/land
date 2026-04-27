import { ArrowRight } from './icons';

export default function CTA({ t }) {
  return (
    <section className="cta-section" id="cta">
      <div className="container">
        <h2>{t.cta.h2}</h2>
        <p>{t.cta.p}</p>
        <div className="cta-buttons">
          <button className="btn btn-primary btn-lg">{t.cta.primary}<ArrowRight size={16} /></button>
          <button className="btn btn-ghost btn-lg">{t.cta.secondary}</button>
        </div>
        <div className="cta-foot">{t.cta.foot}</div>
        <div className="cta-signup">
          <span>{t.cta.noAccount}</span>
          <a href="#" className="cta-signup-link">{t.cta.register} <ArrowRight size={14} /></a>
        </div>
      </div>
    </section>
  );
}
