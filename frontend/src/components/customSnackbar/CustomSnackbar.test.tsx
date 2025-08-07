import { render, screen, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom";
import CustomSnackBar from "./CustomSnackbar.component";

describe("CustomSnackbar", () => {
  const handleClose = jest.fn();
  test("renders customSnackbar with success severity", () => {
    render(
      <CustomSnackBar
        open={true}
        severity="success"
        title="success"
        message="This is a success message"
        handleClose={handleClose}
      />
    );
    const imageElement = screen.getByText("success");
    expect(imageElement).toBeInTheDocument();
    expect(screen.getByAltText("success icon")).toBeInTheDocument();
  });

  test("renders customSnackbar with error severity", () => {
    render(
      <CustomSnackBar
        open={true}
        severity="error"
        title="error"
        message="This is a error message"
        handleClose={handleClose}
      />
    );
    expect(screen.getByText("error")).toBeInTheDocument();
    expect(screen.getByAltText("error icon")).toBeInTheDocument();
  });

  test("does not renders the customSnackbar when open is false", () => {
    render(
      <CustomSnackBar
        open={false}
        severity="success"
        title="success"
        message="This is a success message"
        handleClose={handleClose}
      />
    );
    expect(screen.queryByText("success")).not.toBeInTheDocument();
  });

  test("calls handleClose when snackbar close", () => {
    render(
      <CustomSnackBar
        open={true}
        severity="success"
        title="success"
        message="This is a success message"
        handleClose={handleClose}
      />
    );
    fireEvent.click(screen.getByRole("button", { name: /close/i }));
    expect(handleClose).toHaveBeenCalled();
  });
});
