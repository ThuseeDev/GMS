import { FileDownload, Visibility } from "@mui/icons-material";
import { CircularProgress, Stack } from "@mui/material";
import { StyledIconButton, sxIcon } from "./ActionButtons.styled";

interface Props {
  loading?: boolean;
  handleView: (e: React.MouseEvent<HTMLButtonElement>) => void;
  handleDownload: (e: React.MouseEvent<HTMLButtonElement>) => void;
}
export const ActionButton = (props: Props) => {
  const { loading = false, handleView, handleDownload } = props;
  return (
    <Stack direction="row" gap={1}>
      <StyledIconButton
        aria-label="view"
        size="large"
        color="primary"
        onClick={handleView}
      >
        <Visibility sx={sxIcon} />
      </StyledIconButton>
      <StyledIconButton
        aria-label="download"
        size="large"
        color="primary"
        onClick={handleDownload}
      >
        {loading ? (
          <CircularProgress size="20px" color="inherit" />
        ) : (
          <FileDownload sx={sxIcon} />
        )}
      </StyledIconButton>
    </Stack>
  );
};
