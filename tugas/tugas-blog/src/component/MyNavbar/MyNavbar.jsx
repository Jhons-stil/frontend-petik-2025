import { NavLink } from "react-router-dom";
import "./Navbar.css";

const Navbar = () => {
  return (
    <nav className="navbar ">
      <div className="container pb-4">
        <h3 className="fw-bold mt-1">PerpusDig</h3>
        <ul>
          <li>
            <NavLink
              to={"/"}
              className={({ isActive }) => (isActive ? "Active" : "")}
            >
              Home
            </NavLink>
          </li>
          <li>
            <NavLink
              to={"/about"}
              className={({ isActive }) => (isActive ? "Active" : "")}
            >
              About
            </NavLink>
          </li>
          <li>
            <NavLink
              to={"/DaftarBuku"}
              className={({ isActive }) => (isActive ? "Active" : "")}
            >
              Daftar Buku
            </NavLink>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
