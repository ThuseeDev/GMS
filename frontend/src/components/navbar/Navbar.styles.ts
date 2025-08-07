import { Theme } from "@mui/material";

export const sxAppbar = {
  zIndex: (theme: Theme) => theme.zIndex.drawer + 1,
  bgcolor: "common.white",
  height: "50px",
  padding: "0 16px",
};

export const sxToolbar = {
  minHeight: "50px",
  height: "50px",
};

export const sxTitleTypography = {
  color: "primary.main",
  flexGrow: 1,
  cursor: "pointer",
};

export const sxIconButton = {
  padding: "10px",
};

export const sxImage = {
  cursor: "pointer",
  marginRight: "10px",
  height: "30px",
  width: "30px",
};

export const sxUserIcon = {
  fontSize: "30px",
};
export const sxNotificationIcon = {
  fontSize: "25px",
};

export const sxPopper = {
  backgroundColor: "background.paper",
  borderRadius: "8px",
  boxShadow: 3,
  width: "200px",
  zIndex: 1300,
  padding: 0,
}

export const sxBoxPopper = {
  padding: 0,
  backgroundColor: "background.paper",
  borderRadius: "8px",
  overflow: "hidden",
}

export const sxUserNameTypography = {
  p: 2,
  fontWeight: "bold",
  color: "text.primary",
  fontSize: "16px",
  backgroundColor: "rgba(0, 0, 0, 0.05)",
}

export const sxLogoutTypography = {
  p: 2,
  cursor: "pointer",
  color: "text.primary",
  display: "flex",
  alignItems: "center",
  "&:hover": {
    backgroundColor: "rgba(0, 0, 0, 0.08)",
    borderRadius: "4px",
  },
  transition: "background-color 0.3s ease, padding 0.3s ease",
}

export const styleLogout = {
  verticalAlign: "middle",
  marginRight: "8px"
}

export const styleSpan = {
  display: "inline-block",
  width: "32px",
  height: "32px",
  fontSize: "initial",
  borderRadius: "50%",
  backgroundColor: "#2e2e38",
  color: "#fff",
  lineHeight: "33px",
}
