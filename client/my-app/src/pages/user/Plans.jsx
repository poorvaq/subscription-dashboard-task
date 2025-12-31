import { useEffect, useState, useContext } from "react";
import api from "../../api/axios";
import { Container, Row, Col, Card, Button, Badge } from "react-bootstrap";
import { CheckCircleFill } from "react-bootstrap-icons";
import Navbar from "../../components/Navbar";
import { AuthContext } from "../../context/AuthContext";

export default function Plans() {
  const [plans, setPlans] = useState([]);
  const [userPlans, setUserPlans] = useState([]);
  const { user } = useContext(AuthContext);

  useEffect(() => {
    api.get("/plans").then(res => setPlans(res.data));
   if (user) {
    api.get("/user/subscription").then(res => setUserPlans(res.data));
  }
}, [user]);

  const subscribe = async (planId) => {
  if (!user) {
    alert("Please login to subscribe");
    return;
  }

  const alreadySubscribed = userPlans.some(plan => plan._id === planId);
  console.log(alreadySubscribed)
  if (alreadySubscribed) {
    alert("You already have the plan");
    return;
  }

  try {
    await api.post("/subscription/subscribe", { planId });
    alert("Plan subscribed successfully");
    window.location.href = "/userplans";
  } catch (err) {
    alert(err.response?.data?.message || "Subscription failed");
  }
};


  return (
    <>
      <Navbar />
      <Container className="py-5">
        <div className="text-center mb-5">
          <h1 className="fw-bold text-primary">Choose Your Plan</h1>
          <p className="text-muted">Select the perfect plan that fits your needs</p>
        </div>

        <Row className="g-4 justify-content-center">
          {plans.map(plan => (
            <Col md={4} key={plan._id}>
              <Card
                className={`h-100 shadow-sm border-2 ${
                  plan.isPopular ? "border-primary" : ""
                }`}
              >
                <Card.Body className="d-flex flex-column">
                  {plan.isPopular && (
                    <Badge bg="primary" className="align-self-center mb-3">
                      Most Popular
                    </Badge>
                  )}

                  <h3 className="fw-bold">{plan.name}</h3>
                  <p className="text-muted">{plan.description}</p>

                  <h2 className="text-primary fw-bold">
                    ${plan.price}
                    <span className="fs-6 text-muted"> / month</span>
                  </h2>

                  <ul className="list-unstyled mt-4 flex-grow-1">
                    {plan.features.map((f, i) => (
                      <li key={i} className="mb-2">
                        <CheckCircleFill className="text-primary me-2" />
                        {f}
                      </li>
                    ))}
                  </ul>

                  <Button
                    variant={plan.isPopular ? "primary" : "outline-primary"}
                    onClick={() => subscribe(plan._id)}
                  >
                    Select {plan.name}
                  </Button>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
    </>
  );
}
