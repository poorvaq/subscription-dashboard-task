import { Container, Card } from "react-bootstrap";
import "./Home.css";
import Navbar from '../../components/Navbar'

export default function Home() {
  return (
    <>
    <Navbar />
     <Container className="home-wrapper text-center">
      <h1 className="home-title">Welcome to Star</h1>
      <p className="home-subtitle">
        Choose the perfect plan for your needs
      </p>

      <Card className="home-card mx-auto">
        <Card.Body>
          <h3 className="fw-bold mb-3">Get Started</h3>
          <p className="text-muted">
            Explore our plans, manage your subscription, and update your
            profile all in one place.
          </p>
        </Card.Body>
      </Card>
    </Container>
    </>
   
  );
}
