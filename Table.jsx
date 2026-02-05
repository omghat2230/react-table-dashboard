import React, { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { setFilteredData } from "../redux/tableSlice";
import * as XLSX from "xlsx";

import {
  useReactTable,
  getCoreRowModel,
  getPaginationRowModel,
  getSortedRowModel,
} from "@tanstack/react-table";

const Table = () => {
  const dispatch = useDispatch();

  const fullData = useSelector((state) => state.table.data);
  const data = useSelector((state) => state.table.filteredData);

  const [globalFilter, setGlobalFilter] = useState("");
  const [sorting, setSorting] = useState([]);
  const [pagination, setPagination] = useState({
    pageIndex: 0,
    pageSize: 5,
  });

  const columns = [
    { accessorKey: "id", header: "ID" },
    { accessorKey: "name", header: "Name" },
    { accessorKey: "email", header: "Email" },
    { accessorKey: "age", header: "Age" },
    { accessorKey: "city", header: "City" },
  ];

  useEffect(() => {
    const filtered = fullData.filter((row) =>
      Object.values(row).some((val) =>
        val.toString().toLowerCase().includes(globalFilter.toLowerCase())
      )
    );
    dispatch(setFilteredData(filtered));
  }, [globalFilter, fullData, dispatch]);

  const table = useReactTable({
    data,
    columns,
    state: { sorting, pagination },
    onSortingChange: setSorting,
    onPaginationChange: setPagination,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getSortedRowModel: getSortedRowModel(),
  });

  const downloadExcel = () => {
    const ws = XLSX.utils.json_to_sheet(data);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Data");
    XLSX.writeFile(wb, "table-data.xlsx");
  };

  return (
    <div className="max-w-6xl mx-auto mt-10 px-4">
      <div className="bg-white shadow-xl rounded-2xl p-6 border">

        {/* this teh top side ui  */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
          <input
            placeholder="🔍 Search..."
            value={globalFilter}
            onChange={(e) => setGlobalFilter(e.target.value)}
            className="px-4 py-2 border rounded-lg w-full md:w-64 focus:ring-2 focus:ring-blue-500 outline-none"
          />

          <button
            onClick={downloadExcel}
            className="px-5 py-2 rounded-xl font-semibold text-white
            bg-gradient-to-r from-green-600 to-emerald-600
            hover:from-green-700 hover:to-emerald-700
            transition-all shadow-md"
          >
            ⬇ Download Excel
          </button>
        </div>

        {/* this the table  ui */}
        <div className="overflow-x-auto rounded-lg">
          <table className="min-w-full border border-gray-200">
            <thead className="bg-gray-100">
              {table.getHeaderGroups().map((hg) => (
                <tr key={hg.id}>
                  {hg.headers.map((header) => (
                    <th
                      key={header.id}
                      onClick={header.column.getToggleSortingHandler()}
                      className="px-4 py-3 text-left font-semibold text-gray-700 cursor-pointer select-none"
                    >
                      {header.column.columnDef.header}
                      {{
                        asc: " 🔼",
                        desc: " 🔽",
                      }[header.column.getIsSorted()] ?? ""}
                    </th>
                  ))}
                </tr>
              ))}
            </thead>

            <tbody>
              {table.getRowModel().rows.map((row) => (
                <tr key={row.id} className="hover:bg-gray-50">
                  {row.getVisibleCells().map((cell) => (
                    <td key={cell.id} className="px-4 py-2 text-gray-700 border-t">
                      {cell.renderValue()}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/*  this is the agination side */}
        <div className="flex justify-center items-center gap-4 mt-6">
          <button
            onClick={() => table.previousPage()}
            disabled={!table.getCanPreviousPage()}
            className="px-4 py-2 rounded-lg bg-gray-200 hover:bg-gray-300 disabled:opacity-50"
          >
            ⬅ Previous
          </button>

          <span className="font-medium">
            Page {table.getState().pagination.pageIndex + 1}
          </span>

          <button
            onClick={() => table.nextPage()}
            disabled={!table.getCanNextPage()}
            className="px-4 py-2 rounded-lg bg-gray-200 hover:bg-gray-300 disabled:opacity-50"
          >
            Next ➡
          </button>
        </div>
      </div>
    </div>
  );
};

export default Table;
