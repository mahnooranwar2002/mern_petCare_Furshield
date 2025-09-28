import React, { useEffect, useState } from "react";
import axios from "axios";
import { toast, ToastContainer } from "react-toastify";
import Navbar from "./Navbar";
import Footer from "./Footer";

const Checkout = () => {
  // --- User Token and ID Parsing ---
  const userToken = sessionStorage.getItem("userLogin");
  const tokenParts = userToken ? userToken.split(".") : [];
  const payload = tokenParts.length > 1 ? JSON.parse(atob(tokenParts[1])) : {};
  // userLogined is the ID of the logged-in user
  const userLogined = payload.id;

  // --- State Variables ---
  const [cartProduct, SetProduct] = useState([]);
  const [reg, UserReg] = useState({}); // Stores user profile data (name, email)
  const [errors, setErrors] = useState({});
  const [order, setOrder] = useState({
    // Address and Contact Info for the order form
    state: "",
    street: "",
    town: "",
    Postcode: "",
    phone: "", // Added phone to state
  });

  // Calculate total amount
  const totals = cartProduct.reduce(
    (acc, current) => acc + Number(current.total),
    0
  );

  // --- Data Fetching Functions ---
  // Fetch cart details
  function fetch_cart() {
    if (userLogined) {
      axios.get(`http://localhost:4000/cartDetail/${userLogined}`).then((resp) => {
        SetProduct(resp.data);
      });
    }
  }

  // Fetch user profile details
  function fetch_profile() {
    if (userLogined) {
      axios
        .get(`http://localhost:4000/profile/${userLogined}`)
        .then((res) => {
          UserReg(res.data);
        })
        .catch((err) => {
          console.error("Error fetching profile:", err);
          // Handle case where profile might not be found
        });
    }
  }

  useEffect(() => {
    fetch_cart();
    fetch_profile();
  }, []);

  // --- Input Handler ---
  const inputHandle = (e) => {
    setOrder({ ...order, [e.target.name]: e.target.value });
  };

  // --- Order Placement Logic ---
  const placeOrder = async (e) => {
    e.preventDefault();
    let newErrors = {};

    // 1. Validation Checks
    if (!order.state.trim()) newErrors.state = "State is required";
    if (!order.street.trim()) newErrors.street = "Street is required";
    if (!order.town.trim()) newErrors.town = "Town is required";

    const postcodeRegex = /^[0-9]{4,6}$/;
    if (!order.Postcode.trim()) {
      newErrors.Postcode = "Postcode is required";
    } else if (!postcodeRegex.test(order.Postcode)) {
      newErrors.Postcode = "Postcode must be 4-6 digits";
    }

    const phoneRegex = /^03[0-9]{9}$/;
    if (!order.phone.trim()) {
      newErrors.phone = "Phone number is required";
    } else if (!phoneRegex.test(order.phone)) {
      newErrors.phone = "Phone must be valid (e.g. 03001234567)";
    }

    // Stop if validation fails
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setErrors({});
    
    // Check if cart is empty
    if (cartProduct.length === 0) {
      toast.error("Your cart is empty. Please add items to place an order.");
      return;
    }

    // 2. Prepare Final Order Object
    const finalOrder = {
      user_id: userLogined,
      // CORRECTED: Use profile data for name and email
      name: reg.first_name || "Guest User", 
      email: reg.email || "guest@example.com", 
      
      items: cartProduct.map((p) => ({
        productId: p.productId, // Assuming the cart product structure has a productId field, if not, use p._id
        name: p.name,
        price: p.price,
        quantity: p.quantity,
        total: p.total,
      })),
      totalAmount: totals,
      address: {
        state: order.state,
        street: order.street,
        town: order.town,
        postcode: order.Postcode,
        // CORRECTED: Use the collected phone number
        phone: order.phone, 
      },
    };

    // 3. API Call
    try {
      await axios.post("http://localhost:4000/addOrder", finalOrder, {
        headers: { "Content-Type": "application/json" },
      });
      
      toast.success("Order placed successfully!");
      
      // Reset form fields after successful order
      setOrder({
        state: "",
        street: "",
        town: "",
        Postcode: "",
        phone: "",
      });
      
      // Refresh cart to show it's empty
      fetch_cart(); 
    } catch (err) {
      console.error(err);
      toast.error("Failed to place order! Check server connection.");
    }
  };

  // If cart is empty, show a message
  if (cartProduct.length === 0 && userLogined) {
    return (
        <>
            <Navbar />
            	<div class="page-title-area">
					<div class="breadcrumb-wrapper" style={{ backgroundImage: "url(../../../public/assets/img/page-title/page-title-bg.jpg)" }}>
						<div class="container  text-center">
							<div class="breadcrumb-content text-lg-start text-center">
								<h2 class="breadcrumb-title">Chackput</h2>
								<ul class="breadcumb-menu">
									<li><a href="index.html">Home</a></li>
									<li><a href="#">Pages</a></li>
									<li><a href="#">Chackout</a></li>
								</ul>
						 
							</div>
						</div>
					
					</div>
		   </div>
            <div className="container py-5 text-center">
                <h2>Your Cart is Empty</h2>
                <p>Please add some products before checking out.</p>
            </div>
            <Footer />
        </>
    );
  }


  // --- Render ---
  return (
    <>
      <Navbar />
      <ToastContainer position="top-center" autoClose={3000} />

      {/* Page Title Area */}
    		<div class="page-title-area">
					<div class="breadcrumb-wrapper" style={{ backgroundImage: "url(../../../public/assets/img/page-title/page-title-bg.jpg)" }}>
						<div class="container  text-center">
							<div class="breadcrumb-content text-lg-start text-center">
								<h2 class="breadcrumb-title">Chackput</h2>
								<ul class="breadcumb-menu">
									<li><a href="index.html">Home</a></li>
									<li><a href="#">Pages</a></li>
									<li><a href="#">Chackput</a></li>
								</ul>
						 
							</div>
						</div>
					
					</div>
		   </div>

      {/* Checkout Form Section */}
      <div>
        <form onSubmit={placeOrder}>
          <section className="ftco-section">
            <div className="container">
              <div className="row justify-content-center">
                
                {/* Billing Details (Left Column) */}
                <div className="col-xl-7">
                  <div className="billing-form">
                    <h3 className="mb-4 billing-heading">Billing Details</h3>
                    <div className="row align-items-end">
                      
                      {/* Name (Read-only) */}
                      <div className="col-md-12">
                        <div className="form-group">
                          <label>Name</label>
                          <input
                            type="text"
                            className="form-control"
                            value={reg.first_name || ""} // Display user's fetched name
                            readOnly
                          />
                        </div>
                      </div>

                      {/* State / Country */}
                      <div className="col-md-12">
                        <div className="form-group">
                          <label>State / Country</label>
                          <select
                            name="state"
                            className="form-control"
                            onChange={inputHandle}
                            value={order.state}
                          >
                            <option value="">Select</option>
                            <option value="France">France</option>
                            <option value="Italy">Italy</option>
                            <option value="Philippines">Philippines</option>
                            <option value="South Korea">South Korea</option>
                            <option value="Hongkong">Hongkong</option>
                            <option value="Japan">Japan</option>
                          </select>
                          {errors.state && (
                            <span className="text-danger">{errors.state}</span>
                          )}
                        </div>
                      </div>

                      {/* Street Address */}
                      <div className="col-md-6">
                        <div className="form-group">
                          <label>Street Address</label>
                          <input
                            name="street"
                            onChange={inputHandle}
                            value={order.street}
                            type="text"
                            className="form-control"
                            placeholder="House number and street name"
                          />
                          {errors.street && (
                            <span className="text-danger">{errors.street}</span>
                          )}
                        </div>
                      </div>

                      {/* Town / City */}
                      <div className="col-md-6">
                        <div className="form-group">
                          <label>Town / City</label>
                          <input
                            type="text"
                            className="form-control"
                            name="town"
                            onChange={inputHandle}
                            value={order.town}
                          />
                          {errors.town && (
                            <span className="text-danger">{errors.town}</span>
                          )}
                        </div>
                      </div>

                      {/* Postcode / ZIP */}
                      <div className="col-md-6">
                        <div className="form-group">
                          <label>Postcode / ZIP *</label>
                          <input
                            type="text"
                            name="Postcode"
                            onChange={inputHandle}
                            className="form-control"
                            value={order.Postcode}
                          />
                          {errors.Postcode && (
                            <span className="text-danger">{errors.Postcode}</span>
                          )}
                        </div>
                      </div>
                      
                      {/* Phone Number (New Field) */}
                      <div className="col-md-6">
                        <div className="form-group">
                          <label>Phone Number *</label>
                          <input
                            type="text"
                            name="phone"
                            onChange={inputHandle}
                            className="form-control"
                            value={order.phone}
                            placeholder="e.g. 03001234567"
                          />
                          {errors.phone && (
                            <span className="text-danger">{errors.phone}</span>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Cart Summary and Payment (Right Column) */}
                <div className="col-xl-5">
                  <div className="row mt-5 pt-3">
                    <div className="col-md-12 d-flex mb-5">
                      <div className="cart-detail cart-total p-3 p-md-4">
                        <h3 className="billing-heading mb-4">Cart Total</h3>
                        <p className="d-flex">
                          <span>Subtotal</span>
                          <span>${totals.toFixed(2)}</span>
                        </p> 
                        <p className="d-flex">
                          <span>Delivery</span>
                          <span>$0.00</span>
                        </p>
                        <p className="d-flex">
                          <span>Discount</span>
                          <span>$3.00</span>
                        </p>
                        <hr />
                        <h3 className="d-flex total-price">
                          <span>Total </span>
                          {/* Note: I'm not subtracting the $3.00 discount here, only showing subtotal */}
                          <span>$ {totals.toFixed(2)}</span> 
                        </h3>
                      </div>
                    </div>

                    <div className="col-md-12">
                      <div className="cart-detail p-3 p-md-4">
                        <h3 className="billing-heading mb-4">Payment Method</h3>
                        <p>
                          <button
                            type="submit"
                            className="btn btn-primary py-3 px-4"
                          >
                            Place an order
                          </button>
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </form>
      </div>

      <Footer />
    </>
  );
};

export default Checkout;