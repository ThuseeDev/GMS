import axiosInstance from "./axiosInstance";

export const ReconciliationRequest = async (formData: FormData) => {
  try {
    const response = await axiosInstance.post(
      "/api/reconciliationrequest",
      formData
    );
    return response.data;
  } catch (error: unknown) {
    if (error instanceof Error) {
      throw new Error(error.message || "Error in reconciliation request");
    }
  }
};

export const DownloadReportRequest = async (id: number) => {
  try {
    const response = await axiosInstance.get(
      `api/documentcomparison/download/${id}`,
      { responseType: "blob" }
    );
    const blob = new Blob([response.data], {
      type: response.headers["content-type"],
    });

    const url = window.URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.style.display = "none";
    a.href = url;

    a.download = `GMSReconciliationReport_${id}.docx`;
    document.body.appendChild(a);
    a.click();
    window.URL.revokeObjectURL(url);
  } catch (error: unknown) {
    if (error instanceof Error) {
      throw new Error(error.message || "Error in download report");
    }
  }
};
