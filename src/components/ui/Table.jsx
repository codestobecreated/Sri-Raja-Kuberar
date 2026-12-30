/** rows: arrays of cells (text or components) */
export function Table({ columns, rows, empty = 'No records' }) {
  return (
    <div className="card overflow-x-auto">
      <table className="w-full text-sm">
        <thead className="bg-temple-50 text-temple-800"><tr>{columns.map((c, i) => <th key={i} className="text-left font-semibold px-4 py-3 whitespace-nowrap">{c}</th>)}</tr></thead>
        <tbody>
          {rows.length
            ? rows.map((cells, r) => <tr key={r} className="border-t hover:bg-gray-50">{cells.map((c, i) => <td key={i} className="px-4 py-3 align-top">{c}</td>)}</tr>)
            : <tr><td colSpan={columns.length} className="px-4 py-10 text-center text-gray-500">{empty}</td></tr>}
        </tbody>
      </table>
    </div>
  );
}
