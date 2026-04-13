import { useNavigate } from "react-router-dom";
import "./MyNavbar.css";
import { jwtDecode } from "jwt-decode";
import { useEffect, useState } from "react";

const MyNavbar = ({ search, setSearch }) => {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  const getUserLogin = () => {
    try {
      const token = localStorage.getItem("token");
      const decoded = jwtDecode(token);
      setUsername(decoded.username);
      // console.log(decoded);
    } catch (error) {
      console.log(error.response);
    }
  };

  useEffect(() => {
    getUserLogin();
  }, []);
  return (
    <ul className="navbar-container">
      <li className="nav-item-search">
        <input
          type="text"
          name="search"
          id="search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search..."
        />
      </li>
      <li>Haloo👋 {username}</li>
      <li className="profile-item">Profile</li>
      <li className="nav-item menu">
        <button className="logout" onClick={handleLogout}>
          Logout
        </button>
      </li>
    </ul>
  );
};

export default MyNavbar;
