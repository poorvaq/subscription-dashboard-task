import { Card } from "react-bootstrap";
import AdminNav from "../../components/AdminNav";
import UsersTable from "./UserDetails";

import "./Admin.css";

export default function AdminDashboard() {
  return (
    <div className="admin-layout">
      <AdminNav />

      <div className="admin-content">
        <h3 className="fw-bold mb-4">Welcome Admin 👋</h3>

        <Card className="shadow-sm admin-card">
          <Card.Body>
            <h5 className="fw-semibold mb-3">User Subscriptions</h5>
            <UsersTable />
        
          </Card.Body>
        </Card>
      </div>
    </div>
  );
}

