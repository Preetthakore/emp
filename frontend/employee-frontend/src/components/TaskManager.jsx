import { useEffect, useState } from "react";
import api from "../services/api";
import { toast } from "react-toastify";

const TaskManager = () => {
  const [employees, setEmployees] =
    useState([]);

  const [tasks, setTasks] =
    useState([]);

  const [form, setForm] =
    useState({
      employeeId: "",
      title: "",
      description: "",
    });

  const getEmployees =
    async () => {
      try {
        const res =
          await api.get(
            "/employees"
          );

        setEmployees(
          res.data
        );
      } catch (error) {
        toast.error(
          "Failed To Load Employees"
        );
      }
    };

  const getTasks =
    async () => {
      try {
        const res =
          await api.get(
            "/tasks"
          );

        setTasks(res.data);
      } catch (error) {
        toast.error(
          "Failed To Load Tasks"
        );
      }
    };

  useEffect(() => {
    getEmployees();
    getTasks();
  }, []);

  const handleChange = (
    e
  ) => {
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
          "/task",
          form
        );

        toast.success(
          "Task Assigned"
        );

        setForm({
          employeeId: "",
          title: "",
          description: "",
        });

        getTasks();
      } catch (error) {
        toast.error(
          "Failed To Assign Task"
        );
      }
    };

  const deleteTask =
    async (id) => {
      try {
        await api.delete(
          `/task/${id}`
        );

        toast.success(
          "Task Deleted"
        );

        getTasks();
      } catch (error) {
        toast.error(
          "Delete Failed"
        );
      }
    };

  return (
    <div>
      <div className="employee-form">
        <h2>
          Assign Task
        </h2>

        <form
          onSubmit={
            handleSubmit
          }
        >
          <label>
            Employee
          </label>

          <select
            name="employeeId"
            value={
              form.employeeId
            }
            onChange={
              handleChange
            }
            required
          >
            <option value="">
              Select Employee
            </option>

            {employees.map(
              (emp) => (
                <option
                  key={emp._id}
                  value={
                    emp._id
                  }
                >
                  {
                    emp.empName
                  }
                </option>
              )
            )}
          </select>

          <label>
            Task Title
          </label>

          <input
            type="text"
            name="title"
            value={
              form.title
            }
            onChange={
              handleChange
            }
            required
          />

          <label>
            Description
          </label>

          <input
            type="text"
            name="description"
            value={
              form.description
            }
            onChange={
              handleChange
            }
            required
          />

          <button
            type="submit"
          >
            Assign Task
          </button>
        </form>
      </div>

      <div
        className="table-container"
        style={{
          marginTop:
            "20px",
        }}
      >
        <h2>
          All Tasks
        </h2>

        <table className="employee-table">
          <thead>
            <tr>
              <th>
                Employee
              </th>
              <th>
                Task
              </th>
              <th>
                Description
              </th>
              <th>
                Status
              </th>
              <th>
                Action
              </th>
            </tr>
          </thead>

          <tbody>
            {tasks.map(
              (task) => (
                <tr
                  key={
                    task._id
                  }
                >
                  <td>
                    {
                      task
                        .employeeId
                        ?.empName
                    }
                  </td>

                  <td>
                    {
                      task.title
                    }
                  </td>

                  <td>
                    {
                      task.description
                    }
                  </td>

                  <td>
                    {
                      task.status
                    }
                  </td>

                  <td>
                    <button
                      className="delete-btn"
                      onClick={() =>
                        deleteTask(
                          task._id
                        )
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
    </div>
  );
};

export default TaskManager;