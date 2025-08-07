import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import { GridColDef, GridRowsProp } from "@mui/x-data-grid";
import CustomDataTable from "./CustomDataTable.component";

describe("CustomDataTable", () => {
  const columns: GridColDef[] = [
    {
      field: "id",
      headerName: "Id",
    },
    {
      field: "dateCreated",
      headerName: "Reconciliate Date",
    },
    {
      field: "dateCompleted",
      headerName: "Completed Date",
    },
    {
      field: "status",
      headerName: "Status",
    },
  ];

  const rows: GridRowsProp = [
    {
      id: 1,
      dateCreated: "2024-01-19 03:14:07",
      dateCompleted: "2024-01-20 04:15:08",
      status: "Completed",
    },
    {
      id: 2,
      dateCreated: "2024-01-01 03:14:07",
      dateCompleted: "2024-01-20 04:15:08",
      status: "InProgress",
    },
    {
      id: 3,
      dateCreated: "2024-01-01 03:14:07",
      dateCompleted: "2024-01-21 04:15:08",
      status: "Failed",
    },
  ];
  test("renders the datagrid with the correct columns and rows", () => {
    render(<CustomDataTable columns={columns} rows={rows} />);
    expect(screen.getByText("Id")).toBeInTheDocument();
    expect(screen.getByText("Reconciliate Date")).toBeInTheDocument();
    expect(screen.getByText("Completed Date")).toBeInTheDocument();
    expect(screen.getByText("Status")).toBeInTheDocument();
  });
});
