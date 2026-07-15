import {
  useEffect,
  useState,
} from "react";

import { useNavigate } from "react-router-dom";

import EmployeeList from "../components/EmployeeList";
import AddEmployee from "../components/AddEmployee";
import LeaveList from "../components/LeaveList";
import Announcement from"../components/Announcement";
import TaskManager from "../components/TaskManager";
import "../css/dashboard.css";

const AdminDashboard = () => {
  const [active, setActive] =
    useState("employees");

  const navigate =
    useNavigate();

  useEffect(() => {
    const token =
      localStorage.getItem(
        "token"
      );

    if (!token) {
      navigate("/");
    }

    const handleStorage =
      () => {
        const token =
          localStorage.getItem(
            "token"
          );

        if (!token) {
          navigate("/");
        }
      };

    window.addEventListener(
      "storage",
      handleStorage
    );

    return () => {
      window.removeEventListener(
        "storage",
        handleStorage
      );
    };
  }, [navigate]);

  const handleLogout =
    () => {
      localStorage.removeItem(
        "token"
      );

      localStorage.removeItem(
        "role"
      );

      navigate("/");
    };

  return (
    <div className="dashboard">
      <div className="sidebar">
        <h2>Admin Panel</h2>

        <button
  onClick={() =>
    setActive(
      "announcement"
    )
  }
>
  Announcements
</button>

<button
  onClick={() =>
    setActive("tasks")
  }
>
  Tasks
</button>

        <button
          onClick={() =>
            setActive(
              "employees"
            )
          }
        >
          Employees
        </button>

        <button
          onClick={() =>
            setActive("add")
          }
        >
          Add Employee
        </button>

        <button
          onClick={() =>
            setActive(
              "leaves"
            )
          }
        >
          Leave Requests
        </button>

        <button
          onClick={
            handleLogout
          }
        >
          Logout
        </button>
      </div>

      <div className="content">
        {active ===
          "employees" && (
          <EmployeeList />
        )}

        {active === "add" && (
          <AddEmployee />
        )}

        {active ===
          "leaves" && (
          <LeaveList />
        )}

        {active ===
          "announcement" && (
          <Announcement />
        )}

        {active === "tasks" && (
          <TaskManager />
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;