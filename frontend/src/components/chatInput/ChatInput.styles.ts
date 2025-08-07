export const sxPaper = {
  p: 1,
  display: "flex",
  flexDirection: "column",
  position: "relative",
  backgroundColor: '#f5f5f5',
};

export const sxTextField = {
  mb: 1,
  "& .MuiOutlinedInput-root": {
    "& fieldset": {
      border: "none",
    },
    "&:hover fieldset": {
      border: "none",
    },
    "&.Mui-focused fieldset": {
      border: "none",
    },
  },
};

export const sxBoxWrapper = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
};

export const sxInput = { display: "none" };

export const sxIconButton = { width: 40, height: 40 };

export const sxEmojiBoxWrapper = {
  position: "absolute",
  bottom: "50px",
  right: "0px",
  zIndex: 1000,
};
