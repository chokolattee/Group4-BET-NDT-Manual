import React from 'react';

export function ResponsiveTable<T>({
  columns,
  data,
  keyExtractor,
  renderMobileCard,
}: {
  columns: { key: string; header: string; render: (item: T) => React.ReactNode }[];
  data: T[];
  keyExtractor: (item: T) => string;
  renderMobileCard: (item: T) => React.ReactNode;
}) {
  return (
    <>
      <div className="hidden md:block overflow-x-auto rounded-xl border border-border bg-surface">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-border bg-surface-2">
              {columns.map((col) => (
                <th
                  key={col.key}
                  className="px-4 py-3 text-xs font-semibold uppercase tracking-wider text-text-muted"
                >
                  {col.header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {data.map((item) => (
              <tr key={keyExtractor(item)} className="hover:bg-surface-2/60 transition-colors">
                {columns.map((col) => (
                  <td key={col.key} className="px-4 py-3.5 text-sm text-text align-top">
                    {col.render(item)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="md:hidden space-y-3">
        {data.map((item) => (
          <div
            key={keyExtractor(item)}
            className="rounded-xl border border-border bg-surface p-4 shadow-sm"
          >
            {renderMobileCard(item)}
          </div>
        ))}
      </div>
    </>
  );
}
