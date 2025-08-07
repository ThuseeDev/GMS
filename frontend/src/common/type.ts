import { ReactNode } from "react";

export type Variant = "text" | "contained" | "outlined";
export type Color =
  | "primary"
  | "secondary"
  | "success"
  | "error"
  | "info"
  | "warning";

export type DataChipVariant = "filled" | "outlined";

export type UploadFileType = "GMS" | "CAS";

export type AlertColor = "success" | "info" | "warning" | "error";

export type UserRole = "Admin" | "User";

export type InputType = "text" | "number";

export interface FileType {
  id: string;
  accountOwner: string;
  fileName: string;
  fileSize: number;
  toDate: string;
  fromDate: string;
  fileType: UploadFileType;
  file: File;
}

export interface ReportListType {
  id: number;
  employeeEmail: string;
  dateFrom: string;
  dateTo: string;
  finalReportPath: string;
  status: string;
  dateCompleted: string;
  dateCreated: string;
  dateModified: string;
  remarks?: string;
}

export interface AdminReportsType {
  id: number;
  employeeEmail: string;
  dateFrom: string;
  dateTo: string;
  requestStatus: string;
  dateCompleted: string;
  dateCreated: string;
  dateModified: string;
  reportComplianceStatus: string;
  remarks?: string;
}

export interface ReportDetailsType {
  id?: string;
  reconciliationRequestId: number;
  keyColumnValue: string;
  displayColumnValue: string;
  conclusionId: number;
  actionRequiredId: number;
  remarks: string;
}

export interface ReportHeaderType {
  gpnNumber: string;
  timePeriod: string;
  reportId: string;
}

export interface AdminReportsFilterType {
  id: string;
  employeeEmail: string;
  status: string;
  compliance: string;
  startDate: string | null;
  endDate: string | null;
}

export interface SelectType {
  key: number;
  value: string;
}

export interface ErrorMessageType {
  title?: string;
  message: string;
}

export type ConclusionMappingType = {
  [key: number]: string | ((filename: string) => string) | string[];
};

export type ActionRequiredMappingType = {
  [key: number]: string[];
};

export interface SnackBar {
  open: boolean;
  title: string;
  message: string | ReactNode;
  type: string;
}
