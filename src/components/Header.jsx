import { LANGUAGES } from "../data/translations";

function Header({
  theme,
  onToggleTheme,
  activePage,
  onChangePage,
  totalSelectedCount,
  language,
  onLanguageChange,
  translating,
  t
}) {
  const isDark = theme === "dark";

  return (
    <nav className="navbar sticky-top glass-navbar mb-4">
      <div className="container d-flex flex-wrap justify-content-between align-items-center gap-2 py-2">
        <button
          type="button"
          className="brand-logo"
          onClick={() => onChangePage("katalog")}
        >
          <img
            src="/logo.png"
            alt="Rigify logo"
            className="brand-logo-img"
          />
          <span>RIGIFY</span>
        </button>

        <div className="nav-tabs-custom">
          <button
            type="button"
            className={
              activePage === "katalog" ? "nav-tab-btn active" : "nav-tab-btn"
            }
            onClick={() => onChangePage("katalog")}
          >
            <i className="bi bi-grid" />
            <span>{t.navCatalog}</span>
          </button>

          <button
            type="button"
            className={
              activePage === "porownanie" ? "nav-tab-btn active" : "nav-tab-btn"
            }
            onClick={() => onChangePage("porownanie")}
          >
            <i className="bi bi-columns-gap" />
            <span>
              {t.navCompare} ({totalSelectedCount})
            </span>
          </button>

          <button
            type="button"
            className={
              activePage === "podsumowanie" ? "nav-tab-btn active" : "nav-tab-btn"
            }
            onClick={() => onChangePage("podsumowanie")}
          >
            <i className="bi bi-clipboard-check" />
            <span>{t.navSummary}</span>
          </button>
        </div>

        <div className="d-flex flex-wrap align-items-center gap-2">
          <label className="lang-picker">
            <i className="bi bi-translate" />
            <select
              aria-label="Language"
              className="lang-select"
              value={language}
              onChange={(e) => onLanguageChange(e.target.value)}
            >
              {LANGUAGES.map((item) => (
                <option key={item.code} value={item.code}>
                  {item.label}
                </option>
              ))}
            </select>
            {translating && (
              <span className="spinner-border spinner-border-sm" role="status" />
            )}
          </label>

          <button
            type="button"
            className="theme-toggle-btn"
            onClick={onToggleTheme}
          >
            <i className={isDark ? "bi bi-sun" : "bi bi-moon-stars"} />
            <span>{isDark ? t.themeLightBtn : t.themeDarkBtn}</span>
          </button>
        </div>
      </div>
    </nav>
  );
}

export default Header;
