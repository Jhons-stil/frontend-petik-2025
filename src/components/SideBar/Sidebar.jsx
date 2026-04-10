import "./Sidebar.css";
import reactLogo from "../../assets/logoPeTIK.jpg";
import { NavLink } from "react-router-dom";
const Sidebar = () => {
  return (
    <div className="sidebar">
      <div className="sidebar-logo">
        <img src={reactLogo} alt="Logo Petik" />
        <h3>PeTIK Niaga</h3>
      </div>
      <ul className="ulSidebar">
        <NavLink to={"/dashboard"}>
          <li className="liSidebar">Dashboard</li>
        </NavLink>
        <NavLink to={"/dashboard/pesanan"}>
          <li className="liSidebar">Pesanan</li>
        </NavLink>
        <NavLink to={"/dashboard/produk"}>
          <li className="liSidebar">Produk</li>
        </NavLink>
        <NavLink to={"/dashboard/kategori"}>
          <li className="liSidebar">Kategori</li>
        </NavLink>
        <NavLink to={"/dashboard/pelanggan"}>
          <li className="liSidebar">Pelanggan</li>
        </NavLink>
        <NavLink to={"/dashboard/kartu"}>
          <li className="liSidebar">Kartu</li>
        </NavLink>
        <NavLink to={"/dashboard/users"}>
          <li className="liSidebar">Users</li>
        </NavLink>
        <NavLink to={"/dashboard/history"}>
          <li className="liSidebar">History</li>
        </NavLink>
      </ul>
    </div>
  );
};

export default Sidebar;
