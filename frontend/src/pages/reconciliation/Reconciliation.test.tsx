import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import "@testing-library/jest-dom";
import Reconciliation from "./Reconciliation.page";
import {
  filterDuplicateFiles,
  getBrowser,
  isValidFileSize,
} from "../../common/utils";
import { LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterMoment } from "@mui/x-date-pickers/AdapterMoment";
import { ReconciliationRequest } from "../../service/reconciliate.service";

jest.mock("../../service/axiosInstance", () => ({
  NODE_ENV: "test",
  VITE_APP_API_BASE_URL: "https://gmsreconciliationapi.azurewebsites.net",
}));

jest.mock("../../service/reconciliate.service", () => ({
  ReconciliationRequest: jest.fn(),
}));

jest.mock("../../common/utils", () => ({
  getBrowser: jest.fn(),
  isValidFileSize: jest.fn(),
  filterDuplicateFiles: jest.fn((files) => files), // Mocking filterDuplicateFiles to return files as is
}));

describe("Reconciliation", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  test("Renders the welcome message and description", () => {
    (getBrowser as jest.Mock).mockReturnValue("Chrome");
    render(
      <LocalizationProvider dateAdapter={AdapterMoment} adapterLocale="en-us">
        <Reconciliation />
      </LocalizationProvider>
    );
    const titleELement = screen.getByText(
      /Welcome to the GMS Reconciliation tool!/i
    );
    // const descriptionElement = screen.getByText(
    //   /This tool helps you in reconciling your securities already reported in GMS against the securities listed in e-Consolidated Account Statement (CAS) provided by National Securities Depository Limited (NSDL), Central Depository Services (India) Limited (CDSL), and CAMS+KFINTECH automatically./i
    // );
    expect(titleELement).toBeInTheDocument();
    // expect(descriptionElement).toBeInTheDocument();
  });

  test("shows the snacbar when maximum file size exceed", async () => {
    (getBrowser as jest.Mock).mockReturnValue("Chrome");
    render(<Reconciliation />);
    (isValidFileSize as jest.Mock).mockReturnValue(false);
    const fileInput = screen.getAllByLabelText(/fileInput/i)[0];
    const mockFile: File = new File([""], "file1.xlsx", { type: "text/xlsx" });

    fireEvent.input(fileInput, { target: { files: [mockFile] } });

    const snackbarMessage = await screen.findByText(
      /Maximum File Size Exceeded/i
    );

    expect(snackbarMessage).toBeInTheDocument();
  });

  test("handle file selection and open date select modal", async () => {
    (getBrowser as jest.Mock).mockReturnValue("Chrome");
    render(
      <LocalizationProvider dateAdapter={AdapterMoment} adapterLocale="en-us">
        <Reconciliation />
      </LocalizationProvider>
    );
    (isValidFileSize as jest.Mock).mockReturnValue(true);
    const fileInput = screen.getAllByLabelText(/fileInput/i)[0];
    const mockFile: File = new File(["dummy content"], "file2.xlsx", {
      type: "text/xlsx",
    });

    fireEvent.input(fileInput, { target: { files: [mockFile] } });
    const dateModal = await screen.findByText(/Confirm/i);
    expect(dateModal).toBeInTheDocument();
  });

  test("reconciliates files successfully", async () => {
    (getBrowser as jest.Mock).mockReturnValue("Chrome");
    const mockGMSFile = new File(["gms content"], "gmsFile.xlsx", {
      type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    });
    const mockCASFile = new File(["cas content"], "casFile.pdf", {
      type: "application/pdf",
    });

    (isValidFileSize as jest.Mock).mockReturnValue(true);
    (filterDuplicateFiles as jest.Mock).mockReturnValue([mockCASFile]);

    render(
      <LocalizationProvider dateAdapter={AdapterMoment} adapterLocale="en-us">
        <Reconciliation />
      </LocalizationProvider>
    );

    const fileInput = screen.getAllByLabelText(/fileInput/i);

    // Simulate file uploads for GMS file
    fireEvent.input(fileInput[0], {
      target: { files: [mockGMSFile] },
    });

    expect(screen.getByText("File upload")).toBeInTheDocument();

    const dateButtons = screen.getAllByLabelText("Choose date");

    // Open the DatePicker for Start Date
    const startDateButton = dateButtons[0]; // Assuming the first button is for the start date
    fireEvent.click(startDateButton); // Click the calendar icon to open the date picker

    // // Debug the current state of the DOM
    // screen.debug(); // Print the current DOM structure to the console

    // Select the start date (for example, January 1, 2025)
    const startDate = await screen.findByText("1"); // Wait for the date to appear
    fireEvent.click(startDate);

    // // Open the DatePicker for End Date
    // const endDateButton = dateButtons[1]; // Assuming the second button is for the end date
    // fireEvent.click(endDateButton); // Click the calendar icon to open the date picker

    // // Select the end date (for example, January 28, 2025)
    // const endDate = await screen.findByText("28"); // Wait for the date to appear
    // fireEvent.click(endDate);

    // Check if the Confirm button is enabled
    const confirmButton = screen.getByRole("button", { name: /confirm/i });
    expect(confirmButton).not.toBeDisabled();

    // Click the Confirm button
    fireEvent.click(confirmButton);

    // Simulate file uploads for CAS file
    fireEvent.input(fileInput[1], {
      target: { files: [mockCASFile] },
    });

    expect(screen.getByText("File upload")).toBeInTheDocument();

    const dateButtonsCAS = screen.getAllByLabelText("Choose date");

    // Open the DatePicker for Start Date
    const startDateButtonCAS = dateButtonsCAS[0]; // Assuming the first button is for the start date
    fireEvent.click(startDateButtonCAS); // Click the calendar icon to open the date picker

    // // Debug the current state of the DOM
    // screen.debug(); // Print the current DOM structure to the console

    // Select the start date (for example, January 1, 2025)
    const startDateCAS = await screen.findByText("1"); // Wait for the date to appear
    fireEvent.click(startDateCAS);

    // Open the DatePicker for End Date
    const endDateButtonCAS = dateButtonsCAS[1]; // Assuming the second button is for the end date
    fireEvent.click(endDateButtonCAS); // Click the calendar icon to open the date picker

    // Select the end date (for example, January 28, 2025)
    const endDateCAS = await screen.findByText("28"); // Wait for the date to appear
    fireEvent.click(endDateCAS);

    // Check if the Confirm button is enabled
    const confirmButtonCAS = screen.getByRole("button", { name: /confirm/i });
    expect(confirmButtonCAS).not.toBeDisabled();

    // Click the Confirm button
    fireEvent.click(confirmButtonCAS);

    // Click the reconcile button
    const reconcileButton = screen.getByRole("button", { name: /Reconcile/i });
    expect(reconcileButton).not.toBeDisabled();
    fireEvent.click(reconcileButton);
    (ReconciliationRequest as jest.Mock).mockResolvedValue({});

    await waitFor(() => {
      expect(ReconciliationRequest).toHaveBeenCalled();
      expect(screen.getByText(/Reconciliation Initiated/i)).toBeInTheDocument();
    });
  });
});
