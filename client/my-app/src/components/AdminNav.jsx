import { Link, useLocation } from "react-router-dom";
import { Button } from "react-bootstrap";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import {
  Speedometer2,
  PeopleFill,
  BoxArrowRight,
} from "react-bootstrap-icons";
import "./AdminNav.css";

export default function AdminNav() {
  const { logout } = useContext(AuthContext);
  const location = useLocation();

  return (
    <div className="admin-sidebar">
      <h4 className="logo">Admin Panel</h4>

      <nav className="nav-links">
        <Link
          to="/admin"
          className={location.pathname === "/admin" ? "active" : ""}
        >
          <Speedometer2 className="me-2" />
          Dashboard
        </Link>

        <Link
          to="/admin/users"
          className={location.pathname === "/admin/users" ? "active" : ""}
        >
          <PeopleFill className="me-2" />
          Users
        </Link>
      </nav>

      <Button
        variant="outline-light"
        className="logout-btn"
        onClick={logout}
      >
        <BoxArrowRight className="me-2" />
        Logout
      </Button>
    </div>
  );
}
