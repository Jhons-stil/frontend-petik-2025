import { Link, NavLink } from "react-router-dom";
import "./MyNavbar.css";
import { Container, Nav, Navbar } from "react-bootstrap";
function MyNavbar() {
  return (
    <>
      <Navbar bg="primary" data-bs-theme="dark" className="py-3">
        <Container>
          <Navbar.Brand>
            <Link
              to={"/"}
              className={"text-decoration-none fw-bold text-white"}
            >
              PeTIK Blog
            </Link>
          </Navbar.Brand>
          <Nav className="mr-auto nav-menu">
            <NavLink
              to={"/"}
              className={`nav-item mx-2 ${({ isActive }) => (isActive ? "Active" : "")}`}
            >
              Home
            </NavLink>

            <NavLink
              to={"/posts"}
              className={({ isActive }) =>
                `nav-item mx-2 ${isActive ? "Active" : ""}`
              }
            >
              Posts
            </NavLink>
            <NavLink
              to="/news"
              className={({ isActive }) =>
                `nav-item mx-2 ${isActive ? "Active" : ""}`
              }
            >
              News
            </NavLink>

            <NavLink
              to="/about"
              className={({ isActive }) =>
                `nav-item mx-2 ${isActive ? "Active" : ""}`
              }
            >
              About
            </NavLink>
          </Nav>
        </Container>
      </Navbar>
    </>
  );
}

export default MyNavbar;
