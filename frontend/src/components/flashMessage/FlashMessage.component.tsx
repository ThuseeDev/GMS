import { Box, Typography, IconButton, Collapse, Divider } from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import ExpandLessIcon from "@mui/icons-material/ExpandLess";
import PriorityHighIcon from "@mui/icons-material/PriorityHigh";
import { useState } from "react";
import {
  sxFlashContainer,
  sxFlashHeaderRow,
  sxFlashHeader,
  sxFlashContent,
  sxFlashList,
  sxIconBox,
} from "./FlashMessage.styles";

interface Props {
  isOpen: boolean;
}

const FlashMessage = ({ isOpen }: Props) => {
  const [expanded, setExpanded] = useState(false);

  if (!isOpen) return null;

  return (
    <Box sx={sxFlashContainer} role="alert" aria-live="polite">
      <Box sx={sxFlashHeaderRow} onClick={() => setExpanded(!expanded)}>
        <Box display="flex" alignItems="center">
          <PriorityHighIcon sx={sxIconBox} />
          <Typography variant="subtitle1" sx={sxFlashHeader}>
            What is not included in your e-CAS
          </Typography>
        </Box>
        <Box>
          <IconButton
            size="small"
            onClick={(e) => {
              e.stopPropagation();
              setExpanded(!expanded);
            }}
            aria-label={expanded ? "Collapse" : "Expand"}
          >
            {expanded ? <ExpandLessIcon /> : <ExpandMoreIcon />}
          </IconButton>
        </Box>
      </Box>

      <Collapse in={expanded}>
        <Divider sx={{ my: 1 }} />
        <Box sx={sxFlashContent}>
          <ul style={sxFlashList}>
            <li>Securities listed outside India</li>
            <li>Securities held in physical certificate form</li>
            <li>Securities held via 401 (k), 403b</li>
            <li>Underlying investment via National Pension Scheme (NPS)</li>
            <li>
              Securities held via ULIPS / market linked insurance policies
            </li>
            <li>Atal Pension Yojana (APY) and underlying funds</li>
            <li>Unlisted Securities</li>
            <li>
              Employer benefit plans such as pension plan, share option plan,
              restricted stock, etc
            </li>
            <li>Intra-day traded securities</li>
            <li>Futures and options trading in securities</li>
          </ul>

          <Typography variant="body2" mt={1}>
            ✅ The above list is only an indicative list.
          </Typography>
          <Typography variant="body2" mt={1}>
            ✅ Please continue to manually reconcile and update these securities
            in GMS.
          </Typography>
        </Box>
      </Collapse>
    </Box>
  );
};

export default FlashMessage;
