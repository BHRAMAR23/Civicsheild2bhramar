// import { useState } from "react";
// import axios from "axios";

// export default function Report() {
//   const [content, setContent] = useState("");

//   const submit = async () => {
//     await axios.post("http://localhost:5000/api/reports", { content });
//     alert("Submitted!");
//   };

//   return (
//     <div className="app-container">
//       <div className="glass p-6">
//         <h2>Submit Complaint</h2>

//         <textarea
//           className="textarea-box"
//           value={content}
//           onChange={(e) => setContent(e.target.value)}
//         />

//         <button className="btn-primary mt-3" onClick={submit}>
//           Submit
//         </button>
//       </div>
//     </div>
//   );
// }
// import React, { useState } from "react";
// import "../App.css";

// const Report = () => {
//   const [form, setForm] = useState({
//     name: "",
//     email: "",
//     issue: "",
//     description: ""
//   });

//   const handleChange = (e) => {
//     setForm({ ...form, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     alert("✅ Complaint Submitted Successfully!");
//     console.log(form);
//   };

//   return (
//     <div className="report-page">
//       <div className="report-box">

//         <h2>📢 Report an Issue</h2>

//         <form onSubmit={handleSubmit}>
//           <input
//             type="text"
//             name="name"
//             placeholder="Your Name"
//             onChange={handleChange}
//             required
//           />

//           <input
//             type="email"
//             name="email"
//             placeholder="Your Email"
//             onChange={handleChange}
//             required
//           />

//           <select name="issue" onChange={handleChange} required>
//             <option value="">Select Issue</option>
//             <option>Road Damage</option>
//             <option>Garbage</option>
//             <option>Water Problem</option>
//             <option>Electric Issue</option>
//           </select>

//           <textarea
//             name="description"
//             placeholder="Describe your issue..."
//             onChange={handleChange}
//             required
//           />

//           <button type="submit">Submit Complaint</button>
//         </form>

//       </div>
//     </div>
//   );
// };

// export default Report;
// import { useState } from "react";

// export default function Report() {
//   const [formData, setFormData] = useState({
//     title: "",
//     description: "",
//     location: "",
//     category: "",
//     image: null,
//   });

//   const handleChange = (e) => {
//     const { name, value, files } = e.target;

//     if (name === "image") {
//       setFormData({ ...formData, image: files[0] });
//     } else {
//       setFormData({ ...formData, [name]: value });
//     }
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     console.log(formData);
//     alert("Complaint Submitted!");
//   };

//   return (
//     <div className="min-h-screen flex items-center justify-center bg-gray-100">
//       <form
//         onSubmit={handleSubmit}
//         className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-lg"
//       >
//         <h2 className="text-2xl font-bold mb-6 text-center">
//           Report an Issue
//         </h2>

//         {/* Title */}
//         <input
//           type="text"
//           name="title"
//           placeholder="Issue Title"
//           value={formData.title}
//           onChange={handleChange}
//           className="w-full mb-4 p-3 border rounded-lg"
//           required
//         />

//         {/* Description */}
//         <textarea
//           name="description"
//           placeholder="Describe the issue..."
//           value={formData.description}
//           onChange={handleChange}
//           className="w-full mb-4 p-3 border rounded-lg"
//           rows="4"
//           required
//         />

//         {/* Location */}
//         <input
//           type="text"
//           name="location"
//           placeholder="Enter location"
//           value={formData.location}
//           onChange={handleChange}
//           className="w-full mb-4 p-3 border rounded-lg"
//           required
//         />

//         {/* Category */}
//         <select
//           name="category"
//           value={formData.category}
//           onChange={handleChange}
//           className="w-full mb-4 p-3 border rounded-lg"
//           required
//         >
//           <option value="">Select Category</option>
//           <option value="Road">Road Issue</option>
//           <option value="Water">Water Problem</option>
//           <option value="Electricity">Electricity</option>
//           <option value="Garbage">Garbage</option>
//           <option value="Other">Other</option>
//         </select>

//         {/* Image Upload */}
//         <input
//           type="file"
//           name="image"
//           accept="image/*"
//           onChange={handleChange}
//           className="w-full mb-4"
//         />

//         {/* Submit Button */}
//         <button
//           type="submit"
//           className="w-full bg-blue-600 text-white p-3 rounded-lg hover:bg-blue-700"
//         >
//           Submit Complaint
//         </button>
//       </form>
//     </div>
//   );
// }
// import { useState } from "react";

// export default function Report() {
//   const [formData, setFormData] = useState({
//     title: "",
//     description: "",
//     location: "",
//     category: "",
//     image: null,
//   });

