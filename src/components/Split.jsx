import { Check, ArrowRight } from './icons';

export default function Split({ t }) {
  return (
    <section className="section alt" id="business">
      <div className="container">
        <div className="section-header">
          <div className="section-eyebrow">{t.split.eyebrow}</div>
          <h2 className="section-h2">{t.split.h2}</h2>
          <p className="section-lede">{t.split.lede}</p>
        </div>
        <div className="split">
          <div className="split-card">
            <span className="split-tag">{t.split.shipper.tag}</span>
            <h3>{t.split.shipper.h3}</h3>
            <p className="split-lede">{t.split.shipper.lede}</p>
            <ul className="split-feats">
              {t.split.shipper.feats.map((f, i) => (
                <li key={i} className="split-feat"><Check size={18} />{f}</li>
              ))}
            </ul>
            <a href="#cta" className="split-cta">{t.split.shipper.cta}<ArrowRight size={14} /></a>
          </div>

          <div className="split-card carrier" id="carriers">
            <span className="split-tag">{t.split.carrier.tag}</span>
            <h3>{t.split.carrier.h3}</h3>
            <p className="split-lede">{t.split.carrier.lede}</p>
            <ul className="split-feats">
              {t.split.carrier.feats.map((f, i) => (
                <li key={i} className="split-feat"><Check size={18} />{f}</li>
              ))}
            </ul>
            <a href="#cta" className="split-cta">{t.split.carrier.cta}<ArrowRight size={14} /></a>
          </div>
        </div>
      </div>
    </section>
  );
}
