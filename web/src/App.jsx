import { useEffect, useMemo, useRef, useState } from 'react';
import {
  LANGS,
  STORAGE_KEY,
  THEME_KEY,
  detectLang,
  detectTheme,
  dict,
  nicheCopy,
  nicheOrder,
} from './i18n';

const MESSENGER_URL = ''; // set to https://m.me/yourpage when ready

/** Orbit period / inner spin period (ms) */
const ORBIT_MS = 40000;
const ICON_SPIN_MS = 10000;

function BrandBlock({ copy, openMessenger, compact = false, mirror = false }) {
  return (
    <div className={`brand-block ${compact ? 'is-compact' : ''} ${mirror ? 'is-mirror' : ''}`}>
      <p className="descriptor">{copy.hero.descriptor}</p>
      <h1 className="brand">NEXIVO</h1>
      <h2 className="headline">{copy.hero.headline}</h2>
      {!compact && <p className="support">{copy.hero.support}</p>}
      <div className="cta-row">
        <button type="button" className="btn btn-primary" onClick={openMessenger}>
          <span>{copy.cta.discuss}</span>
        </button>
      </div>
      <p className="legal-line">
        {copy.footer.rights} · {copy.footer.id}
      </p>
    </div>
  );
}

function App() {
  const [lang, setLang] = useState(detectLang);
  const [theme, setTheme] = useState(detectTheme);
  const [activeNiche, setActiveNiche] = useState(null);
  const [aboutOpen, setAboutOpen] = useState(false);
  const [hoveredNiche, setHoveredNiche] = useState(null);
  const [coreHover, setCoreHover] = useState(false);
  const [paused, setPaused] = useState(false);
  const [panelPos, setPanelPos] = useState({ x: 0, y: 0 });
  const hubRef = useRef(null);
  const orbitSpinRef = useRef(null);
  const pausedRef = useRef(false);
  const anglesRef = useRef({ orbit: 0, spin: 0 });

  const copy = dict[lang] || dict.ka;
  const tipId = hoveredNiche || activeNiche;
  const tipCopy = useMemo(
    () => (tipId ? nicheCopy(lang, tipId) : null),
    [tipId, lang],
  );
  const activeCopy = useMemo(
    () => (activeNiche ? nicheCopy(lang, activeNiche) : null),
    [activeNiche, lang],
  );

  const orbitPaused = paused || Boolean(activeNiche) || aboutOpen;
  pausedRef.current = orbitPaused;

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = `NEXIVO — ${copy.hero.descriptor}`;
  }, [lang, copy.hero.descriptor]);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch {
      /* ignore */
    }
  }, [theme]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setActiveNiche(null);
        setAboutOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  /* JS orbit + inner spin. Center stays static. */
  useEffect(() => {
    let raf = 0;
    let last = performance.now();

    const apply = () => {
      const { orbit, spin } = anglesRef.current;
      const root = orbitSpinRef.current;
      if (!root) return;

      root.style.transform = `rotate(${orbit}deg)`;

      root.querySelectorAll('.orbit-slot-fix').forEach((node) => {
        node.style.transform = `rotate(${-orbit}deg)`;
      });

      root.querySelectorAll('.hub-icon-rotor').forEach((node) => {
        node.style.transform = `rotate(${spin}deg)`;
      });
    };

    const tick = (now) => {
      const dt = Math.min(64, now - last);
      last = now;
      if (!pausedRef.current) {
        anglesRef.current.orbit = (anglesRef.current.orbit + (dt / ORBIT_MS) * 360) % 360;
        anglesRef.current.spin = (anglesRef.current.spin + (dt / ICON_SPIN_MS) * 360) % 360;
      }
      apply();
      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  const changeLang = (code) => {
    setLang(code);
    try {
      localStorage.setItem(STORAGE_KEY, code);
    } catch {
      /* ignore */
    }
  };

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const openMessenger = () => {
    if (MESSENGER_URL) {
      window.open(MESSENGER_URL, '_blank', 'noopener,noreferrer');
      return;
    }
    setActiveNiche(activeNiche || nicheOrder[0]);
  };

  const placePanelNear = (el) => {
    const hub = hubRef.current;
    if (!hub || !el) return;
    const hubBox = hub.getBoundingClientRect();
    const iconBox = el.getBoundingClientRect();
    setPanelPos({
      x: iconBox.left + iconBox.width / 2 - hubBox.left,
      y: iconBox.top + iconBox.height / 2 - hubBox.top,
    });
  };

  const onIconClick = (id, e) => {
    setAboutOpen(false);
    placePanelNear(e.currentTarget);
    setActiveNiche((prev) => (prev === id ? null : id));
  };

  const onCoreClick = () => {
    setActiveNiche(null);
    setAboutOpen((v) => !v);
  };

  return (
    <div className="page">
      <header className="header">
        <div className="container header-inner">
          <a className="logo" href="#top">
            <span className="logo-mark metal-chip">
              <img src="/brand/nexivo-logo-mark.jpg" alt="" />
            </span>
            <span>NEXIVO</span>
          </a>
          <div className="header-actions">
            <button
              type="button"
              className="theme-toggle"
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? copy.cta.themeLight : copy.cta.themeDark}
              title={theme === 'dark' ? copy.cta.themeLight : copy.cta.themeDark}
            >
              <span className="theme-toggle-track" aria-hidden="true">
                <span className={`theme-toggle-thumb ${theme}`}>
                  {theme === 'dark' ? '☾' : '☀'}
                </span>
              </span>
            </button>
            <div className="lang-switch" role="group" aria-label="Language">
              {LANGS.map((l) => (
                <button
                  key={l.code}
                  type="button"
                  className={lang === l.code ? 'active' : ''}
                  onClick={() => changeLang(l.code)}
                >
                  {l.label}
                </button>
              ))}
            </div>
            <button type="button" className="btn btn-accent" onClick={openMessenger}>
              <span>{copy.cta.messenger}</span>
            </button>
          </div>
        </div>
      </header>

      <main className="stage" id="top">
        <div className="phone-shell container">
          <BrandBlock copy={copy} openMessenger={openMessenger} />

          <div className={`hub ${orbitPaused ? 'is-paused' : ''}`} ref={hubRef}>
            <div className="hub-orbit-ring" aria-hidden="true" />
            <div className="hub-orbit-ring hub-orbit-ring-soft" aria-hidden="true" />

            <button
              type="button"
              className={`hub-core metal-chip is-static ${coreHover ? 'is-hover' : ''} ${aboutOpen ? 'is-active' : ''}`}
              aria-label={copy.hub.openAbout}
              aria-expanded={aboutOpen}
              onMouseEnter={() => {
                setCoreHover(true);
                setPaused(true);
              }}
              onMouseLeave={() => {
                setCoreHover(false);
                if (!activeNiche && !aboutOpen) setPaused(false);
              }}
              onFocus={() => {
                setCoreHover(true);
                setPaused(true);
              }}
              onBlur={() => {
                setCoreHover(false);
                if (!activeNiche && !aboutOpen) setPaused(false);
              }}
              onClick={onCoreClick}
            >
              <div className="hub-core-mark">
                <span className="hub-core-ai">AI</span>
                <span className="hub-core-name">NEXIVO</span>
              </div>
              <span className="metal-sheen" aria-hidden="true" />
            </button>

            <div className="orbit-spin" ref={orbitSpinRef}>
              {nicheOrder.map((id, i) => {
                const meta = dict.en.niches[id];
                const local = nicheCopy(lang, id);
                const angle = (360 / nicheOrder.length) * i;
                return (
                  <div
                    key={id}
                    className="orbit-slot"
                    style={{ '--angle': `${angle}deg` }}
                  >
                    <div className="orbit-slot-fix">
                      <button
                        type="button"
                        className={`hub-icon metal-chip ${activeNiche === id ? 'active' : ''} ${hoveredNiche === id ? 'is-hover' : ''}`}
                        aria-label={local.title}
                        aria-expanded={activeNiche === id}
                        onMouseEnter={() => {
                          setHoveredNiche(id);
                          setPaused(true);
                        }}
                        onMouseLeave={() => {
                          setHoveredNiche(null);
                          if (!activeNiche) setPaused(false);
                        }}
                        onFocus={() => {
                          setHoveredNiche(id);
                          setPaused(true);
                        }}
                        onBlur={() => {
                          setHoveredNiche(null);
                          if (!activeNiche) setPaused(false);
                        }}
                        onClick={(e) => onIconClick(id, e)}
                      >
                        <span className="hub-icon-frame" aria-hidden="true" />
                        <span className="hub-icon-rotor">
                          <img src={meta.image} alt="" draggable="false" />
                        </span>
                        <span className="metal-sheen" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            {tipCopy && !activeNiche && !aboutOpen && (
              <div className="hub-tooltip" role="status">
                <strong>{tipCopy.title}</strong>
                <span>{tipCopy.pain}</span>
              </div>
            )}

            {coreHover && !aboutOpen && !activeNiche && (
              <div className="hub-tooltip hub-tooltip-core" role="status">
                <strong>{copy.about.title}</strong>
                <span>{copy.hub.openAbout}</span>
              </div>
            )}

            {aboutOpen && (
              <div className="hub-panel open about-panel" role="dialog" aria-label={copy.about.title}>
                <div className="hub-panel-inner">
                  <div className="drawer-head">
                    <h3>{copy.about.title}</h3>
                    <button
                      type="button"
                      className="icon-close"
                      aria-label={copy.cta.close}
                      onClick={() => setAboutOpen(false)}
                    >
                      ×
                    </button>
                  </div>
                  <div className="drawer-block">
                    <h4>{copy.about.whoTitle}</h4>
                    <p>{copy.about.whoText}</p>
                  </div>
                  <div className="drawer-block">
                    <h4>{copy.about.ideasTitle}</h4>
                    <p>{copy.about.ideasText}</p>
                  </div>
                  <div className="drawer-block">
                    <h4>{copy.about.communityTitle}</h4>
                    <p>{copy.about.communityText}</p>
                  </div>
                  <button type="button" className="btn btn-accent" onClick={openMessenger}>
                    <span>{copy.cta.discuss}</span>
                  </button>
                </div>
              </div>
            )}

            {activeCopy && (
              <div
                className="hub-panel open"
                style={{
                  '--origin-x': `${panelPos.x}px`,
                  '--origin-y': `${panelPos.y}px`,
                }}
                role="dialog"
                aria-label={activeCopy.title}
              >
                <div className="hub-panel-inner">
                  <div className="drawer-head">
                    <h3>{activeCopy.title}</h3>
                    <button
                      type="button"
                      className="icon-close"
                      aria-label={copy.cta.close}
                      onClick={() => setActiveNiche(null)}
                    >
                      ×
                    </button>
                  </div>
                  <div className="drawer-block">
                    <h4>{copy.hub.pain}</h4>
                    <p>{activeCopy.pain}</p>
                  </div>
                  <div className="drawer-block">
                    <h4>{copy.hub.solutions}</h4>
                    <ul>
                      {activeCopy.solutions.map((s) => (
                        <li key={s}>{s}</li>
                      ))}
                    </ul>
                  </div>
                  <button type="button" className="btn btn-accent" onClick={openMessenger}>
                    <span>{copy.cta.discuss}</span>
                  </button>
                </div>
              </div>
            )}
          </div>

          <BrandBlock copy={copy} openMessenger={openMessenger} compact mirror />
        </div>
      </main>
    </div>
  );
}

export default App;
