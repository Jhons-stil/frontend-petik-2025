import { GoogleLogin } from "@react-oauth/google";

import axios from "axios";
import { jwtDecode } from "jwt-decode";
import React, { useEffect, useState } from "react";
import { NavLink, replace, useNavigate } from "react-router-dom";

const Login = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post(
        `${import.meta.env.VITE_API_URL}/login`,
        {
          username,
          password,
        },
      );
      const token = response.data.token;
      localStorage.setItem("token", token);
      const decode = jwtDecode(token);

      if (decode.role === "pelanggan") {
        navigate("/");
      } else {
        navigate("/dashboard");
      }
    } catch (error) {
      console.log(error.response);
    }
  };

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      const decoded = jwtDecode(token);
      if (decoded.role === "pelanggan") {
        navigate("/", { replace: true });
      } else {
        navigate("/dashboard", { replace: true });
      }
      navigate("/dashboard", { replace: true });
    }
  }, []);

  const handleGoogleSuccess = async (credentialResponse) => {
    try {
      const decode = jwtDecode(credentialResponse.credential);
      console.log(decode);

      const response = await axios.post(
        `${import.meta.env.VITE_API_URL}/login/google`,
        {
          token: credentialResponse.credential,
        },
      );

      const token = response.data.token;
      const decoded = jwtDecode(token);

      localStorage.setItem("token", token);
      localStorage.setItem("loginType", "google");
      if (decoded.role === "pelanggan") {
        navigate("/");
      } else {
        navigate("/dashboard");
      }
    } catch (error) {
      console.log(error?.response);
    }
  };
  const handleGoogleError = async () => {
    console.log("Login gloglo gagal");
  };

  return (
    <div className="login-page">
      <div className="login-card">
        <div className="login-logo">
          <NavLink>
            <div className="login-logo-icon"></div>
          </NavLink>
          <h2>PeTIK Niaga</h2>
          <p>Login</p>
        </div>

        <form onSubmit={handleSubmit} className="login-form">
          <div className="login-filed">
            <label htmlFor="username">Username</label>
            <input
              type="text"
              placeholder="Masukkan username"
              required
              value={username}
              autoFocus
              onChange={(e) => setUsername(e.target.value)}
            />
          </div>

          <div className="login-filed">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              placeholder="Masukkan password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <button type="submit" className="btn-login">
            Masuk
          </button>
          <div className="">
            <span>Atau masuk dengan google</span>
          </div>
          <GoogleLogin
            onSuccess={handleGoogleSuccess}
            onError={handleGoogleError}
          />
        </form>
      </div>
    </div>
  );
};

export default Login;
