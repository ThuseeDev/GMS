export const sxBoxWrapper = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  maxWidth: "1200px",
  width: "auto",
  bgcolor: "background.paper",
  boxShadow: 24,
  p: 4,
};

export const sxTableContainer = {
  boxShadow: "none",
  maxHeight: "240px",
  // marginTop: "15px",
};

export const sxChromeScrollbarStyle = {
  "&::-webkit-scrollbar": {
    width: "5px",
  },
  "&::-webkit-scrollbar-thumb": {
    backgroundColor: "#e6e6e9",
    borderRadius: "10px",
  },
};

export const sxFirefoxScrollbarStyle = {
  scrollbarWidth: "thin",
  scrollbarColor: "#e6e6e9",
};

export const sxTableHeader = {
  backgroundColor: "grey.100",
  "& .MuiTableCell-root": {
    fontSize: "12px",
    fontWeight: "regular",
    color: "primary.main",
  },
};

export const sxButtonStackWrapper = {
  marginTop: "25px",
};

export const sxSubTitleTypography = {
  marginTop: "6px",
  lineHeight: 3,
};
