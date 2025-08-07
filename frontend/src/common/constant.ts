export const MAX_FILE_SIZE = 15 * 1024 * 1024; // 15MB

export const statusOptions = [
    { key: 1, value: "InProgress", },
    { key: 2, value: "Completed", },
    { key: 3, value: "Failed" },
];

export const complianceStatusOptions = [
    { key: 0, value: "Compliance", },
    { key: 1, value: "Non Compliance", },
];

export const FILE_TYPES = {
    CAS: "CAS",
    GMS: "GMS",
};

export const ACCOUNT_OWNER = {
    SELF: "Self",
};


export const LOGIN_EXPIRY_HOURS = 10;
export const LOGIN_TIMESTAMP_KEY = "loginTimestamp";
export const LOGOUT_IN_PROGRESS = "logoutInProgress";