import { NavLink } from "react-router-dom";
import "./Navbar.css";

const Navbar = () => {
  return (
    <nav className="navbar">
      <h3>PerpusDig</h3>
      <ul>
        <li>
          <NavLink to={"/"} className={({ isActive }) => (isActive ? "Active" : "")}>Home</NavLink>
        </li>
        <li>
          <NavLink to={"/about"} className={({ isActive }) => (isActive ? "Active" : "")}>About</NavLink>
        </li>
        <li>
          <NavLink to={"/DaftarBuku"} className={({ isActive }) => (isActive ? "Active" : "")}>Daftar Buku</NavLink>
        </li>
      </ul>
    </nav>
  );
};

export default Navbar;