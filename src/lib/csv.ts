const cell = (v: unknown) => {
  let s = String(v ?? "");
  // Neutralise spreadsheet formula injection from user-typed text.
  if (/^[=+\-@\t\r]/.test(s)) s = `'${s}`;
  return `"${s.replace(/"/g, '""')}"`;
};

export const toCsv = (columns: string[], rows: Record<string, unknown>[]) =>
  "\uFEFF" + [columns.map(cell).join(","), ...rows.map((r) => columns.map((c) => cell(r[c])).join(","))].join("\r\n") + "\r\n";
