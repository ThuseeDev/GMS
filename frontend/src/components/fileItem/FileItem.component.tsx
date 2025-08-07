import { CloseOutlined, InsertDriveFileOutlined } from "@mui/icons-material";
import { Box, IconButton, Stack, Typography } from "@mui/material";
import {
  sxFileIcon,
  sxBoxWrapper,
  sxDeleteIcon,
  sxIconButton,
} from "./FileItem.styles";
import { FileType } from "../../common/type";

interface Props {
  file: FileType;
  handleOnDelete: (file: FileType) => void;
}

export const FileItem = (props: Props) => {
  const { file } = props;
  const { handleOnDelete } = props;
  return (
    <Box sx={sxBoxWrapper}>
      <Stack direction="row" width="60%">
        <InsertDriveFileOutlined sx={sxFileIcon} />

        <Stack>
          <Typography variant="body2" color="primary.main">
            {file.fileName}
          </Typography>
          <Typography variant="body2" color="secondary.main" fontWeight="light">
            {Math.ceil(Number(file.fileSize) / 1000)} KB
          </Typography>
        </Stack>
      </Stack>
      <Stack direction="row" width="50%" justifyContent="end" spacing={1}>
        <Typography variant="body2" fontWeight={700} color="secondary.main">
          {file.fromDate} {file.fileType === "CAS" && `to ${file.toDate}`}
        </Typography>
        <IconButton
          disableRipple
          aria-label="delete"
          sx={sxIconButton}
          onClick={() => handleOnDelete(file)}
        >
          <CloseOutlined sx={sxDeleteIcon} />
        </IconButton>
      </Stack>
    </Box>
  );
};
