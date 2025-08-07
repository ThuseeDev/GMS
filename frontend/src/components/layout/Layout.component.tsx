import { Box, Grid2 } from "@mui/material";
import { NavBar } from "../navbar/Navbar.component";
import { SideNav } from "../sideNav/SideNav.component";
import { Outlet, useLocation } from "react-router-dom";
import { sxBox, sxGrid } from "./Layout.styles";
import Chatbot from "../chatbot/Chatbot.component";
import { useMsal } from "@azure/msal-react";
// import PrivacyNoticeModal from "../privacyNoticeModal/PrivacyNoticeModal.component";

const Layout = () => {
  // const [isModalOpen, setIsModalOpen] = useState(false);
  const { instance } = useMsal();
  const location = useLocation();

  // Check if user is authenticated
  // const accounts = instance.getAllAccounts();
  // const isAuthenticated = accounts.length > 0;

  // Define the paths where the side navigation bar should be displayed
  const validPaths = ["", "/portal", "/portal/reports", "/portal/admin"];

  // Check if the current path matches any of the valid paths
  const shouldShowSideNav = validPaths.some((path) => {
    const regex = new RegExp(`^${path.replace(/:\w+/g, "\\w+")}$`);
    return regex.test(location.pathname);
  });

  // Show the modal if the user is authenticated
  // useEffect(() => {
  //   if (isAuthenticated && !localStorage.getItem("privacyNoticeSeen")) {
  //     // If not seen, open the modal
  //     setIsModalOpen(true);
  //   }
  // }, [isAuthenticated]);

  // Close the modal when the user clicks "OK"
  // const handleCloseModal = () => {
  //   localStorage.setItem("privacyNoticeSeen", "true");
  //   setIsModalOpen(false);
  // };

  return (
    <Box sx={sxBox}>
      <NavBar />
      <Grid2 sx={sxGrid} container direction="row">
        {shouldShowSideNav && (
          <Grid2 size={2}>
            <SideNav />
          </Grid2>
        )}
        <Grid2 size={shouldShowSideNav ? 10 : 12}>
          <Outlet />
        </Grid2>
      </Grid2>
      {/* <Chatbot /> */}
      {/* {isAuthenticated && (
        <PrivacyNoticeModal isOpen={isModalOpen} onClose={handleCloseModal} />
      )} */}
    </Box>
  );
};

export default Layout;