//   const [preview, setPreview] = useState(null);

//   const handleChange = (e) => {
//     const { name, value, files } = e.target;

//     if (name === "image") {
//       const file = files[0];
//       setFormData({ ...formData, image: file });

//       if (file) {
//         setPreview(URL.createObjectURL(file));
//       }
//     } else {
//       setFormData({ ...formData, [name]: value });
//     }
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     console.log(formData);
//     alert("Complaint Submitted Successfully!");
//   };

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-blue-100 to-gray-100 flex items-center justify-center px-4">
//       <form
//         onSubmit={handleSubmit}
//         className="bg-white w-full max-w-2xl p-8 rounded-2xl shadow-xl"
//       >
//         {/* Title */}
//         <h2 className="text-3xl font-bold text-center mb-6 text-gray-800">
//           Report an Issue
//         </h2>

//         {/* Grid Layout */}
//         <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

//           {/* Title */}
//           <div className="col-span-2">
//             <label className="block mb-1 font-medium">Issue Title</label>
//             <input
//               type="text"
//               name="title"
//               placeholder="Enter issue title"
//               value={formData.title}
//               onChange={handleChange}
//               className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-400 outline-none"
//               required
//             />
//           </div>

//           {/* Location */}
//           <div>
//             <label className="block mb-1 font-medium">Location</label>
//             <input
//               type="text"
//               name="location"
//               placeholder="Enter location"
//               value={formData.location}
//               onChange={handleChange}
//               className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-400 outline-none"
//               required
//             />
//           </div>

//           {/* Category */}
//           <div>
//             <label className="block mb-1 font-medium">Category</label>
//             <select
//               name="category"
//               value={formData.category}
//               onChange={handleChange}
//               className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-400 outline-none"
//               required
//             >
//               <option value="">Select</option>
//               <option value="Road">Road Issue</option>
//               <option value="Water">Water Problem</option>
//               <option value="Electricity">Electricity</option>
//               <option value="Garbage">Garbage</option>
//               <option value="Other">Other</option>
//             </select>
//           </div>

//           {/* Description */}
//           <div className="col-span-2">
//             <label className="block mb-1 font-medium">Description</label>
//             <textarea
//               name="description"
//               placeholder="Describe the issue in detail..."
//               value={formData.description}
//               onChange={handleChange}
//               rows="4"
//               className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-400 outline-none"
//               required
//             />
//           </div>

//           {/* Image Upload */}
//           <div className="col-span-2">
//             <label className="block mb-2 font-medium">Upload Image</label>
//             <input
//               type="file"
//               name="image"
//               accept="image/*"
//               onChange={handleChange}
//               className="w-full"
//             />

//             {/* Preview */}
//             {preview && (
//               <img
//                 src={preview}
//                 alt="Preview"
//                 className="mt-4 h-40 rounded-lg border object-cover"
//               />
//             )}
//           </div>
//         </div>

//         {/* Submit Button */}
//         <button
//           type="submit"
//           className="mt-6 w-full bg-blue-600 text-white p-3 rounded-lg font-semibold hover:bg-blue-700 transition"
//         >
//           Submit Complaint
//         </button>
//       </form>
//     </div>
//   );
// }
// import { useState } from "react";

// export default function Report() {
//   const [formData, setFormData] = useState({
//     title: "",
//     description: "",
//     location: "",
//     category: "",
//     image: null,
//   });

//   const [preview, setPreview] = useState(null);

//   const handleChange = (e) => {
//     const { name, value, files } = e.target;

//     if (name === "image") {
//       const file = files[0];
//       setFormData({ ...formData, image: file });

//       if (file) setPreview(URL.createObjectURL(file));
//     } else {
//       setFormData({ ...formData, [name]: value });
//     }
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     alert("Complaint Submitted Successfully!");
//   };

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-indigo-500 via-blue-400 to-cyan-300 flex items-center justify-center px-4">

//       <div className="bg-white/20 backdrop-blur-lg shadow-2xl rounded-3xl overflow-hidden w-full max-w-5xl grid md:grid-cols-2">

//         {/* LEFT SIDE */}
//         <div className="hidden md:flex flex-col justify-center p-10 text-white">
//           <h1 className="text-4xl font-bold mb-4">CivicShield</h1>
//           <p className="text-lg opacity-90">
//             Report civic issues easily and help improve your community.
//           </p>

//           <div className="mt-8 space-y-2 text-sm opacity-80">
//             <p>✔ Fast complaint submission</p>
//             <p>✔ Real-time tracking</p>
//             <p>✔ Transparent system</p>
//           </div>
//         </div>

