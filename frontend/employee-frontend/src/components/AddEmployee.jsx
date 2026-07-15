import { useState } from "react";
import api from "../services/api";
import { toast } from "react-toastify";

const AddEmployee = () => {
  const [form, setForm] =
    useState({
      empName: "",
      empEmail: "",
      password: "",
      role: "employee",
    });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]:
        e.target.value,
    });
  };

  const handleSubmit =
    async (e) => {
      e.preventDefault();

      try {
        await api.post(
          "/employee/add",
          form
        );

       toast.success(
  "Employee Added Successfully"
);

        setForm({
          empName: "",
          empEmail: "",
          password: "",
          role: "employee",
        });
      } catch (error) {
       toast.error(
  "Something Went Wrong"
);
      }
    };

  return (
    <div className="form-container">
      <form
        className="employee-form"
        onSubmit={handleSubmit}
      >
        <h2>Add Employee</h2>

        <label>
          Employee Name
        </label>

        

        <input
          type="text"
          name="empName"
          value={form.empName}
          onChange={handleChange}
          placeholder="Enter Name"
        />

        <label>
          Email
        </label>

        <input
          type="email"
          name="empEmail"
          value={form.empEmail}
          onChange={handleChange}
          placeholder="Enter Email"
        />

        <label>
          Password
        </label>

        <input
          type="password"
          name="password"
          value={form.password}
          onChange={handleChange}
          placeholder="Enter Password"
        />

        <button type="submit">
          Add Employee
        </button>
      </form>
    </div>
  );
};

export default AddEmployee;