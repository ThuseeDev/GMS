import { GridColDef } from "@mui/x-data-grid";
import { DataChip } from "../components/dataChip/DataChip.component";
import { ActionButton } from "../components/actionButtons/ActionButtons.component";
import { ReportListType } from "../common/type";
import { useNavigate } from "react-router-dom";
import moment from "moment";
import { useState } from "react";
import { DownloadReportRequest } from "../service/reconciliate.service";
import { Tooltip } from "@mui/material";

const useReportListGridColDef = () => {
  const navigate = useNavigate();
  const [selectedRow, setSelectedRow] = useState<number>();

  const [snackbarState, setSnackbarState] = useState({
    open: false,
    title: "",
    message: "",
    type: "success",
  });

  const onHandleView = (
    _e: React.MouseEvent<HTMLButtonElement>,
    row: ReportListType
  ) => {
    navigate(`/portal/report/${row.id}`);
  };

  const onHandleDownload = async (
    _e: React.MouseEvent<HTMLButtonElement>,
    row: ReportListType
  ) => {
    try {
      await DownloadReportRequest(row.id);
      setSnackbarState({
        open: true,
        title: "Download Successful",
        message: "The report has been downloaded successfully.",
        type: "success",
      });
    } catch (error) {
      console.error("Error in download report", error);
      setSnackbarState({
        open: true,
        title: "Something went wrong!",
        message: "Error in download report",
        type: "error",
      });
    }
  };

  const getColor = (value: string) => {
    if (value === "InProgress") {
      return "warning";
    }
    if (value === "Completed") {
      return "success";
    }
    return "error";
  };

  const columns: GridColDef[] = [
    {
      field: "id",
      headerName: "Id",
      flex: 0.5,
      hideable: false,
    },
    {
      field: "dateCreated",
      headerName: "Reconciliate Date",
      flex: 1,
      hideable: false,
      renderCell: (params) => moment(params.value).format("DD-MM-YYYY"),
    },
    {
      field: "dateCompleted",
      headerName: "Completed Date",
      flex: 1,
      hideable: false,
      renderCell: (params) =>
        params.value && params.value !== ""
          ? moment(params.value).format("DD-MM-YYYY")
          : "-",
    },
    {
      field: "status",
      headerName: "Status",
      hideable: false,
      flex: 1,
      renderCell: (params) => {
        const isFailed = params.value === "Failed";
        const remarks = params.row.remarks || "No remarks available";

        return isFailed ? (
          <Tooltip title={remarks} arrow>
            <span>
              <DataChip color={getColor(params.value)} label={params.value} />
            </span>
          </Tooltip>
        ) : (
          <DataChip color={getColor(params.value)} label={params.value} />
        );
      },
    },
    {
      field: "",
      headerName: "",
      flex: 1,
      sortable: false,
      disableColumnMenu: true,
      renderCell: (params) =>
        params.value.status === "Completed" ? (
          <ActionButton
            handleView={(e) => onHandleView(e, params.value)}
            handleDownload={(e) => onHandleDownload(e, params.value)}
          />
        ) : (
          ""
        ),
      valueGetter: (_value, row) => row,
    },
  ];

  return { columns, selectedRow, setSelectedRow, snackbarState };
};

export default useReportListGridColDef;
