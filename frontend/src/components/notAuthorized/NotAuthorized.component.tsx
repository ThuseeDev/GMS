import { Box, Typography } from "@mui/material";
import CustomButton from "../button/Button.component";
import { sxBoxContainer } from "./NotAuthorized.styles";
import { useMsal } from "@azure/msal-react";

const NotFound = () => {
  const { instance } = useMsal();

  const logout = () => {
    instance.logoutRedirect();
  };

  return (
    <Box sx={sxBoxContainer}>
      <Box>
        <Typography variant="h1" color="primary.main">
          401
        </Typography>
        <Typography
          variant="h4"
          sx={{ marginBottom: "2rem" }}
          color="textSecondary"
        >
          You are not authorized
        </Typography>
        <Typography
          variant="h5"
          sx={{ marginBottom: "2rem", padding: "0 20%" }}
          color="textSecondary"
        >
          It seems like you don't have permission to use this portal. Please
          sign in with a different account.
        </Typography>
        <CustomButton
          id="logout"
          label="Continue logout"
          handleClick={logout}
          variant="contained"
        />
      </Box>
    </Box>
  );
};

export default NotFound;
