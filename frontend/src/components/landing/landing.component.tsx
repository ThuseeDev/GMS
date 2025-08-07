import { useMsal } from "@azure/msal-react";
import {
  Button,
  Container,
  Typography,
  Box,
  CardActions,
  Card,
  CardContent,
} from "@mui/material";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import EyLogo from "/ey_logo.png";
import { sxButton, sxCard, sxContainer } from "./landing.styles";
import { msalInstance } from "../../auth/authConfig";
import { LOGIN_TIMESTAMP_KEY, LOGOUT_IN_PROGRESS } from "../../common/constant";
import LoadingBackdrop from "../loadingBackdrop/LoadingBackdrop.component";

const LandingPage = () => {
  const [isChecking, setIsChecking] = useState(true);
  const { instance } = useMsal();
  const navigate = useNavigate();

  useEffect(() => {
    // When landing on login page, reset the logout flag
    sessionStorage.setItem(LOGOUT_IN_PROGRESS, "false");
  }, []);

  useEffect(() => {
    const checkSSO = async () => {
      try {
        // Handle login redirect response first
        await instance.handleRedirectPromise();
        const accounts = instance.getAllAccounts();

        if (accounts.length > 0) {
          const account = accounts[0];
          msalInstance.setActiveAccount(account);
          navigate("/portal");
        }
      } catch (error: any) {
        console.error("[SSO] Error during silent login:", error);
      } finally {
        setIsChecking(false);
      }
    };

    checkSSO();
  }, [instance, navigate]);

  const accounts = instance.getAllAccounts();
  const isAuthenticated = accounts.length > 0;

  if (isChecking) {
    return <LoadingBackdrop open={true} />;
  }

  const handleLogin = () => {
    // Store current time before redirect login
    localStorage.setItem(LOGIN_TIMESTAMP_KEY, Date.now().toString());

    instance.loginRedirect().catch((error) => {
      console.error("Login failed", error);
      alert("Login failed. Please try again.");
    });
  };

  return (
    <Container maxWidth="md" sx={sxContainer}>
      {!isAuthenticated && (
        <Card sx={sxCard}>
          <CardContent>
            <Box
              component="img"
              alt="ey logo"
              src={EyLogo}
              height={50}
              width={50}
            />
            <Typography variant="h5" gutterBottom color="primary">
              Welcome to GMS Reconciliation
            </Typography>
            <Typography variant="body1" gutterBottom>
              The platform to automates financial data matching and discrepancy
              identification, enhancing accuracy and efficiency while reducing
              manual effort.
            </Typography>
          </CardContent>
          <CardActions style={{ justifyContent: "center" }}>
            <Button
              variant="contained"
              color="primary"
              onClick={handleLogin}
              sx={sxButton}
            >
              Login
            </Button>
          </CardActions>
        </Card>
      )}
    </Container>
  );
};

export default LandingPage;
