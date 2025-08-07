import { Box, Typography } from "@mui/material";
import { useNavigate } from "react-router-dom";
import CustomButton from "../button/Button.component";
import { sxBoxContainer } from "./NotFound.styles";

const NotFound = () => {
  const navigate = useNavigate();

  const handleGoHome = () => {
    navigate("/");
  };

  return (
    <Box sx={sxBoxContainer}>
      <Box>
        <Typography variant="h1" color="primary.main">
          404
        </Typography>
        <Typography
          variant="h4"
          sx={{ marginBottom: "2rem" }}
          color="textSecondary"
        >
          Page Not Found
        </Typography>
        <CustomButton
          id="go_home"
          label="Go to Home"
          handleClick={handleGoHome}
          variant="contained"
        />
      </Box>
    </Box>
  );
};

export default NotFound;
