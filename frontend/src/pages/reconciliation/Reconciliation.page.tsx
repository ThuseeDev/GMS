import { Box, Grid2, Link, Stack, Typography } from "@mui/material";
import { v4 as uuid } from "uuid";
import { FileUploader } from "../../components/fileUploader/FileUploader.componenent";
import {
  sxBoxContainer,
  sxBoxWrapper,
  sxButtonStackWrapper,
  sxFormBoxWrapper,
  sxTextBoxContainer,
} from "./Reconciliation.styles";
import { FileItem } from "../../components/fileItem/FileItem.component";
import { useRef, useState } from "react";
import { FileType, SnackBar } from "../../common/type";
import CustomButton from "../../components/button/Button.component";
import { DateSelectModal } from "../../components/dateSelectModal/DateSelectModal.component";
import { AlertColor, UploadFileType } from "../../common/type";
import CustomSnackBar from "../../components/customSnackbar/CustomSnackbar.component";

import { filterDuplicateFiles, isValidFileSize } from "../../common/utils";
import {
  ACCOUNT_OWNER,
  FILE_TYPES,
  MAX_FILE_SIZE,
} from "../../common/constant";
import { ReconciliationRequest } from "../../service/reconciliate.service";
import QuickStartGuide from "../../components/quickStartGuide/QuickStartGuide.component";
import FlashMessage from "../../components/flashMessage/FlashMessage.component";

