import { useEffect, useState } from "react";
import api from "../services/api";
import { toast } from "react-toastify";

const MyLeaves = () => {
  const [leaves, setLeaves] =
    useState([]);

  const getLeaves = async () => {
    try {
      const res =
        await api.get(
          "/my-leaves"
        );

      setLeaves(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getLeaves();
  }, []);

 return (
  <div className="my-leaves-container">
    <h2>My Leaves</h2>

    {leaves.length === 0 ? (
      <p className="no-leaves">
        No Leave Requests Found
      </p>
    ) : (
      leaves.map((leave) => (
        <div
          className="leave-card"
          key={leave._id}
        >
          <p>
            <strong>
              Reason:
            </strong>{" "}
            {leave.reason}
          </p>

          <p>
            <strong>
              Start:
            </strong>{" "}
            {new Date(
              leave.startDate
            ).toLocaleDateString()}
          </p>

          <p>
            <strong>
              End:
            </strong>{" "}
            {new Date(
              leave.endDate
            ).toLocaleDateString()}
          </p>

          <p>
            <strong>
              Status:
            </strong>{" "}
            <span
              className={`status ${leave.status?.toLowerCase()}`}
            >
              {leave.status}
            </span>
          </p>
        </div>
      ))
    )}
  </div>
);
};

export default MyLeaves;