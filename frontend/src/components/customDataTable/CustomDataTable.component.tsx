import {
  GridColDef,
  GridFeatureMode,
  GridPaginationModel,
  GridRowIdGetter,
  GridRowsProp,
  GridValidRowModel,
} from "@mui/x-data-grid";
import { StyledDataGrid, sxBoxWrapper } from "./CustomDataTable.styled";
import { ExpandLess, ExpandMore } from "@mui/icons-material";
import { Box } from "@mui/material";

interface Props {
  columns: GridColDef[];
  rows: GridRowsProp;
  isRowHeightAuto?: boolean;
  page?: number;
  pageSize?: number;
  paginationMode?: "client" | "server";
  totalRowCount?: number;
  getRowId?: GridRowIdGetter<GridValidRowModel>;
  onPaginationModalChange?: (model: GridPaginationModel) => void;
}

const CustomDataTable = (props: Props) => {
  const {
    columns,
    rows,
    isRowHeightAuto = false,
    page = 0,
    pageSize = 10,
    totalRowCount,
    paginationMode = "client",
    getRowId,
    onPaginationModalChange,
  } = props;

  return (
    <Box sx={sxBoxWrapper}>
      <StyledDataGrid
        getRowHeight={() => (isRowHeightAuto ? "auto" : undefined)}
        disableRowSelectionOnClick
        disableColumnMenu
        columns={columns}
        getRowId={getRowId}
        rows={rows}
        pageSizeOptions={[10, 20, 50]}
        paginationModel={
          paginationMode === "server" ? { page, pageSize } : undefined
        }
        initialState={
          paginationMode === "client"
            ? {
                pagination: {
                  paginationModel: { pageSize, page },
                },
              }
            : undefined
        }
        {...(paginationMode === "server" ? { rowCount: totalRowCount } : {})}
        // rowCount={paginationMode === "server" ? totalRowCount : rows.length}
        onPaginationModelChange={onPaginationModalChange}
        slots={{
          // columnUnsortedIcon: UnfoldMore,
          columnSortedAscendingIcon: ExpandLess,
          columnSortedDescendingIcon: ExpandMore,
        }}
        columnHeaderHeight={45}
        paginationMode={paginationMode as GridFeatureMode}
      />
    </Box>
  );
};

export default CustomDataTable;
