import { ChevronDown, ChevronUp } from "lucide-react";
import { useMemo, useState } from "react";

export default function DataTable({
  columns = [],
  data = [],
  rowKey = "id",
  sortable = false,
  emptyMessage = "No data available.",
  compact = false,
  hoverable = true,
  className = "",
}) {
  const [sortConfig, setSortConfig] = useState({
    key: null,
    direction: "asc",
  });

  const sortedData = useMemo(() => {
    if (!sortable || !sortConfig.key) {
      return data;
    }

    const sorted = [...data];

    sorted.sort((a, b) => {
      const first = a[sortConfig.key];
      const second = b[sortConfig.key];

      if (first == null) return 1;
      if (second == null) return -1;

      if (
        typeof first === "number" &&
        typeof second === "number"
      ) {
        return sortConfig.direction === "asc"
          ? first - second
          : second - first;
      }

      return sortConfig.direction === "asc"
        ? String(first).localeCompare(String(second))
        : String(second).localeCompare(String(first));
    });

    return sorted;
  }, [data, sortable, sortConfig]);

  const handleSort = (column) => {
    if (!sortable || column.sortable === false) return;

    setSortConfig((previous) => ({
      key: column.key,
      direction:
        previous.key === column.key &&
        previous.direction === "asc"
          ? "desc"
          : "asc",
    }));
  };

  const getRowKey = (row, index) => {
    if (typeof rowKey === "function") {
      return rowKey(row, index);
    }

    return row[rowKey] ?? index;
  };

  const classes = [
    "ui-table-wrapper",
    compact ? "ui-table-compact" : "",
    hoverable ? "ui-table-hoverable" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={classes}>
      <table className="ui-table">
        <thead>
          <tr>
            {columns.map((column) => {
              const isSorted = sortConfig.key === column.key;
              const canSort =
                sortable && column.sortable !== false;

              return (
                <th
                  key={column.key}
                  className={
                    canSort
                      ? "ui-table-sortable"
                      : ""
                  }
                  onClick={() => handleSort(column)}
                >
                  <div className="ui-table-heading">
                    <span>{column.label}</span>

                    {canSort && (
                      <span className="ui-table-sort-icon">
                        {isSorted &&
                        sortConfig.direction === "desc" ? (
                          <ChevronDown size={14} />
                        ) : (
                          <ChevronUp
                            size={14}
                            className={
                              isSorted
                                ? "visible"
                                : ""
                            }
                          />
                        )}
                      </span>
                    )}
                  </div>
                </th>
              );
            })}
          </tr>
        </thead>

        <tbody>
          {sortedData.length === 0 ? (
            <tr>
              <td
                colSpan={columns.length || 1}
                className="ui-table-empty"
              >
                {emptyMessage}
              </td>
            </tr>
          ) : (
            sortedData.map((row, index) => (
              <tr key={getRowKey(row, index)}>
                {columns.map((column) => (
                  <td key={column.key}>
                    {column.render
                      ? column.render(
                          row,
                          index
                        )
                      : row[column.key] ?? "—"}
                  </td>
                ))}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}