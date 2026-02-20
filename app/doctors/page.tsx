"use client";

import { useState } from "react";

const doctors = [
  { name: "Dr. John Smith", phone: "1234567890", date: "2026-02-25", img:"https://img.freepik.com/free-photo/female-doctor-hospital-with-stethoscope_23-2148827776.jpg" },
  { name: "Dr. swamika", phone: "9876543210", date: "2026-02-26",img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR86zdWO7RBMkvj4VK37fQOXPGREbut0ZErfWG4YQHzFUPVU8dIdbSj7pc&s" },
   { name: "Dr.Arjun", phone: "9876543210", date: "2026-02-26", img:"https://t4.ftcdn.net/jpg/07/07/89/33/360_F_707893394_5DEhlBjWOmse1nyu0rC9T7ZRvsAFDkYC.jpg" },
    { name: "Dr.swapnika", phone: "9876543210", date: "2026-02-26",img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSWR47nD-ONi7H_FGa36DVZTsp7leMwieIvdA&s" },
     { name: "Dr.Anitha", phone: "9876543210", date: "2026-02-26",img:"https://img.freepik.com/free-photo/pleased-young-female-doctor-wearing-medical-robe-stethoscope-around-neck-standing-with-closed-posture_409827-254.jpg" }
];

export default function DoctorsPage() {
  const [message, setMessage] = useState("");

  const bookAppointment = (name: string) => {
    setMessage(`Appointment booked successfully with ${name}`);
  };

  return (
    <div className="min-h-screen p-8 bg-purple-50">
      <h1 className="text-2xl font-bold text-center mb-6">
        Doctor Appointment List
      </h1>

      {doctors.map((doc, index) => (
        <div
          key={index}
          className="bg-white p-4 rounded shadow mb-4 flex justify-between items-center"
        >
          <div>
            <img src={doc.img} alt="" height={100} width={100}  style={{borderRadius:"10px"}}/>
            <h2 className="font-bold">{doc.name}</h2>
            <p>Phone: {doc.phone}</p>
            <p>Date: {doc.date}</p>
          </div>
          <button
            onClick={() => bookAppointment(doc.name)}
            className="bg-purple-600 text-white px-4 py-2 rounded"
          >
            Book
          </button>
        </div>
      ))}

      {message && (
        <p className="text-green-600 font-bold text-center mt-4">
          {message}
        </p>
      )}
    </div>
  );
}