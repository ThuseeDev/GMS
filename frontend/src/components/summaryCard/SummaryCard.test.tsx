import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import SummaryCard from "./SummaryCard.component";
import { DescriptionOutlined } from "@mui/icons-material";

describe("SummaryCard", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  test("renders the title and value correctly when not loading", () => {
    render(
      <SummaryCard
        title="Total entries"
        value={10}
        avatarBgColor="grey.100"
        icon={<DescriptionOutlined color="primary" />}
      />
    );
    const titleElement = screen.getByText(/Total entries/i);
    const valueElement = screen.getByText(/10/i);
    const iconElement = screen.getByTestId("DescriptionOutlinedIcon");

    expect(titleElement).toBeInTheDocument();
    expect(valueElement).toBeInTheDocument();
    expect(iconElement).toBeInTheDocument();
    expect(iconElement).toHaveStyle('background-color: "grey.100"');
  });

  test("renders the skeleton when loading is true", () => {
    render(
      <SummaryCard
        title=""
        value={0}
        avatarBgColor="grey.100"
        loading={true}
        icon={<DescriptionOutlined color="primary" />}
      />
    );
    const skeletonElement = screen.getByLabelText(/loading/i);

    expect(skeletonElement).toBeInTheDocument();
  });
});
