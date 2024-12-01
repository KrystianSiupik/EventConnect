import Navbar from "../components/Navbar";

import { imagesImports } from "../utilities/imagesImports";

import LeftMenu from "../components/dashboard/LeftMenu";
import CardInfo from "../components/CardInfo";
import Account from "../components/dashboard/Account";
import AccountChart from "../components/dashboard/AccountChart";
import AccountChartPage from "../components/dashboard/AccountChartPage";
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
const Dashboard = () => {
  return (
    <div className="bg-black w-[100vw] h-[100vh] relative">
      <Navbar />
      <div className="w-full h-[calc(100vh-6rem)] flex">
        <LeftMenu menuItems={menuItems} />
        {/* <Account /> */}
        <AccountChartPage />
      </div>
    </div>
  );
};

export default Dashboard;
