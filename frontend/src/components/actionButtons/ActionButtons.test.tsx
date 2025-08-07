import { render, screen, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom";
import { ActionButton } from "./ActionButtons.component";

describe("ActionButtons", () => {
  test("renders the view and download buttons", () => {
    render(
      <ActionButton
        loading={false}
        handleDownload={() => {}}
        handleView={() => {}}
      />
    );
    const viewButton = screen.getByRole("button", { name: /view/i });
    const downloadButton = screen.getByRole("button", {
      name: /download/i,
    });
    expect(viewButton).toBeInTheDocument();
    expect(downloadButton).toBeInTheDocument();
  });

  test("display a loading indicator when loading true", () => {
    render(
      <ActionButton
        loading={true}
        handleDownload={() => {}}
        handleView={() => {}}
      />
    );
    const loadingIndicator = screen.getByRole("progressbar");

    expect(loadingIndicator).toBeInTheDocument();
  });

  test("calls handleDownload when download button clicked", () => {
    const handleDownload = jest.fn();
    render(
      <ActionButton
        loading={false}
        handleDownload={handleDownload}
        handleView={() => {}}
      />
    );
    const downloadButton = screen.getByRole("button", {
      name: /download/i,
    });
    fireEvent.click(downloadButton);

    expect(handleDownload).toHaveBeenCalledTimes(1);
  });

  test("calls handleView when view button clicked", () => {
    const handleView = jest.fn();
    render(
      <ActionButton
        loading={false}
        handleDownload={() => {}}
        handleView={handleView}
      />
    );
    const viewButton = screen.getByRole("button", { name: /view/i });
    fireEvent.click(viewButton);

    expect(handleView).toHaveBeenCalledTimes(1);
  });
});
