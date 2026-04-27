const tagColor = {
  BRONCE: "bronze", BRONZE: "bronze",
  PLATA:  "silver", SILVER: "silver",
  ORO:    "gold",   GOLD:   "gold",
  DIAMANTE: "diamond", DIAMOND: "diamond"
};

export default function CommissionTable({ t }) {
  return (
    <section className="section" id="pricing">
      <div className="container">
        <div className="section-header">
          <div className="section-eyebrow">{t.pricing.eyebrow}</div>
          <h2 className="section-h2">{t.pricing.h2}</h2>
          <p className="section-lede">{t.pricing.lede}</p>
        </div>

        <div className="commission-wrap">
          <div className="commission-table">
            <div className="ct-row ct-head">
              <div>{t.pricing.tableHeader[0]}</div>
              <div>{t.pricing.tableHeader[1]}</div>
              <div>{t.pricing.tableHeader[2]}</div>
              <div className="ct-rate-col">{t.pricing.tableHeader[3]}</div>
            </div>
            {t.pricing.tiers.map((tier, i) => (
              <div key={i} className={`ct-row ct-tier ${tagColor[tier.levelTag]}`}>
                <div className="ct-level">
                  <span className={`tier-dot tier-${tagColor[tier.levelTag]}`} />
                  <div>
                    <div className="ct-level-name">{tier.level}</div>
                    <div className="ct-level-desc">{tier.desc}</div>
                  </div>
                </div>
                <div className="ct-ops num">{tier.ops}</div>
                <div className="ct-rating num">{tier.rating}</div>
                <div className="ct-rate num">{tier.rate}</div>
              </div>
            ))}
          </div>
          <div className="ct-foot">{t.pricing.foot}</div>
        </div>
      </div>
    </section>
  );
}
