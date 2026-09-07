import { SearchX, RotateCcw } from "lucide-react";

export default function EmptySearchState({
  title = "No results found",
  message = "Try adjusting your search or filters.",
  onClear,
  clearLabel = "Clear search",
  icon: Icon = SearchX,
  className = "",
}) {
  return (
    <div
      className={`ui-empty-search-state ${className}`}
    >
      <div className="ui-empty-search-icon">
        <Icon size={22} strokeWidth={1.8} />
      </div>

      <h3 className="ui-empty-search-title">
        {title}
      </h3>

      <p className="ui-empty-search-message">
        {message}
      </p>

      {onClear && (
        <button
          type="button"
          className="ui-empty-search-button"
          onClick={onClear}
        >
          <RotateCcw size={13} />
          <span>{clearLabel}</span>
        </button>
      )}
    </div>
  );
}