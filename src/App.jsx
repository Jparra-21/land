import { useState, useEffect } from 'react';
import COPY from './data/copy';
import Nav from './components/Nav';
import Hero from './components/Hero';
import Pillars from './components/Pillars';
import HowItWorks from './components/HowItWorks';
import Split from './components/Split';
import CommissionTable from './components/CommissionTable';
import Roadmap from './components/Roadmap';
import CTA from './components/CTA';
import Footer from './components/Footer';

function getLang() {
  try { return localStorage.getItem('cy_lang') || 'es'; } catch { return 'es'; }
}
function getTheme() {
  try { return localStorage.getItem('cy_theme') || 'light'; } catch { return 'light'; }
}

export default function App() {
  const [lang, setLangState] = useState(getLang);
  const [theme, setThemeState] = useState(getTheme);

  const setLang = (v) => {
    setLangState(v);
    try { localStorage.setItem('cy_lang', v); } catch {}
  };
  const setTheme = (v) => {
    setThemeState(v);
    try { localStorage.setItem('cy_theme', v); } catch {}
  };

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  useEffect(() => {
    document.documentElement.setAttribute('lang', lang);
  }, [lang]);

  const t = COPY[lang];

  return (
    <>
      <Nav lang={lang} setLang={setLang} theme={theme} setTheme={setTheme} t={t} />
      <Hero t={t} />
      <Pillars t={t} />
      <HowItWorks t={t} />
      <Split t={t} />
      <CommissionTable t={t} />
      <Roadmap t={t} />
      <CTA t={t} />
      <Footer t={t} />
    </>
  );
}
