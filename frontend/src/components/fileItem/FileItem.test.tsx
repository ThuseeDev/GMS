import { fireEvent, render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import { FileType } from "../../common/type";
import { FileItem } from "./FileItem.component";

describe("File", () => {
  const file: File = new File([""], "file1.xlsx", { type: "text/xlsx" });
  const mockFile: FileType = {
    id: "1",
    fileName: "file1.xlsx",
    toDate: "2025-01-31",
    fromDate: "2025-01-01",
    accountOwner: "",
    fileType: "GMS",
    file: file,
    fileSize: 1500,
  };

  const mockHandleDelete = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
  });

  test("renders the filename, date range and size correctly", () => {
    render(<FileItem file={mockFile} handleOnDelete={mockHandleDelete} />);
    expect(screen.getByText("file1.xlsx")).toBeInTheDocument();
    expect(screen.getByText("2 KB")).toBeInTheDocument();
    expect(screen.getByText("2025-01-01")).toBeInTheDocument();
  });

  test("handleDelete called when delete button clicked", () => {
    render(<FileItem file={mockFile} handleOnDelete={mockHandleDelete} />);
    const deleteButton = screen.getByRole("button", { name: /delete/i });
    fireEvent.click(deleteButton);
    expect(mockHandleDelete).toHaveBeenCalled();
  });
});
