import { render, screen, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom";
import { AccountOwnerSelect } from "./AccountOwnerSelect.component";

describe("AccountOwnerSelect", () => {
  test("renders the select with the correct initial value", () => {
    render(<AccountOwnerSelect value="Self" onChange={() => {}} />);
    const selectElement = screen.getByRole("combobox");
    expect(selectElement).toHaveTextContent("Self");
  });

  test("calls onChange when a different option is selected", () => {
    const handleChange = jest.fn();
    render(<AccountOwnerSelect value="Self" onChange={handleChange} />);
    const selectElement = screen.getByRole("combobox");
    fireEvent.mouseDown(selectElement);

    const option = screen.getByText("Spouse");
    fireEvent.click(option);

    expect(handleChange).toHaveBeenCalledTimes(1);
    expect(handleChange.mock.calls[0][0].target.value).toBe("Spouse");
  });

  test("displays all options in the dropdown", () => {
    render(<AccountOwnerSelect value="Self" onChange={() => {}} />);
    const selectElement = screen.getByRole("combobox");
    fireEvent.mouseDown(selectElement);

    const listbox = screen.getByRole("listbox");
    expect(listbox).toBeInTheDocument();

    const options = screen.getAllByRole("option");
    expect(options).toHaveLength(3);
    expect(options[0]).toHaveTextContent("Self");
    expect(options[1]).toHaveTextContent("Spouse");
    expect(options[2]).toHaveTextContent("Dependent");
  });
});
