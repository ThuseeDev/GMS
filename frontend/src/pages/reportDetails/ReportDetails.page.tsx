import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import { Box, Grid2, LinearProgress, Typography } from "@mui/material";
import {
  ArrowDownward,
  ArrowOutward,
  DescriptionOutlined,
  ErrorOutline,
  WarningAmber,
} from "@mui/icons-material";

import useReportDetails from "../../hooks/useReportDetails";
import useReportDetailsGridColDef from "../../hooks/useReportDetailsGridColDef";
import {
  sxBoxContainer,
  sxBoxDataTable,
  sxBoxWrapper,
  sxSummaryWrapper,
} from "./ReportDetails.styles";
import CustomDataTable from "../../components/customDataTable/CustomDataTable.component";
import BreadCrumb from "../../components/breadCrumb/BreadCrumb.component";
import SummaryCard from "../../components/summaryCard/SummaryCard.component";

import useSummaryData from "../../hooks/useSummaryData";
import { ReportDetailsType } from "../../common/type";
import CustomSnackBar from "../../components/customSnackbar/CustomSnackbar.component";
import { AlertColor } from "../../common/type";
import { GridValidRowModel } from "@mui/x-data-grid";
import CustomButton from "../../components/button/Button.component";
import { DownloadReportRequest } from "../../service/reconciliate.service";

const ReportDetails = () => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();

  useEffect(() => {
    if (!id) {
      navigate("/");
    }
  }, [id, navigate]);

  const { reportDetails, loading, error } = useReportDetails(id);

  const columns = useReportDetailsGridColDef();
  const { totalEntries, matchedRecords, missingRecords, disposalRecords } =
    useSummaryData(reportDetails as ReportDetailsType[]);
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
        title: "Error occurred!",
        message: error,
        type: "error",
      });
    }
  }, [error]);

  const downoloadReport = async () => {
    if (!id) return;
    try {
      await DownloadReportRequest(id as unknown as number);
      setSnackbar({
        open: true,
        title: "Download Successful",
        message: "The report has been downloaded successfully.",
        type: "success",
      });
    } catch (error) {
      console.error("Error downloading report:", error);
      setSnackbar({
        open: true,
        title: "Download Failed",
        message:
          "An error occurred while downloading the report. Please try again.",
        type: "error",
      });
    }
  };

  const handleAlertClose = () => {
    setSnackbar({
      open: false,
      title: "",
      message: "",
      type: "",
    });
  };

  const getRowId = (row: GridValidRowModel) => row.id;

  return (
    <Box sx={sxBoxContainer}>
      <Box sx={sxBoxWrapper}>
        <BreadCrumb />
        <Typography mt={2} mb={1} variant="pageTitle" color="primary.main">
          Reference Number: {id}
        </Typography>
        <Box sx={sxSummaryWrapper}>
          <Grid2 container spacing={2}>
            <Grid2 width="100%" size={{ sm: 12, md: 3, lg: 3 }}>
              <SummaryCard
                title="Total securities in GMS report and E-CAS"
                loading={loading}
                value={totalEntries}
                icon={<DescriptionOutlined color="primary" />}
                avatarBgColor="grey.100"
              />
            </Grid2>
            <Grid2 width="100%" size={{ sm: 12, md: 3, lg: 3 }}>
              <SummaryCard
                title="Matching securities"
                loading={loading}
                value={matchedRecords}
                icon={<ArrowOutward color="success" />}
                avatarBgColor="additional.avatarSuccessColor"
              />
            </Grid2>
            <Grid2 width="100%" size={{ sm: 12, md: 3, lg: 3 }}>
              <SummaryCard
                title="Missing securities in GMS"
                value={missingRecords}
                loading={loading}
                icon={<ErrorOutline color="error" />}
                avatarBgColor="additional.avatarErrorColor"
              />
            </Grid2>
            <Grid2 width="100%" size={{ sm: 12, md: 3, lg: 3 }}>
              <SummaryCard
                title="Exclusive to GMS"
                value={disposalRecords}
                loading={loading}
                icon={<WarningAmber color="warning" />}
                avatarBgColor="additional.avatarWarningColor"
              />
            </Grid2>
          </Grid2>
        </Box>
      </Box>
      {reportDetails && (
        <>
          <Box sx={sxBoxDataTable}>
            {loading && <LinearProgress />}
            <CustomDataTable
              isRowHeightAuto={true}
              columns={columns}
              rows={reportDetails}
              getRowId={getRowId}
            />
          </Box>
          <Box textAlign="right" marginTop={3} marginBottom={2}>
            <CustomButton
              id="download_btn"
              handleClick={downoloadReport}
              label="Download"
              variant="contained"
              startIcon={<ArrowDownward color="secondary" />}
            />
          </Box>
        </>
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

export default ReportDetails;
