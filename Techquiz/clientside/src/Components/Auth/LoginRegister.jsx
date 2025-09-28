import axios from "axios";
import React, { useEffect, useState } from "react";
import { toast, ToastContainer } from "react-toastify";
import { Link, useNavigate } from "react-router-dom";

const LoginRegister = () => {
  var navigate = useNavigate();
  var [loginedUser, Setuserlogined] = useState({
    email: "",
    hash_password: "",
  });
  var [errorlogined, SetErrorlogined] = useState({
    email: "",
    hash_password: "",
  });
  var logined = async (e) => {
    e.preventDefault();
    var newError = {
      email: "",
      hash_password: "",
    };
    if (!loginedUser.email.trim()) {
      newError.email = "Email is required  **";
    } else if (!emailRegex.test(loginedUser.email)) {
      newError.email = "Invalid email address **";
    }
    if (!loginedUser.hash_password.trim()) {
      newError.hash_password = "password is required  **";
    }
    if (newError.email || newError.hash_password) {
      SetErrorlogined(newError);
    } else {
      SetErrorlogined({
        email: "",
        hash_password: "",
      });
      try {
        const response = await axios.post(
          "http://localhost:4000/login",
          loginedUser
        );
        console.log(response)
        if (response.data.success) {
      
 
          if (response.data.role === 1) {
            navigate("/admin");
           sessionStorage.setItem(
            "adminlogined",
            JSON.stringify(response.data.messege)
          );
          } else if(response.data.role === 0) {
            navigate("/");
    
                sessionStorage.setItem(
            "userLogin",
            JSON.stringify(response.data.messege)
          );
          }
        } else {
          console.log(response.data)
          toast.error(response.data.messege);
        }
      } catch (error) {
        alert("An error occurred", {
          position: "top-right",
        });
      }
    }
  };

  var inputhandle_Login = (e) => {
    Setuserlogined({ ...loginedUser, [e.target.name]: e.target.value });
  };

  var emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
 

  return (
   <>

   
    
    <section
  className="login-register d-flex align-items-center"
  style={{
    minHeight: "100vh",
     backgroundImage: "linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url('../../../public/emailvrifybgimage.jpg')",
    backgroundSize: "cover",
    backgroundPosition: "center",
  }}
>
  <div className="container">
    <div className="row justify-content-center g-4">
      
      {/* Login Card */}
      <div className="col-md-5">
        <div className="card shadow-lg border-0 rounded-4 h-100">
          <div className="card-body p-4">
            <h3 className="text-center fw-bold mb-4">🐾 Login</h3>
            <form onSubmit={logined}>
              <div className="form-group mb-3">
                <input
                  type="email"
                  name="email"
                  className="form-control rounded-pill"
                  placeholder="Email"
                  value={loginedUser.email}
                  onChange={inputhandle_Login}
                />
                {errorlogined.email && (
                  <span className="text-danger small">{errorlogined.email}</span>
                )}
              </div>

              <div className="form-group mb-3">
                <input
                  type="password"
                  name="hash_password"
                  className="form-control rounded-pill"
                  placeholder="Password"
                  value={loginedUser.hash_password}
                  onChange={inputhandle_Login}
                />
                {errorlogined.hash_password && (
                  <span className="text-danger small">{errorlogined.hash_password}</span>
                )}
              </div>

              <button type="submit" className="btn btn-danger w-100 rounded-pill fw-bold">
                Login
              </button>
              <Link
          to={"/loginforvetesShelter"}
          className="d-block text-center mt-3 text-decoration-none"
        >
          login for Animal shelter and Veterinarian
        </Link>
              <Link
                to={"/ForgetPassword"}
                className="d-block text-center mt-3 text-decoration-none"
              >
                Forgot password?
              </Link>
                 <Link
                to={"/reg"}
                className="d-block text-center mt-3 text-decoration-none"
              >
                new user? please create a account
              </Link>
                 <Link
                to={"/login"}
                className="d-block text-center mt-3 text-decoration-none"
              >
               login
              </Link>
            </form>
          </div>
        </div>
      </div>

      {/* Register Card */}
 


    </div>
  </div>
</section>

    
          <ToastContainer></ToastContainer>

   </>
  );
};

export default LoginRegister;
