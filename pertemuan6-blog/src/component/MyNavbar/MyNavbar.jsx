import { NavLink } from "react-router-dom";
import "./MyNavbar.css";
import { Container, Nav, Navbar } from "react-bootstrap";
function MyNavbar() {
  return (
    <>
      <Navbar bg="primary" data-bs-theme="dark">
        <Container>
          <Navbar.Brand>
            <NavLink to={"/"}>Petik Blog</NavLink>
          </Navbar.Brand>
          <Nav className="mr-auto ">
            <Nav.Link>
              <NavLink
                to={"/"}
                className={({ isActive }) => (isActive ? "Active" : "")}
              >
                Home
              </NavLink>
            </Nav.Link>
            <Nav.Link>
              <NavLink
                to={"/posts"}
                className={({ isActive }) => (isActive ? "Active" : "")}
              >
                Posts
              </NavLink>
            </Nav.Link>
            <Nav.Link>
              <NavLink
                to="/about"
                className={({ isActive }) => (isActive ? "Active" : "")}
              >
                About
              </NavLink>
            </Nav.Link>
          </Nav>
        </Container>
      </Navbar>
    </>
  );
}

export default MyNavbar;
