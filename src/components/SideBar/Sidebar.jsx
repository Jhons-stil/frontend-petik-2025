import "./Sidebar.css";
import reactLogo from "../../assets/logoPeTIK.jpg";
import { NavLink } from "react-router-dom";

import { jwtDecode } from "jwt-decode";
const Sidebar = () => {
  const token = localStorage.getItem("token");

  const decoded = jwtDecode(token);
  const role = decoded.role;
  console.log(role);

  const menuAdmin = [
    { to: "/dashboard", label: "Dashboard" },
    { to: "/dashboard/pesanan", label: "Pesanan" },
    { to: "/dashboard/produk", label: "Produk" },
    { to: "/dashboard/kategori", label: "Kategori" },
    { to: "/dashboard/pelanggan", label: "Pelanggan" },
    { to: "/dashboard/kartu", label: "Kartu" },
    { to: "/dashboard/history", label: "History" },
  ];

  const menuPelanggan = [
    { to: "/dashboard", label: "Dashboard" },
    { to: "/dashboard/pesanan", label: "Pesanan" },
    { to: "/dashboard/history", label: "History" },
  ];

  const menuList = role === "pelanggan" ? menuPelanggan : menuAdmin;

  return (
    <div className="sidebar">
      <div className="sidebar-logo">
        <img src={reactLogo} alt="Logo Petik" />
        <h3>PeTIK Niaga</h3>
      </div>
      <ul className="ulSidebar">
        {menuList.map((menu) => (
          <NavLink
            to={menu.to}
            end
            className={({ isActive }) =>
              isActive ? "nav-link-item active" : "nav-link-item"
            }
          >
            <li key={menu.to} className="liSidebar">
              {menu.label}
            </li>
          </NavLink>
        ))}
      </ul>
    </div>
  );
};

export default Sidebar;
