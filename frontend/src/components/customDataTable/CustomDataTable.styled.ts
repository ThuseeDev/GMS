import { styled, Theme } from "@mui/material";
import { DataGrid } from "@mui/x-data-grid";

export const StyledDataGrid = styled(DataGrid)(
  ({ theme }: { theme: Theme }) => ({
    borderTopLeftRadius: 0,
    borderTopRightRadius: 0,
    minWidth: '800px',
    ".MuiDataGrid-columnSeparator": {
      display: "none",
    },
    "& .MuiDataGrid-columnHeader": {
      backgroundColor: theme.palette.grey[100],
      padding: "0 20px",
      fontSize: "12px",
      fontWeight: "regular",
      color: theme.palette.primary.main,
    },
    "& .MuiDataGrid-columnHeader,.MuiDataGrid-columnHeader": {
      outline: "none !important",
    },
    "& .MuiDataGrid-cell": {
      display: "flex",
      alignItems: "center",
      padding: "0 20px",
      fontWeight: theme.typography.fontWeightLight,
      color: theme.palette.primary.main,
    },
    "& .MuiDataGrid-cell:focus,.MuiDataGrid-cell:focus-within ": {
      outline: "none !important",
    },
    "& .MuiDataGrid-sortIcon": {
      opacity: "inherit !important",
    },

    "& .MuiDataGrid-iconButtonContainer": {
      visibility: "visible",
    },
  })
);

export const sxBoxWrapper = {
  width: "100%",
  overflowX: "auto",
}
