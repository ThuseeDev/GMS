import { Box, LinearProgress } from "@mui/material";
import CustomDataTable from "../customDataTable/CustomDataTable.component";

import { useEffect, useState } from "react";
import { GridPaginationModel, GridRowsProp } from "@mui/x-data-grid";
import CustomSnackBar from "../customSnackbar/CustomSnackbar.component";
import { AlertColor, ErrorMessageType } from "../../common/type";
import useAdminReportsGridColDef from "../../hooks/useAdminReportsGridColDef";

interface Props {
  reports: GridRowsProp;
  loading: boolean;
  error: ErrorMessageType | null;
  page?: number;
  pageSize?: number;
  totalEntries?: number;
  onPaginationModalChange?: (model: GridPaginationModel) => void;
}
const AdminReports = (props: Props) => {
  const {
    reports,
    loading,
    error,
    page,
    pageSize,
    totalEntries,
    onPaginationModalChange,
  } = props;
  const { columns } = useAdminReportsGridColDef();

  const [snackbar, setSnackbar] = useState({
    open: false,
    title: "",
    message: "",
    type: "success",
  });

  useEffect(() => {
    if (error) {
      setSnackbar({
        open: true,
        title: error.title || "Something went wrong!",
        message: error.message,
        type: "error",
      });
    }
  }, [error]);

  const handleAlertClose = () => {
    setSnackbar({
      open: false,
      title: "",
      message: "",
      type: "",
    });
  };

  return (
    <Box>
      {loading && <LinearProgress />}
      {reports && (
        <CustomDataTable
          columns={columns}
          rows={reports as GridRowsProp}
          page={page}
          pageSize={pageSize}
          paginationMode="server"
          onPaginationModalChange={onPaginationModalChange}
          totalRowCount={totalEntries}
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

export default AdminReports;
