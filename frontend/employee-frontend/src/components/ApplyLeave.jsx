import { useState } from "react";
import api from "../services/api";
import { toast } from "react-toastify";

const ApplyLeave = () => {
  const [form, setForm] =
    useState({
      reason: "",
      startDate: "",
      endDate: "",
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
          "/leave/apply",
          form
        );

       toast.success(
  "Leave Applied Successfully"
);

        setForm({
          reason: "",
          startDate: "",
          endDate: "",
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
        className="leave-form"
        onSubmit={handleSubmit}
      >
        <h2>Apply Leave</h2>

        <label>Reason</label>

        <input
          type="text"
          name="reason"
          placeholder="Enter Leave Reason"
          value={form.reason}
          onChange={handleChange}
        />

        <label>Start Date</label>

        <input
          type="date"
          name="startDate"
          value={form.startDate}
          onChange={handleChange}
        />

        <label>End Date</label>

        <input
          type="date"
          name="endDate"
          value={form.endDate}
          onChange={handleChange}
        />

        <button type="submit">
          Apply Leave
        </button>
      </form>
    </div>
  );
};

export default ApplyLeave;