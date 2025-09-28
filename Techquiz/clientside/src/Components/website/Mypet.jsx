
import Navbar from './Navbar'
import Footer from './Footer'
import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from 'react-router-dom';

const Mypet = () => {
  const [pets, setPets] = useState([]);
    const [search, setSearch] = useState(""); 
  const userToken = sessionStorage.getItem("userLogin");
  const tokenParts = userToken.split(".");
        const payload = JSON.parse(atob(tokenParts[1]));
        const ownerId = payload.id;
   useEffect(() => {
      if (ownerId) {
  axios.get(`http://localhost:4000/api/pets/${ownerId}?q=${search}`)
  
          .then((res) => setPets(res.data))
          .catch((err) => console.error(err));
      }
    }, [ownerId]);
  
    // ✅ filter pets on client side
    const filteredPets = pets.filter((pet) =>
      pet.name.toLowerCase().includes(search.toLowerCase()) ||
      pet.species.toLowerCase().includes(search.toLowerCase()) ||
      (pet.breed && pet.breed.toLowerCase().includes(search.toLowerCase()))
    );
    var delProduct = (_id) => {
  
  axios.delete(`http://localhost:4000/delpet/${_id}`).then(() => {
         if (ownerId) {
  axios.get(`http://localhost:4000/api/pets/${ownerId}?q=${search}`)
  
          .then((res) => setPets(res.data))
          .catch((err) => console.error(err));
      }
  });
};
  return (

    <div> 
      <Navbar/>
    	  	<div class="page-title-area">
					<div class="breadcrumb-wrapper" style={{ backgroundImage: "url(../../../public/assets/img/page-title/page-title-bg.jpg)" }}>
						<div class="container">
							<div class="breadcrumb-content text-lg-start text-center">
								<h2 class="breadcrumb-title">My Pets</h2>
								<ul class="breadcumb-menu">
									<li><a href="index.html">Home</a></li>
									<li><a href="#">My Pets</a></li>
								</ul>
							
							</div>
						</div>
				
					</div>
				</div>
    
    <div
  className="min-vh-50 py-5"

>
  <div className="container">
    {/* Header & Search */}
    <div className="d-flex flex-column flex-md-row justify-content-between align-items-center mb-4">
      <input
        type="text"
        placeholder="Search pets by name, species, or breed..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="form-control w-100 w-md-50 me-md-2 mb-2 mb-md-0 shadow-sm rounded-pill p-3"
      />
      <Link
        to="/addpet"
        className="btn btn-primary shadow-sm px-4 py-2 rounded-pill fw-bold"
        style={{ fontSize: "1rem" }}
      >
        + Add New Pet
      </Link>
    </div>

    {/* No Pets Message */}
    {pets.length === 0 ? (
      <div className="text-center py-5">
        <h5 className="text-muted">You don't have any pets</h5>
      </div>
    ) : (
      // Table Section
      <div className="card shadow-lg rounded-4 p-3">
        <div className="table-responsive">
          <table className="table table-hover align-middle mb-0">
            <thead className="table-light">
              <tr className="text-center">
                <th>Image</th>
                <th>Name</th>
                <th>Species</th>
                <th>Breed</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {pets.map((pet) => (
                <tr
                  key={pet._id}
                  className="text-center align-middle"
                  style={{ transition: "all 0.3s" }}
                  onMouseOver={(e) => e.currentTarget.style.background = "#f5f7ff"}
                  onMouseOut={(e) => e.currentTarget.style.background = "transparent"}
                >
                  <td>
                    <img
                      src={`/images/petsImages/${pet.pet_img}`}
                      alt={pet.name}
                      className="rounded-circle shadow-sm"
                      width={70}
                      height={70}
                    />
                  </td>
                  <td className="fw-semibold">{pet.name}</td>
                  <td>{pet.species}</td>
                  <td>{pet.breed}</td>
                  <td>
                    <button
                      onClick={() => delProduct(pet._id)}
                      className="btn btn-danger btn-sm me-2 mb-1 shadow-sm"
                    >
                      Delete
                    </button>
                    <Link
                      to={`/findPet/${pet._id}`}
                      className="btn btn-primary btn-sm me-2 mb-1 shadow-sm"
                    >
                      Edit
                    </Link>
                    <Link
                      to={`/Healthhistory/${pet._id}`}
                      className="btn btn-success btn-sm mb-1 shadow-sm"
                    >
                      History
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    )}
  </div>
</div>
    

    <Footer/>
    </div>
  )
}

export default Mypet