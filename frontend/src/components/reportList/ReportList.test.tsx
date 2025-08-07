import { render, screen, waitFor } from "@testing-library/react";
import "@testing-library/jest-dom";
// import useReports from "../../hooks/useReports";
import useReportListGridColDef from "../../hooks/useReportListGridColDef";
import useReports from "../../hooks/useReports";
import ReportList from "./ReportList.component";

jest.mock("../../hooks/useReports");
jest.mock("../../hooks/useReportListGridColDef");

jest.mock("../../service/axiosInstance", () => ({
  NODE_ENV: "test",
  VITE_APP_API_BASE_URL: "https://gmsreconciliationapi.azurewebsites.net",
}));

describe("ReportList", () => {
  const mockReports = [
    {
      id: 1,
      dateCreated: "2024-01-19 03:14:07",
      dateCompleted: "",
      finalReportPath: "",
      status: "InProgress",
    },
    {
      id: 2,
      dateCreated: "2024-01-20 04:15:08",
      dateCompleted: "2024-01-20 04:15:08",
      finalReportPath:
        "https://gmsreportblob.blob.core.windows.net/reportuploadcontainer/GMSReconciliationReport_6.docx",
      status: "Completed",
    },
  ];
  beforeEach(() => {
    jest.clearAllMocks();
  });

  test("renders the loading state", () => {
    (useReports as jest.Mock).mockReturnValue({
      reports: [],
      loading: true,
      error: null,
    });
    (useReportListGridColDef as jest.Mock).mockReturnValue({
      columns: [],
      snackbarState: {
        open: false,
        title: "",
        message: "",
        type: "success",
      },
    });
    render(<ReportList />);
    expect(screen.getByRole("progressbar")).toBeInTheDocument();
  });

  test("renders the reportlist when reports are available", async () => {
    (useReports as jest.Mock).mockReturnValue({
      reports: mockReports,
      loading: false,
      error: null,
    });
    (useReportListGridColDef as jest.Mock).mockReturnValue({
      columns: [
        { field: "id", headerName: "Id", flex: 0.5, hideable: false },
        {
          field: "dateCreated",
          headerName: "Reconciliate Date",
          flex: 1,
          hideable: false,
        },
        {
          field: "dateCompleted",
          headerName: "Completed Date",
          flex: 1,
          hideable: false,
        },
        { field: "status", headerName: "Status", flex: 1, hideable: false },
      ],
      snackbarState: {
        open: false,
        title: "",
        message: "",
        type: "success",
      },
    });
    render(<ReportList />);
    await waitFor(() => {
      expect(screen.getByText("Completed")).toBeInTheDocument();
      expect(screen.getByText("InProgress")).toBeInTheDocument();
    });
  });

  test("displays snackbar when there is an error occured", async () => {
    (useReports as jest.Mock).mockReturnValue({
      reports: [],
      loading: false,
      error: "Failed to fetch the reports",
    });
    (useReportListGridColDef as jest.Mock).mockReturnValue({
      columns: [],
      snackbarState: {
        open: true,
        title: "Something went wrong!",
        message: "Failed to fetch the reports",
        type: "error",
      },
    });
    render(<ReportList />);
    await waitFor(() => {
      expect(screen.getByText("Something went wrong!")).toBeInTheDocument();
      expect(
        screen.getByText("Failed to fetch the reports")
      ).toBeInTheDocument();
    });
  });
});
