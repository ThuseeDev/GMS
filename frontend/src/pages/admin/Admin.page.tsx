import { Box, Grid2, SelectChangeEvent, Typography } from "@mui/material";
import AdminReports from "../../components/adminReports/AdminReports.component";
import {
  sxBoxContainer,
  sxBoxWrapper,
  sxFilterWrapper,
  sxSummaryWrapper,
} from "./Admin.styles";
import SummaryCard from "../../components/summaryCard/SummaryCard.component";
import { AdminReportsFilterType } from "../../common/type";

import useAdminReports from "../../hooks/useAdminReports";
import { GridPaginationModel } from "@mui/x-data-grid";
import {
  ArrowOutward,
  DescriptionOutlined,
  ErrorOutline,
  WarningAmber,
} from "@mui/icons-material";
import CustomInput from "../../components/customInput/CustomInput.component";
import CustomSelect from "../../components/customSelect/CustomSelect.component";
import { CustomDatePicker } from "../../components/cutomDatePicker/CustomDatePicker.component";
import moment, { Moment } from "moment";
import CustomButton from "../../components/button/Button.component";
import { useEffect, useState } from "react";
import { complianceStatusOptions, statusOptions } from "../../common/constant";
// import NsdlIsinDataUploader from "../../components/nsdlIsinDataUploader/NsdlIsinDataUploader.component";

