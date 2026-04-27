import { Gavel, CheckCircle, MapPin, Star, ArrowRight } from './icons';

export default function Hero({ t }) {
  return (
    <section className="hero">
      <div className="container hero-grid">
        <div className="hero-copy">
          <span className="eyebrow"><span className="dot" />{t.hero.eyebrow}</span>
          <h1>
            {t.hero.h1a}<br />
            <span className="accent">{t.hero.h1b}</span>
          </h1>
          <p className="lede">{t.hero.lede}</p>
          <div className="hero-ctas">
            <button className="btn btn-primary btn-lg">{t.hero.ctaPrimary}<ArrowRight size={16} /></button>
            <button className="btn btn-ghost btn-lg">{t.hero.ctaSecondary}</button>
          </div>
          <div className="hero-proof">
            <div>
              <span className="stat-num num">{t.hero.proof1}</span>
              <div>{t.hero.proof1Label}</div>
            </div>
            <div>
              <span className="stat-num num">{t.hero.proof2}</span>
              <div>{t.hero.proof2Label}</div>
            </div>
            <div>
              <span className="stat-num num">{t.hero.proof3}</span>
              <div>{t.hero.proof3Label}</div>
            </div>
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-bg" />
          <div className="phone-mock">
            <div className="phone-screen">
              <div className="phone-header">
                <div className="status-row"><span>9:41</span><span>100%</span></div>
                <div style={{ fontSize: 13, fontWeight: 800 }}>Cargas disponibles</div>
                <div style={{ fontSize: 9, opacity: 0.6, marginTop: 2 }}>Filtrando: Santiago → V Región</div>
              </div>
              <div className="phone-body">
                <div className="mini-card">
                  <div className="row">
                    <span className="t">Materiales construcción</span>
                    <span className="b a">EN SUBASTA</span>
                  </div>
                  <div className="loc">Santiago → Valparaíso · 1.500 kg</div>
                  <div className="row" style={{ marginTop: 4 }}>
                    <span className="loc">Termina en 02:14:03</span>
                    <span className="price">$380.000</span>
                  </div>
                </div>
                <div className="mini-card publicada">
                  <div className="row">
                    <span className="t">Productos refrigerados</span>
                    <span className="b p">PUBLICADA</span>
                  </div>
                  <div className="loc">Santiago → Quilpué · 800 kg</div>
                  <div className="row" style={{ marginTop: 4 }}>
                    <span className="loc">4 ofertas</span>
                    <span className="price">$220.000</span>
                  </div>
                </div>
                <div className="mini-card adjudicada">
                  <div className="row">
                    <span className="t">Mudanza residencial</span>
                    <span className="b d">ADJUDICADA</span>
                  </div>
                  <div className="loc">Santiago → Viña del Mar · 2.400 kg</div>
                  <div className="row" style={{ marginTop: 4 }}>
                    <span className="loc">En camino</span>
                    <span className="price">$640.000</span>
                  </div>
                </div>
                <div className="mini-card">
                  <div className="row">
                    <span className="t">Carga general</span>
                    <span className="b a">EN SUBASTA</span>
                  </div>
                  <div className="loc">Santiago → Concón · 3.200 kg</div>
                </div>
              </div>
            </div>
          </div>

          <div className="float-card bid">
            <div className="fc-label"><Gavel size={12} />Nueva oferta</div>
            <div className="fc-val num">$342.000</div>
            <div className="fc-sub">Transporte Sur · <Star size={11} stroke="var(--amber)" fill="var(--amber)" /> 4.9</div>
          </div>
          <div className="float-card accept">
            <div className="fc-label"><CheckCircle size={12} stroke="var(--emerald-500)" />Adjudicada</div>
            <div className="fc-val num">&lt; 5 min</div>
            <div className="fc-sub">tiempo de cierre</div>
          </div>
          <div className="float-card track">
            <div className="fc-label"><MapPin size={12} stroke="var(--cobalt-500)" />En ruta · GPS</div>
            <div className="fc-val num">68 km/h</div>
            <div className="fc-sub">ETA Valparaíso · 1h 12m</div>
          </div>
          <div className="float-card rating">
            <div className="fc-label"><Star size={12} stroke="var(--amber)" fill="var(--amber)" />Calificación</div>
            <div className="fc-val num">9.2 <span style={{ fontSize: 14, color: "var(--fg3)", fontWeight: 500 }}>/ 10</span></div>
            <div className="fc-sub">Nivel ORO · 47 viajes</div>
          </div>
        </div>
      </div>
    </section>
  );
}
