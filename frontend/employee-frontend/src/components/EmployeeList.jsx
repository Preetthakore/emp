import { useEffect, useState } from "react";
import api from "../services/api";
import Swal from "sweetalert2";
import { toast } from "react-toastify";


const EmployeeList = () => {
  const [employees, setEmployees] =
    useState([]);

const [search, setSearch] =
  useState("");

  const getEmployees = async () => {
    try {
      const res = await api.get(
        "/employees"
      );

      setEmployees(
        res.data || []
      );
    } catch (error) {
      toast.error(
        "Something Went Wrong"
      );
    }
  };

  const deleteEmployee = async (id) => {
  const result = await Swal.fire({
    title: "Delete Employee?",
    text: "This employee will be removed permanently.",
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#ef4444",
    cancelButtonColor: "#6b7280",
    confirmButtonText: "Yes, Delete",
    cancelButtonText: "Cancel",
  });

  if (!result.isConfirmed) return;

  try {
    await api.delete(`/delete/${id}`);

    toast.success("Employee Deleted Successfully");
    getEmployees();
  } catch (error) {
    toast.error("Delete Failed");
  }
};

  const updateEmployee = async (emp) => {
  const { value: formValues } = await Swal.fire({
    title: "Update Employee",
    html: `
      <input id="empName" class="swal2-input" placeholder="Name" value="${emp.empName}">
      <input id="empEmail" class="swal2-input" placeholder="Email" value="${emp.empEmail}">
      <input id="role" class="swal2-input" placeholder="Role" value="${emp.role}">
      <input id="password" class="swal2-input" placeholder="New Password (optional)">
    `,
    focusConfirm: false,
    showCancelButton: true,
    confirmButtonText: "Update",
    preConfirm: () => {
      return {
        empName: document.getElementById("empName").value,
        empEmail: document.getElementById("empEmail").value,
        role: document.getElementById("role").value,
        password: document.getElementById("password").value,
      };
    },
  });

  if (!formValues) return;

  const { empName, empEmail, role, password } = formValues;

  if (!empName || !empEmail || !role) {
    toast.error("Name, Email and Role are required");
    return;
  }

  const updateData = {
    empName,
    empEmail,
    role,
  };

  // only send password if entered
  if (password && password.trim() !== "") {
    updateData.password = password;
  }

  try {
    await api.put(`/update/${emp._id}`, updateData);

    toast.success("Employee Updated");
    getEmployees();
  } catch (error) {
    toast.error("Update Failed");
  }
};

const filteredEmployees =
  employees.filter(
    (emp) =>
      emp.empName
        .toLowerCase()
        .includes(
          search.toLowerCase()
        ) ||
      emp.empEmail
        .toLowerCase()
        .includes(
          search.toLowerCase()
        )
  );

  useEffect(() => {
    getEmployees();
  }, []);

  return (
    <div className="table-container">
      <h2>All Employees</h2>

<input
  type="text"
  placeholder="Search by name or email..."
  value={search}
  onChange={(e) =>
    setSearch(e.target.value)
  }
  className="search-input"
/>

      <table className="employee-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Role</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {filteredEmployees.map(
            (emp) => (
              <tr key={emp._id}>
                <td>
                  {emp.empName}
                </td>

                <td>
                  {emp.empEmail}
                </td>

                <td>
                  {emp.role}
                </td>

                <td>
                  <button
                    className="update-btn"
                    onClick={() =>
                      updateEmployee(
                        emp
                      )
                    }
                  >
                    Update
                  </button>

                  <button
  className="delete-btn"
  onClick={() =>
    deleteEmployee(emp._id)
  }
>
  Delete
</button>
                </td>
              </tr>
            )
          )}
        </tbody>
      </table>
    </div>
  );
};

export default EmployeeList;