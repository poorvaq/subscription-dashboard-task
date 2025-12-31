import { useEffect, useState } from "react";
import api from "../../api/axios";
import { Table, Card } from "react-bootstrap";
import AdminNav from "../../components/AdminNav";
import "../admin/Admin.css";

export default function UserList() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    api.get("/admin/users")
      .then(res => setUsers(res.data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div className="admin-layout">
      <AdminNav />

      <div className="admin-content">
        <h3 className="fw-bold mb-4">Users</h3>

        <Card className="shadow-sm">
          <Card.Body>
            <Table hover responsive className="align-middle">
              <thead className="table-light">
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Role</th>
                </tr>
              </thead>
              <tbody>
                {users.map(u => (
                  <tr key={u._id}>
                    <td className="fw-semibold">{u.name}</td>
                    <td className="text-muted">{u.email}</td>
                    <td>{u.role}</td>
                  </tr>
                ))}
              </tbody>
            </Table>
          </Card.Body>
        </Card>
      </div>
    </div>
  );
}
