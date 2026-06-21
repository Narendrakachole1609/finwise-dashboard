import Sidebar from "../component/Sidebar";
import { Outlet } from "react-router-dom";

function Layout() {
  return (
    <div className="dashboard">

      <Sidebar />

      <div className="main">
        <Outlet />
      </div>

    </div>
  );
}

export default Layout;