import { Alert, Box, Snackbar, Typography } from "@mui/material";
import { AlertColor } from "../../common/type";
import { sxAlert, sxBox, sxContent, sxTitle } from "./CustomSnackbar.styles";
import { ReactNode } from "react";

interface Props {
  open: boolean;
  severity: AlertColor;
  title: string;
  message: string | ReactNode;
  handleClose: (e: React.SyntheticEvent | Event) => void;
}

const CustomSnackBar = (props: Props) => {
  const { open, severity, title, message, handleClose } = props;

  const getIcon = () => {
    if (severity === "success") {
      return <img src="/success_icon.png" alt="success icon" />;
    }
    if (severity === "error") {
      return <img src="/error_icon.png" alt="error icon" />;
    }
    return;
  };
  return (
    <Snackbar open={open} autoHideDuration={6000} onClose={handleClose}>
      <Alert
        role="alert"
        sx={sxAlert}
        icon={getIcon()}
        onClose={handleClose}
        severity={severity}
        variant="filled"
      >
        <Box sx={sxBox}>
          <Typography variant="body2" sx={sxTitle}>
            {title}
          </Typography>
          <Typography variant="body2" sx={sxContent}>
            {message}
          </Typography>
        </Box>
      </Alert>
    </Snackbar>
  );
};

export default CustomSnackBar;
