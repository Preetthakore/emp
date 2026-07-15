import {
  useState,
  useEffect,
} from "react";

import {
  useNavigate,
} from "react-router-dom";

import EmployeeProfile from "../components/EmployeeProfile";
import ApplyLeave from "../components/ApplyLeave";
import MyLeaves from "../components/MyLeave";
import EmployeeAnnouncements from "../components/EmployeeAnnouncements";
import EmployeeTask from "../components/EmployeeTask";
import EmployeeIDCard from "../components/EmployeeIDCard";
import "../css/dashboard.css";

const EmployeeDashboard = () => {
  const [active, setActive] =
    useState("profile");

  const navigate =
    useNavigate();

  const handleLogout = () => {
    localStorage.removeItem(
      "token"
    );

    localStorage.removeItem(
      "role"
    );

    navigate("/");
  };

  useEffect(() => {
    const token =
      localStorage.getItem(
        "token"
      );

    if (!token) {
      navigate("/");
    }

    const handleStorage = () => {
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

  return (
    <div className="dashboard">
      <div className="sidebar">
        <h2>Employee</h2>

        <button
          onClick={() =>
            setActive("profile")
          }
        >
          My Profile
        </button>

        <button
  onClick={() =>
    setActive("idcard")
  }
>
  ID Card
</button>


        <button
          onClick={() =>
            setActive("apply")
          }
        >
          Apply Leave
        </button>

        <button
          onClick={() =>
            setActive("leaves")
          }
        >
          My Leaves
        </button>

        <button
  onClick={() =>
    setActive("tasks")
  }
>
  My Tasks
</button>

        <button
          onClick={() =>
            setActive("announcements")
          }
        >
          Announcements
        </button>



        <button
          onClick={handleLogout}
        >
          Logout
        </button>
      </div>

      <div className="content">
        {active === "profile" && (
          <EmployeeProfile />
        )}

        {active === "apply" && (
          <ApplyLeave />
        )}

        {active === "leaves" && (
          <MyLeaves />
        )}

        {active ===
          "announcements" && (
          <EmployeeAnnouncements />
        )}

        {active === "tasks" && (
          <EmployeeTask />
        )}

       {active === "idcard" && (
  <EmployeeIDCard />
)}
      </div>
    </div>
  );
};

export default EmployeeDashboard;