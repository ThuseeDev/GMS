import { InputBase, styled, Theme } from "@mui/material";

export const SearchIconWrapper = styled("div")(
  ({ theme }: { theme: Theme }) => ({
    padding: theme.spacing(2),
    height: "100%",
    position: "absolute",
    pointerEvents: "none",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  })
);

export const SearchWrapper = styled("div")(({ theme }) => ({
  position: "relative",
  borderRadius: theme.shape.borderRadius,
  backgroundColor: "common.white",
  border: `1px solid ${theme.palette.secondary.main}`,
  "&:hover": {
    backgroundColor: theme.palette.background,
  },
  marginLeft: 0,
  width: "100%",
}));

export const StyledInputBase = styled(InputBase)(({ theme }) => ({
  color: "inherit",
  width: "100%",
  "& .MuiInputBase-input": {
    padding: theme.spacing(1, 1, 1, 0),
    paddingLeft: `calc(1em + ${theme.spacing(4)})`,
  },
}));
