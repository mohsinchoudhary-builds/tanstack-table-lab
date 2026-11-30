import { useState } from "react";
import {
  useReactTable,
  getCoreRowModel,
  getSortedRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  flexRender
} from "@tanstack/react-table";

const columns = [
  { accessorKey: "id", header: "ID" },
  { accessorKey: "name", header: "Product Name" },
  { accessorKey: "category", header: "Category", filterFn: "equalsString" },
  { accessorKey: "price", header: "Price" },
  { accessorKey: "stock", header: "Available Stock" },
  {
    // Practice 1: Availability column
    id: "availability",
    header: "Availability",
    accessorFn: row => (row.stock > 0 ? "In Stock" : "Out of Stock")
  }
];

function ProductTable({ data }) {
  const [sorting, setSorting] = useState([]);
  const [globalFilter, setGlobalFilter] = useState("");
  const [columnFilters, setColumnFilters] = useState([]);
  const [pagination, setPagination] = useState({ pageIndex: 0, pageSize: 3 });

  const table = useReactTable({
    data,
    columns,
    state: { sorting, globalFilter, columnFilters, pagination },
    onSortingChange: setSorting,
    onGlobalFilterChange: setGlobalFilter,
    onColumnFiltersChange: setColumnFilters,
    onPaginationChange: setPagination,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getPaginationRowModel: getPaginationRowModel()
  });

  // Category list data se khud banti hai
  const categories = [...new Set(data.map(product => product.category))];
  const rows = table.getRowModel().rows;

  return (
    <div>
      {/* Practice 4: Total products */}
      <p>Total Products: <strong>{data.length}</strong></p>

      <div className="toolbar">
        <input
          type="text"
          placeholder="Search products..."
          value={globalFilter}
          onChange={e => {
            setGlobalFilter(e.target.value);
            table.setPageIndex(0);
          }}
        />

        {/* Practice 2: Category filter */}
        <select
          value={table.getColumn("category").getFilterValue() ?? ""}
          onChange={e => {
            table.getColumn("category").setFilterValue(e.target.value);
            table.setPageIndex(0);
          }}
        >
          <option value="">All Categories</option>
          {categories.map(category => (
            <option key={category} value={category}>{category}</option>
          ))}
        </select>
      </div>

      <table>
        <thead>
          {table.getHeaderGroups().map(headerGroup => (
            <tr key={headerGroup.id}>
              {headerGroup.headers.map(header => (
                <th key={header.id}>
                  <button onClick={header.column.getToggleSortingHandler()}>
                    {flexRender(header.column.columnDef.header, header.getContext())}
                    {header.column.getIsSorted() === "asc"
                      ? " ↑"
                      : header.column.getIsSorted() === "desc"
                      ? " ↓"
                      : ""}
                  </button>
                </th>
              ))}
            </tr>
          ))}
        </thead>
        <tbody>
          {/* Practice 5: No products found */}
          {rows.length === 0 ? (
            <tr>
              <td colSpan={columns.length}>No products found</td>
            </tr>
          ) : (
            rows.map(row => (
              <tr key={row.id}>
                {row.getVisibleCells().map(cell => (
                  <td key={cell.id}>
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </td>
                ))}
              </tr>
            ))
          )}
        </tbody>
      </table>
      <br />

      <button
        onClick={() => table.previousPage()}
        disabled={!table.getCanPreviousPage()}
      >
        Previous
      </button>
      <span>
        {" "}Page {table.getState().pagination.pageIndex + 1} of {Math.max(table.getPageCount(), 1)}{" "}
      </span>
      <button
        onClick={() => table.nextPage()}
        disabled={!table.getCanNextPage()}
      >
        Next
      </button>
      <br /><br />

      <label>Products per page: </label>
      <select
        value={table.getState().pagination.pageSize}
        onChange={e => table.setPageSize(Number(e.target.value))}
      >
        <option value="2">2</option>
        <option value="3">3</option>
        <option value="5">5</option>
      </select>
    </div>
  );
}

export default ProductTable;