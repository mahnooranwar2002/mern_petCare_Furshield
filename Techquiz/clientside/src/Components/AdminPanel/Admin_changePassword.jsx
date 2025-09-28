
import React, { useState } from "react";

import axios from "axios";
import { toast } from "react-toastify";
import Admin_Index from "./Admin_Index";
const Admin_changePassword = () => {
      var [error, SetError] = useState({
        email: "",
        password_hash: "",
        first_name: "",
        last_name: "",
        profile_picture: "",
      });
      const [imgError, setImgError] = useState("");
      const userToken = sessionStorage.getItem("adminlogined");
      const tokenParts = userToken.split(".");
      const payload = JSON.parse(atob(tokenParts[1]));
      const id = payload.id;
  var [password_Data, SetPassword] = useState({
    password_hash: "",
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
<Admin_Index/>
      <div className="container my-5 d-flex justify-content-center">
        <div
          className="card shadow p-4"
          style={{ maxWidth: "600px", width: "100%" }}
        >
          <h2 className="text-center mb-4">Update Password</h2>

          {/* Profile Image Preview */}

          <form onSubmit={updatePassword}>
            <div className="col-12 mb-3">
              <label className="form-label">New Password</label>
              <input
                className="form-control"
                type="password"
                onChange={passwordInputHandle}
                value={password_Data.password}
                name="password"
                placeholder="password"
              />
              {error.password && (
                <span className="text-danger">{error.password}</span>
              )}
            </div>

            <div className="col-12 mb-3">
              <label className="form-label">Comfirm Password</label>
              <input
                className="form-control"
                type="password"
                onChange={passwordInputHandle}
                value={password_Data.comfirm_password}
                name="comfirm_password"
                placeholder="comfirm password"
              />
              {error.comfirm_password && (
                <span className="text-danger">{error.comfirm_password}</span>
              )}
            </div>

            <div className="col-12 d-flex justify-content-end gap-2">
              <button type="submit" className="btn btn-primary">
                Save Changes
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Admin_changePassword;
