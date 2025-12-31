import { Link } from "react-router-dom";
import { Navbar, Nav, Container, Button } from "react-bootstrap";
import { AuthContext } from "../context/AuthContext";
import { useContext } from "react";
import { StarFill } from "react-bootstrap-icons";

export default function AppNavbar() {
  const { user, logout } = useContext(AuthContext);

  return (
    <Navbar bg="primary" variant="dark" expand="lg">
      <Container>
        <Navbar.Brand as={Link} to="/" className="fw-bold">
          <StarFill className="me-2" />
          Star
        </Navbar.Brand>

        <Navbar.Toggle />
        <Navbar.Collapse>
          <Nav className="ms-auto gap-3">
             <Nav.Link as={Link} to="/home">
              Home
            </Nav.Link>
            <Nav.Link as={Link} to="/plans">
              View Plans
            </Nav.Link>

            <Nav.Link as={Link} to="/userplans">
              Current Plan
            </Nav.Link>

          

            {user ? (
              <Button variant="light" onClick={logout}>
                Logout
              </Button>
            ) : (
              <Nav.Link as={Link} to="/">
                Login
              </Nav.Link>
            )}
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

