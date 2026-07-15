import {
  useEffect,
  useState,
} from "react";

import api from "../services/api";
import { toast } from "react-toastify";

const LeaveList = () => {
  const [leaves, setLeaves] =
    useState([]);

  const getLeaves =
    async () => {
      try {
        const res =
          await api.get(
            "/leaves"
          );

        setLeaves(
          res.data || []
        );
      } catch (error) {
        toast.error(
  "Something Went Wrong"
);
      }
    };

  const approveLeave =
    async (id) => {
      await api.put(
        `/leave/approve/${id}`
      );

      getLeaves();
    };

  const rejectLeave =
    async (id) => {
      await api.put(
        `/leave/reject/${id}`
      );

      getLeaves();
    };

  useEffect(() => {
    getLeaves();
  }, []);

  return (
    <div className="leave-container">
      <h2>
        Leave Requests
      </h2>

      {leaves.map(
        (leave) => (
          <div
            className="leave-card"
            key={leave._id}
          >
            <h3>
              {
                leave
                  .employeeId
                  ?.empName
              }
            </h3>

            <p>
              <strong>
                Reason:
              </strong>{" "}
              {
                leave.reason
              }
            </p>

            <p>
              <strong>
                Status:
              </strong>{" "}
              <span
                className={`status ${leave.status?.toLowerCase()}`}
              >
                {
                  leave.status
                }
              </span>
            </p>

            <div className="btn-group">
              <button
                className="approve-btn"
                onClick={() =>
                  approveLeave(
                    leave._id
                  )
                }
              >
                Approve
              </button>

              <button
                className="reject-btn"
                onClick={() =>
                  rejectLeave(
                    leave._id
                  )
                }
              >
                Reject
              </button>
            </div>
          </div>
        )
      )}
    </div>
  );
};

export default LeaveList;