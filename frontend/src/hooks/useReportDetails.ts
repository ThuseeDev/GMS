import { useState, useEffect, useCallback } from "react";
import axiosInstance from "../service/axiosInstance";
import { GridRowsProp } from "@mui/x-data-grid";
import { v4 as uuidv4 } from "uuid";
import { ReportDetailsType } from "../common/type";

const useReportDetails = (id?: string) => {
  const [reportDetails, setReportDetails] = useState<GridRowsProp>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const fetchReportDetails = useCallback(async () => {
    try {
      const response = await axiosInstance.get(`/api/documentcomparison/${id}`);

      const reportDetailsWithUUID = response.data.map(
        (row: ReportDetailsType) => ({
          ...row,
          id: uuidv4(),
        })
      );
      setReportDetails(reportDetailsWithUUID);

    } catch (error) {
      setError("Error in fetching report details");
      setReportDetails([]);
      console.error("Error in fetching report details:", error);
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    fetchReportDetails();
  }, [fetchReportDetails]);

  return { reportDetails, loading, error };
};

export default useReportDetails;
