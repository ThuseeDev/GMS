import { Box, InputLabel, OutlinedInput, Tooltip } from "@mui/material";
import {
  sxBoxWrapper,
  sxInputLabel,
  sxOutlinedInput,
} from "./CustomInput.styles";
import { InputType } from "../../common/type";
import { ChangeEvent } from "react";

interface Props {
  label?: string;
  value?: string;
  type?: InputType;
  minWidth?: string;
  name?: string;
  handleOnChange: (
    e: ChangeEvent<HTMLTextAreaElement | HTMLInputElement>
  ) => void;
}
const CustomInput = (props: Props) => {
  const { label, value, type = "text", name, minWidth, handleOnChange } = props;

  const handleChange = (
    e: ChangeEvent<HTMLTextAreaElement | HTMLInputElement>
  ) => {
    const { value } = e.target;

    // If the type is number, validate for non-negative numbers
    if (type === "number") {
      // Allow empty input (to clear the field)
      if (value === "" || /^[0-9]*$/.test(value)) {
        handleOnChange(e);
      }
    } else {
      handleOnChange(e);
    }
  };

  const inputElement = (
    <OutlinedInput
      onChange={handleChange}
      value={value}
      name={name}
      type={type}
      sx={{
        ...sxOutlinedInput,
        minWidth: minWidth,
        "& input": {
          whiteSpace: "nowrap",
          overflow: "hidden",
          textOverflow: "ellipsis",
        },
      }}
    />
  );

  return (
    <Box sx={sxBoxWrapper}>
      <InputLabel sx={sxInputLabel} variant="standard">
        {label}
      </InputLabel>
      {type === "text" ? (
        <Tooltip title={value || ""} placement="top" arrow>
          <span>{inputElement}</span>
        </Tooltip>
      ) : (
        inputElement
      )}
    </Box>
  );
};

export default CustomInput;
