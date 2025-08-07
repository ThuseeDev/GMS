import { Breadcrumbs, Stack, Typography } from "@mui/material";
import Link from "@mui/material/Link";
import { Link as RouterLink } from "react-router";

const BreadCrumb = () => {
  const breadcrumbs = [
    <Link
      underline="hover"
      key="1"
      color="inherit"
      to="/portal"
      component={RouterLink}
    >
      Home
    </Link>,
    <Typography key="2" sx={{ color: "text.primary" }}>
      Reconciliation report
    </Typography>,
  ];

  return (
    <Stack spacing={2}>
      <Breadcrumbs separator="›" aria-label="breadcrumb">
        {breadcrumbs}
      </Breadcrumbs>
    </Stack>
  );
};

export default BreadCrumb;
