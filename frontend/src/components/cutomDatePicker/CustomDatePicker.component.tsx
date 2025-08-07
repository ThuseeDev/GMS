import { Box, InputLabel } from "@mui/material";
import { DatePicker } from "@mui/x-date-pickers";
import { Moment } from "moment";
import {
  sxBoxWrapper,
  sxDatePicker,
  sxInputLabel,
} from "./CustomDatePicker.styles";

interface Props {
  label?: string;
  width?: string;
  minWidth?: string;
  value: Moment | null;
  ariaLabel: string;
  handleOnChange: (date: Moment | null) => void;
}

export const CustomDatePicker = (props: Props) => {
  const { label, value, ariaLabel, minWidth, width, handleOnChange } = props;
  return (
    <Box sx={sxBoxWrapper}>
      {label && (
        <InputLabel sx={sxInputLabel} variant="standard">
          {label}
        </InputLabel>
      )}
      <DatePicker
        sx={{ ...sxDatePicker, minWidth: minWidth, width: width }}
        value={value}
        slotProps={{
          popper: {
            modifiers: [
              {
                name: "flip",
                options: {
                  altBoundary: false,
                  fallbackPlacements: ["right", "left"],
                },
              },
            ],
          },
          textField: {
            inputProps: {
              "aria-label": ariaLabel,
            },
          },
        }}
        onChange={(value) => handleOnChange(value)}
      />
    </Box>
  );
};
