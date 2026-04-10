import "./Sidebar.css";
import reactLogo from "../../assets/react.svg";
import { NavLink } from "react-router-dom";
const Sidebar = () => {
  return (
    <div className="sidebar">
      <div className="sidebar-logo">
        <img src={reactLogo} alt="Logo Petik" />
        <h3>PeTIK Niaga</h3>
      </div>
      <ul className="ulSidebar">
        <li className="liSidebar">
          <NavLink to={"/dashboard"}>Dashboard</NavLink>
        </li>
        <li className="liSidebar">
          <NavLink to={"/dashboard/pesanan"}>Pesanan</NavLink>
        </li>
        <li className="liSidebar">
          <NavLink to={"/dashboard/produk"}>Produk</NavLink>
        </li>
        <li className="liSidebar">
          <NavLink to={"/dashboard/kategori"}>Kategori</NavLink>
        </li>
        <li className="liSidebar">
          <NavLink to={"/dashboard/pelanggan"}>Pelanggan</NavLink>
        </li>
        <li className="liSidebar">
          <NavLink to={"/dashboard/kartu"}>Kartu</NavLink>
        </li>
        <li className="liSidebar">
          <NavLink to={"/dashboard/users"}>Users</NavLink>
        </li>
        <li className="liSidebar">
          <NavLink to={"/dashboard/history"}>History</NavLink>
        </li>
      </ul>
    </div>
  );
};

export default Sidebar;
