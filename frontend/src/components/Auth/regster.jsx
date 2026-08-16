
import { useState } from "react";
import "./auth.css";
import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";

export default function Register() {
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);
  const [serverError, setServerError] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm();

  const onSubmit = async (data) => {
    setLoading(true);
    setServerError("");

    try {
      const response = await fetch("http://localhost:3000/api/users/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (!response.ok) {
        setServerError(result.message);
        return;
      }

      alert("Account created successfully!");

      reset();

      navigate("/");
    } catch (error) {
      setServerError("Unable to connect to the server.");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">
      <form className="all" onSubmit={handleSubmit(onSubmit)}>
        <div className="intro">
            <div className="greet">
                <h1>Create Account</h1>
                <p>Please enter your details to sign up</p>
            </div>
        </div>

        {serverError && (
          <p className="error" style={{ marginBottom: "15px" }}>
            {serverError}
          </p>
        )}

        <div className="input">
          <div className="username">
            <label htmlFor="username">Username</label>

            <input
              type="text"
              id="username"
              placeholder="Enter your username..."
              {...register("username", {
                required: "Username is required",
                minLength: {
                  value: 4,
                  message: "Username must be at least 4 characters",
                },
              })}
            />

            {errors.username && (
              <span className="error">{errors.username.message}</span>
            )}
          </div>

          <div className="email">
            <label htmlFor="email">E-Mail Address</label>

            <input
              type="email"
              id="email"
              placeholder="Enter your email..."
              {...register("email", {
                required: "Email is required",
                pattern: {
                  value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                  message: "Please enter a valid email address",
                },
              })}
            />

            {errors.email && (
              <span className="error">{errors.email.message}</span>
            )}
          </div>

          <div className="password">
            <label htmlFor="password">Password</label>

            <input
              type="password"
              id="password"
              placeholder="************"
              {...register("password", {
                required: "Password is required"
              })}
            />

            {errors.password && (
              <span className="error">{errors.password.message}</span>
            )}
          </div>
        </div>

        <button
          className="login-btn"
          type="submit"
          disabled={loading}
        >
          {loading ? "Creating Account..." : "Sign Up"}
        </button>

        <div className="sign-up">
          <p>
            Already have an account? <Link to="/">Sign In</Link>
          </p>
        </div>
      </form>
    </div>
  );
}