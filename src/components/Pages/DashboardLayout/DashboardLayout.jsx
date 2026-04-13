import React, { useEffect, useState } from "react";
import Sidebar from "../../SideBar/Sidebar";
import MyNavbar from "../../MyNavbar/MyNavbar";
import "./DashboardLayout.css";
import { Outlet } from "react-router-dom";

const DashboardLayout = () => {
  const [search, setSearch] = useState("");

  return (
    <div className="dashboard-layout">
      <Sidebar />
      <div className="dashboard-main">
        <MyNavbar search={search} setSearch={setSearch} />
        <main className="dashboard-content">
          <Outlet context={{ search }} />
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
