import { MessageCircle, MapPin, CreditCard, TrendingUp, Globe, FileText } from './icons';

const iconMap = {
  messageCircle: MessageCircle,
  mapPin: MapPin,
  creditCard: CreditCard,
  trendingUp: TrendingUp,
  globe: Globe,
  fileText: FileText
};

export default function Roadmap({ t }) {
  return (
    <section className="section alt" id="roadmap">
      <div className="container">
        <div className="section-header">
          <div className="section-eyebrow">{t.roadmap.eyebrow}</div>
          <h2 className="section-h2">{t.roadmap.h2}</h2>
          <p className="section-lede">{t.roadmap.lede}</p>
        </div>
        <div className="roadmap-grid">
          {t.roadmap.items.map((it, i) => {
            const Ic = iconMap[it.icon];
            return (
              <div key={i} className="roadmap-item">
                <div className="roadmap-head">
                  <div className="roadmap-icon"><Ic size={18} /></div>
                  <span className="roadmap-tag">{it.tag}</span>
                </div>
                <h4>{it.title}</h4>
                <p>{it.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
