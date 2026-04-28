// import { Link } from "react-router-dom";

// export default function Navbar() {
//   return (
//     <div className="glass p-4 flex justify-between items-center">
//       <h1 className="gradient-text text-xl">CivicShield</h1>

//       <div className="flex gap-4">
//         <Link to="/">Home</Link>
//         <Link to="/report">Report</Link>
//         <Link to="/track">Track</Link>
//         <Link to="/admin">Admin</Link>
//       </div>
//     </div>
//   );
// }
// import logo from "../assets/logo.png";
// import React from "react";
// import "../App.css";

// const Navbar = () => {
//   return (
//     <nav className="navbar">

//        <div className="logo">
//         Civic<span>Shield</span>
//         // </div> 
//       {/* <div className="logo-container">
//   <img src={logo} alt="CivicShield Logo" className="logo-img" />
//   <span>CivicShield</span>
// </div> */}

//       <ul className="nav-links">
//         <li>Home</li>
//         <li>Report</li>
//         <li>Track</li>
//         <li>About</li>
//       </ul>

//       <button className="nav-btn">Login</button>

//     </nav>
//   );
// };

// export default Navbar;

import { useNavigate } from "react-router-dom";

const Navbar = () => {
  const navigate = useNavigate();

  return (
    <nav className="navbar">

      <div className="logo">CivicShield</div>

      <ul className="nav-links">
        <li onClick={() => navigate("/")}>Home</li>
        <li onClick={() => navigate("/report")}>Report</li>
        <li onClick={() => navigate("/track")}>Track</li>
      </ul>
      <button
  className="admin-btn"
  onClick={() => navigate("/admin")}
>
  Admin Login
</button>

     </nav>
   );
 };

 export default Navbar;
// import { NavLink } from "react-router-dom";
// import "./Navbar.css";

// export default function Navbar() {
//   return (
//     <nav className="navbar">
//       <h2 className="logo">CivicShield</h2>

//       <div className="nav-links">
//         <NavLink to="/" end className="nav-link">
//           Home
//         </NavLink>

//         <NavLink to="/report" className="nav-link">
//           Report
//         </NavLink>

//         <NavLink to="/track" className="nav-link">
//           Track
//         </NavLink>
//       </div>
//     </nav>
//   );
// }