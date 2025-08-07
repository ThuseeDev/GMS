import { MenuItem, Select, SelectChangeEvent } from "@mui/material";
import { sxSelect } from "./AccountOwnerSelect.styles";

interface Props {
  value: string;
  onChange: (event: SelectChangeEvent<string>) => void;
}

export const AccountOwnerSelect = (props: Props) => {
  const { value } = props;
  const { onChange } = props;
  return (
    <Select sx={sxSelect} value={value} onChange={onChange}>
      <MenuItem value="Self">Self</MenuItem>
      <MenuItem value="Spouse">Spouse</MenuItem>
      <MenuItem value="Dependent">Dependent</MenuItem>
    </Select>
  );
};
