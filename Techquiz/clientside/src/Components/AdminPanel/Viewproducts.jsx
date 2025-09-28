import React, { useEffect, useState } from 'react'
import Admin_Index from "./Admin_Index";
import { useParams } from 'react-router-dom'
import axios from 'axios'

const Viewproducts = () => {

    var[productData,SetProduct]=useState({})
var {id}=useParams()

var product_Data=()=>{
    axios.get(`http://localhost:4000/product_data/${id}`).then((resp)=>{
        SetProduct(resp.data);
        console.log(resp.data)
    })
}
useEffect(()=>{
    product_Data();

},[])
  return (
    <div>
      <Admin_Index></Admin_Index>
   <div
  className="container-fluid min-vh-100 py-5"
  style={{ background: "linear-gradient(135deg, #f0f4ff 0%, #d9e4ff 100%)" }}
>
  <div className="container" style={{ maxWidth: "600px" }}>
    <h1 className="text-center text-primary fw-bold mb-4">Product Details</h1>

    <div className="card shadow-lg rounded-4">
      <div className="row g-0">
        {/* Product Image */}
        <div className="col-md-5 d-flex align-items-center justify-content-center p-3">
          <img
            src={`/images/productImages/${productData.Image}`}
            alt={productData.name}
            className="rounded-4 shadow-sm"
            style={{ maxWidth: "100%", height: "auto" }}
          />
        </div>

        {/* Product Details */}
        <div className="col-md-7 p-4">
          <h3 className="fw-bold mb-3">{productData.name}</h3>

          <div className="mb-3">
            <h5 className="mb-1">Price: <span className="text-success">${productData.Price}</span></h5>
            <h5 className="mb-1">Quantity: {productData.quantity}</h5>
            <h5 className="mb-1">
              Availability:{" "}
              {productData.Status === 1 ? (
                <span className="badge bg-success">In Stock</span>
              ) : (
                <span className="badge bg-danger">Out of Stock</span>
              )}
            </h5>
            <h5 className="mb-1">Category: <span className="text-info">{productData.category}</span></h5>
          </div>

          <div>
            <h5 className="fw-semibold">Description</h5>
            <p>{productData.des}</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</div>


      </div>
  )
}

export default Viewproducts
