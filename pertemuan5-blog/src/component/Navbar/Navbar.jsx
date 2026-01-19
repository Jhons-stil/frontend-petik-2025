import { NavLink } from "react-router-dom";
import "./Navbar.css";
const Navbar = () => {
  return (
    <div>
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
            to={"/posts"}
            className={({ isActive }) => (isActive ? "Active" : "")}
          >
            Post
          </NavLink>
        </li>
        <li>
          <NavLink
            to={"/about"}
            className={({ isActive }) => (isActive ? "Active" : "")}
          >
            About Me
          </NavLink>
        </li>
      </ul>
    </div>
  );
};

export default Navbar;
