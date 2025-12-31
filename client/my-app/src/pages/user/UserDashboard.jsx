import { useEffect, useState, useContext } from "react";
import api from "../../api/axios";
import Navbar from "../../components/Navbar";
import { Container, Card, Button, Badge } from "react-bootstrap";
import { AuthContext } from "../../context/AuthContext";
import { CheckCircleFill } from "react-bootstrap-icons";

export default function UserDashboard() {
  const [subscription, setSubscription] = useState(null);
  const { user } = useContext(AuthContext);

  useEffect(() => {
    if (user) {
      api.get("subscription/me")
        .then(res => setSubscription(res.data))
        .catch(() => setSubscription(null));
    }
  }, [user]);

  return (
    <>
      <Navbar />
      <Container className="py-5">
        <h1 className="text-center text-primary fw-bold mb-4">
          Current Plan
        </h1>

        {/* NOT LOGGED IN OR NO PLAN */}
        {!user || !subscription ? (
          <Card className="p-5 text-center shadow-sm">
            <h4>No current plan found</h4>
            <p className="text-muted">
              You don’t have an active subscription yet.
            </p>
            <Button href="/plans" variant="primary">
              View Plans
            </Button>
          </Card>
        ) : (
          <Card className="p-4 shadow-sm">
            <div className="d-flex justify-content-between align-items-center">
              <div>
                <h3 className="fw-bold">{subscription.plan.name} Plan</h3>
                <p className="text-muted">
                  ${subscription.plan.price} / Monthly
                </p>
              </div>
              <Badge bg="success">Active</Badge>
            </div>

            <div className="my-4">
              <p><strong>Next Billing:</strong> {new Date(subscription.endDate).toDateString()}</p>
              <p><strong>Billing Cycle:</strong> Monthly</p>
            </div>

            <h5>Plan Features</h5>
            <ul className="list-unstyled">
              {subscription.plan.features.map((f, i) => (
                <li key={i} className="mb-2">
                  <CheckCircleFill className="text-primary me-2" />
                  {f}
                </li>
              ))}
            </ul>

            {/* <div className="d-flex gap-3 mt-4">
              <Button variant="primary">Upgrade Plan</Button>
              <Button variant="outline-secondary">Manage Subscription</Button>
            </div> */}
          </Card>
        )}
      </Container>
    </>
  );
}

