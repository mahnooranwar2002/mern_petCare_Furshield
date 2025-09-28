import React, { useEffect, useState } from "react";

import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";
import Admin_Index from "./Admin_Index";
import { toast } from "react-toastify";
const EditProduct = () => {
  var nav = useNavigate();
  var [productData, SetProduct] = useState([]);
  var { id } = useParams();

  var product_Data = () => {
    axios.get(`http://localhost:4000/product_data/${id}`).then((resp) => {
      SetProduct(resp.data);
      console.log(resp.data);
    });
  };
  var [categories, SetCategory] = useState([]);
  var fetch_data = () => {
    axios.get("http://localhost:4000/fetchCategory").then((resp) => {
      SetCategory(resp.data);
    });
  };
  useEffect(() => {
    product_Data();
    fetch_data();
  }, []);

  var UpdateProduct = (e) => {
    e.preventDefault();
    axios
      .put(`http://localhost:4000/updateProduct/${id}`, productData)
      .then((resp) => {
        console.log(resp.data);
      });
    toast.success("The product is updated successfully ! ");
  };
  var inputHandle = (e) => {
    SetProduct({ ...productData, [e.target.name]: e.target.value });
  };
  var uploadImage = (e) => {
  e.preventDefault();
    axios
      .put(`http://localhost:4000/update_ProductImage/${id}`, values, {
        headers: { "Content-Type": "multipart/form-data" },
      })
      .then((resp) => {
        resp.data;
      });
 toast.success("The product Images is updated successfully ! ");
  };

  const [values, setValues] = useState({
    Image: null,
  });
  const handleChange = (e) => {
    const file = e.target.files[0]; // Get the first file from the input

    setValues(() => ({
      ...values,
      Image: file,
    }));
  };
  return (
    <>
      <Admin_Index></Admin_Index>
    
      <div
  className="min-vh-100 py-5"
  style={{ background: "linear-gradient(135deg, #f0f4ff 0%, #d9e4ff 100%)" }}
>
  <div className="container" style={{ maxWidth: "800px" }}>
    <h1 className="text-center text-primary fw-bold mb-5">Update Product</h1>

    <div className="card shadow-lg rounded-4 p-4">
      <div className="row g-4">
        {/* Left: Form */}
        <div className="col-md-6">
          <form onSubmit={UpdateProduct} className="d-flex flex-column gap-3">
            <input type="hidden" name="Image" value={productData.Image} onChange={inputHandle} />

            <div>
              <label className="form-label">Name</label>
              <input
                type="text"
                className="form-control rounded-3 shadow-sm"
                name="name"
                value={productData.name}
                onChange={inputHandle}
                placeholder="Enter Name"
              />
            </div>

            <div className="row g-3">
              <div className="col">
                <label className="form-label">Quantity</label>
                <input
                  type="text"
                  className="form-control rounded-3 shadow-sm"
                  name="quantity"
                  value={productData.quantity}
                  onChange={inputHandle}
                  placeholder="Enter Quantity"
                />
              </div>
              <div className="col">
                <label className="form-label">Status</label>
                <select
                  className="form-select rounded-3 shadow-sm"
                  name="Status"
                  onChange={inputHandle}
                  value={productData.Status}
                >
                  <option value={2}>Please select stock status</option>
                  <option value={1}>In Stock</option>
                  <option value={0}>Out of Stock</option>
                </select>
              </div>
            </div>

            <div className="row g-3">
              <div className="col">
                <label className="form-label">Price</label>
                <input
                  type="text"
                  className="form-control rounded-3 shadow-sm"
                  name="Price"
                  value={productData.Price}
                  onChange={inputHandle}
                  placeholder="Enter Price"
                />
              </div>
              <div className="col">
                <label className="form-label">Category</label>
                <select
                  className="form-select rounded-3 shadow-sm"
                  name="category"
                  value={productData.category}
                  onChange={inputHandle}
                >
                  {categories.map((key) => (
                    <option key={key.name} value={key.name}>
                      {key.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="form-label">Description</label>
              <textarea
                className="form-control rounded-3 shadow-sm"
                rows="3"
                name="des"
                value={productData.des}
                onChange={inputHandle}
              ></textarea>
            </div>

            <button
              type="submit"
              className="btn btn-primary fw-bold w-100 shadow-sm"
              style={{
                background: "linear-gradient(90deg, #6a11cb 0%, #2575fc 100%)",
                border: "none",
                padding: "10px",
                fontSize: "1.1rem",
                transition: "all 0.3s",
              }}
              onMouseOver={(e) => (e.target.style.transform = "scale(1.05)")}
              onMouseOut={(e) => (e.target.style.transform = "scale(1)")}
            >
              Update Product
            </button>
          </form>
        </div>

        {/* Right: Product Image & Upload */}
        <div className="col-md-6 text-center">
          <img
            src={`/images/productImages/${productData.Image}`}
            alt={productData.name}
            className="rounded-4 shadow-sm mb-4"
            style={{ maxWidth: "100%", height: "auto" }}
          />

          <form onSubmit={uploadImage}>
            <div className="mb-3">
              <label className="form-label">Upload New Image</label>
              <input
                type="file"
                className="form-control rounded-3 shadow-sm"
                name="Image"
                onChange={handleChange}
              />
            </div>
            <button
              type="submit"
              className="btn btn-success fw-bold w-100 shadow-sm"
              style={{
                background: "linear-gradient(90deg, #00c6ff 0%, #0072ff 100%)",
                border: "none",
                padding: "10px",
                fontSize: "1.1rem",
                transition: "all 0.3s",
              }}
              onMouseOver={(e) => (e.target.style.transform = "scale(1.05)")}
              onMouseOut={(e) => (e.target.style.transform = "scale(1)")}
            >
              Upload Picture
            </button>
          </form>
        </div>
      </div>
    </div>
  </div>
</div>



    </>
  );
};

export default EditProduct;
