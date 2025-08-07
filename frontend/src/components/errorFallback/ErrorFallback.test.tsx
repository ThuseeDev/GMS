import { fireEvent, render, screen } from "@testing-library/react";
import ErrorFallback from "./ErrorFallback.component";
import "@testing-library/jest-dom";

describe("ErrorFallback", () => {
  const mockResetErrorBoundry = jest.fn();
  beforeEach(() => {
    jest.clearAllMocks();
  });

  test("renders the error fallback component without crashing", () => {
    render(
      <ErrorFallback error={null} resetErrorBoundary={mockResetErrorBoundry} />
    );
    expect(screen.getByText("Something went Wrong!")).toBeInTheDocument();
    expect(
      screen.getByText(
        "We're sorry for the inconvenience. An unexpected error has occurred."
      )
    ).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: /try again/i })
    ).toBeInTheDocument();
  });

  test("display error message when error provided", () => {
    const error = new Error("Test error message");
    render(
      <ErrorFallback error={error} resetErrorBoundary={mockResetErrorBoundry} />
    );
    expect(screen.getByText("Click for more details")).toBeInTheDocument();

    expect(screen.getByText("Test error message")).toBeInTheDocument();
  });

  test("calls resetErrorBoundry when 'Try again' button is clicked", () => {
    render(
      <ErrorFallback error={null} resetErrorBoundary={mockResetErrorBoundry} />
    );
    fireEvent.click(screen.getByRole("button", { name: /try again/i }));

    expect(mockResetErrorBoundry).toHaveBeenCalled();
  });
});
