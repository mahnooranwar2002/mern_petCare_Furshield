import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import { toast, ToastContainer } from "react-toastify";
import Shelterlayout from "./Shelterlayout";
import { FaPhoneFlip ,FaUserDoctor} from "react-icons/fa6";
import { BsBoxes } from "react-icons/bs";
import { MdOutlineAddHomeWork ,MdOutlineShoppingCart} from "react-icons/md";
import { MdOutlineHealthAndSafety } from "react-icons/md";
import { MdOutlinePets } from "react-icons/md";

import { BiCategoryAlt } from "react-icons/bi";
import { TfiHeadphoneAlt } from "react-icons/tfi";
const Shelter = () => {
        const userToken = sessionStorage.getItem("animalsehlterLogined");
      const tokenParts = userToken.split(".");
      const payload = JSON.parse(atob(tokenParts[1]));
      const id = payload.id;
         var [user, SetUserData] = useState([]);
          function userFetch() {
            axios.get(`http://localhost:4000/shelterpet/${id}`).then((res) => {
              SetUserData(res.data);
            });
          }
            var [list, SetListData] = useState([]);
          function listFetch() {
            axios.get(`http://localhost:4000/api/adoption-requests`).then((res) => {
              SetListData(res.data);
            });
          }
        useEffect(()=>{
          userFetch();
          listFetch();
        })

  return (
    <div><Shelterlayout/>
           <div
            className="users-container"
            style={{ marginLeft: "20%" }}
            id="containerss"
          >
                <div className="box">
                      <h5>Pets</h5>
                      <div className="content-box">
                        <h4>
                      <MdOutlinePets/>
                        </h4>
                        <h4>{user.length}</h4>
                      </div>
                   </div>
                     <div className="box">
                      <h5>Adopt List</h5>
                      <div className="content-box">
                        <h4>
                      <MdOutlineHealthAndSafety/>
                        </h4>
                        <h4>{list.length}</h4>
                      </div>
                   </div>
          </div>
    </div>
  )
}

export default Shelter