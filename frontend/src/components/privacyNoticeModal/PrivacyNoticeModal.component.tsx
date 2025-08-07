import React from "react";
import {
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Typography,
} from "@mui/material";
import CustomButton from "../button/Button.component";
import { sxDialogTitle } from "./PrivacyNoticeModal.styles";

interface Props {
  isOpen: boolean;
  onClose: (event: React.SyntheticEvent | Event) => void;
}

const PrivacyNoticeModal = ({ isOpen, onClose }: Props) => {
  return (
    <Dialog
      open={isOpen}
      onClose={(event: React.SyntheticEvent | Event, reason) => {
        if (reason !== "backdropClick") {
          onClose(event);
        }
      }}
      maxWidth="sm"
      fullWidth
      aria-labelledby="privacy-notice-title"
      disableEscapeKeyDown
    >
      <DialogTitle id="privacy-notice-title" sx={sxDialogTitle}>
        Disclaimer: Use of AI & Automation
      </DialogTitle>
      <DialogContent dividers>
        <Typography
          variant="body1"
          sx={{ whiteSpace: "pre-line", lineHeight: 1.6 }}
        >
          {`This tool uses automated processes, including AI technologies, to assist in reconciling securities reported in the GMS (Grievance Management System) with those listed in the e-Consolidated Account Statement (CAS) provided by NSDL, CDSL, CAMS, and KFINTECH.

While the tool aims to provide accurate and efficient reconciliation, the outputs are generated based on the data provided and are intended for informational purposes only. Users are strongly advised to verify all results independently before relying on them for compliance, reporting, or decision-making.

We do not make any warranties, express or implied, about the completeness, accuracy, or reliability of the reconciliations or reports generated. By using this tool, you acknowledge and accept the inherent limitations of automated and AI-assisted systems.`}
        </Typography>
      </DialogContent>
      <DialogActions sx={{ justifyContent: "center", paddingBottom: 3 }}>
        <CustomButton
          id="privacy_notice_ok"
          handleClick={onClose}
          color="primary"
          variant="contained"
          label="OK"
        />
      </DialogActions>
    </Dialog>
  );
};

export default PrivacyNoticeModal;
