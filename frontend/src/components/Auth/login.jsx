
import { useState } from "react";
import "./auth.css";
import { Link, useNavigate } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);
    setError("");

    try {
      const response = await fetch("http://localhost:3000/api/users/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message);
      }

      console.log(data);

      // Save token if your backend returns one
      // localStorage.setItem("token", data.token);

      navigate({ pathname: "/home" });
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">
      <form className="all" onSubmit={handleSubmit}>
        <div className="intro">
          <div className="greet">
            <h1>Welcome Back!</h1>
            <p>Please enter your details to sign in</p>
          </div>
        </div>

        {error && <p className="error">{error}</p>}

        <div className="input">
          <div className="email">
            <label htmlFor="email">E-Mail Address</label>

            <input
              type="email"
              id="email"
              name="email"
              placeholder="Enter your email..."
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="password">
            <label htmlFor="password">Password</label>

            <input
              type="password"
              id="password"
              name="password"
              placeholder="************"
              value={formData.password}
              onChange={handleChange}
              required
            />
          </div>
        </div>

        <div className="rem-for">
          <div className="remember">
            <input type="checkbox" id="remember" />
            <label htmlFor="remember">Remember Me</label>
          </div>

          <div className="forgot">
            <a href="#">Forgot Password?</a>
          </div>
        </div>

        <button className="login-btn" type="submit" disabled={loading}>
          {loading ? "Signing In..." : "Sign In"}
        </button>

        <div className="sign-up">
          <p>
            Don't have an account yet? <Link to="/register">Sign Up</Link>
          </p>
        </div>
      </form>
    </div>
  );
}