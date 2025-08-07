import { useState, useEffect, useCallback } from "react";
import axiosInstance from "../service/axiosInstance";
import { GridPaginationModel, GridRowsProp } from "@mui/x-data-grid";
import { AdminReportsFilterType, ErrorMessageType } from "../common/type";
import axios from "axios";

const useAdminReports = (filters: AdminReportsFilterType, pagination: GridPaginationModel, triggerFetch: boolean, setTriggerFetch: (triggerFetch: boolean) => void) => {
  const [reports, setReports] = useState<GridRowsProp>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<ErrorMessageType | null>(null);
  const [totalRecords, setTotalRecords] = useState<number>(0);
  const [completedRecords, setCompletedRecords] = useState<number>(0);
  const [inProgressRecords, setInProgressRecords] = useState<number>(0);
  const [failedRecords, setFailedRecords] = useState<number>(0);
  const [complianceRecords, setComplianceRecords] = useState<number>(0);
  const [nonComplianceRecords, setNonComplianceRecords] = useState<number>(0);
  const [gmsExclusiveRecords, setGmsExclusiveRecords] = useState<number>(0);

  const fetchReports = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const params = {
        ...(filters.id && { Id: Number(filters.id) }),
        ...(filters.employeeEmail && { EmployeeEmail: filters.employeeEmail }),
        ...(filters.status && { RequestStatusId: filters.status }),
        ...(filters.compliance && { ReportComplianceStatusId: filters.compliance }),
        ...(filters.startDate && { DateFrom: filters.startDate }),
        ...(filters.endDate && { DateTo: filters.endDate }),
        PageSize: pagination.pageSize,
        PageNumber: pagination.page + 1,
      };

      const response = await axiosInstance.get("/api/ReconciliationRequest/AdminSummary", {
        params
      });

      const { pagedData, totalRecords, completedRecords, inProgressRecords, failedRecords, complianceRecords, nonComplianceRecords, gmsExclusiveRecords } = response.data;
      setReports(pagedData.data);
      setTotalRecords(totalRecords);
      setCompletedRecords(completedRecords);
      setInProgressRecords(inProgressRecords);
      setFailedRecords(failedRecords);
      setComplianceRecords(complianceRecords);
      setNonComplianceRecords(nonComplianceRecords);
      setGmsExclusiveRecords(gmsExclusiveRecords)
    } catch (error: unknown) {
      setError({ message: "Error in fetching admin reports" });
      if (axios.isAxiosError(error)) {
        console.error("Axios error:", error.response?.data);
        if (error.response?.data?.errors) {
          const errorMessage = error.response.data.errors.DateTo[0] || error.response.data.errors.DateFrom[0];
          setError({ title: error.response.data.title, message: errorMessage });
        }
      } else if (error instanceof Error) {
        console.error("Error in fetching admin reports:", error.message);
      }
    } finally {
      setLoading(false);
      setTriggerFetch(false);
    }
  }, [pagination, filters]);

  useEffect(() => {
    if (triggerFetch) {
      fetchReports();
    }
  }, [fetchReports, triggerFetch]);

  return {
    reports,
    loading,
    error,
    totalRecords,
    completedRecords,
    inProgressRecords,
    failedRecords,
    complianceRecords,
    nonComplianceRecords,
    gmsExclusiveRecords
  };
};

export default useAdminReports;
