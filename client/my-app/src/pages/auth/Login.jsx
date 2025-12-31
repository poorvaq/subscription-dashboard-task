// pages/auth/Login.jsx
import { useState, useContext } from "react";
import { Container, Card, Form, Button } from "react-bootstrap";
import api from "../../api/axios";
import { AuthContext } from "../../context/AuthContext";
import "./Login.css";
import { useNavigate } from "react-router-dom";


export default function Login() {
  const { login } = useContext(AuthContext);
  const [form, setForm] = useState({ email: "", password: "" });
   const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post("/auth/login", form);
      login(res.data);
      alert(res.data.message);
      if(res.data.user.role==='user'){
         navigate("/home"); 
      }else if(res.data.user.role==='admin'){
        navigate("/admin")
      }else{
        navigate("/")
      }
    } catch (err) {
      alert(err.response?.data?.message || "Login failed");
    }
  };

  return (
    <Container fluid className="login-wrapper">
      <Card className="login-card">
        <Card.Body>
          <div className="logo-box mx-auto"></div>

          <h4 className="text-center mt-3 fw-semibold">
            Welcome back
          </h4>
          <p className="text-center text-muted small mb-4">
            Enter your credentials to access your account
          </p>

          <Form onSubmit={submit}>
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

            <Form.Group className="mb-2">
              <div className="d-flex justify-content-between">
                <Form.Label>Password</Form.Label>
                <span className="forgot-link">Forgot password?</span>
              </div>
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

            <Button
              type="submit"
              className="w-100 mt-3 primary-btn"
            >
              Sign In
            </Button>
          </Form>
          <p className="text-center small mt-3 text-muted">
            Don’t have an account?{" "}
            <a href='/register'>
               <span className="signup-link">sing up</span>
            </a>
          </p>
        </Card.Body>
      </Card>
    </Container>
  );
}
