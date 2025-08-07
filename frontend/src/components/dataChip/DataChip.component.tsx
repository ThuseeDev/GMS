import { Chip } from "@mui/material";
import { sxChip } from "./DataChip.styles";
import { Color } from "../../common/type";

interface Props {
  label: string;
  color: Color;
}

export const DataChip = (props: Props) => {
  const { label, color } = props;

  return <Chip sx={sxChip} label={label} color={color} variant="outlined" />;
};
