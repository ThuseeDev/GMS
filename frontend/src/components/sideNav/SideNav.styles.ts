export const sxDrawer = {
  flexShrink: 0,
  [`& .MuiDrawer-paper`]: {
    width: "17%",
    boxSizing: "border-box",
    paddingTop: "27px",
  },
};

export const sxButton = {
  // borderLeft: "5px solid ",
  // borderLeftColor: "primary.main",
  backgroundColor: "primary.main",
  '& .MuiTypography-root': {
    color: "common.white",
  },
  '&:hover': {
    '& .MuiTypography-root': {
      color: 'primary.main',
    },
  },
};

// export const sxSeletedTypography = {
//   color: "common.white",
//   "&:hover": {
//     color: "primary.main"
//   }
// };
