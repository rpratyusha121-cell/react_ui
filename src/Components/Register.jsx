
import React, { useState } from "react";
import "./Register.css";
import { useNavigate } from "react-router-dom"
;import { Link } from "react-router-dom";


function Register() {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("User Data:", formData);

    // later you will connect backend API here
  };

  return (
    <div className="container">
  <div className="register-box">
  
 
    {/* <div className="modal">
      <div className="modal-content"> */}
          <div className="logo">
          <h2>⬢ AI ChATAPP</h2>
        </div>
        <h2>Create a free account</h2>

        <button className="google-btn">
          Continue with Google
        </button>

        <p className="or">OR</p>

        <form onSubmit={handleSubmit}>
          <input
            type="email"
            name="email"
            placeholder="Enter your email address"
            onChange={handleChange}
            required
          />

          <input
            type="password"
            name="password"
            placeholder="Enter password"
            onChange={handleChange}
            required
          />

          <button type="submit" className="submit-btn">
            Create account
          </button>
        </form>

        <p className="login-text">
          Already have an account?  <Link to="/login">Log in</Link>
         
        </p>
     
      </div>
    </div>
    // </div>
    // </div>
  );
}

export default Register;
  


