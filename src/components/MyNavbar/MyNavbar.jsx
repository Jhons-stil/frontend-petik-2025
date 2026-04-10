import "./MyNavbar.css";

const MyNavbar = ({ search, setSearch }) => {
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
      <li className="nav-item menu profile-item">Profile</li>
      <li className="nav-item menu">Logout</li>
    </ul>
  );
};

export default MyNavbar;
