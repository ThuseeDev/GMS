import { LOGIN_EXPIRY_HOURS, LOGIN_TIMESTAMP_KEY } from "./constant";
import { FileType } from "./type";

export const delay = (ms: number) =>
  new Promise((resolve) => setTimeout(resolve, ms));

export const isValidFileSize = (file: File, maxSize: number) =>
  file.size <= maxSize;

export const filterDuplicateFiles = (
  files: File[],
  existingFiles: FileType[]
) =>
  files.filter(
    (file) =>
      !existingFiles.some((existingFile) => existingFile.fileName === file.name)
  );

export const getBrowser = () => {
  const userAgent = navigator.userAgent;

  if (userAgent.indexOf("Chrome") > -1) {
    return "Chrome";
  } else if (userAgent.indexOf("Firefox") > -1) {
    return "Firefox";
  } else {
    return "Other";
  }
};

export const getRedirectPath = (): string => {
  const path = localStorage.getItem("redirectAfterLogin");
  return path || "/portal"; // default fallback
};

// Helper function to check if 10 hours have passed
export const isLoginExpired = (): boolean => {
  const timestamp = localStorage.getItem(LOGIN_TIMESTAMP_KEY);
  if (!timestamp) return false;

  const loginTime = new Date(parseInt(timestamp));
  const now = new Date();
  const hoursPassed = (now.getTime() - loginTime.getTime()) / (1000 * 60 * 60);
  // const minutesPassed = (now.getTime() - loginTime.getTime()) / (1000 * 60);

  return hoursPassed >= LOGIN_EXPIRY_HOURS;
};