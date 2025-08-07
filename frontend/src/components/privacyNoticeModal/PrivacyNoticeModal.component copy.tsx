import { Box, Typography } from "@mui/material";
import {
  sxModalContainer,
  sxModalContent,
  sxModalHeader,
  sxModalOverlay,
} from "./PrivacyNoticeModal.styles";
import CustomButton from "../button/Button.component";

interface Props {
  isOpen: boolean;
  onClose: (event: React.SyntheticEvent | Event) => void;
}

const PrivacyNoticeModal = (props: Props) => {
  const { isOpen, onClose } = props;

  if (!isOpen) return null;

  return (
    <Box sx={sxModalOverlay}>
      <Box sx={sxModalContainer}>
        <Typography variant="h5" sx={sxModalHeader}>
          Privacy Notice
        </Typography>
        <Typography variant="body1" sx={sxModalContent}>
          By logging into this system, you agree to our privacy policies. We
          collect and process personal data for the purpose of providing and
          improving our services.
        </Typography>
        <Box
          sx={{ display: "flex", justifyContent: "center", marginTop: "20px" }}
        >
          <CustomButton
            id="privacy_notice_ok"
            handleClick={onClose}
            color="primary"
            variant="contained"
            label="OK"
          />
        </Box>
      </Box>
    </Box>
  );
};

export default PrivacyNoticeModal;
