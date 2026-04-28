// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from './assets/vite.svg'
// import heroImg from './assets/hero.png'
// import './App.css'

// function App() {
  

  // return (
    //  <div><h1>Welcome to Vite + React</h1></div>
  //  );
  // }

// export default App
// import { BrowserRouter, Routes, Route } from "react-router-dom";
// import Home from "./pages/Home";
// import Report from "./pages/Report";
// import Track from "./pages/Track";
// import Admin from "./pages/Admin";
// import Navbar from "./components/Navbar";
// import Chatbot from "./components/Chatbot";

// function App() {
//   return (
    // <BrowserRouter>
    //   <Navbar />
    //   <Routes>
    //     <Route path="/" element={<Home />} />
    //     <Route path="/report" element={<Report />} />
    //     <Route path="/track" element={<Track />} />
    //     <Route path="/admin" element={<Admin />} />
    //   </Routes>
    //   <Chatbot />
    
     
//     <BrowserRouter>

//       {/* 🧭 Navbar */}
//       <Navbar />

//       {/* 🔗 Pages */}
//       <Routes>
//         <Route path="/" element={<Home />} />
//         <Route path="/report" element={<Report />} />
//         <Route path="/track" element={<Track />} />
//       </Routes>

//       {/* 🤖 Chatbot */}
//       <Chatbot />

//     </BrowserRouter>
//   );
// }

// export default App;
//
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Report from "./pages/Report";
import Track from "./pages/Track";
import Navbar from "./components/Navbar";
import Chatbot from "./components/Chatbot";
import Admin from "./pages/Admin";
function App() {
  return (
    <BrowserRouter>

      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/report" element={<Report />} />
        <Route path="/track" element={<Track />} />
        <Route path="/admin" element={<Admin />} />
      </Routes>

      <Chatbot />

    </BrowserRouter>
  );
}

export default App;