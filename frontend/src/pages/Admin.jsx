// import { useEffect, useState } from "react";
// import axios from "axios";

// export default function Admin() {
//   const [reports, setReports] = useState([]);

//   useEffect(() => {
//     axios.get("http://localhost:5000/api/reports")
//       .then(res => setReports(res.data));
//   }, []);

//   return (
//     <div className="app-container">
//       <div className="glass p-6 w-[600px]">
//         <h2>Admin Dashboard</h2>

//         {reports.map(r => (
//           <div key={r._id} className="card mt-3">
//             <p>{r.content}</p>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }
import React, { useState } from "react";
import "../App.css";

const Admin = () => {
  const [user, setUser] = useState("");
  const [pass, setPass] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();

    if (user === "admin" && pass === "1234") {
      alert("✅ Login Successful");
    } else {
      alert("❌ Invalid Credentials");
    }
  };

  return (
    <div className="report-page">
      <div className="report-box">

        <h2>🔐 Admin Login</h2>

        <form onSubmit={handleLogin}>
          <input
            type="text"
            placeholder="Username"
            onChange={(e) => setUser(e.target.value)}
          />

          <input
            type="password"
            placeholder="Password"
            onChange={(e) => setPass(e.target.value)}
          />

          <button type="submit">Login</button>
        </form>

      </div>
    </div>
  );
};

export default Admin;