//         {/* RIGHT SIDE FORM */}
//         <form
//           onSubmit={handleSubmit}
//           className="bg-white p-8 md:p-10"
//         >
//           <h2 className="text-2xl font-bold mb-6 text-gray-800">
//             Report an Issue
//           </h2>

//           {/* Inputs */}
//           <div className="space-y-4">

//             <input
//               type="text"
//               name="title"
//               placeholder="Issue Title"
//               onChange={handleChange}
//               className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-indigo-400 outline-none"
//               required
//             />

//             <input
//               type="text"
//               name="location"
//               placeholder="Location"
//               onChange={handleChange}
//               className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-indigo-400 outline-none"
//               required
//             />

//             <select
//               name="category"
//               onChange={handleChange}
//               className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-indigo-400 outline-none"
//               required
//             >
//               <option value="">Select Category</option>
//               <option value="Road">Road Issue</option>
//               <option value="Water">Water Problem</option>
//               <option value="Electricity">Electricity</option>
//               <option value="Garbage">Garbage</option>
//               <option value="Other">Other</option>
//             </select>

//             <textarea
//               name="description"
//               placeholder="Describe the issue..."
//               rows="3"
//               onChange={handleChange}
//               className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-indigo-400 outline-none"
//               required
//             />

//             {/* Image Upload */}
//             <div>
//               <label className="text-sm text-gray-600">Upload Image</label>
//               <input
//                 type="file"
//                 name="image"
//                 accept="image/*"
//                 onChange={handleChange}
//                 className="w-full mt-1"
//               />

//               {preview && (
//                 <img
//                   src={preview}
//                   alt="preview"
//                   className="mt-3 h-32 rounded-lg object-cover border"
//                 />
//               )}
//             </div>
//           </div>

//           {/* Button */}
//           <button
//             type="submit"
//             className="mt-6 w-full bg-indigo-600 text-white py-3 rounded-lg font-semibold hover:bg-indigo-700 transition"
//           >
//             Submit Complaint
//           </button>
//         </form>
//       </div>
//     </div>
//   );
// }
// import { useState } from "react";
// const [showPopup, setShowPopup] = useState(false);
// const [complaintId, setComplaintId] = useState("");
// import "./Report.css";

// export default function Report() {
//   const [formData, setFormData] = useState({
//     title: "",
//     description: "",
//     location: "",
//     category: "",
//     image: null,
//   });

//   const [preview, setPreview] = useState(null);

//   const handleChange = (e) => {
//     const { name, value, files } = e.target;

//     if (name === "image") {
//       const file = files[0];
//       setFormData({ ...formData, image: file });

//       if (file) {
//         setPreview(URL.createObjectURL(file));
//       }
//     } else {
//       setFormData({ ...formData, [name]: value });
//     }
//   };

  
//   const handleSubmit = (e) => {
//   e.preventDefault();

//   const id = "CS" + Math.floor(100000 + Math.random() * 900000);

//   setComplaintId(id);
//   setShowPopup(true);
// };
// const handleSubmit = (e) => {
//   e.preventDefault();
//   const id = "CS" + Math.floor(100000 + Math.random() * 900000);

//   const complaintData = {
//     id,
//     title: formData.title,
//     description: formData.description,
//     location: formData.location,
//     category: formData.category,
//     status: "Pending",
//   };

//   // 🔥 SAVE DATA HERE
//   localStorage.setItem(id, JSON.stringify(complaintData));

//   setComplaintId(id);
//   setShowPopup(true);
// };
//   return (
//     <div className="report-container">
//       <div className="report-card">
//         <h2 className="report-title">Report an Issue</h2>

//         <form onSubmit={handleSubmit}>

//           <div className="form-group">
//             <label>Issue Title</label>
//             <input
//               type="text"
//               name="title"
//               onChange={handleChange}
//               required
//             />
//           </div>

//           <div className="form-group">
//             <label>Location</label>
//             <input
//               type="text"
//               name="location"
//               onChange={handleChange}
//               required
//             />
//           </div>

//           <div className="form-group">
//             <label>Category</label>
//             <select name="category" onChange={handleChange} required>
//               <option value="">Select</option>
//               <option value="Road">Road Issue</option>
//               <option value="Water">Water Problem</option>
//               <option value="Electricity">Electricity</option>
//               <option value="Garbage">Garbage</option>
//               <option value="Other">Other</option>
//             </select>
//           </div>

//           <div className="form-group">
//             <label>Description</label>
//             <textarea
//               name="description"
//               rows="3"
//               onChange={handleChange}
//               required
//             ></textarea>
//           </div>

