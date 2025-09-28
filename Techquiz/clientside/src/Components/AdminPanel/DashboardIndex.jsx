import React from "react";
import { FaDog, FaUsers, FaClipboardList } from "react-icons/fa"; // 3 sample cards
import Admin_Index from "./Admin_Index";


function DashboardIndex() {
  const stats = [
    { title: "Total Pets", count: 120, icon: <FaDog size={25} />, bg: "linear-gradient(90deg, #6a11cb 0%, #2575fc 100%)" },
    { title: "Total Users", count: 80, icon: <FaUsers size={25} />, bg: "linear-gradient(90deg, #ff6a00 0%, #ee0979 100%)" },
    { title: "Appointments", count: 45, icon: <FaClipboardList size={25} />, bg: "linear-gradient(90deg, #00c6ff 0%, #0072ff 100%)" },
  ];


  return (
    <>
      <Admin_Index />
    <div className="d-flex justify-content-center mt-5">
      <div className="row" style={{ maxWidth: "700px", width: "100%" }}>
        {stats.map((stat, index) => (
          <div key={index} className="col-12 col-sm-6 col-md-4 d-flex justify-content-center mb-3">
            <div
              className="card shadow-sm rounded-4 p-3 text-white d-flex align-items-center justify-content-center"
              style={{
                background: stat.bg,
                minHeight: "130px",
                width: "100%",
                maxWidth: "250px",
                cursor: "pointer",
                transition: "transform 0.3s",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.05)")}
              onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
            >
              <div className="mb-1">{stat.icon}</div>
              <h5 className="fw-bold mb-1">{stat.count}</h5>
              <p className="mb-0">{stat.title}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
    </>
  );
}

export default DashboardIndex;



