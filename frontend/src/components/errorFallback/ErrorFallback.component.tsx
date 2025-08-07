import { Box, Typography } from "@mui/material";
import CustomButton from "../button/Button.component";
import { styleDetails, sxBoxContainer } from "./ErrorFallback.styles";

const ErrorFallback = ({
  error,
  resetErrorBoundary,
}: {
  error: Error | null;
  resetErrorBoundary: () => void;
}) => (
  <Box sx={sxBoxContainer}>
    <Box>
      <Typography variant="h4" color="primary.main">
        Something went Wrong!
      </Typography>
      <Typography variant="body1" marginBottom="2rem" color="textSecondary">
        We're sorry for the inconvenience. An unexpected error has occurred.
      </Typography>
      {error && (
        <details style={styleDetails}>
          <summary>Click for more details</summary>
          {error.message.toString()}
          <br />
        </details>
      )}
      <CustomButton
        id="try_again"
        label="Try again"
        handleClick={resetErrorBoundary}
        variant="contained"
      />
    </Box>
  </Box>
);

export default ErrorFallback;
