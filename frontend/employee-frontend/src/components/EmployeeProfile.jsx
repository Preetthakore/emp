import { useEffect, useState } from "react";
import api from "../services/api";
import { toast } from "react-toastify";
const EmployeeProfile = () => {
  const [employee, setEmployee] =
    useState(null);

  const getProfile = async () => {
    try {
      const res =
        await api.get("/profile");

      setEmployee(res.data);
    } catch (error) {
      toast.error(
  "Something Went Wrong"
);
    }
  };

  useEffect(() => {
    getProfile();
  }, []);

  if (!employee) {
    return <h3>Loading...</h3>;
  }

  return (
   
  <div className="profile-wrapper">
    <div className="profile-card">
      <h2>My Profile</h2>

      <div className="profile-info">
        <strong>Name:</strong> {employee.empName}
      </div>

      <div className="profile-info">
        <strong>Email:</strong> {employee.empEmail}
      </div>

      <div className="profile-info">
        <strong>Role:</strong> {employee.role}
      </div>
    </div>
  </div>

)
};

export default EmployeeProfile;