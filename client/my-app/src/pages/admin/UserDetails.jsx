import { useEffect, useState } from "react";
import api from "../../api/axios";
import { Table, Badge } from "react-bootstrap";

export default function UsersTable() {
  const [subs, setSubs] = useState([]);

  useEffect(() => {
    api
      .get("/admin/subscriptions")
      .then(res => setSubs(res.data))
      .catch(err => console.error(err));
  }, []);

  const statusVariant = (status) => {
    if (status === "active") return "success";
    if (status === "past_due") return "warning";
    if (status === "cancelled") return "danger";
    return "secondary";
  };

  return (
    <Table hover responsive className="align-middle admin-table">
      <thead>
        <tr>
          <th>User Name</th>
          <th>Email</th>
          <th>Plan</th>
          <th>Status</th>
        </tr>
      </thead>
      <tbody>
        {subs.length === 0 ? (
          <tr>
            <td colSpan="4" className="text-center text-muted py-4">
              No subscriptions found
            </td>
          </tr>
        ) : (
          subs.map((s) => (
            <tr key={s._id}>
              <td className="fw-semibold">{s.user?.name}</td>
              <td className="text-muted">{s.user?.email}</td>
              <td>{s.plan?.name}</td>
              <td>
                <Badge bg={statusVariant(s.status)} pill>
                  {s.status}
                </Badge>
              </td>
            </tr>
          ))
        )}
      </tbody>
    </Table>
  );
}


