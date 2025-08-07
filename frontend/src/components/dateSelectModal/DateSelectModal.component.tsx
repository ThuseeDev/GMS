import {
  Box,
  Modal,
  Paper,
  SelectChangeEvent,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from "@mui/material";
import {
  sxBoxWrapper,
  sxButtonStackWrapper,
  sxChromeScrollbarStyle,
  sxFirefoxScrollbarStyle,
  sxSubTitleTypography,
  sxTableContainer,
  sxTableHeader,
} from "./DateSelectModal.styles";
import { FileType } from "../../common/type";
import { AlertColor, UploadFileType } from "../../common/type";
import CustomButton from "../button/Button.component";
import { useEffect, useState } from "react";
import { AccountOwnerSelect } from "../accountOwnerSelect/AccountOwnerSelect.component";
import moment, { Moment } from "moment";
import { CustomDatePicker } from "../cutomDatePicker/CustomDatePicker.component";
import CustomSnackBar from "../customSnackbar/CustomSnackbar.component";
import { getBrowser } from "../../common/utils";

interface Props {
  open: boolean;
  rows: FileType[];
  type?: UploadFileType;
  handleClose: (event: React.SyntheticEvent | Event) => void;
  onConfirm: (event: React.SyntheticEvent | Event, data: FileType[]) => void;
}

export const DateSelectModal = (props: Props) => {
  const { open, rows, type } = props;
  const { handleClose, onConfirm } = props;
  const [formValue, setFormValue] = useState<FileType[]>([]);
  const [snackbar, setSnackbar] = useState({
    open: false,
    title: "",
    message: "",
    type: "success",
  });

  const startDateTitle =
    type === "CAS"
      ? "Start Date"
      : "Select the date as on which GMS report has been extracted";

  useEffect(() => {
    setFormValue(rows);
  }, [rows]);

  const compareDate = (
    fromDate: string,
    toDate: string,
    row: FileType,
    triggerBy: string
  ) => {
    const formattedToDate = toDate ? moment(toDate) : null;
    const formattedFromDate = fromDate ? moment(fromDate) : null;
    if (
      (formattedToDate &&
        formattedFromDate &&
        !formattedToDate.isAfter(formattedFromDate)) ||
      (formattedFromDate &&
        formattedToDate &&
        formattedFromDate.isAfter(formattedToDate))
    ) {
      const needToUpdateData =
        triggerBy === "toDate" ? { toDate: "" } : { fromDate: "" };
      const updatedRows = formValue?.map((item) =>
        item.id === row.id ? { ...item, ...needToUpdateData } : item
      );

      setFormValue(updatedRows);
      setSnackbar({
        open: true,
        title: "Invalid Date Selection",
        message:
          triggerBy === "toDate"
            ? "End date should be greater than start date"
            : "Start Date should be less than end date",
        type: "error",
      });
      return false;
    }
    return true;
  };

  const handleStartDateChange = (value: Moment | null, row: FileType) => {
    const formattedDate = value ? moment(value).format("YYYY-MM-DD") : "";
    if (compareDate(formattedDate, row.toDate, row, "fromDate")) {
      const updatedRows = formValue?.map((item) =>
        item.id === row.id ? { ...item, fromDate: formattedDate } : item
      );
      setFormValue(updatedRows);
    }
  };

  const handleEndDateChange = (value: Moment | null, row: FileType) => {
    const formattedDate = value ? moment(value).format("YYYY-MM-DD") : "";
    if (compareDate(row.fromDate, formattedDate, row, "toDate")) {
      const updatedRows = formValue?.map((item) =>
        item.id === row.id ? { ...item, toDate: formattedDate } : item
      );
      setFormValue(updatedRows);
    }
  };

  const handleAccountOwnerChange = (
    event: SelectChangeEvent<string>,
    row: FileType
  ) => {
    const updatedRows = formValue?.map((item) =>
      item.id === row.id ? { ...item, accountOwner: event.target.value } : item
    );
    setFormValue(updatedRows);
  };

  const getButtonDisabledStatus = () => {
    // return !formValue?.every(
    //   (item) => item.fromDate !== "" && item.toDate !== ""
    // );
    return !formValue?.every((item) => {
      if (type === "GMS") {
        // Only check for 'fromDate' for GMS type
        return item.fromDate !== "";
      } else if (type === "CAS") {
        // Check both 'fromDate' and 'toDate' for CAS type
        return item.fromDate !== "" && item.toDate !== "";
      }
      return false;
    });
  };

  const handleAlertClose = () => {
    setSnackbar({
      open: false,
      title: "",
      message: "",
      type: "",
    });
  };

  const styleClass =
    getBrowser() === "Firefox"
      ? sxFirefoxScrollbarStyle
      : sxChromeScrollbarStyle;

  return (
    <>
      <Modal open={open} onClose={handleClose}>
        <Box sx={sxBoxWrapper}>
          <img src="/date_select_confirm.png" alt="date_select_confirm" />
          <Typography variant="subTitle" component="div" color="primary.main">
            File upload
          </Typography>
          <Typography
            component="div"
            variant="body1Light"
            color="primary.main"
            fontWeight="light"
            sx={sxSubTitleTypography}
          >
            {type === "CAS"
              ? "Give start and end date for selected files"
              : "Give extracted date for GMS report"}
            {/* Give start and end date for selected files */}
          </Typography>
          <TableContainer
            sx={{ ...sxTableContainer, ...styleClass }}
            component={Paper}
          >
            <Table stickyHeader aria-label="simple table">
              <TableHead sx={sxTableHeader}>
                <TableRow>
                  <TableCell sx={{ minWidth: "200px" }}>Files</TableCell>
                  {type === "CAS" && (
                    <TableCell sx={{ minWidth: "120px" }} width={130}>
                      Account owner
                    </TableCell>
                  )}
                  <TableCell sx={{ minWidth: "200px" }}>
                    {startDateTitle}
                    {/* Start Date */}
                  </TableCell>
                  {type === "CAS" && (
                    <TableCell sx={{ minWidth: "200px" }}>End date</TableCell>
                  )}

                  {/* <TableCell sx={{ minWidth: "200px" }}>End date</TableCell> */}
                </TableRow>
              </TableHead>
              <TableBody
                sx={{
                  overflowY: "auto",
                }}
              >
                {formValue?.map((row) => (
                  <TableRow key={row.id}>
                    <TableCell component="th" scope="row">
                      <Typography
                        variant="body2"
                        color="primary.main"
                        fontWeight="light"
                      >
                        {row.fileName}
                      </Typography>
                    </TableCell>
                    {type === "CAS" && (
                      <TableCell>
                        <AccountOwnerSelect
                          onChange={(event) =>
                            handleAccountOwnerChange(event, row)
                          }
                          value={row.accountOwner}
                        />
                      </TableCell>
                    )}
                    <TableCell>
                      <CustomDatePicker
                        value={moment(row.fromDate)}
                        ariaLabel="Start date"
                        width={type === "GMS" ? "220px" : "165px"}
                        handleOnChange={(event) =>
                          handleStartDateChange(event, row)
                        }
                      />
                    </TableCell>
                    {type === "CAS" && (
                      <TableCell>
                        <CustomDatePicker
                          value={moment(row.toDate)}
                          ariaLabel="End date"
                          handleOnChange={(event) =>
                            handleEndDateChange(event, row)
                          }
                        />
                      </TableCell>
                    )}
                    {/* 
                    <TableCell>
                      <CustomDatePicker
                        value={moment(row.toDate)}
                        ariaLabel="End date"
                        handleOnChange={(event) =>
                          handleEndDateChange(event, row)
                        }
                      />
                    </TableCell> */}
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>

          <Stack sx={sxButtonStackWrapper} direction="row-reverse" spacing={1}>
            <CustomButton
              id="confirm-btn"
              handleClick={(e) => onConfirm(e, formValue)}
              label="Confirm"
              disabled={getButtonDisabledStatus()}
              variant="contained"
            />
            <CustomButton
              id="cancel-btn"
              handleClick={handleClose}
              label="Cancel"
              variant="outlined"
            />
          </Stack>
        </Box>
      </Modal>
      <CustomSnackBar
        open={snackbar.open}
        severity={snackbar.type as AlertColor}
        title={snackbar.title}
        message={snackbar.message}
        handleClose={handleAlertClose}
      />
    </>
  );
};
