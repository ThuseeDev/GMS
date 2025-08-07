import {
  Box,
  Divider,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  Tooltip,
  Typography,
  useMediaQuery,
} from "@mui/material";
import { SideNavListItems } from "./sideNaveItems";
import { sxButton, sxDrawer } from "./SideNav.styles";
import { useLocation, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { Difference, ListAlt, ManageAccounts } from "@mui/icons-material";
import { UserRole } from "../../common/type";
import { useIsAuthenticated } from "@azure/msal-react";
import { msalInstance } from "../../auth/authConfig";

export const SideNav = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { pathname } = location;
  const [activeItemIndex, setActiveItemIndex] = useState(0);

  const account = msalInstance.getAllAccounts()[0];

  // Check if the user is authenticated and has the required role
  const isAuthenticated = useIsAuthenticated();

  const userRoles: UserRole[] = isAuthenticated
    ? (account.idTokenClaims?.roles as UserRole[]) || []
    : [];

  // Media query to detect small screen
  const isSmallScreen = useMediaQuery((theme) => theme.breakpoints.down("sm"));

  useEffect(() => {
    if (pathname === "/portal/reports") {
      setActiveItemIndex(1);
    } else if (pathname === "/portal/admin") {
      setActiveItemIndex(2);
    } else if (pathname === "/portal") {
      setActiveItemIndex(0);
    }
  }, [pathname]);

  const handleSelectNavItem = (path: string) => {
    navigate(path);
  };

  return (
    <Box width="100%">
      <Drawer sx={sxDrawer} variant="permanent" anchor="left">
        <Divider component="li" />
        <List>
          {SideNavListItems.map((list, index) => {
            if (
              list.label === "Admin Reports" &&
              !userRoles.includes("Admin")
            ) {
              return null;
            }
            return (
              <ListItem defaultChecked key={list.id} disablePadding>
                <ListItemButton
                  sx={index === activeItemIndex ? sxButton : null}
                  onClick={() => handleSelectNavItem(list.path)}
                >
                  <ListItemText>
                    <Box sx={{ display: "flex" }} gap={2}>
                      {/* Show icon with Tooltip on hover for small screens */}
                      {isSmallScreen ? (
                        <Tooltip title={list.label} arrow>
                          <span>
                            {" "}
                            {/* Tooltip appears when hovering the icon */}
                            {list.label === "Reconciliation" && <Difference />}
                            {list.label === "My Reports" && <ListAlt />}
                            {list.label === "Admin Reports" && (
                              <ManageAccounts />
                            )}
                          </span>
                        </Tooltip>
                      ) : (
                        // Icons are always visible on larger screens
                        <>
                          {list.label === "Reconciliation" && <Difference />}
                          {list.label === "My Reports" && <ListAlt />}
                          {list.label === "Admin Reports" && <ManageAccounts />}
                        </>
                      )}

                      {/* Show title on larger screens */}
                      {!isSmallScreen && (
                        <Typography variant="body1">{list.label}</Typography>
                      )}
                    </Box>
                  </ListItemText>
                </ListItemButton>
              </ListItem>
            );
          })}
        </List>
      </Drawer>
    </Box>
  );
};
