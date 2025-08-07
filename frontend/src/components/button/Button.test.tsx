import { render, screen, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom";
import CustomButton from "./Button.component";

describe("CustomButton", () => {
  test("renders the button with the correct label", () => {
    render(
      <CustomButton id="test-button" label="Click Me" variant="contained" />
    );
    const buttonElement = screen.getByText(/Click Me/i);
    expect(buttonElement).toBeInTheDocument();
  });

  test("calls handleClick when clicked", () => {
    const handleClick = jest.fn();
    render(
      <CustomButton
        id="test-button"
        label="Click Me"
        variant="contained"
        handleClick={handleClick}
      />
    );
    const buttonElement = screen.getByText(/Click Me/i);
    fireEvent.click(buttonElement);
    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  test("displays loading indicator when loading is true", () => {
    render(
      <CustomButton
        id="test-button"
        label="Click Me"
        variant="contained"
        loading={true}
      />
    );
    const loadingIndicator = screen.getByRole("progressbar");
    expect(loadingIndicator).toBeInTheDocument();
  });

  test("disables the button when disabled is true", () => {
    render(
      <CustomButton
        id="test-button"
        label="Click Me"
        variant="contained"
        disabled={true}
      />
    );
    const buttonElement = screen.getByRole("button");
    expect(buttonElement).toBeDisabled();
  });

  test("disables the button when loading is true", () => {
    render(
      <CustomButton
        id="test-button"
        label="Click Me"
        variant="contained"
        loading={true}
      />
    );
    const buttonElement = screen.getByRole("button");
    expect(buttonElement).toBeDisabled();
  });
});
