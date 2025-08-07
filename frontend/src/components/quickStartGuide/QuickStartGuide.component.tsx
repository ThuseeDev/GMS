import React from "react";
import {
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Typography,
  Box,
} from "@mui/material";
import CustomButton from "../button/Button.component";
import {
  sxDialogContent,
  sxDialogTitle,
  sxNoteBox,
} from "./QuickStartGuide.styles";
import {
  FileDownload,
  Visibility,
  CheckCircle as CheckCircleIcon,
  WarningAmber as WarningAmberIcon,
} from "@mui/icons-material";
import { sxIcon } from "../actionButtons/ActionButtons.styled";

interface Props {
  open: boolean;
  handleClose: (event: React.SyntheticEvent | Event) => void;
}

const QuickStartGuide = (props: Props) => {
  const { open, handleClose } = props;

  return (
    <Dialog
      open={open}
      disableScrollLock
      onClose={handleClose}
      maxWidth="md"
      fullWidth
    >
      <DialogTitle sx={sxDialogTitle}>Quick Start Guide</DialogTitle>
      <DialogContent sx={sxDialogContent}>
        <Box sx={sxNoteBox}>
          <Box display="flex" alignItems="center" mb={1}>
            <WarningAmberIcon color="warning" sx={{ mr: 1 }} />
            <Typography
              variant="subtitle1"
              fontWeight="bold"
              color="textPrimary"
            >
              This tool reconciles securities using ISIN
            </Typography>
          </Box>

          <Box display="flex" alignItems="center" mb={1}>
            <CheckCircleIcon color="primary" sx={{ mr: 1 }} />
            <Typography variant="body2" color="textPrimary">
              Securities included in GMS that do not have an assigned ISIN will
              not be reconciled using this tool. Please continue to manually
              reconcile these securities.
            </Typography>
          </Box>

          <Box display="flex" alignItems="center">
            <CheckCircleIcon color="primary" sx={{ mr: 1 }} />
            <Typography variant="body2" color="textPrimary">
              If a particular security is assigned multiple ISINs in the GMS
              report, each ISIN will be reconciled through this tool.
            </Typography>
          </Box>
        </Box>

        <Typography variant="body1" mt={2} mb={2}>
          Follow these steps to get started:
        </Typography>

        <Box mb={2}>
          <Typography variant="subtitle1" sx={{ fontWeight: "bold" }}>
            1. Global Monitoring System (GMS) Report
          </Typography>
          <Typography variant="body2">
            - Navigate to the Investments module within GMS and download the
            "Currently Reported Items" excel file. Please note it is mandatory
            to perform reconciliation using “Currently Reported Items” file to
            ensure your GMS is up to date.
          </Typography>
          <Box mt={2}>
            <span>
              <img
                src="/gms_report_pic_1.png"
                alt="GMS Report download"
                style={{ width: "100%", height: "auto", borderRadius: "8px" }}
              />
            </span>
          </Box>
          <Typography variant="body2">
            - This tool provides an additional feature to reconcile using
            historical confirmations report that can be downloaded from GMS. To
            access this report, click on{" "}
            <img src="/gms_report_pic_4.png" alt="GMS Report download menu" />{" "}
            Menu button {">"} Historical Confirmation Report {">"} Download
            relevant Prior Year confirmations report.
          </Typography>
          <Box mt={2}>
            <span>
              <img
                src="/gms_report_pic_2.png"
                alt="GMS Report download_2"
                style={{ borderRadius: "8px" }}
              />
            </span>
          </Box>
          <Box mt={2}>
            <span>
              <img
                src="/gms_report_pic_3.png"
                alt="GMS Report download_3"
                style={{ width: "100%", height: "auto", borderRadius: "8px" }}
              />
            </span>
          </Box>
          <Typography variant="body2" sx={{ lineHeight: 1.6 }}>
            - GMS report should be in Excel format and less than 15MB.
            <br />- Upload the GMS report in “Upload GMS exported file” section.
            <br />- Provide the date as on which the GMS report has been
            downloaded for the reconciliation.
          </Typography>
        </Box>

        <Box mb={2}>
          <Typography variant="subtitle1" sx={{ fontWeight: "bold" }}>
            2. e-CAS Files
          </Typography>
          <Typography variant="body2" sx={{ lineHeight: 1.6 }}>
            - You can upload a single or multiple e-CAS files during
            reconciliation.
            <br />- e-CAS files should be in <strong>PDF format</strong>,{" "}
            <strong>password unprotected</strong>, and{" "}
            <strong>less than 15MB</strong>.
            <br />- Ensure there is no text, image or object overwritten in the
            e-CAS files.
            <br />- Select the account owner from the dropdown and specify the
            start date and end date.
            <br />-{" "}
            <strong>
              Quantity and value may be masked before uploading e-CAS.
            </strong>
          </Typography>
        </Box>

        <Box mb={2}>
          <Typography variant="subtitle1" sx={{ fontWeight: "bold" }}>
            3. Start Reconciliation
          </Typography>
          <Typography variant="body2">
            - Once you have selected the files, click the{" "}
            <strong>Reconcile</strong> button to initiate the process.
          </Typography>
        </Box>

        <Box mb={2}>
          <Typography variant="subtitle1" sx={{ fontWeight: "bold" }}>
            4. Check Reconciliation Status
          </Typography>
          <Typography variant="body2" sx={{ lineHeight: 1.6 }}>
            - After initiating, the system will display an updated message:{" "}
            <strong>
              "Reconciliation Initiated. Process may take some time to generate
              report."
            </strong>
            <br />- The process may take some time to generate the report.
            <br />- You can check the initiated reconciliations in the{" "}
            <strong>Reports</strong> section.
          </Typography>
        </Box>

        <Box mb={2}>
          <Typography variant="subtitle1" sx={{ fontWeight: "bold" }}>
            5. Search Reports
          </Typography>
          <Typography variant="body2">
            - You can use the <strong>Search</strong> feature to find the
            historical report based on id, reconciled date, completed date, and
            status.
          </Typography>
        </Box>

        <Box mb={2}>
          <Typography variant="subtitle1" sx={{ fontWeight: "bold" }}>
            6. View and Download Reports
          </Typography>
          <Typography variant="body2">
            - For completed reconciliations, you will see <strong>View</strong>{" "}
            and <strong>Download</strong> buttons.
            <br />- Click the <strong>View</strong> <Visibility sx={sxIcon} />{" "}
            button to see the generated report.
            <br />- Use the <strong>Download</strong>{" "}
            <FileDownload sx={sxIcon} /> button to save the report as a
            document.
          </Typography>
        </Box>
      </DialogContent>
      <DialogActions>
        <CustomButton
          id="quick_guide_close"
          handleClick={handleClose}
          color="primary"
          variant="contained"
          label="Close"
        />
      </DialogActions>
    </Dialog>
  );
};

export default QuickStartGuide;
