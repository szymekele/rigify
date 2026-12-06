import { lazy, Suspense, useEffect, useMemo, useState } from "react";
import { API_BASE_URL, CATEGORIES } from "./data/categories";
import {
  EN_TEXTS,
  PL_TEXTS,
  translateWithGoogle
} from "./data/translations";
import Header from "./components/Header";

const FilterBar = lazy(() => import("./components/FilterBar"));
const PartList = lazy(() => import("./components/PartList"));
const CompareSections = lazy(() => import("./components/CompareSections"));
const BuildSummary = lazy(() => import("./components/BuildSummary"));
const PartModal = lazy(() => import("./components/PartModal"));

function SectionFallback({ text }) {
  return (
    <div className="p-4 glass-box text-center mb-4">
      <div className="spinner-border spinner-border-sm text-primary me-2" role="status" />
      <span>{text}</span>
    </div>
  );
}

function App() {
  const [theme, setTheme] = useState(function () {
    return localStorage.getItem("theme") || "light";
  });
  const [language, setLanguage] = useState(function () {
    return localStorage.getItem("lang") || "en";
  });
  const [translationsCache, setTranslationsCache] = useState(function () {
    const initial = { en: EN_TEXTS, pl: PL_TEXTS };
    const savedLang = localStorage.getItem("lang") || "en";
    if (savedLang !== "en" && savedLang !== "pl") {
      const savedDict = localStorage.getItem("rigify_lang_" + savedLang);
      if (savedDict) {
        try {
          initial[savedLang] = JSON.parse(savedDict);
        } catch {
          return initial;
        }
      }
    }
    return initial;
  });
  const [translating, setTranslating] = useState(function () {
    const savedLang = localStorage.getItem("lang") || "en";
    if (savedLang === "en" || savedLang === "pl") {
      return false;
    }
    return !localStorage.getItem("rigify_lang_" + savedLang);
  });
  const [translateError, setTranslateError] = useState("");
  const [activePage, setActivePage] = useState("katalog");
  const [category, setCategory] = useState("cpu");
  const [partsCache, setPartsCache] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("default");
  const [selectedByCategory, setSelectedByCategory] = useState({});
  const [pickedByCategory, setPickedByCategory] = useState({});
  const [modalPart, setModalPart] = useState(null);
  const [page, setPage] = useState(1);

  const itemsPerPage = 12;
  const t = translationsCache[language] || EN_TEXTS;

  useEffect(() => {
    document.documentElement.setAttribute("data-bs-theme", theme);
    localStorage.setItem("theme", theme);
  }, [theme]);

  useEffect(() => {
    document.documentElement.lang = language;
    document.title = "RIGIFY";
  }, [language]);

  useEffect(() => {
    if (translationsCache[language]) {
      return;
    }

    const controller = new AbortController();

    translateWithGoogle(language, controller.signal)
      .then((dict) => {
        localStorage.setItem("rigify_lang_" + language, JSON.stringify(dict));
        setTranslationsCache((prev) => ({ ...prev, [language]: dict }));
        setTranslating(false);
      })
      .catch((err) => {
        if (err.name !== "AbortError") {
          setTranslateError(EN_TEXTS.translateError);
          setTranslating(false);
        }
      });

    return () => {
      controller.abort();
    };
  }, [language, translationsCache]);

  useEffect(() => {
    if (partsCache[category]) {
      return;
    }

    const controller = new AbortController();

    fetch(API_BASE_URL + category + ".json", { signal: controller.signal })
      .then((response) => {
        if (!response.ok) {
          throw new Error("Fetch error");
        }
        return response.json();
      })
      .then((data) => {
        setPartsCache((prev) => ({ ...prev, [category]: data }));
        setLoading(false);
      })
      .catch((err) => {
        if (err.name !== "AbortError") {
          setError("fetchError");
          setLoading(false);
        }
      });

    return () => {
      controller.abort();
    };
  }, [category, partsCache]);

  function handleToggleTheme() {
    if (theme === "light") {
      setTheme("dark");
    } else {
      setTheme("light");
    }
  }

  function handleLanguageChange(nextLang) {
    setTranslateError("");
    localStorage.setItem("lang", nextLang);

    if (translationsCache[nextLang]) {
      setTranslating(false);
      setLanguage(nextLang);
      return;
    }

    const saved = localStorage.getItem("rigify_lang_" + nextLang);
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        setTranslationsCache((prev) => ({ ...prev, [nextLang]: parsed }));
        setTranslating(false);
        setLanguage(nextLang);
        return;
      } catch {
        localStorage.removeItem("rigify_lang_" + nextLang);
      }
    }

    setTranslating(true);
    setLanguage(nextLang);
  }

  function handleChangePage(nextPage) {
    setActivePage(nextPage);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function handleCategoryChange(newCategory) {
    setError("");
    if (partsCache[newCategory]) {
      setLoading(false);
    } else {
      setLoading(true);
    }
    setCategory(newCategory);
    setSearch("");
    setSort("default");
    setPage(1);
  }

  function handleSearchChange(text) {
    setSearch(text);
    setPage(1);
  }

  function handleSortChange(newSort) {
    setSort(newSort);
    setPage(1);
  }

  function handleResetFilters() {
    setSearch("");
    setSort("default");
    setPage(1);
  }

  function handleTogglePart(part) {
    const currentList = selectedByCategory[category] || [];
    const exists = currentList.some((item) => item.name === part.name);

    if (exists) {
      const updatedList = currentList.filter((item) => item.name !== part.name);
      setSelectedByCategory({
        ...selectedByCategory,
        [category]: updatedList
      });

      const currentPick = pickedByCategory[category];
      if (currentPick && currentPick.name === part.name) {
        const nextPicked = { ...pickedByCategory };
        delete nextPicked[category];
        setPickedByCategory(nextPicked);
      }
    } else {
      if (currentList.length < 3) {
        setSelectedByCategory({
          ...selectedByCategory,
          [category]: [...currentList, part]
        });
      }
    }
  }

  function handleRemovePart(categoryId, partName) {
    const currentList = selectedByCategory[categoryId] || [];
    const updatedList = currentList.filter((item) => item.name !== partName);
    setSelectedByCategory({
      ...selectedByCategory,
      [categoryId]: updatedList
    });

    const currentPick = pickedByCategory[categoryId];
    if (currentPick && currentPick.name === partName) {
      const nextPicked = { ...pickedByCategory };
      delete nextPicked[categoryId];
      setPickedByCategory(nextPicked);
    }
  }

  function handleClearCategory(categoryId) {
    const nextSelected = { ...selectedByCategory };
    delete nextSelected[categoryId];
    setSelectedByCategory(nextSelected);

    const nextPicked = { ...pickedByCategory };
    delete nextPicked[categoryId];
    setPickedByCategory(nextPicked);
  }

  function handlePickForBuild(categoryId, part) {
    const currentPick = pickedByCategory[categoryId];
    if (currentPick && currentPick.name === part.name) {
      const nextPicked = { ...pickedByCategory };
      delete nextPicked[categoryId];
      setPickedByCategory(nextPicked);
    } else {
      setPickedByCategory({
        ...pickedByCategory,
        [categoryId]: part
      });
    }
  }

  function handleClearAll() {
    setSelectedByCategory({});
    setPickedByCategory({});
  }

  function handleGoToCategory(categoryId) {
    handleCategoryChange(categoryId);
    handleChangePage("katalog");
  }

  const parts = useMemo(() => partsCache[category] || [], [partsCache, category]);
  const activeCategory = CATEGORIES.find((item) => item.id === category);
  const currentSelected = selectedByCategory[category] || [];

  let totalSelectedCount = 0;
  const keys = Object.keys(selectedByCategory);
  for (let i = 0; i < keys.length; i++) {
    totalSelectedCount += selectedByCategory[keys[i]].length;
  }

  const sortedParts = useMemo(() => {
    const query = search.trim().toLowerCase();
    const result = [];

    for (let i = 0; i < parts.length; i++) {
      const part = parts[i];
      if (part.name && (query === "" || part.name.toLowerCase().includes(query))) {
        result.push(part);
      }
    }

    if (sort === "price-asc") {
      result.sort((a, b) => (a.price || 999999) - (b.price || 999999));
    } else if (sort === "price-desc") {
      result.sort((a, b) => (b.price || 0) - (a.price || 0));
    } else if (sort === "name-asc") {
      result.sort((a, b) => (a.name > b.name ? 1 : a.name < b.name ? -1 : 0));
    }

    return result;
  }, [parts, search, sort]);

  const totalPages = Math.max(1, Math.ceil(sortedParts.length / itemsPerPage));
  const startIndex = (page - 1) * itemsPerPage;
  const visibleParts = sortedParts.slice(startIndex, startIndex + itemsPerPage);

  const modalSelected = modalPart
    ? currentSelected.some((item) => item.name === modalPart.name)
    : false;
  const modalLimitReached = currentSelected.length >= 3 && !modalSelected;

  return (
    <div className={"app-wrapper pb-5 " + (theme === "dark" ? "theme-dark" : "theme-light")}>
      <Header
        theme={theme}
        onToggleTheme={handleToggleTheme}
        activePage={activePage}
        onChangePage={handleChangePage}
        totalSelectedCount={totalSelectedCount}
        language={language}
        onLanguageChange={handleLanguageChange}
        translating={translating}
        t={t}
      />

      <main className="container">
        {translateError && (
          <div className="alert alert-warning mb-3">{translateError}</div>
        )}

        {activePage === "katalog" && (
          <>
            {totalSelectedCount > 0 && (
              <div className="p-3 glass-box mb-4 d-flex flex-wrap justify-content-between align-items-center gap-2">
                <span>
                  {t.selectedBannerStart} <strong>{totalSelectedCount}</strong>{" "}
                  {t.selectedBannerEnd}
                </span>
                <button
                  type="button"
                  className="app-btn app-btn-primary"
                  onClick={() => handleChangePage("porownanie")}
                >
                  <i className="bi bi-columns-gap" />
                  <span>{t.goToCompareBtn}</span>
                </button>
              </div>
            )}

            <Suspense fallback={<SectionFallback text={t.loadingWindow} />}>
              <FilterBar
                category={category}
                onCategoryChange={handleCategoryChange}
                search={search}
                onSearchChange={handleSearchChange}
                sort={sort}
                onSortChange={handleSortChange}
                selectedByCategory={selectedByCategory}
                onResetFilters={handleResetFilters}
                t={t}
              />
            </Suspense>

            {loading && (
              <div className="p-5 glass-box text-center mb-4">
                <div className="spinner-border text-primary mb-2" role="status" />
                <p className="mb-0">{t.loadingData}</p>
              </div>
            )}

            {error && !loading && (
              <div className="alert alert-danger mb-4">{t[error]}</div>
            )}

            {!loading && !error && (
              <Suspense fallback={<SectionFallback text={t.loadingWindow} />}>
                <PartList
                  categoryName={t[activeCategory.nameKey]}
                  parts={visibleParts}
                  totalCount={sortedParts.length}
                  fields={activeCategory.fields}
                  selectedParts={currentSelected}
                  onTogglePart={handleTogglePart}
                  onOpenDetails={setModalPart}
                  page={page}
                  totalPages={totalPages}
                  onPageChange={setPage}
                  t={t}
                />
              </Suspense>
            )}
          </>
        )}

        {activePage === "porownanie" && (
          <Suspense fallback={<SectionFallback text={t.loadingWindow} />}>
            <CompareSections
              selectedByCategory={selectedByCategory}
              pickedByCategory={pickedByCategory}
              onRemovePart={handleRemovePart}
              onClearCategory={handleClearCategory}
              onPickForBuild={handlePickForBuild}
              onGoToCategory={handleGoToCategory}
              onGoToSummary={() => handleChangePage("podsumowanie")}
              t={t}
            />
          </Suspense>
        )}

        {activePage === "podsumowanie" && (
          <Suspense fallback={<SectionFallback text={t.loadingWindow} />}>
            <BuildSummary
              selectedByCategory={selectedByCategory}
              pickedByCategory={pickedByCategory}
              onClearAll={handleClearAll}
              onGoToCategory={handleGoToCategory}
              t={t}
            />
          </Suspense>
        )}
      </main>

      {modalPart && (
        <Suspense fallback={null}>
          <PartModal
            part={modalPart}
            fields={activeCategory.fields}
            isSelected={modalSelected}
            limitReached={modalLimitReached}
            onTogglePart={handleTogglePart}
            onClose={() => setModalPart(null)}
            t={t}
          />
        </Suspense>
      )}
    </div>
  );
}

export default App;
