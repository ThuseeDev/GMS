import { useNavigate } from "react-router-dom";
import { Box, Typography } from "@mui/material";
import { KeyboardArrowRight } from "@mui/icons-material";

import ReportList from "../../components/reportList/ReportList.component";
import CustomButton from "../../components/button/Button.component";
import {
  sxBoxContainer,
  sxBoxContentWrapper,
  sxBoxWrapper,
} from "./Reports.styles";

const ReportView = () => {
  const navigate = useNavigate();

  const handleReconcilate = () => {
    navigate("/portal");
  };

  return (
    <Box sx={sxBoxContainer}>
      <Box sx={sxBoxWrapper}>
        <Box sx={sxBoxContentWrapper}>
          <Typography variant="pageTitle" color="common.white">
            GMS Reconciliation Dashboard
          </Typography>
          <Typography variant="body1" color="common.white">
            Access and review past reconciliation reports with ease. Utilize
            search and sort options to locate specific reports.
          </Typography>
        </Box>
        <Box mt={2}>
          <CustomButton
            id="reconciliation_btn"
            label="Start your reconciliation"
            variant="contained"
            endIcon={<KeyboardArrowRight />}
            handleClick={handleReconcilate}
          />
        </Box>
      </Box>
      <ReportList />
    </Box>
  );
};

export default ReportView;
