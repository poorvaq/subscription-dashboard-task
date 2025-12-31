// pages/auth/Register.jsx
import { useState } from "react";
import { Container, Card, Form, Button } from "react-bootstrap";
import api from "../../api/axios";
import "./Register.css";
import { useNavigate } from "react-router-dom";

export default function Register() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  const submit = async (e) => {
    e.preventDefault();
    try {
      await api.post("/auth/register", form);
      alert("Registered successfully");
      navigate('/home')
    } catch (err) {
      alert(err.response?.data?.message || "Registration failed");
    }
  };

  return (
    <Container fluid className="register-wrapper">
      <Card className="register-card">
        <Card.Body>
          <div className="logo-box mx-auto"></div>

          <h4 className="text-center mt-3 fw-semibold">
            Create an account
          </h4>
          <p className="text-center text-muted small mb-4">
            Enter your details to get started
          </p>

          <Form onSubmit={submit}>
            <Form.Group className="mb-3">
              <Form.Label>Name</Form.Label>
              <Form.Control
                type="text"
                placeholder="Jane Doe"
                value={form.name}
                onChange={(e) =>
                  setForm({ ...form, name: e.target.value })
                }
                required
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Email</Form.Label>
              <Form.Control
                type="email"
                placeholder="jane@example.com"
                value={form.email}
                onChange={(e) =>
                  setForm({ ...form, email: e.target.value })
                }
                required
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Password</Form.Label>
              <Form.Control
                type="password"
                placeholder="••••••••"
                value={form.password}
                onChange={(e) =>
                  setForm({ ...form, password: e.target.value })
                }
                required
              />
            </Form.Group>

            <Button type="submit" className="w-100 primary-btn">
              Sign Up
            </Button>
          </Form>

          <p className="text-center small mt-3 text-muted">
            Already have an account?{" "}
            <a href="/"><span className="signin-link">Sign in</span></a>
          
          </p>
        </Card.Body>
      </Card>
    </Container>
  );
}
