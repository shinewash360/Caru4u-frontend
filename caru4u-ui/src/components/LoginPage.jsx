import React, { useState } from "react";
import axios from "axios";
import "../styles/login.css";
import carwash from "../assets/carwash.png";

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [emailOrPhone, setEmailOrPhone] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const handleLogin = async () => {
    try {
      const response = await axios.post("http://localhost:8080/Customer/login", {
        emailOrPhone: emailOrPhone,
        password: password
      });

      setMessage(response.data);
    } catch (error) {
      setMessage("Backend not responding or CORS blocked");
      console.error(error);
    }
  };

  return (
    <div className="login-container">
      <div className="login-box">

        {/* LEFT IMAGE */}
        <div className="login-image-section">
          <img src={carwash} alt="Car Wash" className="login-image" />
        </div>

        {/* RIGHT FORM */}
        <div className="login-form-section">
          <h2 className="login-title">Login</h2>

          <input
            type="text"
            placeholder="Email or Phone"
            className="login-input"
            value={emailOrPhone}
            onChange={(e) => setEmailOrPhone(e.target.value)}
          />

          <div className="password-wrapper">
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              className="login-input"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />

            <span
              className="eye-icon"
              onClick={() => setShowPassword(!showPassword)}
            >
              👁️
            </span>
          </div>

          <button className="login-button" onClick={handleLogin}>
            Sign In
          </button>

          {/* SHOW BACKEND RESPONSE */}
          {message && <p className="response-message">{message}</p>}

          <p className="forgot-password">Forgot password?</p>

          <p className="signup">
            Don’t have an account?
            <span className="signup-link"> Sign up</span>
          </p>
        </div>
      </div>
    </div>
  );
}