//           <div className="form-group">
//             <label>Upload Image</label>
//             <input
//               type="file"
//               name="image"
//               accept="image/*"
//               onChange={handleChange}
//             />

//             {preview && (
//               <div className="image-preview">
//                 <img src={preview} alt="preview" />
//               </div>
//             )}
//           </div>

//           <button type="submit" className="submit-btn">
//             Submit Complaint
//           </button>

//         </form>
//       </div>
//       {showPopup && (
//   <div className="popup-overlay">
//     <div className="popup-box">
//       <h3>✅ Complaint Submitted!</h3>
//       <p>Your Complaint ID:</p>
//       <h2>{complaintId}</h2>

//       <button onClick={() => setShowPopup(false)}>
//         Close
//       </button>
//     </div>
//   </div>
// )}
//     </div>
//   );
// }
// import { useState } from "react";
// import "./Report.css";

// export default function Report() {
//   const [formData, setFormData] = useState({
//     title: "",
//     description: "",
//     location: "",
//     category: "",
//   });

//   const [showPopup, setShowPopup] = useState(false);
//   const [complaintId, setComplaintId] = useState("");

//   const handleChange = (e) => {
//     setFormData({
//       ...formData,
//       [e.target.name]: e.target.value,
//     });
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();

//     const id = "CS" + Math.floor(100000 + Math.random() * 900000);

//     const complaintData = {
//       id,
//       ...formData,
//       status: "Pending",
//     };

//     localStorage.setItem(id, JSON.stringify(complaintData));

//     setComplaintId(id);
//     setShowPopup(true);

//     setFormData({
//       title: "",
//       description: "",
//       location: "",
//       category: "",
//     });
//   };

//   return (
//     <div className="report-container">
//       <div className="report-card">
//         <h2 className="report-title">Report an Issue</h2>

//         <form onSubmit={handleSubmit} className="report-form">

//           <input
//             type="text"
//             name="title"
//             placeholder="Issue Title"
//             value={formData.title}
//             onChange={handleChange}
//             required
//           />

//           <textarea
//             name="description"
//             placeholder="Describe the issue..."
//             value={formData.description}
//             onChange={handleChange}
//             required
//           />

//           <input
//             type="text"
//             name="location"
//             placeholder="Location"
//             value={formData.location}
//             onChange={handleChange}
//             required
//           />

//           <select
//             name="category"
//             value={formData.category}
//             onChange={handleChange}
//             required
//           >
//             <option value="">Select Category</option>
//             <option value="Road">Road</option>
//             <option value="Water">Water</option>
//             <option value="Electricity">Electricity</option>
//             <option value="Garbage">Garbage</option>
//           </select>

//           <button type="submit">Submit Complaint</button>
//         </form>
//       </div>

//       {/* 🔥 POPUP */}
//       {showPopup && (
//         <div className="popup-overlay">
//           <div className="popup-box">
//             <div className="popup-icon">✅</div>

//             <h3>Complaint Submitted!</h3>
//             <p>Your Complaint ID</p>

//             <div className="complaint-id">{complaintId}</div>

//             <button
//               className="close-btn"
//               onClick={() => setShowPopup(false)}
//             >
//               Close
//             </button>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }
// import { useState } from "react";
// import "./Report.css";

// export default function Report() {
//   const [formData, setFormData] = useState({
//     title: "",
//     description: "",
//     location: "",
//     category: "",
//   });

//   const [showPopup, setShowPopup] = useState(false);
//   const [complaintId, setComplaintId] = useState("");

//   const handleChange = (e) => {
//     setFormData({
//       ...formData,
//       [e.target.name]: e.target.value,
//     });
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();

//     const id = "CS" + Math.floor(100000 + Math.random() * 900000);

//     const complaintData = {
//       id,
//       ...formData,
//       status: "Pending",
//     };

//     localStorage.setItem(id, JSON.stringify(complaintData));

//     setComplaintId(id);
//     setShowPopup(true);

//     setFormData({
//       title: "",
//       description: "",
//       location: "",
//       category: "",
//     });
//   };

//   return (
//     <div className="report-container">
//       <div className="report-card">
//         <h2 className="report-title">Report an Issue</h2>

//         <form onSubmit={handleSubmit} className="report-form">

//           <div className="form-group">
//             <label>Issue Title</label>
//             <input
//               type="text"
//               name="title"
//               placeholder="Enter issue title"
//               value={formData.title}
//               onChange={handleChange}
//               required
//             />
//           </div>