const Reconciliation = () => {
  const [selectedGMSFile, setSelectedGMSFile] = useState<FileType[]>([]);
  const [selectedCASFiles, setSelectedCASFiles] = useState<FileType[]>([]);
  const [gmsFile, setGMSFile] = useState<FileType[]>([]);
  const [casFiles, setCASFiles] = useState<FileType[]>([]);
  const [selectedFileType, setSelectedFileType] = useState<UploadFileType>();
  const [modalOpen, setModalOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [snackbar, setSnackbar] = useState<SnackBar>({
    open: false,
    title: "",
    message: "",
    type: "success",
  });
  const [openGuide, setOpenGuide] = useState(false);
  const [showFlash, setShowFlash] = useState(true);

  const gmsFileInputRef = useRef<HTMLInputElement>(null);
  const casFileInputRef = useRef<HTMLInputElement>(null);

  const handleFilesSelect = (
    event: React.ChangeEvent<HTMLInputElement>,
    type: UploadFileType
  ) => {
    const selectedFiles = event.target.files
      ? Array.from(event.target.files)
      : [];

    const validFiles = selectedFiles.filter((file) =>
      isValidFileSize(file, MAX_FILE_SIZE)
    );
    if (validFiles.length === 0) {
      setSnackbar({
        open: true,
        title: "Maximum File Size Exceeded",
        message: "Maximum file size shuold be 15MB",
        type: "error",
      });
      return;
    }

    const filteredFiles =
      type === FILE_TYPES.CAS
        ? filterDuplicateFiles(validFiles, casFiles)
        : validFiles;

    const files: FileType[] = filteredFiles.map((file: File) => {
      return {
        id: uuid(),
        fileName: file.name,
        fileSize: file.size,
        toDate: "",
        fromDate: "",
        file: file,
        accountOwner: ACCOUNT_OWNER.SELF,
        fileType: type,
      };
    });
    if (files.length > 0) {
      setSelectedFileType(type);
      if (type === FILE_TYPES.CAS) {
        setSelectedCASFiles(files);
      } else {
        setSelectedGMSFile(files);
      }
      setModalOpen(true);
    } else {
      setSnackbar({
        open: true,
        title: "Duplicate File",
        type: "error",
        message: "File already exists",
      });
    }
    resetFileInput(type);
  };

  const handleModalClose = () => {
    setModalOpen(false);
    setSelectedCASFiles([]);
    setSelectedGMSFile([]);
    setSelectedFileType(undefined);
    resetFileInput();
  };

  const handleReconciliate = async (
    event: React.MouseEvent<HTMLButtonElement>
  ) => {
    event.preventDefault();
    setLoading(true);
    const mergedFiles = [...casFiles, ...gmsFile];

    const formData = new FormData();

    for (let i = 0; i < mergedFiles.length; i++) {
      formData.append(`Documents[${i}].File`, mergedFiles[i].file);
      formData.append(`Documents[${i}].DateFrom`, mergedFiles[i].fromDate); // Always append 'fromDate'

      // Check if the fileType is 'CAS', and only append 'DateTo' if it exists for 'CAS'
      if (mergedFiles[i].fileType === FILE_TYPES.CAS && mergedFiles[i].toDate) {
        formData.append(`Documents[${i}].DateTo`, mergedFiles[i].toDate);
      }

      // as per backend design sent DateFrom as DateTO  for GMS
      if (mergedFiles[i].fileType === FILE_TYPES.GMS) {
        formData.append(`Documents[${i}].DateTo`, mergedFiles[i].fromDate);
      }

      formData.append(`Documents[${i}].DocumentType`, mergedFiles[i].fileType);
      formData.append(`Documents[${i}].UploadFor`, mergedFiles[i].accountOwner);
    }

    try {
      await ReconciliationRequest(formData);
      setLoading(false);
      setSnackbar({
        open: true,
        title: "Reconciliation Initiated",
        message: (
          <span>
            Process may take some time to generate report.{" "}
            <Link
              href="portal/reports"
              sx={{ color: "inherit" }}
              underline="hover"
            >
              View Reports
            </Link>
          </span>
        ),
        type: "success",
      });
    } catch (error) {
      console.error("Error in reconciliation request:", error);
      setLoading(false);
      setSnackbar({
        open: true,
        title: "Error occured",
        message: "Error occured please try again",
        type: "error",
      });
    } finally {
      setLoading(false);
      resetFileInput();
      setCASFiles([]);
      setGMSFile([]);
    }
  };

  const handleConfim = (
    _event: React.SyntheticEvent | Event,
    data: FileType[]
  ) => {
    setModalOpen(false);

    if (selectedFileType === FILE_TYPES.CAS) {
      setCASFiles([...casFiles, ...data]);
    } else {
      setGMSFile(data);
    }
    resetFileInput();
  };

  const handleCancel = () => {
    setCASFiles([]);
    setGMSFile([]);
    resetFileInput();
  };

  const handleDelete = (file: FileType) => {
    if (file.fileType === FILE_TYPES.CAS) {
      const filteredList = casFiles.filter((casfile) => casfile.id !== file.id);
      setCASFiles(filteredList);
    } else {
      setGMSFile([]);
    }
  };

  const resetFileInput = (type?: UploadFileType) => {
    if (type === FILE_TYPES.GMS && gmsFileInputRef.current) {
      gmsFileInputRef.current.value = "";
    }
    if (type === FILE_TYPES.CAS && casFileInputRef.current) {
      casFileInputRef.current.value = "";
    }
  };

  const handleAlertClose = () => {
    setSnackbar({
      open: false,
      title: "",
      message: "",
      type: "",
    });
  };

  const handleOpen = () => {
    setOpenGuide(true);
  };

  const handleClose = () => {
    setOpenGuide(false);
  };

  return (
    <Box sx={sxBoxContainer}>
      <Box sx={sxBoxWrapper}>
        <Box sx={sxTextBoxContainer}>
          <Typography
            variant="pageTitle"
            gutterBottom
            color="primary.main"
            fontSize={{ xs: "1.4rem", sm: "1.8rem", md: "2rem" }}
          >
            Welcome to the GMS Reconciliation tool!
          </Typography>

          <Typography
            variant="body1"
            color="primary.main"
            lineHeight={1.7}
            fontSize={{ xs: "0.9rem", sm: "1rem" }}
          >
            This tool helps you in reconciling your securities already reported
            in GMS against the securities listed in e-Consolidated Account
            Statement (CAS) provided by National Securities Depository Limited
            (NSDL), Central Depository Services (India) Limited (CDSL), and
            CAMS+KFINTECH automatically.
          </Typography>
        </Box>

        <Box mt={2}>
          <CustomButton
            id="quick_start_guide"
            variant="contained"
            color="primary"
            handleClick={handleOpen}
            label="Quick Start Guide"
          />
          <QuickStartGuide open={openGuide} handleClose={handleClose} />
        </Box>
        <FlashMessage isOpen={showFlash} />
      </Box>

      <Box sx={sxFormBoxWrapper}>
        <Grid2 container spacing={2}>
          <Grid2 size={{ sm: 12, md: 6, lg: 6 }}>
            <Typography variant="body1">Upload GMS exported file</Typography>
            <FileUploader
              types={[".xlsx"]}
              ref={gmsFileInputRef}
              handleOnChange={(e) =>
                handleFilesSelect(e, FILE_TYPES.GMS as UploadFileType)
              }
            />
            {gmsFile.length > 0 && (
              <FileItem
                key={gmsFile[0].id}
                handleOnDelete={handleDelete}
                file={gmsFile[0]}
              />
            )}
          </Grid2>
          <Grid2 size={{ sm: 12, md: 6, lg: 6 }}>
            <Typography>Upload CAS files</Typography>
            <FileUploader
              multiple
              ref={casFileInputRef}
              handleOnChange={(e) =>
                handleFilesSelect(e, FILE_TYPES.CAS as UploadFileType)
              }
              types={[".pdf"]}
            />
            {casFiles.length > 0 &&
              casFiles?.map((file) => {
                return (
                  <FileItem
                    key={file.id}
                    handleOnDelete={handleDelete}
                    file={file}
                  />
                );
              })}
          </Grid2>
        </Grid2>
        <Stack sx={sxButtonStackWrapper} direction="row-reverse" spacing={1}>
          <CustomButton
            disabled={casFiles.length < 1 || gmsFile.length !== 1}
            id="reconcile-btn"
            label="Reconcile here"
            loading={loading}
            variant="contained"
            handleClick={handleReconciliate}
          />
          <CustomButton
            id="cancel-btn"
            handleClick={handleCancel}
            label="Cancel"
            variant="outlined"
          />
        </Stack>
      </Box>

      <DateSelectModal
        open={modalOpen}
        handleClose={handleModalClose}
        rows={
          selectedFileType === FILE_TYPES.CAS
            ? selectedCASFiles
            : selectedGMSFile
        }
        type={selectedFileType}
        onConfirm={handleConfim}
      />
      <CustomSnackBar
        open={snackbar.open}
        severity={snackbar.type as AlertColor}
        title={snackbar.title}
        message={snackbar.message}
        handleClose={handleAlertClose}
      />
    </Box>
  );
};

export default Reconciliation;
