import { CATEGORIES } from "../data/categories";

function FilterBar({
  category,
  onCategoryChange,
  search,
  onSearchChange,
  sort,
  onSortChange,
  selectedByCategory,
  onResetFilters,
  t
}) {
  const hasFilters = search !== "" || sort !== "default";

  return (
    <section id="katalog" className="p-3 p-md-4 glass-box mb-4">
      <div className="mb-3">
        <span className="form-label fw-semibold d-block mb-2">
          {t.partCategory}
        </span>
        <div className="category-pills">
          {CATEGORIES.map((item) => {
            const count = (selectedByCategory[item.id] || []).length;
            const isActive = category === item.id;

            return (
              <button
                key={item.id}
                type="button"
                className={isActive ? "cat-pill active" : "cat-pill"}
                onClick={() => onCategoryChange(item.id)}
              >
                <i className={"bi " + item.icon} />
                <span>{t[item.shortNameKey]}</span>
                {count > 0 && <span className="cat-pill-count">{count}</span>}
              </button>
            );
          })}
        </div>
      </div>

      <div className="row g-3 align-items-end">
        <div className="col-12 col-md-6">
          <label htmlFor="searchInput" className="form-label fw-semibold">
            <i className="bi bi-search me-1" />
            {t.searchLabel}
          </label>
          <input
            id="searchInput"
            type="text"
            className="form-control custom-input"
            placeholder={t.searchPlaceholder}
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
          />
        </div>

        <div className="col-12 col-md-4">
          <label htmlFor="sortSelect" className="form-label fw-semibold">
            {t.sortLabel}
          </label>
          <select
            id="sortSelect"
            className="form-select custom-input"
            value={sort}
            onChange={(e) => onSortChange(e.target.value)}
          >
            <option value="default">{t.sortDefault}</option>
            <option value="price-asc">{t.sortPriceAsc}</option>
            <option value="price-desc">{t.sortPriceDesc}</option>
            <option value="name-asc">{t.sortNameAsc}</option>
          </select>
        </div>

        <div className="col-12 col-md-2">
          <button
            type="button"
            className="app-btn app-btn-soft w-100"
            disabled={!hasFilters}
            onClick={onResetFilters}
          >
            <i className="bi bi-arrow-repeat" />
            <span>{t.resetBtn}</span>
          </button>
        </div>
      </div>
    </section>
  );
}

export default FilterBar;
