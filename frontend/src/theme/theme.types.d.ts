import "@mui/material";

interface AdditionalColor {
  secondaryText: string;
  alertContentText: string;
  avatarSuccessColor: string;
  avatarErrorColor: string;
  avatarWarningColor: string;
  secondaryBgColor: string;
}

declare module "@mui/material/styles" {
  export interface Palette {
    additional: AdditionalColor;
  }
  export interface PaletteOptions {
    additional: AdditionalColor;
  }
  export interface TypographyVariants {
    pageTitle?: React.CSSProperties;
    subTitle?: React.CSSProperties;
    body1Light?: React.CSSProperties;
    summaryValue?: React.CSSProperties;
  }
  export interface TypographyVariantsOptions {
    pageTitle?: React.CSSProperties;
    subTitle?: React.CSSProperties;
    body1Light?: React.CSSProperties;
    summaryValue?: React.CSSProperties;
  }
}

declare module "@mui/material/Typography" {
  export interface TypographyPropsVariantOverrides {
    pageTitle: true;
    subTitle: true;
    body1Light: true;
    summaryValue: true;
  }
}
