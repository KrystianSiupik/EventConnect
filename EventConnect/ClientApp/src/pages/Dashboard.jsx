import Navbar from "../components/Navbar";
import { imagesImports } from "../utilities/imagesImports";
import LeftMenu from "../components/dashboard/LeftMenu";
import AccountChartPage from "../components/dashboard/AccountChartPage";
import { useNavigate } from "react-router-dom";

const Dashboard = () => {
  const navigate = useNavigate();

  const navigateToHistory = () => {
    navigate("/history"); // Use navigate to go to the history page
  };

  const menuItems = [
    {
      name: "Dashboard",
      img: imagesImports.Dashboarding,
    },
    {
      name: "Account",
      img: imagesImports.Account,
    },
    {
      name: "History",
      img: imagesImports.History,
      onClick: navigateToHistory,
    },
    {
      name: "Notifications",
      img: imagesImports.Notification,
    },
    {
      name: "Settings",
      img: imagesImports.Notification,
    },
  ];

  return (
    <div className="bg-black w-[100vw] h-[100vh] relative">
      <Navbar />
      <div className="w-full h-[calc(100vh-6rem)] flex">
        <LeftMenu menuItems={menuItems} />
        <AccountChartPage />
      </div>
    </div>
  );
};

export default Dashboard;
