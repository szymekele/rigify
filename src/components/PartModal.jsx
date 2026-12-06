import { formatFieldValue } from "../data/categories";

function PartModal({
  part,
  fields,
  isSelected,
  limitReached,
  onTogglePart,
  onClose,
  t
}) {
  if (!part) {
    return null;
  }

  return (
    <div
      className="modal d-block modal-backdrop-custom"
      tabIndex="-1"
      onClick={onClose}
    >
      <div
        className="modal-dialog modal-dialog-centered modal-dialog-scrollable"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="modal-content glass-box">
          <div className="modal-header border-0 pb-1">
            <h2 className="modal-title fs-5 fw-bold">{part.name}</h2>
            <button
              type="button"
              className="btn-close"
              aria-label={t.closeBtn}
              onClick={onClose}
            />
          </div>

          <div className="modal-body">
            <div className="spec-list mb-0">
              {fields.map((field) => (
                <div key={field.key} className="spec-row">
                  <span className="spec-label">{t[field.labelKey]}</span>
                  <span className="spec-value">
                    {formatFieldValue(field.key, part[field.key], t.noData)}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="modal-footer border-0 pt-1">
            <button
              type="button"
              className={
                isSelected ? "app-btn app-btn-danger" : "app-btn app-btn-primary"
              }
              disabled={limitReached}
              onClick={() => onTogglePart(part)}
            >
              <i className={isSelected ? "bi bi-trash3" : "bi bi-plus-lg"} />
              <span>
                {isSelected
                  ? t.removeFromCompare
                  : limitReached
                  ? t.limitInCategory
                  : t.addToCompareBtn}
              </span>
            </button>

            <button
              type="button"
              className="app-btn app-btn-soft"
              onClick={onClose}
            >
              <i className="bi bi-x-lg" />
              <span>{t.closeBtn}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default PartModal;
