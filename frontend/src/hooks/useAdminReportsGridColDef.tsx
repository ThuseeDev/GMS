import { GridColDef } from "@mui/x-data-grid";
import { DataChip } from "../components/dataChip/DataChip.component";
import { ActionButton } from "../components/actionButtons/ActionButtons.component";
import { ReportListType } from "../common/type";
import { useNavigate } from "react-router-dom";
import moment from "moment";
import { useState } from "react";
import { DownloadReportRequest } from "../service/reconciliate.service";
import { Tooltip } from "@mui/material";

const useAdminReportsGridColDef = () => {
  const navigate = useNavigate();
  const [selectedRow, setSelectedRow] = useState<number>();

  const onHandleView = (
    _e: React.MouseEvent<HTMLButtonElement>,
    row: ReportListType
  ) => {
    navigate(`/portal/report/${row.id}`, { state: { row } });
  };

  const onHandleDownload = async (
    _e: React.MouseEvent<HTMLButtonElement>,
    row: ReportListType
  ) => {
    await DownloadReportRequest(row.id);
  };

  const getStatusColor = (value: string) => {
    if (value === "InProgress") {
      return "warning";
    }
    if (value === "Completed") {
      return "success";
    }
    return "error";
  };

  const getComplianceStatusColor = (value: string) => {
    if (value === "Compliance") {
      return "success";
    }
    if (value === "NonCompliance") {
      return "error";
    }
    return "warning";
  };

  const columns: GridColDef[] = [
    {
      field: "id",
      headerName: "Id",
      minWidth: 90,
      flex: 0.7,
      hideable: false,
    },
    {
      field: "employeeEmail",
      headerName: "Employee Email",
      minWidth: 250,
      hideable: false,
      renderCell: (params) => (
        <Tooltip title={params.value}>
          <span
            style={{
              whiteSpace: "nowrap",
              overflow: "hidden",
              textOverflow: "ellipsis",
            }}
          >
            {params.value}
          </span>
        </Tooltip>
      ),
    },
    {
      field: "dateFrom",
      headerName: "Start Date",
      flex: 1,
      minWidth: 150,
      hideable: false,
      renderCell: (params) => moment(params.value).format("DD-MM-YYYY"),
    },
    {
      field: "dateTo",
      headerName: "End Date",
      flex: 1,
      minWidth: 150,
      hideable: false,
      renderCell: (params) => moment(params.value).format("DD-MM-YYYY"),
    },
    {
      field: "dateCreated",
      headerName: "Reconciliate Date",
      flex: 1,
      minWidth: 160,
      hideable: false,
      renderCell: (params) => moment(params.value).format("DD-MM-YYYY"),
    },
    {
      field: "dateCompleted",
      headerName: "Completed Date",
      flex: 1,
      minWidth: 150,
      hideable: false,
      renderCell: (params) =>
        params.value && params.value !== ""
          ? moment(params.value).format("DD-MM-YYYY")
          : "-",
    },
    {
      field: "requestStatus",
      headerName: "Status",
      hideable: false,
      flex: 1,
      minWidth: 150,
      renderCell: (params) => {
        const isFailed = params.value === "Failed";
        const remarks = params.row.remarks || "No remarks available";

        return isFailed ? (
          <Tooltip title={remarks} arrow>
            <span>
              <DataChip
                color={getStatusColor(params.value)}
                label={params.value}
              />
            </span>
          </Tooltip>
        ) : (
          <DataChip color={getStatusColor(params.value)} label={params.value} />
        );
      },
    },
    {
      field: "reportComplianceStatus",
      headerName: "Compliance Status",
      flex: 1,
      hideable: false,
      minWidth: 170,
      renderCell: (params) =>
        params.value && (
          <DataChip
            color={getComplianceStatusColor(params.value)}
            label={params.value}
          />
        ),
    },
    {
      field: "",
      headerName: "",
      flex: 1,
      minWidth: 150,
      sortable: false,
      disableColumnMenu: true,
      renderCell: (params) =>
        params.value.requestStatus === "Completed" ? (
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

  return { columns, selectedRow, setSelectedRow };
};

export default useAdminReportsGridColDef;
