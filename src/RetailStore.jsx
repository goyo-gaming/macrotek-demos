import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const RetailStore = () => {
  // --- STATE MANAGEMENT ---
  const [isNavCollapsed, setIsNavCollapsed] = useState(true);
  const [cart, setCart] = useState([]); 
  const [showCartModal, setShowCartModal] = useState(false); 
  const [orderPlaced, setOrderPlaced] = useState(false); 

  const handleNavCollapse = () => setIsNavCollapsed(!isNavCollapsed);

  // --- ACTIONS ---
  
  // Add item to cart
  const addToCart = (product) => {
    setCart([...cart, product]);
  };

  // Calculate Total Price
  const cartTotal = cart.reduce((total, item) => total + item.price, 0);

  // Handle Form Submit
  const handlePlaceOrder = (e) => {
    e.preventDefault(); 
    setOrderPlaced(true); 
  };

  // Close Modal and Reset
  const closeCart = () => {
    setShowCartModal(false);
    if (orderPlaced) {
      setCart([]); 
      setOrderPlaced(false); 
    }
  };

  // --- DATA ---
  const categories = [
    { id: 1, title: "Women's Collection", img: "/imgs/coffeshop-res/rt1.jpg", size: "col-md-6" },
    { id: 2, title: "Men's Collection", img: "/imgs/coffeshop-res/rt2.jpg", size: "col-md-6" },
    { id: 3, title: "Accessories", img: "/imgs/coffeshop-res/r1.jpg", size: "col-md-4" },
    { id: 4, title: "Footwear", img: "/imgs/coffeshop-res/r2.jpg", size: "col-md-4" },
    { id: 5, title: "Sportswear", img: "/imgs/coffeshop-res/r3.jpg", size: "col-md-4" },
  ];

  // WOZ: UPDATED PRICES TO REALISTIC PESO VALUES
  const bestsellers = [
    { 
      id: 101, 
      name: "Urban Hoodie", 
      img: "/imgs/coffeshop-res/rt2.jpg", 
      price: 899.00, 
      oldPrice: 1400.00, 
      discount: 35, 
      desc: "Soft cotton blend with adjustable hood." 
    },
    { 
      id: 102, 
      name: "Classic Tote", 
      img: "/imgs/coffeshop-res/r1.jpg", 
      price: 450.00, 
      oldPrice: 600.00, 
      discount: 25, 
      desc: "Spacious interior with durable leather handles." 
    },
    { 
      id: 103, 
      name: "Running Pro", 
      img: "/imgs/coffeshop-res/r3.jpg", 
      price: 2499.00, 
      oldPrice: 3500.00, 
      discount: 28, 
      desc: "Lightweight mesh for maximum breathability." 
    },
    { 
      id: 104, 
      name: "Canvas Sneakers", 
      img: "/imgs/coffeshop-res/r2.jpg", 
      price: 1200.00, 
      oldPrice: 1600.00, 
      discount: 25, 
      desc: "Casual style for everyday comfort." 
    },
    { 
      id: 105, 
      name: "Summer Dress", 
      img: "/imgs/coffeshop-res/rt1.jpg", 
      price: 850.00, 
      oldPrice: 1500.00, 
      discount: 43, 
      desc: "Floral print with breathable fabric." 
    },
  ];

  return (
    <div className="retail-theme position-relative">
      
      {/* 1. TOP BAR (Updated to Peso Threshold) */}
      <div className="bg-danger text-white text-center py-2 small fw-bold tracking-wide">
        FREE SHIPPING on orders over ₱1,500 | Use Code: XYZNEW
      </div>

      {/* 2. MAIN NAVIGATION */}
      <nav className="navbar navbar-expand-xl navbar-light bg-white shadow-sm sticky-top py-3">
        <div className="container-xxl px-4">
          <Link className="navbar-brand fw-bold fs-3 text-danger me-5" to="/retail-store">
            <i className="bi bi-bag-heart-fill me-2"></i>XYZ Store
          </Link>

          <button className="navbar-toggler border-0 focus-ring" type="button" onClick={handleNavCollapse}>
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className={`${isNavCollapsed ? 'collapse' : ''} navbar-collapse`} id="xyzNav">
            <ul className="navbar-nav mx-auto mb-2 mb-xl-0 fw-bold text-uppercase small gap-4 align-items-center">
              <li className="nav-item"><Link className="nav-link text-dark" to="/retail-store">Home</Link></li>
              <li className="nav-item dropdown">
                <a className="nav-link dropdown-toggle text-dark" href="#" role="button" data-bs-toggle="dropdown">Shop</a>
                <ul className="dropdown-menu border-0 shadow-lg mt-3 rounded-0">
                  <li><a className="dropdown-item py-2" href="#categories">Categories</a></li>
                  <li><a className="dropdown-item py-2" href="#bestsellers">Best Sellers</a></li>
                  <li><hr className="dropdown-divider"/></li>
                  <li><a className="dropdown-item text-danger fw-bold py-2" href="#new">New Arrivals</a></li>
                </ul>
              </li>
              <li className="nav-item"><a className="nav-link text-dark" href="#about">About</a></li>
              <li className="nav-item dropdown">
                <a className="nav-link dropdown-toggle text-danger" href="#" role="button" data-bs-toggle="dropdown">Promotions</a>
                <ul className="dropdown-menu border-0 shadow-lg mt-3 rounded-0">
                  <li><a className="dropdown-item fw-bold text-danger py-2" href="#sale">Big Sale</a></li>
                </ul>
              </li>
              <li className="nav-item"><a className="nav-link text-dark" href="#reviews">Reviews</a></li>
              <li className="nav-item"><a className="nav-link text-dark" href="#faq">FAQ</a></li>
              <li className="nav-item"><a className="nav-link text-dark" href="#contact">Contact</a></li>
            </ul>

            <div className="d-flex align-items-center gap-3 mt-3 mt-xl-0 justify-content-center justify-content-xl-end">
              <a href="#" className="text-dark fs-5 p-2"><i className="bi bi-search"></i></a>
              
              {/* Cart Icon */}
              <a 
                href="#" 
                className="text-dark fs-5 p-2 position-relative me-2"
                onClick={(e) => { e.preventDefault(); setShowCartModal(true); }}
              >
                <i className="bi bi-cart3"></i>
                <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger" style={{fontSize: '0.6rem'}}>
                  {cart.length}
                </span>
              </a>
              
              <Link className="btn btn-outline-danger btn-sm rounded-pill px-4 fw-bold" to="/">All Demos</Link>
            </div>
          </div>
        </div>
      </nav>

      {/* 3. HERO HEADER */}
      <header className="bg-light py-5 position-relative overflow-hidden">
        <div className="position-absolute top-0 end-0 translate-middle-y bg-danger opacity-10 rounded-circle" style={{width: '600px', height: '600px', filter: 'blur(50px)'}}></div>
        <div className="container py-5 position-relative">
          <div className="row align-items-center min-vh-50">
            <div className="col-lg-6 order-2 order-lg-1 pt-4 pt-lg-0">
              <h5 className="text-danger fw-bold text-uppercase mb-3 ls-2">Summer Collection 2025</h5>
              <h1 className="display-3 fw-bolder mb-3 text-dark lh-1">Style Redefined. <br/><span className="text-danger">Unbeatable Prices.</span></h1>
              <p className="lead text-secondary mb-5 pe-lg-5">Discover the latest trends in fashion, electronics, and home decor. Quality you can trust, at prices you'll love.</p>
              <div className="d-flex gap-3 flex-wrap">
                <button className="btn btn-danger btn-lg rounded-pill px-5 shadow-sm">Shop Now</button>
                <button className="btn btn-outline-dark btn-lg rounded-pill px-5">View Lookbook</button>
              </div>
            </div>
            <div className="col-lg-6 order-1 order-lg-2 text-center">
               <div className="position-relative d-inline-block">
                  <div className="bg-white shadow-lg p-5 rounded-circle d-flex align-items-center justify-content-center" style={{width: '400px', height: '400px'}}>
                    <i className="bi bi-bag-heart text-danger" style={{fontSize: '10rem'}}></i>
                  </div>
                  <div className="position-absolute top-0 end-0 bg-dark text-white p-3 rounded-circle shadow-lg d-flex flex-column align-items-center justify-content-center" style={{width: '100px', height: '100px', transform: 'rotate(15deg)'}}>
                    <span className="fw-bold small">UP TO</span>
                    <span className="fw-bolder fs-4">50%</span>
                    <span className="fw-bold small">OFF</span>
                  </div>
               </div>
            </div>
          </div>
        </div>
      </header>

      {/* 4. SHOP BY CATEGORY */}
      <section id="categories" className="py-5">
        <div className="container py-4">
          <div className="text-center mb-5">
            <h2 className="display-5 fw-bold text-dark">Shop by Category</h2>
            <p className="text-muted">Explore our curated collections designed just for you.</p>
          </div>
          <div className="row g-4">
            {categories.map((cat) => (
              <div key={cat.id} className={cat.size}>
                <div className="card border-0 text-white shadow-sm overflow-hidden" style={{cursor: 'pointer'}}>
                  <img 
                    src={cat.img} 
                    className="card-img w-100" 
                    alt={cat.title} 
                    style={{
                      height: cat.size === 'col-md-4' ? '280px' : '550px', 
                      objectFit: 'cover',
                      objectPosition: 'top center',
                      filter: 'contrast(1.1)',
                      transition: 'transform 0.5s ease'
                    }}
                    onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.03)'}
                    onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}
                  />
                  <div className="card-img-overlay d-flex flex-column justify-content-end p-4" 
                       style={{background: 'linear-gradient(to top, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0.2) 50%, transparent 100%)'}}>
                    <h3 className="card-title fw-bold mb-0 display-6">{cat.title}</h3>
                    <p className="card-text text-white-50 small mb-2">New Arrivals</p>
                    <div><span className="btn btn-sm btn-light rounded-pill px-4 fw-bold mt-2">Shop Now</span></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. BEST SELLERS */}
      <section id="bestsellers" className="py-5 bg-light">
        <div className="container py-4">
          <div className="text-center mb-5">
            <h5 className="text-danger fw-bold text-uppercase ls-2">Top Rated</h5>
            <h2 className="display-5 fw-bold text-dark">Best Sellers</h2>
          </div>
          <div className="row row-cols-1 row-cols-sm-2 row-cols-lg-5 g-4">
            {bestsellers.map((product) => (
              <div key={product.id} className="col">
                <div className="card h-100 border-0 shadow-sm">
                  <div className="position-absolute top-0 start-0 m-3">
                    <span className="badge bg-danger rounded-pill px-3 py-2">-{product.discount}% OFF</span>
                  </div>
                  <div className="overflow-hidden bg-white text-center p-0" style={{height: '220px'}}>
                    <img 
                      src={product.img} 
                      className="img-fluid h-100 w-100" 
                      alt={product.name} 
                      style={{objectFit: 'cover'}}
                    />
                  </div>
                  <div className="card-body d-flex flex-column">
                    <h5 className="card-title fw-bold">{product.name}</h5>
                    <p className="card-text text-muted small flex-grow-1">{product.desc}</p>
                    {/* WOZ: Updated to PESO symbol (₱) */}
                    <div className="mb-3 d-flex align-items-center">
                      <span className="text-decoration-line-through text-muted small me-2">₱{product.oldPrice.toLocaleString()}</span>
                      <span className="text-danger fw-bold fs-5">₱{product.price.toLocaleString()}</span>
                    </div>
                    <button 
                      className="btn btn-outline-dark rounded-pill w-100 fw-bold"
                      onClick={() => addToCart(product)}
                    >
                      <i className="bi bi-cart-plus me-2"></i>Buy Me
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-dark text-white py-4 mt-5">
        <div className="container text-center">
          <p className="mb-0 small opacity-50">&copy; 2025 XYZ Online Store Demo. All rights reserved.</p>
        </div>
      </footer>


      {/* --- CART MODAL POPUP --- */}
      {showCartModal && (
        <>
          <div className="modal-backdrop show" style={{opacity: 0.5}}></div>
          
          <div className="modal d-block" tabIndex="-1">
            <div className="modal-dialog modal-dialog-centered modal-lg">
              <div className="modal-content border-0 shadow-lg">
                
                <div className="modal-header bg-danger text-white">
                  <h5 className="modal-title fw-bold">
                    <i className="bi bi-cart3 me-2"></i>
                    {orderPlaced ? "Order Confirmation" : "Your Shopping Cart"}
                  </h5>
                  <button type="button" className="btn-close btn-close-white" onClick={closeCart}></button>
                </div>

                <div className="modal-body p-4">
                  {orderPlaced ? (
                    <div className="text-center py-5">
                      <div className="mb-4">
                         <i className="bi bi-check-circle-fill text-success" style={{fontSize: '5rem'}}></i>
                      </div>
                      <h2 className="fw-bold mb-3">Order Simulation Complete!</h2>
                      <p className="lead text-muted mb-4">
                        This is a demo storefront simulation. No actual order has been made.
                      </p>
                      <div className="alert alert-light border border-secondary border-opacity-25 p-4 rounded-3 d-inline-block">
                        <p className="fw-bold mb-2">Need a digital solution like this?</p>
                        <p className="mb-1">Visit <a href="https://macrotekdigitalsolutions.com" target="_blank" className="link-danger fw-bold">macrotekdigitalsolutions.com</a></p>
                        <p className="mb-0">or call us at <span className="fw-bold text-dark">0956 335 5850</span></p>
                      </div>
                    </div>
                  ) : (
                    <div className="row">
                      {/* Left: Cart Items */}
                      <div className="col-lg-6 border-end">
                        <h6 className="fw-bold mb-3 text-secondary">Items in Cart ({cart.length})</h6>
                        
                        {cart.length === 0 ? (
                          <div className="text-center py-5 text-muted">
                            <i className="bi bi-basket3 display-1 mb-3 d-block opacity-25"></i>
                            Your cart is currently empty.
                          </div>
                        ) : (
                          <div className="bg-light p-3 rounded mb-3" style={{maxHeight: '300px', overflowY: 'auto'}}>
                             {cart.map((item, index) => (
                               <div key={index} className="d-flex gap-3 mb-3 bg-white p-2 rounded shadow-sm align-items-center">
                                  <img src={item.img} alt="" className="rounded" width="50" height="50" style={{objectFit:'cover'}} />
                                  <div className="small flex-grow-1">
                                    <div className="fw-bold">{item.name}</div>
                                    {/* WOZ: Updated to PESO symbol (₱) */}
                                    <div className="text-muted">₱{item.price.toLocaleString()}</div>
                                  </div>
                               </div>
                             ))}
                          </div>
                        )}
                        
                        <div className="d-flex justify-content-between align-items-center pt-3 border-top">
                          <span className="fw-bold h5 mb-0">Total:</span>
                          {/* WOZ: Updated to PESO symbol (₱) */}
                          <span className="fw-bold h4 text-danger mb-0">₱{cartTotal.toLocaleString()}</span>
                        </div>
                      </div>

                      {/* Right: Checkout Form */}
                      <div className="col-lg-6 ps-lg-4 mt-4 mt-lg-0">
                        <h6 className="fw-bold mb-3 text-secondary">Checkout Details</h6>
                        <form onSubmit={handlePlaceOrder}>
                          <div className="mb-3">
                            <label className="form-label small fw-bold">Full Name</label>
                            <input type="text" className="form-control" placeholder="Juan Dela Cruz" required />
                          </div>
                          <div className="mb-3">
                            <label className="form-label small fw-bold">Mobile Number</label>
                            <input type="tel" className="form-control" placeholder="09XX XXX XXXX" required />
                          </div>
                          <div className="mb-3">
                            <label className="form-label small fw-bold">Email Address</label>
                            <input type="email" className="form-control" placeholder="name@example.com" required />
                          </div>
                          <div className="mb-3">
                            <label className="form-label small fw-bold">Delivery Address</label>
                            <textarea className="form-control" rows="2" placeholder="Street, City, Province" required></textarea>
                          </div>
                          
                          <button 
                            type="submit" 
                            className="btn btn-dark w-100 py-2 fw-bold mt-2"
                            disabled={cart.length === 0}
                          >
                            Place Order
                          </button>
                        </form>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </>
      )}

    </div>
  );
};

export default RetailStore;