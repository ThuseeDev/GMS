import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import ReportView from "./Reports.page";
import { MemoryRouter } from "react-router-dom";
import useReports from "../../hooks/useReports";
import useReportListGridColDef from "../../hooks/useReportListGridColDef";

jest.mock("../../service/axiosInstance", () => ({
  NODE_ENV: "test",
  VITE_APP_API_BASE_URL: "https://gmsreconciliationapi.azurewebsites.net",
  get: jest.fn(),
}));

jest.mock("../../hooks/useReports");
jest.mock("../../hooks/useReportListGridColDef");

describe("Reports", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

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

  test("renders the page title, description, startYourReconciliation button and report list correctly", () => {
    render(
      <MemoryRouter>
        <ReportView />
      </MemoryRouter>
    );

    const titleElement = screen.getByText(/gms reconciliation Dashboard/i);
    const descriptionElement = screen.getByText(
      /access and review past reconciliation reports with ease/i
    );
    const reconciliationElement = screen.getByText(
      /start your reconciliation/i
    );
    const reportListElement = screen.getByText(
      /GMS Reconciliation Report History/i
    );

    expect(titleElement).toBeInTheDocument();
    expect(descriptionElement).toBeInTheDocument();
    expect(reconciliationElement).toBeInTheDocument();
    expect(reportListElement).toBeInTheDocument();
  });
});
