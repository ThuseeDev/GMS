import { fireEvent, render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import { FileUploader } from "./FileUploader.componenent";

describe("FileUploader", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  const mockHandleOnChange = jest.fn();

  test("renders the button with correct text", () => {
    render(<FileUploader types={[".xlsx"]} />);
    expect(screen.getByText(/Click to select/i)).toBeInTheDocument();
    expect(screen.getByText(/or drag and drop/i)).toBeInTheDocument();
    expect(
      screen.getByText(/Supported Format: .xlsx and Max 15MB/i)
    ).toBeInTheDocument();
  });

  test("call handleOnChange when a file is selected", () => {
    render(
      <FileUploader types={[".xlsx"]} handleOnChange={mockHandleOnChange} />
    );
    const fileInput = screen.getByLabelText(/fileInput/i);

    const file = new File(["dummy content"], "example.xlsx", { type: "xlsx" });
    fireEvent.input(fileInput, { target: { files: [file] } });
    expect(mockHandleOnChange).toHaveBeenCalledTimes(1);
  });

  test("accept multiple files when multiple props is true", () => {
    render(
      <FileUploader types={[".xlsx"]} handleOnChange={mockHandleOnChange} />
    );
    const fileInput = screen.getByLabelText(/fileInput/i);

    const files = [
      new File(["dummy content"], "example1.xlsx", { type: "pdf" }),
      new File(["dummy content"], "example2.xlsx", { type: "docs" }),
    ];
    fireEvent.input(fileInput, { target: { files } });
    expect(mockHandleOnChange).toHaveBeenCalledTimes(1);
  });
});
