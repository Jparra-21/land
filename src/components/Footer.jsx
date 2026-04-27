import BrandMark from './BrandMark';
import { Globe } from './icons';

export default function Footer({ t }) {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <BrandMark />
            <p>{t.footer.tagline}</p>
          </div>
          <div>
            <h5>{t.footer.product}</h5>
            <ul>{t.footer.links.product.map((l, i) => <li key={i}><a href="#">{l}</a></li>)}</ul>
          </div>
          <div>
            <h5>{t.footer.company}</h5>
            <ul>{t.footer.links.company.map((l, i) => <li key={i}><a href="#">{l}</a></li>)}</ul>
          </div>
          <div>
            <h5>{t.footer.legal}</h5>
            <ul>{t.footer.links.legal.map((l, i) => <li key={i}><a href="#">{l}</a></li>)}</ul>
          </div>
        </div>
        <div className="footer-bot">
          <div>{t.footer.copy}</div>
          <div style={{ display: "flex", gap: 16 }}>
            <a href="#"><Globe size={16} /></a>
            <a href="#">Status</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
