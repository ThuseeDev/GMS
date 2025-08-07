import { GridColDef } from "@mui/x-data-grid";
import { Box, Button, Collapse, Typography } from "@mui/material";
import { theme } from "../theme/theme";
import { useState } from "react";
import { ExpandLess, ExpandMore } from "@mui/icons-material";
import {
  ActionRequiredMappingType,
  ConclusionMappingType,
} from "../common/type";

const conclusionMapping: ConclusionMappingType = {
  0: "Security is reconciled",
  1: (filename: string) =>
    `Security missing in GMS. Found in uploaded document: ${filename}`,
  2: [
    "Security found in GMS and missing in uploaded e-CAS",
    "Possible Scenario 1: Incorrect ISIN in GMS",
    "Possible Scenario 2: Security disposed but not updated",
    "Possible Scenario 3: Acquired post date of e-CAS or through another demat account",
  ],
};

const actionRequiredMapping: ActionRequiredMappingType = {
  0: ["Great job! No further action"],
  1: ["Update either security or correct ISIN of the security in GMS"],
  2: [
    "Click here to know the action required",
    "Scenario 1 Action: Check and rectify incorrect ISIN in GMS",
    "Scenario 2 Action: Update disposal in GMS",
    "Scenario 3 Action: No further action",
  ],
};

const useReportDetailsGridColDef = () => {
  // Utility to get color based on action required
  const getColor = (value: string) => {
    if (value.includes("No further action")) {
      return "success";
    }
    if (
      value === "Update either security or correct ISIN of the security in GMS"
    ) {
      return "error";
    }

    return "warning";
  };

  const columns: GridColDef[] = [
    {
      field: "keyColumnValue",
      headerName: "Security Code",
      minWidth: 200,
      flex: 1,
      hideable: false,
    },
    {
      field: "displayColumnValue",
      headerName: "Issuer Name",
      minWidth: 350,
      flex: 1,
      hideable: false,
    },
    {
      field: "conclusionId",
      headerName: "Conclusion",
      minWidth: 375,
      flex: 1,
      hideable: false,

      renderCell: (params) => {
        const [open, setOpen] = useState(false);

        const filename = params.row.remarks;
        const conclusionText = conclusionMapping[params.value];
        const displayText =
          typeof conclusionText === "function"
            ? conclusionText(filename)
            : conclusionMapping[params.value];

        const handleToggle = () => {
          setOpen((prev) => !prev);
        };
        const text = Array.isArray(displayText)
          ? displayText[0]
          : displayText.toString();

        const additionalContent = Array.isArray(displayText)
          ? displayText.slice(1)
          : [];
        return (
          <div style={{ wordWrap: "break-word", padding: "16px 0" }}>
            <Typography
              sx={{
                fontWeight: theme.typography.fontWeightLight,
                fontSize: "0.875rem",
              }}
            >
              {text}
            </Typography>

            {params.value === 2 && (
              <div>
                <Box display="flex" alignItems="center" mt={1}>
                  <Button
                    onClick={handleToggle}
                    variant="contained"
                    size="small"
                    endIcon={open ? <ExpandLess /> : <ExpandMore />}
                    sx={{
                      borderRadius: "20px",
                      backgroundColor: open ? "secondary.main" : "primary.main",
                      color: "white",
                      boxShadow: 3,
                      "&:hover": {
                        backgroundColor: open ? "primary.main" : "primary.dark",
                        boxShadow: 6,
                      },
                      transition: "background-color 0.3s, box-shadow 0.3s",
                    }}
                  >
                    {"Click here to know more"}
                  </Button>
                </Box>
                <Collapse in={open}>
                  {additionalContent.map((moreItem: any, index: number) => (
                    <Typography
                      sx={{
                        marginTop: "5px",
                        marginBottom:
                          index < params.value.length - 1 ? "8px" : "0",
                        fontWeight: theme.typography.fontWeightLight,
                        fontSize: "0.75rem",
                      }}
                      color="primary.main"
                      key={index}
                    >
                      {moreItem.trim()}
                    </Typography>
                  ))}
                </Collapse>
              </div>
            )}
          </div>
        );
      },

      // sortComparator: (v1, v2) => {
      //   const firstItem1 = v1[0] || "";
      //   const firstItem2 = v2[0] || "";
      //   return firstItem1.localeCompare(firstItem2);
      // },
    },
    {
      field: "actionRequiredId",
      headerName: "Action Required",
      hideable: false,
      minWidth: 375,
      flex: 1,

      renderCell: (params) => {
        const [open, setOpen] = useState(false);

        const handleToggle = () => {
          setOpen((prev) => !prev);
        };
        const actionRequiredText = actionRequiredMapping[params.value];

        return (
          <div style={{ wordWrap: "break-word", padding: "16px 0" }}>
            <Typography
              sx={{
                fontWeight: theme.typography.fontWeightLight,
                fontSize: "0.875rem",
              }}
              color={getColor(actionRequiredText[0])}
            >
              {actionRequiredText[0]}
            </Typography>

            {params.value === 2 && (
              <div>
                <Box display="flex" alignItems="center" mt={1}>
                  <Button
                    onClick={handleToggle}
                    variant="contained"
                    size="small"
                    endIcon={open ? <ExpandLess /> : <ExpandMore />}
                    sx={{
                      borderRadius: "20px",
                      backgroundColor: open ? "secondary.main" : "primary.main",
                      color: "white",
                      boxShadow: 3,
                      "&:hover": {
                        backgroundColor: open ? "primary.main" : "primary.dark",
                        boxShadow: 6,
                      },
                      transition: "background-color 0.3s, box-shadow 0.3s",
                    }}
                  >
                    {"Click here to know more"}
                  </Button>
                </Box>
                <Collapse in={open}>
                  {actionRequiredText
                    .slice(1)
                    .map((moreItem: any, index: number) => (
                      <Typography
                        sx={{
                          marginTop: "5px",
                          marginBottom:
                            index < params.value.length - 1 ? "8px" : "0",
                          fontWeight: theme.typography.fontWeightLight,
                          fontSize: "0.75rem",
                        }}
                        color={getColor(moreItem.trim())}
                        key={index}
                      >
                        {moreItem.trim()}
                      </Typography>
                    ))}
                </Collapse>
              </div>
            )}
          </div>
        );
      },

      // sortComparator: (v1, v2) => {
      //   const firstItem1 = v1[0] || "";
      //   const firstItem2 = v2[0] || "";
      //   return firstItem1.localeCompare(firstItem2);
      // },
    },
  ];

  return columns;
};

export default useReportDetailsGridColDef;
