import React from "react";
import { Backdrop, CircularProgress, Typography } from "@mui/material";
import { sxBackDrop } from "./LoadingBackdrop.styles";

interface LoadingBackdropProps {
  open: boolean;
  message?: string;
}

const LoadingBackdrop: React.FC<LoadingBackdropProps> = ({
  open,
  message = "Checking...",
}) => {
  return (
    <Backdrop open={open} sx={sxBackDrop}>
      <CircularProgress color="inherit" />
      <Typography variant="h6" ml={2}>
        {message}
      </Typography>
    </Backdrop>
  );
};

export default LoadingBackdrop;
