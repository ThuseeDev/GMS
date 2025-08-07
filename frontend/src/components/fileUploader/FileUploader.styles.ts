import styled from "@emotion/styled";

export const sxStack = {
  borderStyle: "dashed",
  borderColor: "grey.200",
  textAlign: "center",
  alignItems: "center",
  padding: "20px",
  cursor: "pointer",
  width: "100%",
  textTransform: "none",
  borderRadius: "5px",
};

export const sxButton = {
  padding: "6px 0",
  "&:hover": {
    backgroundColor: "transparent",
  },
};

export const VisuallyHiddenInput = styled("input")({
  clip: "rect(0 0 0 0)",
  clipPath: "inset(50%)",
  height: 1,
  overflow: "hidden",
  position: "absolute",
  bottom: 0,
  left: 0,
  whiteSpace: "nowrap",
  width: 1,
});
