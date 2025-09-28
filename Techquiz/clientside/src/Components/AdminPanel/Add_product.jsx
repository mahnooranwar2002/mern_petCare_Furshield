import Admin_Index from "./Admin_Index";
import React, { useEffect, useState } from "react";

import axios from "axios";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
const Add_product = () => {
  const [errors, setErrors] = useState({
    name: null,
    des: null,
    quantity: null,
    Price: null,
    Status: null,
    Image: null,
  });

  var nav = useNavigate();

  const [values, setValues] = useState({
    name: "",
    des: "",
    quantity: "",
    Price: "",
    Status: 2,
    Image: "",
    category: "",
  });

  const insertedValues = async (e) => {
    e.preventDefault();
    let newErrors = {
      name: null,
      des: null,
      quantity: null,
      Price: null,
      Status: null,
      Image: null,
    };

    if (!values.name.trim()) {
      newErrors.name = "Name is required";
    }

    if (!values.des.trim()) {
      newErrors.des = "Description is required";
    }

    if (!values.Price) {
      newErrors.Price = "Price is required";
    }

    if (!values.quantity) {
      newErrors.quantity = "Quantity is required";
    }

    if (!values.Image) {
      newErrors.Image = "Image is required";
    }

    if (
      newErrors.name ||
      newErrors.des ||
      newErrors.Price ||
      newErrors.quantity ||
      newErrors.Image
    ) {
      setErrors(newErrors);
    } else {
      try {
        setErrors({
          name: null,
          des: null,
          Price: null,
          quantity: null,
          Image: null,
        });
        values.Price=Number(values.Price);
        values.quantity=Number(values.quantity);
        var response = await axios.post(
          "http://localhost:4000/add_Product",
          values,
          { headers: { "Content-Type": "multipart/form-data" }}
        );
        console.log(response.data)
        if (response.data.success) {
          toast.success(response.data.message)
          setValues({
                name: "",
    des: "",
    quantity: "",
    Price: "",
    Status: 2,
    Image: "",
    category: "",
          })
        } else {
            toast.error(response.data.message)
        
        }
      } catch (error) {
        console.log("Error: " + error.response?.data?.error || error.messege);
        
      }

    }
  };
  var inputHandle = (e) => {
    setValues({ ...values, [e.target.name]: e.target.value });
  };

  var [error, SetError] = useState(null);
  const handleChange = (e) => {
    const file = e.target.files[0]; // Get the first file from the input

    if (!file.name.match(/\.(jpg|jpeg|png)$/i)) {
      const imgerror = "Invalid image! Please upload a JPG, JPEG, or PNG file.";
      SetError(imgerror);
      return;
    }

    SetError(null);

    setValues(() => ({
      ...values,
      Image: file,
    }));
  };
  var [categories, SetCategory] = useState([]);
  var fetch_data = () => {
    axios.get("http://localhost:4000/active_Category").then((resp) => {
      SetCategory(resp.data);
    });
  };
  useEffect(() => {
    fetch_data();
  }, []);
  return (
    <div>
      <Admin_Index></Admin_Index>
      <div
  className="min-vh-100 d-flex align-items-center justify-content-center"
  style={{ background: "linear-gradient(135deg, #f0f4ff 0%, #d9e4ff 100%)", padding: "10px 0" }}
>
  <div className="card shadow-lg rounded-4 p-5" style={{ maxWidth: "600px", width: "100%" }}>
    <h2 className="text-center text-primary fw-bold mb-4">Add New Product</h2>

    <form onSubmit={insertedValues} className="d-flex flex-column gap-3">
      {/* Name & Quantity */}
      <div className="row g-3">
        <div className="col">
          <label className="form-label">Name</label>
          <input
            type="text"
            className="form-control rounded-3 shadow-sm"
            name="name"
            value={values.name}
            onChange={inputHandle}
            placeholder="Enter Name"
          />
          {errors.name && <small className="text-danger">{errors.name}</small>}
        </div>
        <div className="col">
          <label className="form-label">Quantity</label>
          <input
            type="text"
            className="form-control rounded-3 shadow-sm"
            name="quantity"
            value={values.quantity}
            onChange={(e) => setValues({ ...values, quantity: e.target.value })}
            placeholder="Enter Quantity"
          />
          {errors.quantity && <small className="text-danger">{errors.quantity}</small>}
        </div>
      </div>

      {/* Price & Status */}
      <div className="row g-3">
        <div className="col">
          <label className="form-label">Price</label>
          <input
            type="text"
            className="form-control rounded-3 shadow-sm"
            name="Price"
            value={values.Price}
            onChange={(e) => setValues({ ...values, Price: e.target.value })}
            placeholder="Enter Price"
          />
          {errors.Price && <small className="text-danger">{errors.Price}</small>}
        </div>
        <div className="col">
          <label className="form-label">Status</label>
          <select
            className="form-select rounded-3 shadow-sm"
            name="Status"
            onChange={(e) => setValues({ ...values, Status: e.target.value })}
            value={values.Status}
          >
            <option value={2}>Please select stock status</option>
            <option value={1}>In Stock</option>
            <option value={0}>Out of Stock</option>
          </select>
        </div>
      </div>

      {/* Image & Category */}
      <div className="row g-3">
        <div className="col">
          <label className="form-label">Image</label>
          <input
            type="file"
            className="form-control rounded-3 shadow-sm"
            name="Image"
            onChange={handleChange}
          />
          {error && <small className="text-danger">{error}</small>}
          {errors.Image && <small className="text-danger">{errors.Image}</small>}
        </div>
        <div className="col">
          <label className="form-label">Category</label>
          <select
            className="form-select rounded-3 shadow-sm"
            name="category"
            onChange={(e) => setValues({ ...values, category: e.target.value })}
          >
            <option hidden value={null}>Select Category</option>
            {categories.map((key) => (
              <option key={key.name} value={key.name}>{key.name}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Description */}
      <div>
        <label className="form-label">Description</label>
        <textarea
          className="form-control rounded-3 shadow-sm"
          name="des"
          value={values.des}
          onChange={(e) => setValues({ ...values, des: e.target.value })}
          rows="3"
          placeholder="Enter product description"
        ></textarea>
        {errors.des && <small className="text-danger">{errors.des}</small>}
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        className="btn btn-primary fw-bold w-100 shadow-sm"
        style={{
          background: "linear-gradient(90deg, #6a11cb 0%, #2575fc 100%)",
          border: "none",
          padding: "12px",
          fontSize: "1.1rem",
          transition: "all 0.3s",
        }}
        onMouseEnter={(e) => (e.target.style.transform = "scale(1.05)")}
        onMouseLeave={(e) => (e.target.style.transform = "scale(1)")}
      >
        Add Product
      </button>
    </form>
  </div>
</div>

    </div>
  );
};

export default Add_product;
