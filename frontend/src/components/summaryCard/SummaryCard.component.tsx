import { ReactNode } from "react";
import {
  Avatar,
  Box,
  Card,
  CardContent,
  Skeleton,
  Typography,
} from "@mui/material";
import {
  sxBoxCountWrapper,
  sxBoxWrapper,
  sxAvatar,
  sxCard,
} from "./SummaryCard.styles";

interface Props {
  title: string;
  value: number;
  bgColor?: string;
  avatarBgColor: string;
  icon: ReactNode;
  loading?: boolean;
}
const SummaryCard = (props: Props) => {
  const {
    title,
    icon,
    loading,
    value,
    avatarBgColor,
    bgColor = "common.white",
  } = props;

  return (
    <Card sx={{ ...sxCard, backgroundColor: bgColor }}>
      <CardContent>
        <Box sx={sxBoxWrapper}>
          <Typography
            variant="body2"
            width="80%"
            height="50px"
            color="secondary.main"
          >
            {loading ? <Skeleton variant="text" /> : title}
          </Typography>
          <Box sx={sxBoxCountWrapper}>
            <Typography variant="summaryValue" color="primary.main">
              {loading ? <Skeleton variant="text" width="40px" /> : value}
            </Typography>
            <Avatar sx={{ backgroundColor: avatarBgColor, ...sxAvatar }}>
              {loading ? (
                <Skeleton aria-label="loading" variant="circular" />
              ) : (
                icon
              )}
            </Avatar>
          </Box>
        </Box>
      </CardContent>
    </Card>
  );
};

export default SummaryCard;
