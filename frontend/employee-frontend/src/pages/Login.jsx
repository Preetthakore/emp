import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import "../css/login.css";

const Login = () => {
  const [empEmail, setEmpEmail] =
    useState("");

  const [password, setPassword] =
    useState("");

  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const res = await api.post(
        "/login",
        {
          empEmail,
          password,
        }
      );

      localStorage.setItem(
        "token",
        res.data.token
      );

      localStorage.setItem(
        "role",
        res.data.emp.role
      );

      if (
        res.data.emp.role === "admin"
      ) {
        navigate("/admin");
      } else {
        navigate("/employee");
      }
    } catch (error) {
      alert(
        error.response?.data?.message
      );
    }
  };

  return (
    <div className="login-container">
      <form
        onSubmit={handleLogin}
        className="login-card"
      >
        <h1>
          Employee Management
        </h1>

        <input
          type="email"
          placeholder="Email"
          value={empEmail}
          onChange={(e) =>
            setEmpEmail(
              e.target.value
            )
          }
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) =>
            setPassword(
              e.target.value
            )
          }
        />

        <button type="submit">
          Login
        </button>
      </form>
    </div>
  );
};

export default Login;