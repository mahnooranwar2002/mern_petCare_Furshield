import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { toast, ToastContainer } from "react-toastify";
import Navbar from "./Navbar";
import Footer from "./Footer";

const UpdatePet = () => {
    const { id } = useParams(); // pet id
  const navigate = useNavigate();
    const handleChange = (e) => {
    if (e.target.name === "pet_img") {
      setForm({ ...form, pet_img: e.target.files[0] });
    } else {
      setForm({ ...form, [e.target.name]: e.target.value });
    }
  };
  const [file, setFile] = useState(null); // 👈 new state
  const [form, setFormData] = useState({
    name: "",
    species: "",
    breed: "",
    age: "",
    gender: "Male",
  });
  
    const [errors, setErrors] = useState({});
    const [isSubmitting, setIsSubmitting] = useState(false);
      const [successMessage, setSuccessMessage] = useState("");
  const validateForm = () => {
    let newErrors = {};

    if (!form.name.trim()) newErrors.name = "Pet name is required";
    if (!form.species.trim()) newErrors.species = "Species is required";
    if (!form.breed.trim()) newErrors.breed = "Breed is required";

    if (!form.age) {
      newErrors.age = "Age is required";
    } else if (isNaN(form.age) || Number(form.age) <= 0) {
      newErrors.age = "Age must be a positive number";
    }

    if (!form.gender.trim()) newErrors.gender = "Gender is required";
if (!form.pet_img) {
  newErrors.pet_img = "Pet image is required";
} else {
  const allowedTypes = ["image/jpeg", "image/jpg", "image/png", "image/gif"];
  if (!allowedTypes.includes(form.pet_img.type)) {
    newErrors.pet_img = "Only JPG, PNG, or GIF images are allowed";
  }
}
    return newErrors;
  };
useEffect(() => {
  axios
    .get(`http://localhost:4000/fetchpet/${id}`)
    .then((res) => {
      console.log(res.data)
      setFormData({
        name: res.data.name,
        species: res.data.species,
        breed: res.data.breed || "",
        age: res.data.age || "",
        gender: res.data.gender,
        pet_img: res.data.pet_img || "",  
      });
    })
    .catch((err) => console.error(err));
}, [id]);

const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrors({});
    setSuccessMessage("");

    const newErrors = validateForm();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      setIsSubmitting(false);
      return;
    }

    const formData = new FormData();
   
    formData.append("name", form.name);
    formData.append("species", form.species);
    formData.append("breed", form.breed);
    formData.append("age", form.age);
    formData.append("gender", form.gender);
    formData.append("pet_img", form.pet_img);

    try {
      await axios.put(`http://localhost:4000/Updatepet/:${id}`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      toast.success("the pet  is added now");
      setForm({
        name: "",
        species: "",
        breed: "",
        age: "",
        gender: "",
        pet_img: null,
      });
    } catch (err) {
      setErrors({ api: err.response?.data?.message || err.message });
    }

    setIsSubmitting(false);
  };
  return (
    <>
    <Navbar></Navbar>
	<div class="page-title-area">
					<div class="breadcrumb-wrapper" style={{ backgroundImage: "url(../../../public/assets/img/page-title/page-title-bg.jpg)" }}>
						<div class="container">
							<div class="breadcrumb-content text-lg-start text-center">
								<h2 class="breadcrumb-title">Update pet</h2>
								<ul class="breadcumb-menu">
									<li><a href="index.html">Home</a></li>
									<li><a href="#">Update pet</a></li>
								</ul>
							
							</div>
						</div>

					</div>
				</div>
    <div
  className="min-vh-100 d-flex align-items-center justify-content-center"
  style={{
  
    padding: "50px 0",
  }}
>
  <div className="card shadow-lg rounded-4 p-5" style={{ maxWidth: "500px", width: "100%" }}>
    <h3 className="text-center text-primary fw-bold mb-4">Update Pet</h3>
       <div className="text-center mb-5">
     <img
                      src={`/images/petsImages/${form.pet_img}`}
                      alt={form.name}
                      className="rounded-circle shadow-sm"
                      width={150}
                      height={150}
                    />
       </div>
    <form onSubmit={handleSubmit} className="d-flex flex-column gap-3">
      {/* Pet Name */}
      <div>
        <input
          name="name"
          value={form.name}
          onChange={handleChange}
          placeholder="Pet Name"
          className="form-control shadow-sm rounded-3 p-2"
        />
        {errors.name && <small className="text-danger">{errors.name}</small>}
      </div>

      {/* Species */}
      <div>
        <input
          name="species"
          value={form.species}
          onChange={handleChange}
          placeholder="Species"
          className="form-control shadow-sm rounded-3 p-2"
        />
        {errors.species && <small className="text-danger">{errors.species}</small>}
      </div>

      {/* Breed */}
      <div>
        <input
          name="breed"
          value={form.breed}
          onChange={handleChange}
          placeholder="Breed"
          className="form-control shadow-sm rounded-3 p-2"
        />
        {errors.breed && <small className="text-danger">{errors.breed}</small>}
      </div>

      {/* Age */}
      <div>
        <input
          name="age"
          value={form.age}
          onChange={handleChange}
          placeholder="Age"
          type="number"
          className="form-control shadow-sm rounded-3 p-2"
        />
        {errors.age && <small className="text-danger">{errors.age}</small>}
      </div>

      {/* Gender */}
      <div>
        <select
          name="gender"
          value={form.gender}
          onChange={handleChange}
          className="form-select shadow-sm rounded-3 p-2"
        >
          <option value="">Select Gender</option>
          <option value="Male">Male</option>
          <option value="Female">Female</option>
        </select>
        {errors.gender && <small className="text-danger">{errors.gender}</small>}
      </div>

      {/* Pet Image */}
      <div>
        <input
          type="file"
          name="pet_img"
          onChange={handleChange}
          className="form-control shadow-sm rounded-3 p-2"
        />
        {errors.pet_img && <small className="text-danger">{errors.pet_img}</small>}
      </div>

      {/* Submit Button */}
      <div>
        <button
          type="submit"
          disabled={isSubmitting}
          className="btn btn-primary fw-bold shadow-sm w-100"
          style={{
            background: "linear-gradient(90deg, #6a11cb 0%, #2575fc 100%)",
            border: "none",
            padding: "12px",
            fontSize: "1.1rem",
            transition: "all 0.3s ease",
          }}
          onMouseOver={(e) => (e.target.style.transform = "scale(1.05)")}
          onMouseOut={(e) => (e.target.style.transform = "scale(1)")}
        >
          {isSubmitting ? "Submitting..." : "Update Pet"}
        </button>
      </div>

      {/* Messages */}
      {errors.api && <small className="text-danger">{errors.api}</small>}
      {successMessage && <small className="text-success">{successMessage}</small>}
    </form>

    <ToastContainer />
  </div>
</div>
<Footer/>
    </>
  )
}

export default UpdatePet