import { Box, Grid2, LinearProgress, Typography } from "@mui/material";
import CustomDataTable from "../customDataTable/CustomDataTable.component";
import { sxBox, sxGrid2 } from "./ReportList.styles";
import { Search } from "../search/Search.component";
import useReports from "../../hooks/useReports";
import useReportListGridColDef from "../../hooks/useReportListGridColDef";
import { ReportListType } from "../../common/type";
import { useEffect, useState } from "react";
import { GridRowsProp } from "@mui/x-data-grid";
import CustomSnackBar from "../customSnackbar/CustomSnackbar.component";
import { AlertColor } from "../../common/type";

const ReportList = () => {
  const { reports, loading, error } = useReports();
  const { columns, snackbarState } = useReportListGridColDef();
  const [filteredReports, setFilteredReports] = useState<ReportListType[]>(
    reports as ReportListType[]
  );

  const [snackbar, setSnackbar] = useState({
    open: false,
    title: "",
    message: "",
    type: "success",
  });

  useEffect(() => {
    setFilteredReports(reports as ReportListType[]);
  }, [reports]);

  useEffect(() => {
    setSnackbar({
      open: snackbarState.open,
      title: snackbarState.title,
      message: snackbarState.message,
      type: snackbarState.type,
    });
  }, [snackbarState]);

  useEffect(() => {
    if (error) {
      setSnackbar({
        open: true,
        title: "Something went wrong!",
        message: error,
        type: "error",
      });
    }
  }, [error]);

  const handleSearch = (filteredData: ReportListType[]) => {
    setFilteredReports(filteredData);
  };

  const handleAlertClose = () => {
    setSnackbar({
      open: false,
      title: "",
      message: "",
      type: "",
    });
  };

  return (
    <Box sx={sxBox}>
      <Grid2 alignItems="center" sx={sxGrid2} container>
        <Grid2 size={{ xs: 12, md: 8, lg: 9 }}>
          <Typography variant="body1" color="primary.main">
            GMS Reconciliation Report History
          </Typography>
        </Grid2>

        <Grid2 size={{ xs: 12, md: 4, lg: 3 }}>
          <Search data={reports as ReportListType[]} onSearch={handleSearch} />
        </Grid2>
      </Grid2>
      {loading && <LinearProgress />}
      {filteredReports && (
        <CustomDataTable
          columns={columns}
          rows={filteredReports as GridRowsProp}
        />
      )}
      <CustomSnackBar
        open={snackbar.open}
        severity={snackbar.type as AlertColor}
        title={snackbar.title}
        message={snackbar.message}
        handleClose={handleAlertClose}
      />
    </Box>
  );
};

export default ReportList;
