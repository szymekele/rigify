import { formatFieldValue } from "../data/categories";

function PartList({
  categoryName,
  parts,
  totalCount,
  fields,
  selectedParts,
  onTogglePart,
  onOpenDetails,
  page,
  totalPages,
  onPageChange,
  t
}) {
  function isSelected(partName) {
    return selectedParts.some((item) => item.name === partName);
  }

  if (parts.length === 0) {
    return (
      <div className="glass-box p-4 text-center mb-4">
        <p className="mb-0">{t.noPartsFound}</p>
      </div>
    );
  }

  return (
    <section className="mb-4">
      <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3">
        <h2 className="h5 fw-bold mb-0">
          {categoryName} ({totalCount})
        </h2>
        <span className="small opacity-75">
          {t.pageWord} {page} {t.ofWord} {totalPages}
        </span>
      </div>

      <div className="row g-3">
        {parts.map((part, index) => {
          const added = isSelected(part.name);
          const limitReached = selectedParts.length >= 3 && !added;
          const previewFields = fields.slice(1, 4);

          return (
            <div key={part.name + "-" + index} className="col-12 col-sm-6 col-lg-4">
              <div className={added ? "part-card selected" : "part-card"}>
                <h3 className="part-card-title">{part.name}</h3>

                <span className="price-pill">
                  <i className="bi bi-tag" />
                  <span>{formatFieldValue("price", part.price, t.noData)}</span>
                </span>

                <div className="spec-list">
                  {previewFields.map((field) => (
                    <div key={field.key} className="spec-row">
                      <span className="spec-label">{t[field.labelKey]}</span>
                      <span className="spec-value">
                        {formatFieldValue(field.key, part[field.key], t.noData)}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="d-flex gap-2">
                  <button
                    type="button"
                    className="app-btn app-btn-soft"
                    onClick={() => onOpenDetails(part)}
                  >
                    <i className="bi bi-info-circle" />
                    <span>{t.detailsBtn}</span>
                  </button>

                  <button
                    type="button"
                    className={
                      added
                        ? "app-btn app-btn-danger flex-grow-1"
                        : "app-btn app-btn-primary flex-grow-1"
                    }
                    disabled={limitReached}
                    onClick={() => onTogglePart(part)}
                  >
                    <i className={added ? "bi bi-trash3" : "bi bi-plus-lg"} />
                    <span>
                      {added
                        ? t.removeBtn
                        : limitReached
                        ? t.limitShortBtn
                        : t.addToCompareBtn}
                    </span>
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {totalPages > 1 && (
        <div className="d-flex justify-content-center align-items-center gap-3 mt-4">
          <button
            type="button"
            className="app-btn app-btn-soft"
            disabled={page <= 1}
            onClick={() => onPageChange(page - 1)}
          >
            <i className="bi bi-chevron-left" />
            <span>{t.prevBtn}</span>
          </button>

          <span className="fw-semibold small">
            {page} / {totalPages}
          </span>

          <button
            type="button"
            className="app-btn app-btn-soft"
            disabled={page >= totalPages}
            onClick={() => onPageChange(page + 1)}
          >
            <span>{t.nextBtn}</span>
            <i className="bi bi-chevron-right" />
          </button>
        </div>
      )}
    </section>
  );
}

export default PartList;
