import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";
import Navbar from './Navbar'
import Footer from "./Footer";

const HealthHistory = () => {
  const [healthRecords, setHealthRecords] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
var {petId}=useParams()
  useEffect(() => {

    const fetchHealthHistory = async () => {
      const response = await axios.get(
          `http://localhost:4000/healthHistory/${petId}`
        );
        setHealthRecords(response.data)
        console.log(response.data)
    };

    fetchHealthHistory();
  }, [petId]);

  return (
 <>
 <Navbar></Navbar>

    
	<div class="page-title-area">
					<div class="breadcrumb-wrapper" style={{ backgroundImage: "url(../../../public/assets/img/page-title/page-title-bg.jpg)" }}>
						<div class="container">
							<div class="breadcrumb-content text-lg-start text-center">
								<h2 class="breadcrumb-title">Health Record</h2>
								<ul class="breadcumb-menu">
									<li><a href="index.html">Home</a></li>
									<li><a href="#">Health Record</a></li>
								</ul>
							
							</div>
						</div>

					</div>
				</div>


  <div className="container mt-5">
  <h3 className="mb-4 text-center text-primary fw-bold">Health History</h3>

  {healthRecords.length === 0 ? (
    <p className="text-center text-muted">No health records found for this pet.</p>
  ) : (
    <div className="row g-4">
      {healthRecords.map((record) => (
        <div key={record._id} className="col-md-6 col-lg-4">
          <div className="card shadow-sm rounded-4 p-3 h-100">
            <h5 className="fw-semibold mb-2 text-success">Treatment: {record.treatment}</h5>
            <p className="mb-1"><strong>Diagnosis:</strong> {record.diagnosis}</p>
            <p className="mb-0"><strong>Veterinarian:</strong> {record.vet_name}</p>
          </div>
        </div>
      ))}
    </div>
  )}
</div>
<Footer></Footer>
 </>

  );
};

export default HealthHistory;
