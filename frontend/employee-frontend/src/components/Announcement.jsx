import { useEffect, useState } from "react";
import api from "../services/api";
import { toast } from "react-toastify";

const Announcement = () => {
  const [title, setTitle] =
    useState("");

  const [message, setMessage] =
    useState("");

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
          "Failed To Load"
        );
      }
    };

  const addAnnouncement =
    async (e) => {
      e.preventDefault();

      try {
        await api.post(
          "/announcement",
          {
            title,
            message,
          }
        );

        toast.success(
          "Announcement Added"
        );

        setTitle("");
        setMessage("");

        getAnnouncements();
      } catch (error) {
        toast.error(
          "Failed To Add"
        );
      }
    };

  const deleteAnnouncement =
    async (id) => {
      try {
        await api.delete(
          `/announcement/${id}`
        );

        toast.success(
          "Announcement Deleted"
        );

        getAnnouncements();
      } catch (error) {
        toast.error(
          "Delete Failed"
        );
      }
    };

  useEffect(() => {
    getAnnouncements();
  }, []);

  return (
    <div>
      <h2>
        Announcements
      </h2>

      <form
        onSubmit={
          addAnnouncement
        }
      >
        <input
          type="text"
          placeholder="Title"
          value={title}
          onChange={(e) =>
            setTitle(
              e.target.value
            )
          }
        />

        <br />
        <br />

        <textarea
          placeholder="Message"
          value={message}
          onChange={(e) =>
            setMessage(
              e.target.value
            )
          }
        />

        <br />
        <br />

        <button
          type="submit"
        >
          Add Announcement
        </button>
      </form>

      <br />

      {announcements.map(
        (item) => (
          <div
            key={item._id}
            className="announcement-card"
          >
            <h3>
              {item.title}
            </h3>

            <p>
              {item.message}
            </p>

            <button
              onClick={() =>
                deleteAnnouncement(
                  item._id
                )
              }
            >
              Delete
            </button>
          </div>
        )
      )}
    </div>
  );
};

export default Announcement;