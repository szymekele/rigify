import {
  CATEGORIES,
  formatFieldValue,
  getBestPerformancePart,
  getCheapestPart
} from "../data/categories";

function BuildSummary({
  selectedByCategory,
  pickedByCategory,
  onClearAll,
  onGoToCategory,
  t
}) {
  const activeCategories = CATEGORIES.filter((cat) => {
    const list = selectedByCategory[cat.id];
    return list && list.length > 0;
  });

  if (activeCategories.length === 0) {
    return (
      <section className="p-4 p-md-5 glass-box text-center">
        <i className="bi bi-clipboard-check fs-1 text-accent d-block mb-2" />
        <h2 className="h4 fw-bold mb-2">{t.summaryEmptyTitle}</h2>
        <p className="mb-3 opacity-75">{t.summaryEmptyText}</p>
        <button
          type="button"
          className="app-btn app-btn-primary"
          onClick={() => onGoToCategory("cpu")}
        >
          <i className="bi bi-grid" />
          <span>{t.goToCatalogBtn}</span>
        </button>
      </section>
    );
  }

  let budgetTotal = 0;
  let perfTotal = 0;
  let userTotal = 0;

  const budgetItems = [];
  const perfItems = [];
  const userItems = [];

  for (let i = 0; i < activeCategories.length; i++) {
    const cat = activeCategories[i];
    const list = selectedByCategory[cat.id];

    const cheapest = getCheapestPart(list);
    const bestPerf = getBestPerformancePart(cat.id, list);
    const userPicked = pickedByCategory[cat.id] || null;

    if (cheapest) {
      budgetTotal += Number(cheapest.price) || 0;
      budgetItems.push({ category: t[cat.shortNameKey], part: cheapest });
    }

    if (bestPerf) {
      perfTotal += Number(bestPerf.price) || 0;
      perfItems.push({ category: t[cat.shortNameKey], part: bestPerf });
    }

    if (userPicked) {
      userTotal += Number(userPicked.price) || 0;
      userItems.push({ category: t[cat.shortNameKey], part: userPicked });
    } else {
      userItems.push({ category: t[cat.shortNameKey], part: null });
    }
  }

  const priceDifference = Math.abs(perfTotal - budgetTotal);

  return (
    <section>
      <div className="p-3 p-md-4 glass-box mb-4">
        <h2 className="h5 fw-bold mb-3">
          <i className="bi bi-check2-circle me-2 text-accent" />
          {t.categoryStatusTitle}
        </h2>
        <div className="category-pills">
          {CATEGORIES.map((cat) => {
            const count = (selectedByCategory[cat.id] || []).length;
            return (
              <button
                key={cat.id}
                type="button"
                className={count > 0 ? "cat-pill active" : "cat-pill"}
                onClick={() => onGoToCategory(cat.id)}
              >
                <i className={"bi " + cat.icon} />
                <span>{t[cat.shortNameKey]}</span>
                <span className="cat-pill-count">{count > 0 ? count : "+"}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="p-3 p-md-4 glass-box">
        <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-4">
          <div>
            <h2 className="h4 fw-bold mb-1">{t.summaryTitle}</h2>
            <p className="small mb-0 opacity-75">
              {t.priceDiffLabel}{" "}
              <strong>${priceDifference.toFixed(2)}</strong>
            </p>
          </div>

          <button
            type="button"
            className="app-btn app-btn-danger"
            onClick={onClearAll}
          >
            <i className="bi bi-trash3" />
            <span>{t.clearAllBtn}</span>
          </button>
        </div>

        <div className="row g-3">
          <div className="col-12 col-lg-4">
            <div className="summary-card accent-budget">
              <span className="custom-badge badge-cheap align-self-start mb-2">
                <i className="bi bi-tag" />
                {t.bestPriceBadge}
              </span>
              <h3 className="h5 fw-bold mb-3">{t.budgetTitle}</h3>

              <div className="spec-list">
                {budgetItems.map((item) => (
                  <div key={item.category} className="spec-row">
                    <div>
                      <div className="spec-label">{item.category}</div>
                      <div className="fw-semibold">{item.part.name}</div>
                    </div>
                    <span className="spec-value text-nowrap">
                      {formatFieldValue("price", item.part.price, t.noData)}
                    </span>
                  </div>
                ))}
              </div>

              <div className="pt-3 border-top d-flex justify-content-between align-items-center">
                <span className="fw-semibold">{t.finalPriceLabel}</span>
                <span className="summary-price text-success">
                  ${budgetTotal.toFixed(2)}
                </span>
              </div>
            </div>
          </div>

          <div className="col-12 col-lg-4">
            <div className="summary-card accent-perf">
              <span className="custom-badge badge-perf align-self-start mb-2">
                <i className="bi bi-speedometer2" />
                {t.bestPerfBadge}
              </span>
              <h3 className="h5 fw-bold mb-3">{t.maxTitle}</h3>

              <div className="spec-list">
                {perfItems.map((item) => (
                  <div key={item.category} className="spec-row">
                    <div>
                      <div className="spec-label">{item.category}</div>
                      <div className="fw-semibold">{item.part.name}</div>
                    </div>
                    <span className="spec-value text-nowrap">
                      {formatFieldValue("price", item.part.price, t.noData)}
                    </span>
                  </div>
                ))}
              </div>

              <div className="pt-3 border-top d-flex justify-content-between align-items-center">
                <span className="fw-semibold">{t.finalPriceLabel}</span>
                <span className="summary-price text-warning">
                  ${perfTotal.toFixed(2)}
                </span>
              </div>
            </div>
          </div>

          <div className="col-12 col-lg-4">
            <div className="summary-card accent-user">
              <span className="custom-badge badge-user align-self-start mb-2">
                <i className="bi bi-check2-circle" />
                {t.yourChoiceBadge}
              </span>
              <h3 className="h5 fw-bold mb-3">{t.yourBuildTitle}</h3>

              <div className="spec-list">
                {userItems.map((item) => (
                  <div key={item.category} className="spec-row">
                    <div>
                      <div className="spec-label">{item.category}</div>
                      <div className="fw-semibold">
                        {item.part ? item.part.name : t.notSelectedHint}
                      </div>
                    </div>
                    <span className="spec-value text-nowrap">
                      {item.part
                        ? formatFieldValue("price", item.part.price, t.noData)
                        : "-"}
                    </span>
                  </div>
                ))}
              </div>

              <div className="pt-3 border-top d-flex justify-content-between align-items-center">
                <span className="fw-semibold">{t.finalPriceLabel}</span>
                <span className="summary-price text-accent">
                  ${userTotal.toFixed(2)}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default BuildSummary;