const Admin = () => {
  const [filters, setFilters] = useState<AdminReportsFilterType>({
    id: "",
    employeeEmail: "",
    status: "",
    compliance: "",
    startDate: null,
    endDate: null,
  });

  const [pagination, setPagination] = useState<GridPaginationModel>({
    page: 0,
    pageSize: 10,
  });
  const [triggerFetch, setTriggerFetch] = useState(false);
  // const [openModal, setOpenModal] = useState(false);
  const {
    reports,
    loading,
    error,
    totalRecords,
    completedRecords,
    inProgressRecords,
    failedRecords,
    complianceRecords,
    nonComplianceRecords,
    gmsExclusiveRecords,
  } = useAdminReports(filters, pagination, triggerFetch, setTriggerFetch);

  useEffect(() => {
    setTriggerFetch(true);
  }, []);

  useEffect(() => {
    if (!isAnyFilterSet()) {
      setTriggerFetch(true);
    }
  }, [filters]);
  const handleFilterChange = (
    event:
      | React.ChangeEvent<HTMLTextAreaElement | HTMLInputElement>
      | SelectChangeEvent
  ) => {
    const { name, value } = event.target;
    setFilters((prev) => ({ ...prev, [name]: value.toString() }));
  };

  const handleFilterDateChange = (value: Moment | null, name: string) => {
    const formattedDate = value ? moment(value).format("YYYY-MM-DD") : "";
    setFilters((prev) => ({ ...prev, [name]: formattedDate }));
  };

  const handlePaginationModalChange = (modal: GridPaginationModel) => {
    setPagination(modal);
    setTriggerFetch(true);
  };

  const handleApplyFilters = () => {
    setPagination({ page: 0, pageSize: pagination.pageSize });
    setTriggerFetch(true);
  };

  const isAnyFilterSet = () => {
    return Object.values(filters).some(
      (filter) => filter !== "" && filter !== null
    );
  };

  return (
    <>
      <Box sx={sxBoxContainer}>
        {/* <Box sx={sxUploadIsinDataWrapper}> */}
        {/* <CustomButton
            id="admin_upload_isin_data_btn"
            variant="contained"
            color="warning"
            label="UPLOAD LATEST INDIA NSDL ISIN DATA"
            startIcon={<CloudUpload />}
            // onClick={handleOpenUploadModal}
          /> */}
        {/* <Button
            variant="contained"
            color="warning"
            startIcon={<CloudUpload />}
            sx={sxUploadButton}
            onClick={() => setOpenModal(!openModal)}
          >
            UPLOAD LATEST INDIA NSDL ISIN DATA
          </Button>
          <NsdlIsinDataUploader
            open={openModal}
            onClose={() => setOpenModal(!openModal)}
          />
        </Box> */}
        <Box sx={sxSummaryWrapper}>
          <Grid2 container spacing={2}>
            <Grid2 flexGrow={1} size={{ sm: 12, md: 4, lg: 3 }}>
              <SummaryCard
                bgColor="grey.100"
                title="Total Reconciliations"
                loading={loading}
                value={totalRecords}
                icon={<DescriptionOutlined color="primary" />}
                avatarBgColor="common.white"
              />
            </Grid2>
            <Grid2 flexGrow={1} size={{ sm: 12, md: 4, lg: 3 }}>
              <SummaryCard
                bgColor="grey.100"
                title="Pending Reconciliations"
                loading={loading}
                value={inProgressRecords}
                icon={<WarningAmber color="warning" />}
                avatarBgColor="additional.avatarWarningColor"
              />
            </Grid2>
            <Grid2 flexGrow={1} size={{ sm: 12, md: 4, lg: 3 }}>
              <SummaryCard
                bgColor="grey.100"
                title="Completed Reconciliations"
                value={completedRecords}
                loading={loading}
                icon={<ArrowOutward color="success" />}
                avatarBgColor="additional.avatarSuccessColor"
              />
            </Grid2>
            <Grid2 flexGrow={1} size={{ sm: 12, md: 4, lg: 3 }}>
              <SummaryCard
                bgColor="grey.100"
                title="Failed Reconciliations"
                value={failedRecords}
                loading={loading}
                icon={<ErrorOutline color="error" />}
                avatarBgColor="additional.avatarErrorColor"
              />
            </Grid2>
            <Grid2 flexGrow={1} size={{ sm: 12, md: 4, lg: 3 }}>
              <SummaryCard
                bgColor="grey.100"
                title="Compliance"
                value={complianceRecords}
                loading={loading}
                icon={<ArrowOutward color="success" />}
                avatarBgColor="additional.avatarSuccessColor"
              />
            </Grid2>
            <Grid2 flexGrow={1} size={{ sm: 12, md: 4, lg: 3 }}>
              <SummaryCard
                bgColor="grey.100"
                title="Non Compliance"
                value={nonComplianceRecords}
                loading={loading}
                icon={<ErrorOutline color="error" />}
                avatarBgColor="additional.avatarErrorColor"
              />
            </Grid2>
            <Grid2 flexGrow={1} size={{ sm: 12, md: 4, lg: 3 }}>
              <SummaryCard
                bgColor="grey.100"
                title="Exclusive to GMS"
                value={gmsExclusiveRecords}
                loading={loading}
                icon={<ArrowOutward color="warning" />}
                avatarBgColor="additional.avatarWarningColor"
              />
            </Grid2>
          </Grid2>
        </Box>
        <Box sx={sxBoxWrapper}>
          <Typography variant="subTitle" color="primary.main">
            Reconciliations Management
          </Typography>

          {/* <Box sx={sxFilterWrapper}> */}
          <Grid2 sx={sxFilterWrapper} container spacing={1}>
            <Grid2 size={{ sm: 12, lg: 11 }} container spacing={1}>
              <Grid2 flexGrow={1} size={{ sm: 12, md: 4, lg: 1.6 }}>
                <CustomInput
                  minWidth="100px"
                  handleOnChange={handleFilterChange}
                  label="Id"
                  value={filters.id}
                  type="number"
                  name="id"
                />
              </Grid2>
              <Grid2 flexGrow={1} size={{ sm: 12, md: 4, lg: 2 }}>
                <CustomInput
                  value={filters.employeeEmail}
                  handleOnChange={handleFilterChange}
                  label="Employee Email"
                  name="employeeEmail"
                />
              </Grid2>
              <Grid2 flexGrow={1} size={{ sm: 12, md: 4, lg: 1.8 }}>
                <CustomSelect
                  value={filters.status}
                  label="Status"
                  name="status"
                  options={statusOptions}
                  handleOnChange={handleFilterChange}
                />
              </Grid2>
              <Grid2 flexGrow={1} size={{ sm: 12, md: 4, lg: 2 }}>
                <CustomSelect
                  value={filters.compliance}
                  name="compliance"
                  label="Compliance"
                  options={complianceStatusOptions}
                  handleOnChange={handleFilterChange}
                />
              </Grid2>
              <Grid2 flexGrow={1} size={{ sm: 12, md: 4, lg: 2.3 }}>
                <CustomDatePicker
                  label="Start Date"
                  value={filters.startDate ? moment(filters.startDate) : null}
                  ariaLabel="admin_filter_start_date"
                  minWidth="160px"
                  handleOnChange={(value) =>
                    handleFilterDateChange(value, "startDate")
                  }
                />
              </Grid2>
              <Grid2 flexGrow={1} size={{ sm: 12, md: 4, lg: 2.3 }}>
                <CustomDatePicker
                  label="End Date"
                  value={filters.endDate ? moment(filters.endDate) : null}
                  ariaLabel="admin_filter_start_date"
                  minWidth="160px"
                  handleOnChange={(value) =>
                    handleFilterDateChange(value, "endDate")
                  }
                />
              </Grid2>
            </Grid2>
            <Grid2
              size={1}
              sx={{
                display: "flex",
                flexDirection: "column",
                justifyContent: "flex-end",
              }}
            >
              <CustomButton
                disabled={!isAnyFilterSet()}
                handleClick={handleApplyFilters}
                id="admin_filter_btn"
                label="Apply"
                variant="contained"
              />
            </Grid2>
          </Grid2>
          {/* </Box> */}
          <AdminReports
            reports={reports}
            loading={loading}
            error={error}
            page={pagination.page}
            pageSize={pagination.pageSize}
            totalEntries={totalRecords}
            onPaginationModalChange={handlePaginationModalChange}
          />
        </Box>
      </Box>
    </>
  );
};

export default Admin;
