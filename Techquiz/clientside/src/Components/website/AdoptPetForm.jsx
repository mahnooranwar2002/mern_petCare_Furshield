import React, { useState, useEffect } from "react";
import Navbar from './Navbar'
import Footer from './Footer'
import axios from "axios";
import { toast, ToastContainer } from "react-toastify";

const AdoptPetForm = () => {
  const [form, setForm] = useState({
    pet_id: "",
    name: "",
    email: "",
    phone: "",
    address: "",
    message: ""
  });

  const [pets, setPets] = useState([]);

  // ✅ Pets fetch from API
  useEffect(() => {
    const fetchPets = async () => {
      try {
        const res = await axios.get("http://localhost:4000/api/adoptionsPET");
        setPets(res.data);
      } catch (err) {
        console.error("❌ Error fetching pets:", err);
      }
    };
    fetchPets();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:4000/api/adoption-requests", form);
      toast.success(" Adoption request sent!");
      setForm({
        pet_id: "",
        name: "",
        email: "",
        phone: "",
        address: "",
        message: ""
      });
    } catch (err) {
      alert("❌ Error: " + (err.response?.data?.message || err.message));
    }
  };

  return (
    <>
<Navbar/>

	<div class="page-title-area">
					<div class="breadcrumb-wrapper" style={{ backgroundImage: "url(../../../public/assets/img/page-title/page-title-bg.jpg)" }}>
						<div class="container">
							<div class="breadcrumb-content text-lg-start text-center">
								<h2 class="breadcrumb-title">Adoption</h2>
								<ul class="breadcumb-menu">
									<li><a href="index.html">Home</a></li>
									<li><a href="#">Adoption Form</a></li>
								</ul>
							
							</div>
						</div>
				
					</div>
				</div>


<div className="container mt-5 mb-5" style={{ maxWidth: "600px" }}>
  <div className="card shadow-lg rounded-4 p-5 border-0" style={{ background: "#fefefe" }}>
    <h2 className="mb-4 text-center text-success fw-bold">Request Pet Adoption</h2>

    <form onSubmit={handleSubmit}>
      {/* Pet Select */}
      <div className="mb-3">
        <select
          name="pet_id"
          value={form.pet_id}
          onChange={handleChange}
          className="form-select shadow-sm rounded-3 p-2"
          required
        >
          <option value="">-- Select Pet --</option>
          {pets.map((pet) => (
            <option key={pet._id} value={pet._id}>
              {pet.name} ({pet.species})
            </option>
          ))}
        </select>
      </div>

      {/* Name */}
      <div className="mb-3">
        <input
          type="text"
          name="name"
          placeholder="Your Name"
          value={form.name}
          onChange={handleChange}
          className="form-control shadow-sm rounded-3 p-2"
          required
        />
      </div>

      {/* Email */}
      <div className="mb-3">
        <input
          type="email"
          name="email"
          placeholder="Your Email"
          value={form.email}
          onChange={handleChange}
          className="form-control shadow-sm rounded-3 p-2"
          required
        />
      </div>

      {/* Phone */}
      <div className="mb-3">
        <input
          type="text"
          name="phone"
          placeholder="Phone"
          value={form.phone}
          onChange={handleChange}
          className="form-control shadow-sm rounded-3 p-2"
        />
      </div>

      {/* Address */}
      <div className="mb-3">
        <input
          type="text"
          name="address"
          placeholder="Address"
          value={form.address}
          onChange={handleChange}
          className="form-control shadow-sm rounded-3 p-2"
        />
      </div>

      {/* Message */}
      <div className="mb-4">
        <textarea
          name="message"
          placeholder="Message (optional)"
          value={form.message}
          onChange={handleChange}
          className="form-control shadow-sm rounded-3 p-2"
          rows="3"
        ></textarea>
      </div>

      {/* Submit Button */}
      <div className="d-grid">
        <button
          type="submit"
          className="btn btn-success fw-bold shadow-sm"
          style={{
            background: "linear-gradient(90deg, #43e97b 0%, #38f9d7 100%)",
            border: "none",
            padding: "12px",
            fontSize: "1.1rem",
            transition: "all 0.3s ease"
          }}
          onMouseOver={(e) => e.target.style.transform = "scale(1.05)"}
          onMouseOut={(e) => e.target.style.transform = "scale(1)"}
        >
          🐾 Request Adoption
        </button>
      </div>
    </form>

    <ToastContainer />
  </div>
</div>
<Footer/>

</>
  );
};

export default AdoptPetForm;
