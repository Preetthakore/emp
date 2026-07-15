import { useEffect, useState } from "react";
import api from "../services/api";
import { toast } from "react-toastify";

const EmployeeAnnouncements = () => {
  const [announcements,
    setAnnouncements] =
    useState([]);

  const getAnnouncements =
    async () => {
      try {
        const res =
          await api.get(
            "/announcements"
          );

        setAnnouncements(
          res.data
        );
      } catch (error) {
        toast.error(
          "Failed To Load Announcements"
        );
      }
    };

  useEffect(() => {
    getAnnouncements();
  }, []);

  return (
    <div className="announcement-container">
      <h2>
        Announcements
      </h2>

      {announcements.length ===
      0 ? (
        <p>
          No Announcements Found
        </p>
      ) : (
        announcements.map(
          (item) => (
            <div
              key={item._id}
              className="announcement-card"
            >
              <h3>
                📢 {item.title}
              </h3>

              <p>
                {item.message}
              </p>

              <small>
                {new Date(
                  item.createdAt
                ).toLocaleDateString()}
              </small>
            </div>
          )
        )
      )}
    </div>
  );
};

export default EmployeeAnnouncements;