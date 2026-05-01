import React from "react";
import "./Login.css";
import {useNavigate, Link } from "react-router-dom";

const Login = () => {
    const navigate = useNavigate();
  return (
    <div className="overlay">
      <div className="modal">

        <button className="close-btn">×</button>

        <div className="logo">
          <h2>⬢ AI CHATAPP</h2>
        </div>

        <h2 className="title">Log into your account</h2>

        <button className="google-btn">
          <img
            src="https://cdn-icons-png.flaticon.com/512/281/281764.png"
            alt="google"
          />
          Continue with Google
        </button>

        <div className="divider">
          <span>OR</span>
        </div>

        <input
          type="email"
          placeholder="Enter your email address"
          className="input"
        />

        <input
          type="password"
          placeholder="Enter password"
          className="input"
        />

        <div className="forgot">Forgot Password?</div>

        <button
          className="login-btn"
          onClick={() => navigate("/Home")}
        >
          Sign In
        </button>
        <p className="signup-text">
          No account yet? <Link to="/">Sign up</Link>
        </p>

      </div>
    </div>
  );
};

export default Login;