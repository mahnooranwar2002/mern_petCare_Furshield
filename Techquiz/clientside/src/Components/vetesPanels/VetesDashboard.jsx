import VetesLayout from './VetesLayout'
import React, { useEffect, useState } from "react";

import axios from "axios";
import { use } from "react";
import { toast, ToastContainer } from "react-toastify";
import { FaPhoneFlip ,FaUserDoctor} from "react-icons/fa6";
import { BsBoxes } from "react-icons/bs";
import { MdOutlineAddHomeWork ,MdOutlineShoppingCart} from "react-icons/md";
import { MdOutlineHealthAndSafety } from "react-icons/md";

import { BiCategoryAlt } from "react-icons/bi";
import { TfiHeadphoneAlt } from "react-icons/tfi";
const VetesDashboard = () => {
    const userToken = sessionStorage.getItem("vetesLogined");
  const tokenParts = userToken.split(".");
  const payload = JSON.parse(atob(tokenParts[1]));
  const id = payload.id;
     var [user, SetUserData] = useState([]);
      function userFetch() {
        axios.get(`http://localhost:4000/fetchappoint/${id}`).then((res) => {
          SetUserData(res.data);
        });
      }
      var [record, SetrecordData] = useState([]);
      function recordFetch() {
        axios.get(`http://localhost:4000/vetesrecord/${id}`).then((res) => {
          SetrecordData(res.data);
           console.log(res.data);
        });
      }
      useEffect(()=>{
        userFetch()
        recordFetch()
      })

  return (
    <div>
      <VetesLayout></VetesLayout>
           <div
        className="users-container"
        style={{ marginLeft: "20%" }}
        id="containerss"
      >
            <div className="box">
                  <h5>Appointments</h5>
                  <div className="content-box">
                    <h4>
                      <FaUserDoctor />{" "}
                    </h4>
                    <h4>{user.length}</h4>
                  </div>
                </div>
                  <div className="box">
                  <h5>Health Record</h5>
                  <div className="content-box">
                    <h4>
                      <MdOutlineHealthAndSafety />{" "}
                    </h4>
                    <h4>{record.length}</h4>
                  </div>
                </div>
      </div>
      </div>
  )
}

export default VetesDashboard
