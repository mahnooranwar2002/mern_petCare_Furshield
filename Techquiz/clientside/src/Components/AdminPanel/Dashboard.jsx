import React, { useEffect, useState } from "react";
import Admin_Index from "./Admin_Index";
import axios from "axios";

import { Link } from "react-router-dom";
import { FaTachometerAlt, FaUsers, FaBox, FaCog } from "react-icons/fa";
import { MdLogout } from "react-icons/md";

import { FaPhoneFlip, FaQ, FaUserDoctor } from "react-icons/fa6";
import { BsBoxes } from "react-icons/bs";
import { MdOutlineAddHomeWork, MdOutlineShoppingCart } from "react-icons/md";

import { BiCategoryAlt } from "react-icons/bi";
import { TfiHeadphoneAlt } from "react-icons/tfi";
const Dashboard = () => {
  var [shelter, Setshelter] = useState([]);
  function shelterFetch() {
    axios.get(`http://localhost:4000/fetch_shelter`).then((res) => {
      Setshelter(res.data);
    });
  }
  var [categories, SetCategory] = useState([]);
  var fetch_data = () => {
    axios.get(`http://localhost:4000/fetchCategory`).then((resp) => {
      SetCategory(resp.data);
    });
  };
  var [cont, listcont] = useState([]);
  function fetchCon() {
    axios.get(`http://localhost:4000/fetchOrder`).then((resp) => {
      listcont(resp.data);
    });
  }
  var [user, SetUserData] = useState([]);
  function userFetch() {
    axios.get(`http://localhost:4000/fetch_user`).then((res) => {
      SetUserData(res.data);
    });
  }

  var [myprodut, SetProduct] = useState([]);
  var fetchData = () => {
    axios.get(`http://localhost:4000/productDetails`).then((res) => {
      SetProduct(res.data);
    });
  };
  const [faqs, setFaqs] = useState([]);

  const fetchFaqs = async () => {
    try {
      const response = await axios.get(`http://localhost:4000/faq_fetch`);
      setFaqs(response.data);
    } catch (error) {
      console.error(error);
    }
  };
  var [vetes, SetUservetes] = useState([]);
  function vetesFetch() {
    axios.get(`http://localhost:4000/fetch_vets`).then((res) => {
      SetUservetes(res.data);
    });
  }
       var [con, listContact] = useState([]);
  function fetchContact() {
    axios.get("http://localhost:4000/contacts").then((resp) => {
      listContact(resp.data);
    });
  }
  useEffect(() => {
    shelterFetch();
    fetch_data();
    fetchContact();
    fetchCon();
    userFetch();
    fetchData();
    fetchFaqs();
    vetesFetch();
  }, []);

  return (
    <div>
      <Admin_Index></Admin_Index>
      <div
        className="users-container"
        style={{ marginLeft: "20%" }}
        id="containerss"
      >
        <div className="box">
          <h5>Users</h5>
          <div className="content-box">
            <h4>
              <FaUsers />{" "}
            </h4>
            <h4>{user.length}</h4>
          </div>
        </div>
        <div className="box">
          <h5>Categories</h5>
          <div className="content-box">
            <h4>
              <BiCategoryAlt />{" "}
            </h4>
            <h4>{categories.length}</h4>
          </div>
        </div>
        <div className="box">
          <h5>Produts</h5>
          <div className="content-box">
            <h4>
              <BsBoxes />{" "}
            </h4>
            <h4>{myprodut.length}</h4>
          </div>
        </div>
        <div className="box">
          <h5>Veterinarians</h5>
          <div className="content-box">
            <h4>
              <FaUserDoctor />{" "}
            </h4>
            <h4>{vetes.length}</h4>
          </div>
        </div>
        <div className="box">
          <h5>Shelters</h5>
          <div className="content-box">
            <h4>
              <MdOutlineAddHomeWork />{" "}
            </h4>
            <h4>{shelter.length}</h4>
          </div>
        </div>
        <div className="box">
          <h5>Orders</h5>
          <div className="content-box">
            <h4>
              <MdOutlineShoppingCart />{" "}
            </h4>
            <h4>{cont.length}</h4>
          </div>
        </div>{" "}
       
          <div className="box">
          <h5>Contact</h5>
          <div className="content-box">
            <h4>
              <FaPhoneFlip />{" "}
            </h4>
            <h4>{con.length}</h4>
          </div>
        </div>
          <div className="box">
          <h5>FAQ</h5>
          <div className="content-box">
            <h4>
              <TfiHeadphoneAlt />{" "}
            </h4>
            <h4>{faqs.length}</h4>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
