import React, { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "./Navbar";
import Footer from "./Footer";
const MyAppointments = () => {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);

  const userToken = sessionStorage.getItem("userLogin");

  let ownerId = null;
  if (userToken) {
    try {
      const tokenParts = userToken.split(".");
      const payload = JSON.parse(atob(tokenParts[1]));
      ownerId = payload.id;
    } catch (error) {
      console.error("Invalid token format:", error);
    }
  }

  useEffect(() => {
    const fetchAppointments = async () => {
      if (!ownerId) return;

      try {
        const response = await axios.get(
          `http://localhost:4000/myappointment/${ownerId}`
        );
        setAppointments(response.data); // ✅ response data state me save karna
      } catch (error) {
        console.error("Error fetching appointments:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchAppointments();
  }, [ownerId]);

  return (
<>
<Navbar/>
  	<div class="page-title-area">
					<div class="breadcrumb-wrapper" style={{ backgroundImage: "url(../../../public/assets/img/page-title/page-title-bg.jpg)" }}>
						<div class="container">
							<div class="breadcrumb-content text-lg-start text-center">
								<h2 class="breadcrumb-title">My Appoinments</h2>
								<ul class="breadcumb-menu">
									<li><a href="index.html">Home</a></li>
									<li><a href="#">My Appoinments</a></li>
								</ul>
							
							</div>
						</div>
				
					</div>
				</div>
<div className="container mt-5" style={{ maxWidth: "700px" }}>
  <h3 className="mb-4 text-center text-primary fw-bold">My Appointments</h3>

  {loading ? (
    <p className="text-center">Loading appointments...</p>
  ) : appointments.length === 0 ? (
    <p className="text-center text-muted">No appointments found.</p>
  ) : (
  <table className="table w-100">
  <thead>
    <tr>
      <th>Pet Name</th>
      <th>Vet Name</th>
      <th>Appointment Time</th>
      <th>Status</th>
    </tr>
  </thead>
  <tbody>
    {appointments.map((app) => (
      <tr key={app._id}>
        <td>{app.pet_name}</td>
        <td>{app.vet_name}</td>
        <td>{new Date(app.appointment_time).toLocaleString()}</td>
        <td>
          <span
            className={`badge ${
              app.status === "approved"
                ? "bg-success"
                : app.status === "pending"
                ? "bg-warning text-dark"
                : "bg-secondary"
            }`}
          >
            {app.status}
          </span>
        </td>
      </tr>
    ))}
  </tbody>
</table>

  )}
  
</div>
<Footer/>
</>
  );
};

export default MyAppointments;
