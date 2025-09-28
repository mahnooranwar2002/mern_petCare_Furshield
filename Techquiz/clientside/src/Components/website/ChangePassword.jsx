import React, { useState } from 'react'
import Navbar from './Navbar'
import Footer from './Footer'

const ChangePassword = () => {
     const userToken = sessionStorage.getItem("userLogin");
     const tokenParts = userToken.split(".");
        const payload = JSON.parse(atob(tokenParts[1]));
        const id = payload.id;
      var [password_Data, SetPassword] = useState({
    password_hash: "",
     comfirm_password: "",
  });
    var [error, SetError] = useState({
  password_hash:"",
      comfirm_password: "",
    });
  var passwordInputHandle = (e) => {
    SetPassword({ ...password_Data, [e.target.name]: e.target.value });
  };
  var updatePassword = (e) => {
    e.preventDefault();
    var newError = {
      password_hash: "",
      comfirm_password: "",
    };
    if (!password_Data.password_hash.trim()) {
      newError.password_hash = "password is required**";
    }
    if (!password_Data.comfirm_password.trim()) {
      newError.comfirm_password = "comfirm password is required**";
    } else if (password_Data.password_hash != password_Data.comfirm_password) {
      newError.comfirm_password = "comfirm password is incorrect**";
    }
    if (newError.password_hash || newError.comfirm_password) {
      SetError(newError);
    } else {
      SetError({
        password_hash: "",
        comfirm_password: "",
      });
     
      axios
        .put(`http://localhost:4000/updatePassword/${id}`, password_Data);
      
          toast.success("your password is updated now !");
          SetPassword({
            password_hash: "",
            comfirm_password: "",
          });
       
    }
  };
  return (
    <div>
      <Navbar></Navbar>
      <div class="page-title-area">
					<div class="breadcrumb-wrapper" style={{ backgroundImage: "url(../../../public/assets/img/page-title/page-title-bg.jpg)" }}>
						<div class="container">
							<div class="breadcrumb-content text-lg-start text-center">
								<h2 class="breadcrumb-title">Change Password </h2>
								<ul class="breadcumb-menu">
									<li><a href="index.html">Home</a></li>
									<li><a href="#">Change Password </a></li>
								</ul>
						
							</div>
						</div>
					
					</div>
				</div>

                 <div className="d-flex justify-content-center align-items-center  bg-light">
                     <div className="form-container p-4 shadow rounded bg-white" style={{ maxWidth: "400px", width: "100%" }}>
    <h2 className="form-title text-center mb-3">Update Password</h2>
      <form className="form-content" onSubmit={updatePassword}>
      <div className="form-group mb-2">
        <input
          type="text"
          name="password_hash"
          className="form-control"
          placeholder="New Password"
      onChange={passwordInputHandle}
        />
      </div>
        {error.password_hash && (
          <span className="text-danger">{error.password_hash}</span>
        )}
        <div className="form-group mb-2">
        <input
          type="text"
          name="comfirm_password"
          className="form-control"
          placeholder="confirm Password"
      onChange={passwordInputHandle}
        />
      </div>
        {error.comfirm_password && (
          <span className="text-danger">{error.comfirm_password}</span>
        )}

     


      <button type="submit" className="btn btn-primary w-100 mt-3">
        Save
      </button>
    </form>
                 </div>
                     </div>
      <Footer/>
    </div>
  )
}

export default ChangePassword
