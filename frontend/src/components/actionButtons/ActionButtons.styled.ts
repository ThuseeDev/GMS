import { IconButton, styled, Theme } from "@mui/material";

export const StyledIconButton = styled(IconButton)(
  ({ theme }: { theme: Theme }) => ({
    backgroundColor: theme.palette.grey[100],
    borderRadius: "5px",
    padding: theme.spacing(1),
  })
);

export const sxIcon = {
  fontSize: "1rem",
};
