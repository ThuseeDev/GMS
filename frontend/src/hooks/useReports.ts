import { useState, useEffect, useCallback } from "react";
import axiosInstance from "../service/axiosInstance";
import { GridRowsProp } from "@mui/x-data-grid";

const useReports = () => {
  const [reports, setReports] = useState<GridRowsProp>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const fetchReports = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const response = await axiosInstance.get("/api/reconciliationrequest");
      setReports(response.data);
    } catch (error: unknown) {
      setError("Error in fetching reports");
      if (error instanceof Error) {
        console.error("Error in fetching reports:", error.message);
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchReports();
  }, [fetchReports]);

  return { reports, loading, error };
};

export default useReports;
