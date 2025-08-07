import { Theme } from "@mui/material"

export const sxContainer = {
    marginTop: "150px",
    display: "flex",
    justifyContent: "center"
}

export const sxCard = {
    backgroundColor: (theme: Theme) => theme.palette.background.paper,
    borderRadius: "16px",
    boxShadow: "0 4px 20px rgba(0, 0, 0, 0.1)",
    padding: "40px",
    textAlign: "center",
}

export const sxButton = {
    padding: "10px 30px"
}