import {
  Box,
  InputLabel,
  MenuItem,
  Select,
  SelectChangeEvent,
} from "@mui/material";
import {
  sxBoxWrapper,
  sxInputLabel,
  sxMenuItem,
  sxSelect,
} from "./CustomSelect.styles";
import { SelectType } from "../../common/type";

interface Props {
  value?: string;
  label: string;
  options: SelectType[];
  name?: string;
  handleOnChange: (event: SelectChangeEvent) => void;
}

const CustomSelect = (props: Props) => {
  const { value = "", label, options, name, handleOnChange } = props;

  return (
    <Box sx={sxBoxWrapper}>
      <InputLabel sx={sxInputLabel} variant="standard">
        {label}
      </InputLabel>
      <Select
        MenuProps={{
          disableScrollLock: true,
        }}
        sx={sxSelect}
        name={name}
        value={value}
        onChange={handleOnChange}
        displayEmpty
      >
        <MenuItem sx={sxMenuItem} value="">
          Select...
        </MenuItem>
        {options.map((option: SelectType, index) => {
          return (
            <MenuItem sx={sxMenuItem} key={index} value={option.key}>
              {option.value}
            </MenuItem>
          );
        })}
      </Select>
    </Box>
  );
};

export default CustomSelect;
