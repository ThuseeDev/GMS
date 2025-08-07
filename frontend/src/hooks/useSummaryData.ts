import { useState, useEffect, useMemo } from "react";
import { GridRowsProp } from "@mui/x-data-grid";
import { ReportDetailsType } from "../common/type";

const useSummaryData = (reports?: GridRowsProp<ReportDetailsType>) => {
  const [totalEntries, setTotalEntries] = useState<number>(0);
  const [matchedRecords, setMatchedRecords] = useState<number>(0);
  const [missingRecords, setMissingRecords] = useState<number>(0);
  const [disposalRecords, setDisposalRecords] = useState<number>(0);

  useEffect(() => {
    if (reports) {
      setTotalEntries(reports.length);
    }
  }, [reports]);

  const summaryData = useMemo(() => {
    if (!reports) {
      return { matchedRecords: 0, missingRecords: 0, disposalRecords: 0 };
    }

    const filteredMatchRecords = reports.filter(
      (report) => report.actionRequiredId === 0
    );

    const filteredMissingRecords = reports.filter(
      (report) => report.actionRequiredId === 1
    );

    const filteredDisposalRecords = reports.filter(
      (report) => report.actionRequiredId === 2
    );

    return {
      matchedRecords: filteredMatchRecords.length,
      missingRecords: filteredMissingRecords.length,
      disposalRecords: filteredDisposalRecords.length
    };
  }, [reports]);

  useEffect(() => {
    setMatchedRecords(summaryData.matchedRecords);
    setMissingRecords(summaryData.missingRecords);
    setDisposalRecords(summaryData.disposalRecords);
  }, [summaryData]);

  return { totalEntries, matchedRecords, missingRecords, disposalRecords };
};

export default useSummaryData;
