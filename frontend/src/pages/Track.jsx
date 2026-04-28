// import { useState } from "react";

// export default function Track() {
//   const [id, setId] = useState("");

//   return (
//     <div className="app-container">
//       <div className="glass p-6">
//         <h2>Track Complaint</h2>

//         <input
//           className="input-box"
//           placeholder="Enter ID"
//           value={id}
//           onChange={(e) => setId(e.target.value)}
//         />

//         <button className="btn-secondary mt-3">Check</button>
//       </div>
//     </div>
//   );
// }
// import React, { useState } from "react";

// const Track = () => {
//   const [id, setId] = useState("");
//   const [status, setStatus] = useState("");

//   const checkStatus = () => {
//     // Dummy logic
//     if (id === "123") setStatus("✅ Resolved");
//     else setStatus("⏳ Pending");
//   };

//   return (
//     <div className="report-page">
//       <div className="report-box">
//         <h2>📍 Track Complaint</h2>

//         <input
//           placeholder="Enter Complaint ID"
//           onChange={(e) => setId(e.target.value)}
//         />

//         <button onClick={checkStatus}>Check Status</button>

//         {status && <p style={{ marginTop: "20px" }}>{status}</p>}
//       </div>
//     </div>
//   );
// };

// export default Track;
import { useState } from "react";
import "./Track.css";

export default function Track() {
  const [complaintId, setComplaintId] = useState("");
  const [data, setData] = useState(null);

  // const handleTrack = () => {
  //   // 🔥 Dummy data (later connect backend)
  //   const dummy = {
  //     id: complaintId,
  //     status: "In Progress",
  //     title: "Road Damage",
  //     description: "Large pothole near main road",
  //     location: "City Center",
  //   };

  //   setData(dummy);
  // };
  const handleTrack = () => {
  const storedData = localStorage.getItem(complaintId); // ✅ MUST ADD

  if (storedData) {
    setData(JSON.parse(storedData));
  } else {
    setData(null);
    alert("Invalid Complaint ID");
  }
};
// const handleTrack = () => {
//   const storedData = localStorage.getItem(complaintId);

//   if (storedData) {
//     setData(JSON.parse(storedData));
//   } else {
//     setData(null);
//     alert("Invalid Complaint ID");
//   }
// };
// const handleTrack = () => {
//   const storedData = localStorage.getItem(complaintId); // ✅ ADD THIS LINE

//   if (storedData) {
//     setData(JSON.parse(storedData));
//   } else {
//     setData(null);
//     alert("Invalid Complaint ID");
//   }
// };
  return (
    <div className="track-container">
      <div className="track-card">
        <h2 className="track-title">Track Complaint</h2>

        {/* Input */}
        <div className="track-input-group">
          <input
            type="text"
            placeholder="Enter Complaint ID"
            value={complaintId}
            onChange={(e) => setComplaintId(e.target.value)}
          />
          <button onClick={handleTrack}>Track</button>
        </div>

        {/* Result */}
        {data && (
          <div className="result-box">
            <p><strong>ID:</strong> {data.id}</p>
            {/* <p>
              <strong>Status:</strong>
              <span className={`status ${data.status.replace(" ", "").toLowerCase()}`}>
                {data.status}
              </span>
            </p> */}
            <p>
  <strong>Status:</strong>
  <span className={`status ${data.status.toLowerCase()}`}>
    {data.status}
  </span>
</p>
            <p><strong>Title:</strong> {data.title}</p>
            <p><strong>Description:</strong> {data.description}</p>
            <p><strong>Location:</strong> {data.location}</p>
          </div>
        )}
      </div>
    </div>
  );
}