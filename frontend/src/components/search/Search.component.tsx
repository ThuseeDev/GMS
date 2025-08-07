import { SearchOutlined } from "@mui/icons-material";
import {
  SearchIconWrapper,
  SearchWrapper,
  StyledInputBase,
} from "./Search.styled";
import { ReportListType } from "../../common/type";
import { useEffect, useState } from "react";
import { useDebounce } from "../../hooks/useDebounce";
import moment from "moment";

interface Props {
  data: ReportListType[];
  onSearch: (filteredData: ReportListType[]) => void;
}

export const Search = (props: Props) => {
  const { data } = props;
  const { onSearch } = props;
  const [searchText, setSearchText] = useState("");
  const debouncedSearchText = useDebounce(searchText, 300);

  const handleSearchTextChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchText(e.target.value);
  };
  useEffect(() => {
    if (data) {
      const searchText = debouncedSearchText.toLowerCase();

      const fieldsToCheck: (keyof ReportListType)[] = [
        "id",
        "dateCreated",
        "dateCompleted",
        "status",
      ];

      const filteredData = data.filter((report) => {
        const formattedDateCreated = moment(report.dateCreated).format(
          "DD-MM-YYYY"
        );
        const formattedDateCompleted = moment(report.dateCompleted).format(
          "DD-MM-YYYY"
        );
        return fieldsToCheck.some((field) => {
          if (field === "dateCreated" || field === "dateCompleted") {
            return (
              formattedDateCreated.toLowerCase().includes(searchText) ||
              formattedDateCompleted.toLowerCase().includes(searchText)
            );
          }
          return (
            report[field] &&
            String(report[field]).toLowerCase().includes(searchText)
          );
        });
      });

      onSearch(filteredData);
    }
  }, [debouncedSearchText]);

  return (
    <SearchWrapper>
      <SearchIconWrapper>
        <SearchOutlined />
      </SearchIconWrapper>
      <StyledInputBase
        id="search"
        placeholder="Search…"
        inputProps={{ "aria-label": "search" }}
        onChange={handleSearchTextChange}
      />
    </SearchWrapper>
  );
};
