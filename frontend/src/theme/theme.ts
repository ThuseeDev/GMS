import { createTheme } from "@mui/material/styles";
import { palette } from "./palette";

export const theme = createTheme({
  palette: palette,
  typography: {
    fontFamily: "'EYInterstate', sans-serif",
    pageTitle: {
      lineHeight: 1.2,
      fontSize: 32,
      fontWeight: 400,
    },
    subTitle: {
      lineHeight: 1.6,
      fontSize: 18,
      fontWeight: 400,
    },
    body1Light: {
      color: "#4D4D5C",
      fontSize: 16,
      fontWeight: 300,
    },
    summaryValue: {
      fontSize: 30,
      fontWeight: 400,
    },
  },
  components: {
    MuiSelect: {
      styleOverrides: {
        select: {
          fontSize: "14px",
          fontWeight: "400",
          color: "#2e2e38",
        },
      },
    },
    MuiMenuItem: {
      styleOverrides: {
        root: {
          fontSize: "16px",
          fontWeight: "400",
          color: "#2e2e38",
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        colorSuccess: {
          backgroundColor: "#e7fce8",
          color: "#197335",
        },
        colorError: {
          backgroundColor: "#fcf5f3",
          color: "#c70117",
        },
        colorWarning: {
          color: "#656579",
          borderColor: "#d7d7dc",
        },
      },
    },
  },
});
