import { Theme } from "@mui/material";

export const sxBackDrop = { color: "#fff", zIndex: (theme: Theme) => theme.zIndex.drawer + 1 }