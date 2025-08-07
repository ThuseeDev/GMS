import { ReactNode } from "react";

import { Button, CircularProgress, Typography } from "@mui/material";
import { Color, Variant } from "../../common/type";
import { sxButton } from "./Button.styles";

interface Props {
  id: string;
  label: string;
  variant: Variant;
  loading?: boolean;
  color?: Color;
  disabled?: boolean;
  fullWidth?: boolean;
  startIcon?: ReactNode;
  endIcon?: ReactNode;

  handleClick?: (event: React.MouseEvent<HTMLButtonElement>) => void;
}
const CustomButton = (props: Props) => {
  const {
    id,
    label,
    variant,
    loading = false,
    disabled = false,
    fullWidth = false,
    startIcon,
    endIcon,
    color = "primary",
  } = props;
  const { handleClick } = props;

  return (
    <Button
      id={id}
      color={color}
      variant={variant}
      disabled={disabled || loading}
      fullWidth={fullWidth}
      startIcon={startIcon && !loading ? startIcon : null}
      endIcon={endIcon ? endIcon : null}
      onClick={handleClick}
      sx={{ ...sxButton, height: "40px" }}
    >
      {loading && <CircularProgress size="20px" color="inherit" />}
      <Typography
        sx={{
          marginLeft: startIcon && !loading ? "8px" : "0",
          marginRight: endIcon ? "8px" : "0",
        }}
        variant="body1"
      >
        {label}
      </Typography>
    </Button>
  );
};

export default CustomButton;
