import {
  CATEGORIES,
  formatFieldValue,
  getBestPerformancePart,
  getCheapestPart
} from "../data/categories";

function CompareSections({
  selectedByCategory,
  pickedByCategory,
  onRemovePart,
  onClearCategory,
  onPickForBuild,
  onGoToCategory,
  onGoToSummary,
  t
}) {
  const activeCategories = CATEGORIES.filter((cat) => {
    const list = selectedByCategory[cat.id];
    return list && list.length > 0;
  });

  if (activeCategories.length === 0) {
    return (
      <section className="p-4 p-md-5 glass-box text-center">
        <i className="bi bi-columns-gap fs-1 text-accent d-block mb-2" />
        <h2 className="h4 fw-bold mb-2">{t.emptyCompareTitle}</h2>
        <p className="mb-3 opacity-75">{t.emptyCompareText}</p>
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

  return (
    <section>
      <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3">
        <h2 className="h4 fw-bold mb-0">
          <i className="bi bi-columns-gap me-2 text-accent" />
          {t.compareByCategory}
        </h2>
        <button
          type="button"
          className="app-btn app-btn-success"
          onClick={onGoToSummary}
        >
          <i className="bi bi-clipboard-check" />
          <span>{t.goToSummaryBtn}</span>
        </button>
      </div>

      {activeCategories.map((cat) => {
        const list = selectedByCategory[cat.id];
        const cheapest = getCheapestPart(list);
        const bestPerf = getBestPerformancePart(cat.id, list);
        const picked = pickedByCategory[cat.id];

        return (
          <div key={cat.id} className="p-3 p-md-4 glass-box mb-4">
            <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3">
              <h3 className="h5 fw-bold mb-0">
                <i className={"bi " + cat.icon + " me-2 text-accent"} />
                {t[cat.nameKey]} ({list.length} / 3)
              </h3>

              <div className="d-flex flex-wrap gap-2">
                <button
                  type="button"
                  className="app-btn app-btn-soft"
                  onClick={() => onGoToCategory(cat.id)}
                >
                  <i className="bi bi-plus-lg" />
                  <span>{t.addFromCatalogBtn}</span>
                </button>
                <button
                  type="button"
                  className="app-btn app-btn-danger"
                  onClick={() => onClearCategory(cat.id)}
                >
                  <i className="bi bi-trash3" />
                  <span>{t.clearSectionBtn}</span>
                </button>
              </div>
            </div>

            {list.length === 1 && (
              <div className="p-2 px-3 rounded-3 mb-3 small app-btn-soft">
                <i className="bi bi-info-circle me-2" />
                {t.addMoreHint}
              </div>
            )}

            <div className="table-responsive table-glass">
              <table className="table table-striped align-middle mb-0">
                <thead>
                  <tr>
                    <th>{t.paramHeader}</th>
                    {list.map((part) => {
                      const isCheapest =
                        list.length > 1 && cheapest && cheapest.name === part.name;
                      const isBestPerf =
                        list.length > 1 && bestPerf && bestPerf.name === part.name;
                      const isPicked = picked && picked.name === part.name;

                      return (
                        <th key={part.name} className="compare-col">
                          <div className="d-flex flex-column gap-2">
                            <span>{part.name}</span>

                            <div className="d-flex flex-wrap gap-1">
                              {isCheapest && (
                                <span className="custom-badge badge-cheap">
                                  <i className="bi bi-tag" />
                                  {t.cheapestBadge}
                                </span>
                              )}
                              {isBestPerf && (
                                <span className="custom-badge badge-perf">
                                  <i className="bi bi-speedometer2" />
                                  {t.bestPerfBadge}
                                </span>
                              )}
                            </div>

                            <div className="d-flex flex-wrap gap-2">
                              <button
                                type="button"
                                className={
                                  isPicked
                                    ? "app-btn app-btn-pick picked"
                                    : "app-btn app-btn-pick"
                                }
                                onClick={() => onPickForBuild(cat.id, part)}
                              >
                                <i className="bi bi-check2" />
                                <span>{isPicked ? t.pickedBtn : t.pickForBuildBtn}</span>
                              </button>
                              <button
                                type="button"
                                className="app-btn app-btn-danger"
                                onClick={() => onRemovePart(cat.id, part.name)}
                              >
                                <i className="bi bi-trash3" />
                                <span>{t.removeBtn}</span>
                              </button>
                            </div>
                          </div>
                        </th>
                      );
                    })}
                  </tr>
                </thead>
                <tbody>
                  {cat.fields.map((field) => (
                    <tr key={field.key}>
                      <td className="fw-semibold">{t[field.labelKey]}</td>
                      {list.map((part) => (
                        <td key={part.name + "-" + field.key}>
                          {formatFieldValue(field.key, part[field.key], t.noData)}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        );
      })}
    </section>
  );
}

export default CompareSections;
