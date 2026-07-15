import { useEffect, useState } from "react";
import api from "../services/api";
import { toast } from "react-toastify";

const EmployeeTasks = () => {
  const [tasks, setTasks] =
    useState([]);

  const getTasks = async () => {
    try {
      const res =
        await api.get(
          "/my-tasks"
        );

      setTasks(res.data);
    } catch (error) {
      toast.error(
        "Failed To Load Tasks"
      );
    }
  };

  useEffect(() => {
    getTasks();
  }, []);

  const updateStatus =
    async (id, status) => {
      try {
        await api.put(
          `/task/${id}`,
          { status }
        );

        toast.success(
          "Status Updated"
        );

        getTasks();
      } catch (error) {
        toast.error(
          "Update Failed"
        );
      }
    };

  return (
    <div className="my-tasks">
      <h2>My Tasks</h2>

      {tasks.length === 0 ? (
        <p>No Tasks Assigned</p>
      ) : (
        tasks.map((task) => (
          <div
            key={task._id}
            className="task-card"
          >
            <h3>
              {task.title}
            </h3>

            <p>
              <strong>
                Description:
              </strong>{" "}
              {task.description}
            </p>

            <p>
              <strong>
                Status:
              </strong>
            </p>

            <select
              value={
                task.status
              }
              onChange={(e) =>
                updateStatus(
                  task._id,
                  e.target.value
                )
              }
            >
              <option>
                Pending
              </option>

              <option>
                In Progress
              </option>

              <option>
                Completed
              </option>
            </select>
          </div>
        ))
      )}
    </div>
  );
};

export default EmployeeTasks;