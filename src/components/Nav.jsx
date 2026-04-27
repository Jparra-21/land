import BrandMark from './BrandMark';
import { Moon, Sun, LogIn, ArrowRight } from './icons';

export default function Nav({ lang, setLang, theme, setTheme, t }) {
  return (
    <nav className="nav">
      <div className="nav-inner">
        <BrandMark />
        <ul className="nav-links">
          <li><a href="#how">{t.nav.howItWorks}</a></li>
          <li><a href="#business">{t.nav.forBusiness}</a></li>
          <li><a href="#carriers">{t.nav.forCarriers}</a></li>
          <li><a href="#pricing">{t.nav.pricing}</a></li>
          <li><a href="#roadmap">{t.nav.roadmap}</a></li>
        </ul>
        <div className="nav-actions">
          <div className="toggle-group" role="group" aria-label="Language">
            <button className={lang === "es" ? "active" : ""} onClick={() => setLang("es")}>ES</button>
            <button className={lang === "en" ? "active" : ""} onClick={() => setLang("en")}>EN</button>
          </div>
          <button className="theme-btn" onClick={() => setTheme(theme === "light" ? "dark" : "light")} aria-label="Toggle theme">
            {theme === "light" ? <Moon size={16} /> : <Sun size={16} />}
          </button>
          <button className="btn btn-ghost"><LogIn size={14} />{t.nav.login}</button>
          <button className="btn btn-primary">{t.nav.primaryCta}<ArrowRight size={14} /></button>
        </div>
      </div>
    </nav>
  );
}