//           <div className="form-group">
//             <label>Description</label>
//             <textarea
//               name="description"
//               placeholder="Describe the issue clearly..."
//               value={formData.description}
//               onChange={handleChange}
//               required
//             ></textarea>
//           </div>

//           <div className="form-group">
//             <label>Location</label>
//             <input
//               type="text"
//               name="location"
//               placeholder="Enter location"
//               value={formData.location}
//               onChange={handleChange}
//               required
//             />
//           </div>

//           <div className="form-group">
//             <label>Category</label>
//             <select
//               name="category"
//               value={formData.category}
//               onChange={handleChange}
//               required
//             >
//               <option value="">Select category</option>
//               <option value="Road">Road</option>
//               <option value="Water">Water</option>
//               <option value="Electricity">Electricity</option>
//               <option value="Garbage">Garbage</option>
//             </select>
//           </div>

//           <button type="submit" className="submit-btn">
//             Submit Complaint
//           </button>
//         </form>
//       </div>

//       {/* Popup */}
//       {showPopup && (
//         <div className="popup-overlay">
//           <div className="popup-box">
//             <h3>✅ Complaint Submitted</h3>
//             <p>Your Complaint ID</p>
//             <div className="complaint-id">{complaintId}</div>
//             <button onClick={() => setShowPopup(false)}>
//               Close
//             </button>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }
import { useState } from "react";
import "./Report.css";

export default function Report() {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    location: "",
    category: "",
    image: null,
    video: null,
  });

  const [showPopup, setShowPopup] = useState(false);
  const [complaintId, setComplaintId] = useState("");

  const handleChange = (e) => {
    const { name, value, files } = e.target;

    if (name === "image" || name === "video") {
      setFormData({
        ...formData,
        [name]: files[0],
      });
    } else {
      setFormData({
        ...formData,
        [name]: value,
      });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const id = "CS" + Math.floor(100000 + Math.random() * 900000);

    const complaintData = {
      id,
      ...formData,
      status: "Pending",
    };

    localStorage.setItem(id, JSON.stringify(complaintData));

    setComplaintId(id);
    setShowPopup(true);

    setFormData({
      title: "",
      description: "",
      location: "",
      category: "",
      image: null,
      video: null,
    });
  };

  return (
    <div className="report-container">
      <div className="report-card">
        <h2 className="report-title">Report an Issue</h2>

        <form onSubmit={handleSubmit} className="report-form">

          <div className="form-group">
            <label>Issue Title</label>
            <input
              type="text"
              name="title"
              placeholder="Enter issue title"
              value={formData.title}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Description</label>
            <textarea
              name="description"
              placeholder="Describe the issue..."
              value={formData.description}
              onChange={handleChange}
              required
            ></textarea>
          </div>

          <div className="form-group">
            <label>Location</label>
            <input
              type="text"
              name="location"
              placeholder="Enter location"
              value={formData.location}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Category</label>
            {/* <select
              name="category"
              value={formData.category}
              onChange={handleChange}
              required
            >
              <option value="">Select category</option>
              <option value="Road">Road</option>
              <option value="Water">Water</option>
              <option value="Electricity">Electricity</option>
              <option value="Garbage">Garbage</option>
            </select> */}
            <select
  name="category"
  value={formData.category}
  onChange={handleChange}
  required
>
  <option value="">Select Issue Type</option>

  <option value="Software Bug">Software Bug</option>
  <option value="Login Issue">Login Issue</option>
  <option value="Network Problem">Network Problem</option>
  <option value="System Crash">System Crash</option>
  <option value="Performance Issue">Performance Issue</option>
  <option value="Hardware Problem">Hardware Problem</option>
  <option value="Security Issue">Security Issue</option>
  <option value="Other">Other</option>
</select>
          </div>

          {/* 📷 Image Upload */}
          <div className="form-group">
            <label>Upload Image</label>
            <input
              type="file"
              name="image"
              accept="image/*"
              onChange={handleChange}
            />
          </div>

          {/* 🎥 Video Upload */}
          <div className="form-group">
            <label>Upload Video</label>
            <input
              type="file"
              name="video"
              accept="video/*"
              onChange={handleChange}
            />
          </div>

          <button type="submit" className="submit-btn">
            Submit Complaint
          </button>
        </form>
      </div>

      {/* Popup */}
      {showPopup && (
        <div className="popup-overlay">
          <div className="popup-box">
            <h3>✅ Complaint Submitted</h3>
            <p>Your Complaint ID</p>
            <div className="complaint-id">{complaintId}</div>
            <button onClick={() => setShowPopup(false)}>Close</button>
          </div>
        </div>
      )}
    </div>
  );
}