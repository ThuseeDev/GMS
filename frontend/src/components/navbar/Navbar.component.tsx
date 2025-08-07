import {
  AppBar,
  Box,
  Divider,
  IconButton,
  Popper,
  Toolbar,
  Typography,
} from "@mui/material";
import EyLogo from "/ey_logo.png";
import {
  styleLogout,
  styleSpan,
  sxAppbar,
  sxBoxPopper,
  sxIconButton,
  sxImage,
  sxLogoutTypography,
  sxNotificationIcon,
  sxPopper,
  sxTitleTypography,
  sxToolbar,
  sxUserIcon,
  sxUserNameTypography,
} from "./Navbar.styles";
import {
  AccountCircle,
  Logout,
  NotificationsOutlined,
} from "@mui/icons-material";
import { useMsal } from "@azure/msal-react";
import React from "react";
import { useNavigate } from "react-router-dom";
import { LOGIN_TIMESTAMP_KEY, LOGOUT_IN_PROGRESS } from "../../common/constant";

export const NavBar = () => {
  const { instance } = useMsal();
  const navigate = useNavigate();
  const [anchorEl, setAnchorEl] = React.useState<HTMLButtonElement | null>(
    null
  );

  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    setAnchorEl(anchorEl ? null : event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const open = Boolean(anchorEl);
  const id = open ? "account-popover" : undefined;

  const account = instance.getAllAccounts()[0];

  const userName = account ? account.name : "User";

  const givenName = (account?.idTokenClaims?.given_name as string) || "";
  const familyName = (account?.idTokenClaims?.family_name as string) || "";

  const initials = `${givenName.charAt(0)}${familyName.charAt(
    0
  )}`.toUpperCase();

  const handleLogout = () => {
    sessionStorage.setItem(LOGOUT_IN_PROGRESS, "true");
    localStorage.removeItem(LOGIN_TIMESTAMP_KEY);
    if (account) {
      instance.logoutRedirect({
        account: account,
        postLogoutRedirectUri: "/",
      });
    }
    handleClose();
  };

  const handleLogoClick = () => {
    navigate("/portal");
  };

  return (
    <AppBar sx={sxAppbar} elevation={0} position="sticky">
      <Toolbar variant="dense" disableGutters sx={sxToolbar}>
        <Box
          component="img"
          alt="ey logo"
          src={EyLogo}
          sx={sxImage}
          onClick={handleLogoClick}
        />
        <Typography sx={sxTitleTypography} variant="body1" component="div">
          GMS Reconciliation
        </Typography>
        <IconButton sx={sxIconButton} size="large" color="primary">
          <NotificationsOutlined sx={sxNotificationIcon} />
        </IconButton>
        <IconButton
          sx={sxIconButton}
          onClick={handleClick}
          size="large"
          color="primary"
        >
          {userName === "User" ? (
            <AccountCircle sx={sxUserIcon} />
          ) : (
            <span style={{ ...styleSpan, textAlign: "center" }}>
              {initials}
            </span>
          )}
        </IconButton>
        <Popper sx={sxPopper} id={id} open={open} anchorEl={anchorEl}>
          <Box sx={sxBoxPopper}>
            <Typography sx={sxUserNameTypography}>{userName}</Typography>

            <Divider sx={{ margin: "0" }} />

            <Typography sx={sxLogoutTypography} onClick={handleLogout}>
              <Logout style={styleLogout} />
              Logout
            </Typography>
          </Box>
        </Popper>
      </Toolbar>
    </AppBar>
  );
};
