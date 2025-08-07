import { fireEvent, render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import { Search } from "./Search.component";

jest.mock("../../hooks/useDebounce", () => ({
  useDebounce: (value: string) => value,
}));

describe("Search", () => {
  const mockOnSearch = jest.fn();

  const mockReports = [
    {
      id: 1,
      dateCreated: "2024-01-19 03:14:07",
      dateCompleted: "",
      finalReportPath: "",
      status: "InProgress",
      employeeEmail: "gtest@gds.ey.com",
      dateFrom: "2025-01-01T00:00:00",
      dateTo: "2025-01-31T00:00:00",
      dateModified: "2025-01-31T13:23:40.7440505",
    },
    {
      id: 2,
      dateCreated: "2024-01-20 04:15:08",
      dateCompleted: "2024-01-20 04:15:08",
      finalReportPath:
        "https://gmsreportblob.blob.core.windows.net/reportuploadcontainer/GMSReconciliationReport_6.docx",
      status: "Completed",
      employeeEmail: "gtest1@gds.ey.com",
      dateFrom: "2024-01-01T00:00:00",
      dateTo: "2025-12-12T00:00:00",
      dateModified: "2025-01-28T08:05:17.9545378",
    },
  ];

  beforeEach(() => {
    jest.clearAllMocks();
  });

  test("renders the search input", () => {
    render(<Search data={mockReports} onSearch={mockOnSearch} />);
    const searchInput = screen.getByPlaceholderText(/Search…/i);
    expect(searchInput).toBeInTheDocument();
  });

  test("calls the onSearch with filtered data after typing", () => {
    render(<Search data={mockReports} onSearch={mockOnSearch} />);
    const searchInput = screen.getByPlaceholderText(/Search…/i);

    fireEvent.change(searchInput, { target: { value: "Completed" } });
    expect(mockOnSearch).toHaveBeenCalledWith([
      {
        id: 2,
        dateCreated: "2024-01-20 04:15:08",
        dateCompleted: "2024-01-20 04:15:08",
        finalReportPath:
          "https://gmsreportblob.blob.core.windows.net/reportuploadcontainer/GMSReconciliationReport_6.docx",
        status: "Completed",
        employeeEmail: "gtest1@gds.ey.com",
        dateFrom: "2024-01-01T00:00:00",
        dateTo: "2025-12-12T00:00:00",
        dateModified: "2025-01-28T08:05:17.9545378",
      },
    ]);
  });
});
