import { render, screen, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom";
import { DateSelectModal } from "./DateSelectModal.component";
import { FileType } from "../../common/type";

import { LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterMoment } from "@mui/x-date-pickers/AdapterMoment";
import userEvent from "@testing-library/user-event";
import moment from "moment";

const mockFile1: File = new File([""], "file1.pdf", { type: "pdf" });

const mockRows: FileType[] = [
  {
    id: "1",
    fileName: "file1.pdf",
    toDate: "",
    fromDate: "",
    accountOwner: "",
    fileType: "CAS",
    file: mockFile1,
    fileSize: 100,
  },
];
const mockHandleClose = jest.fn();
const mockOnConfirm = jest.fn();

describe("DateSelectModal", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  test("renders the modal with correct elemenst", () => {
    render(
      <LocalizationProvider dateAdapter={AdapterMoment} adapterLocale="en-us">
        {/* <ThemeProvider theme={theme}> */}
        <DateSelectModal
          open={true}
          rows={mockRows}
          type="CAS"
          handleClose={mockHandleClose}
          onConfirm={mockOnConfirm}
        />
        {/* </ThemeProvider> */}
      </LocalizationProvider>
    );
    expect(screen.getByText("File upload")).toBeInTheDocument();
    expect(
      screen.getByText("Give start and end date for selected files")
    ).toBeInTheDocument();
    expect(screen.getByText("Files")).toBeInTheDocument();
    expect(screen.getByText("Account owner")).toBeInTheDocument();
    expect(screen.getByText("Start Date")).toBeInTheDocument();
    expect(screen.getByText("End date")).toBeInTheDocument();
  });

  test("renders rows correctly", () => {
    render(
      <LocalizationProvider dateAdapter={AdapterMoment} adapterLocale="en-us">
        {/* <ThemeProvider theme={theme}> */}
        <DateSelectModal
          open={true}
          rows={mockRows}
          type="CAS"
          handleClose={mockHandleClose}
          onConfirm={mockOnConfirm}
        />
        {/* </ThemeProvider> */}
      </LocalizationProvider>
    );
    mockRows.forEach((row) =>
      expect(screen.getByText(row.fileName)).toBeInTheDocument()
    );
  });

  test("calls the handleClose when cancel button clicked", () => {
    render(
      <LocalizationProvider dateAdapter={AdapterMoment} adapterLocale="en-us">
        {/* <ThemeProvider theme={theme}> */}
        <DateSelectModal
          open={true}
          rows={mockRows}
          type="CAS"
          handleClose={mockHandleClose}
          onConfirm={mockOnConfirm}
        />
        {/* </ThemeProvider> */}
      </LocalizationProvider>
    );
    fireEvent.click(screen.getByText("Cancel"));
    expect(mockHandleClose).toHaveBeenCalled();
  });

  test("calls the onConfirm with correct data when confirm button clicked", async () => {
    render(
      <LocalizationProvider dateAdapter={AdapterMoment} adapterLocale="en-us">
        <DateSelectModal
          open={true}
          rows={mockRows}
          type="GMS"
          handleClose={mockHandleClose}
          onConfirm={mockOnConfirm}
        />
      </LocalizationProvider>
    );

    const dateButtons = screen.getAllByLabelText("Choose date");

    // Open the DatePicker for Start Date
    const startDateButton = dateButtons[0]; // Assuming the first button is for the start date
    fireEvent.click(startDateButton); // Click the calendar icon to open the date picker

    // Select the start date (for example, January 1, 2025)
    const startDate = await screen.findByText("1"); // Wait for the date to appear
    fireEvent.click(startDate);

    // Check if the Confirm button is enabled
    const confirmButton = screen.getByRole("button", { name: /confirm/i });
    expect(confirmButton).not.toBeDisabled();

    // Click the Confirm button
    fireEvent.click(confirmButton);

    // Assert that onConfirm was called with the correct formValue
    expect(mockOnConfirm).toHaveBeenCalledWith(expect.anything(), [
      {
        ...mockRows[0],
        fromDate: moment().startOf("month").format("YYYY-MM-DD"),
      },
    ]);
  });

  test("display snackbar with error message when invalid date selection", async () => {
    render(
      <LocalizationProvider dateAdapter={AdapterMoment} adapterLocale="en-us">
        <DateSelectModal
          open={true}
          rows={mockRows}
          type="CAS"
          handleClose={mockHandleClose}
          onConfirm={mockOnConfirm}
        />
      </LocalizationProvider>
    );

    const startDateInput = screen.getByLabelText(/Start date/i);
    const endDateInput = screen.getByLabelText(/End date/i);

    // Enter invalid dates
    await userEvent.type(startDateInput, "2025-01-28"); // Start date
    await userEvent.type(endDateInput, "2025-01-01"); // End date (before start date)

    // Check for the snackbar messages
    expect(
      await screen.findByText("Invalid Date Selection")
    ).toBeInTheDocument();
    expect(
      await screen.findByText("End date should be greater than start date")
    ).toBeInTheDocument();
  });
});
