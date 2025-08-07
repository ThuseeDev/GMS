export const sxFlashContainer = {
    position: 'absolute',
    top: "335px",
    right: "45px",
    zIndex: 400,
    backgroundColor: "#fff5f5", // Light red
    borderLeft: "6px solid #ef4444", // Red-500
    boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
    borderRadius: 8,
    padding: "5px 16px",
    maxWidth: 440,
    width: "90%",
    animation: "pulseFlash 2s ease-in-out infinite",

    // Responsive styles
    "@media (max-width: 600px)": {
        position: "relative",
        top: "auto",
        right: "auto",
        marginTop: "20px",
        width: "100%",
    },

    "@media (max-width: 1024px)": {
        // Styles for tablets (up to 1024px width)
        position: "relative",
        top: "auto",
        right: "auto",
        marginTop: "20px",
        width: "90%",
        padding: "10px 14px",
    },

    // Emotion-style keyframes inside sx
    "@keyframes pulseFlash": {
        "0%": {
            backgroundColor: "#fff5f5",
            boxShadow: "0 0 0 0 rgba(239, 68, 68, 0.4)",
        },
        "50%": {
            backgroundColor: "#fee2e2",
            boxShadow: "0 0 12px 4px rgba(239, 68, 68, 0.5)",
        },
        "100%": {
            backgroundColor: "#fff5f5",
            boxShadow: "0 0 0 0 rgba(239, 68, 68, 0.4)",
        },
    },
};

export const sxFlashHeaderRow = {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    cursor: "pointer",
};

export const sxFlashHeader = {
    fontWeight: 600,
    color: "#b91c1c", // Red-700
    ml: 1,
    fontSize: "0.95rem",
};

export const sxFlashContent = {
    color: "#7f1d1d", // Red-800
    fontSize: "0.9rem",
};

export const sxFlashList = {
    margin: 0,
    paddingLeft: "1.25rem",
    lineHeight: 1.6,
};

export const sxIconBox = {
    color: "#dc2626", // Red-600
    fontSize: "1.4rem",
    verticalAlign: "middle",
};
