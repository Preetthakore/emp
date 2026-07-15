import { useRef, useEffect, useState } from "react";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";
import api from "../services/api";


const EmployeeIDCard = () => {
  const cardRef = useRef();

  const [employee, setEmployee] =
    useState(null);

  useEffect(() => {
    getProfile();
  }, []);

  const getProfile =
    async () => {
      try {
        const res =
          await api.get(
            "/profile"
          );

        setEmployee(
          res.data
        );
      } catch (error) {
        console.log(error);
      }
    };

  if (!employee) {
    return (
      <h2>Loading...</h2>
    );
  }

  const downloadPDF =
    async () => {
      const canvas =
        await html2canvas(
          cardRef.current
        );

      const imgData =
        canvas.toDataURL(
          "image/png"
        );

      const pdf =
        new jsPDF();

      pdf.addImage(
        imgData,
        "PNG",
        10,
        10,
        90,
        60
      );

      pdf.save(
        `${employee.empName}-ID.pdf`
      );
    };

  return (
    <>
      <div
        className="id-card"
        ref={cardRef}
      >
        <h3>
          Employee ID Card
        </h3>

       <img
  src={
    employee.photo ||
    "https://via.placeholder.com/120"
  }
  alt="Profile"
/>

        <p>
          <b>Name:</b>{" "}
          {employee.empName}
        </p>

        <p>
          <b>Email:</b>{" "}
          {employee.empEmail}
        </p>

        <p>
          <b>ID:</b>{" "}
          {employee.employeeCode ||
            "Not Assigned"}
        </p>

        <p>
          <b>Role:</b>{" "}
          {employee.role}
        </p>
      </div>

      <button
        onClick={
          downloadPDF
        }
      >
        Download PDF
      </button>
    </>
  );
};

export default EmployeeIDCard;