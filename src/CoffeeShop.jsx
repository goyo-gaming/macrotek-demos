import React, { useState } from 'react'; // Added useState hook
import { Link } from 'react-router-dom';

const CoffeeShop = () => {
  // 1. STATE FOR THE DEMO POP-UP
  const [showModal, setShowModal] = useState(false);

  const specials = [
    { id: 1, title: "Morning Brew", img: "/imgs/coffeshop-res/thumb1.jpg" },
    { id: 2, title: "Fresh Croissant", img: "/imgs/coffeshop-res/thumb3.jpg" },
    { id: 3, title: "Bean Bag", img: "/imgs/coffeshop-res/thumb2.jpg" }
  ];

  const galleryImages = [
    { id: 1, src: "/imgs/coffeshop-res/c1.jpg", caption: "The Perfect Pour" },
    { id: 2, src: "/imgs/coffeshop-res/c2.jpg", caption: "Cozy Corners" },
    { id: 3, src: "/imgs/coffeshop-res/c3.jpg", caption: "Barista Magic" },
    { id: 4, src: "/imgs/coffeshop-res/c4.jpg", caption: "Daily Grind" },
    { id: 5, src: "/imgs/coffeshop-res/c5.jpg", caption: "Shared Moments" }
  ];

  // 2. HANDLER FOR FORM SUBMISSION
  const handleBooking = (e) => {
    e.preventDefault(); // Stop page reload
    setShowModal(true); // Show the pop-up
  };

  return (
    <div className="coffee-theme" style={{position: 'relative'}}>
      
      {/* 1. NAVIGATION BAR */}
      <nav className="navbar navbar-expand-xl navbar-dark fixed-top" style={{backgroundColor: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(5px)'}}>
        <div className="container-fluid px-4 px-xxl-5">
          <Link className="navbar-brand fw-bold fs-3" to="/coffee-shop">
            <i className="bi bi-cup-hot me-2"></i>Java Jive
          </Link>
          <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#coffeeNav">
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="coffeeNav">
            <ul className="navbar-nav ms-auto mb-2 mb-xl-0 text-uppercase small fw-bold align-items-xl-center gap-3 text-nowrap">
              <li className="nav-item"><Link className="nav-link" to="/coffee-shop">Home</Link></li>
              <li className="nav-item dropdown">
                <a className="nav-link dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown">Menu</a>
                <ul className="dropdown-menu">
                  <li><a className="dropdown-item" href="#">Coffee</a></li>
                  <li><a className="dropdown-item" href="#">Non-coffee / Tea</a></li>
                  <li><a className="dropdown-item" href="#">Pastries / Snacks</a></li>
                </ul>
              </li>
              <li className="nav-item dropdown">
                <a className="nav-link dropdown-toggle" href="#about" role="button" data-bs-toggle="dropdown">About Us</a>
                <ul className="dropdown-menu">
                  <li><a className="dropdown-item" href="#about">Our Story</a></li>
                  <li><a className="dropdown-item" href="#about">Our Beans</a></li>
                  <li><a className="dropdown-item" href="#about">Our Process</a></li>
                </ul>
              </li>
              <li className="nav-item"><a className="nav-link" href="#gallery">Gallery</a></li>
              <li className="nav-item"><a className="nav-link" href="#specials">Promos & Specials</a></li>
              <li className="nav-item"><a className="nav-link" href="#location">Location & Hours</a></li>
              <li className="nav-item"><a className="nav-link" href="#contact">Contact Us</a></li>
              <li className="nav-item">
                <Link className="btn btn-warning text-dark rounded-pill px-4 ms-xl-2" to="/">
                  <i className="bi bi-arrow-left me-1"></i> Demos
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      {/* 2. VIDEO HERO SECTION */}
      <header style={{ position: 'relative', height: '100vh', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', zIndex: 0, pointerEvents: 'none' }}>
          <iframe 
            src="https://www.youtube.com/embed/Nu8kIIL-CDA?autoplay=1&mute=1&controls=0&loop=1&playlist=Nu8kIIL-CDA&showinfo=0&modestbranding=1" 
            title="Coffee Video"
            style={{ width: '100vw', height: '56.25vw', minHeight: '100vh', minWidth: '177.77vh', position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%) scale(1.5)' }}
            frameBorder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
          />
        </div>
        <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', backgroundColor: 'rgba(62, 39, 35, 0.5)', zIndex: 1 }}></div>
        <div className="container h-100 d-flex flex-column justify-content-center align-items-center text-center position-relative" style={{zIndex: 2}}>
          <h1 className="display-1 fw-bold mb-4">Experience the Roast</h1>
          <p className="lead fs-3 mb-5">Ethically sourced. Expertly brewed. Pure passion.</p>
          <a href="#specials" className="btn btn-warning btn-lg rounded-pill px-5 py-3 fw-bold">Order Now</a>
        </div>
      </header>

      {/* 3. PROMOS & SPECIALS SECTION */}
      <div id="specials" className="container py-5">
        <h2 className="text-center mb-5 display-5 fw-bold text-white-50">Promos & Specials</h2>
        <div className="row g-4 justify-content-center">
          {specials.map((item) => (
            <div key={item.id} className="col-12 col-md-4">
              <div className="card h-100 border-0 shadow-lg bg-dark text-white overflow-hidden">
                <div style={{ height: '250px', overflow: 'hidden' }}>
                  <img src={item.img} alt={item.title} className="w-100 h-100" style={{ objectFit: 'cover', transition: 'transform 0.5s ease' }} onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.1)'} onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'} />
                </div>
                <div className="card-body text-center">
                  <h5 className="card-title fw-bold">{item.title}</h5>
                  <p className="card-text text-white-50 small">Freshly prepared just for you.</p>
                  <button className="btn btn-sm btn-outline-warning rounded-pill px-4">Order Now</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 4. ABOUT US SECTION */}
      <div id="about" className="py-5 py-lg-6" style={{backgroundColor: 'rgba(255,255,255,0.03)'}}>
        <div className="container">
          <div className="row align-items-center gx-5 gy-5 justify-content-between">
            <div className="col-12 col-lg-5">
              <img src="/imgs/coffeshop-res/aboutus.jpg" alt="About Java Jive" className="img-fluid rounded-3 shadow-lg" style={{width: '100%', objectFit: 'cover'}} />
            </div>
            <div className="col-12 col-lg-6 text-white">
              <h2 className="display-3 fw-light mb-4">Our Passion, <span className="fw-bold text-warning">Your Cup.</span></h2>
              <p className="lead text-white-50 mb-5 ls-1">At Java Jive, coffee is more than a drink—it’s a ritual, a craft, and a connection.</p>
              <div className="d-grid gap-4">
                <div>
                  <h4 className="fw-bold h5 mb-2 text-warning"><i className="bi bi-clock-history me-2"></i>Our Story</h4>
                  <p className="text-white-50 ps-4 border-start border-warning border-opacity-25">Founded in 2010 as a humble street cart, we've grown into a hub driven by a simple mission: serving the perfect pour.</p>
                </div>
                <div>
                  <h4 className="fw-bold h5 mb-2 text-warning"><i className="bi bi-globe-americas me-2"></i>Our Beans</h4>
                  <p className="text-white-50 ps-4 border-start border-warning border-opacity-25">We source the top 1% of Arabica directly from farmers, ensuring fair wages and unmatched quality.</p>
                </div>
                <div>
                  <h4 className="fw-bold h5 mb-2 text-warning"><i className="bi bi-fire me-2"></i>Our Process</h4>
                  <p className="text-white-50 ps-4 border-start border-warning border-opacity-25">Small-batch roasting on vintage Probat machines unlocks unique flavor notes, roasted daily for freshness.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 5. GALLERY CAROUSEL SECTION */}
      <div id="gallery" className="py-5 bg-black bg-opacity-25">
        <div className="container">
          <h2 className="text-center mb-5 display-5 fw-bold text-white-50">Gallery</h2>
          <div className="row justify-content-center">
            <div className="col-lg-10">
              <div id="javaCarousel" className="carousel slide shadow-lg rounded-3 overflow-hidden" data-bs-ride="carousel" data-bs-interval="4000">
                <div className="carousel-indicators">
                  {galleryImages.map((_, index) => (
                    <button key={index} type="button" data-bs-target="#javaCarousel" data-bs-slide-to={index} className={index === 0 ? "active" : ""} aria-current={index === 0 ? "true" : "false"} aria-label={`Slide ${index + 1}`}></button>
                  ))}
                </div>
                <div className="carousel-inner">
                  {galleryImages.map((img, index) => (
                    <div key={img.id} className={`carousel-item ${index === 0 ? "active" : ""}`}>
                      <div style={{ height: 'clamp(350px, 50vh, 600px)', width: '100%' }}>
                        <img src={img.src} className="d-block w-100 h-100" alt={img.caption} style={{ objectFit: 'cover' }} />
                      </div>
                      <div className="carousel-caption d-none d-md-block bg-dark bg-opacity-50 rounded-pill py-2 px-4 mb-4 mx-auto" style={{maxWidth: 'fit-content'}}>
                        <h5 className="m-0 text-warning fw-bold">{img.caption}</h5>
                      </div>
                    </div>
                  ))}
                </div>
                <button className="carousel-control-prev" type="button" data-bs-target="#javaCarousel" data-bs-slide="prev">
                  <span className="carousel-control-prev-icon" aria-hidden="true"></span>
                  <span className="visually-hidden">Previous</span>
                </button>
                <button className="carousel-control-next" type="button" data-bs-target="#javaCarousel" data-bs-slide="next">
                  <span className="carousel-control-next-icon" aria-hidden="true"></span>
                  <span className="visually-hidden">Next</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 6. LOCATION & HOURS SECTION */}
      <div id="location" className="py-5" style={{ backgroundColor: 'rgba(0, 0, 0, 0.4)' }}>
        <div className="container">
          <div className="row g-5 align-items-center">
            <div className="col-lg-6">
              <div className="ratio ratio-4x3 shadow-lg rounded-3 overflow-hidden border border-warning border-opacity-25">
                <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d62210.82523298157!2d123.70889243125674!3d13.143644029314945!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x33a101614838f971%3A0x6c6328362725e227!2sLegazpi%20City%2C%20Albay!5e0!3m2!1sen!2sph!4v1709536000000!5m2!1sen!2sph" style={{border:0}} allowFullScreen="" loading="lazy" referrerPolicy="no-referrer-when-downgrade" title="Java Jive Location"></iframe>
              </div>
            </div>
            <div className="col-lg-6 text-white">
              <h2 className="display-5 fw-bold mb-4 text-warning">Visit Us</h2>
              <p className="lead text-white-50 mb-4">Come for the coffee, stay for the vibe. We are located in the heart of the city, providing a perfect escape from the daily grind.</p>
              <div className="d-flex flex-column gap-4">
                <div className="d-flex align-items-start">
                  <div className="bg-warning text-dark rounded-circle p-3 me-3 d-flex align-items-center justify-content-center" style={{width: '50px', height: '50px'}}><i className="bi bi-geo-alt-fill fs-5"></i></div>
                  <div><h5 className="fw-bold mb-1">Our Location</h5><p className="mb-0 text-white-50">123 Coffee Bean Avenue<br/>Legazpi City, Bicol, Philippines</p></div>
                </div>
                <div className="d-flex align-items-start">
                  <div className="bg-warning text-dark rounded-circle p-3 me-3 d-flex align-items-center justify-content-center" style={{width: '50px', height: '50px'}}><i className="bi bi-clock-fill fs-5"></i></div>
                  <div>
                    <h5 className="fw-bold mb-1">Opening Hours</h5>
                    <ul className="list-unstyled text-white-50 mb-0">
                      <li className="d-flex justify-content-between gap-4"><span>Mon - Fri:</span> <span>7:00 AM - 9:00 PM</span></li>
                      <li className="d-flex justify-content-between gap-4"><span>Sat - Sun:</span> <span>8:00 AM - 10:00 PM</span></li>
                    </ul>
                  </div>
                </div>
                <div className="d-flex align-items-start">
                  <div className="bg-warning text-dark rounded-circle p-3 me-3 d-flex align-items-center justify-content-center" style={{width: '50px', height: '50px'}}><i className="bi bi-telephone-fill fs-5"></i></div>
                  <div><h5 className="fw-bold mb-1">Contact Us</h5><p className="mb-0 text-white-50">+63 912 345 6789<br/>hello@javajivedemo.com</p></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 7. CONTACT & BOOKING CTA SECTION */}
      <div id="contact" className="py-5" style={{ background: 'linear-gradient(to bottom, rgba(0,0,0,0.8), rgba(62, 39, 35, 1))' }}>
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-8">
              <div className="text-center mb-5">
                <h2 className="display-5 fw-bold text-warning">Reserve Your Spot</h2>
                <p className="lead text-white-50">Planning a meeting or a quiet afternoon? Let us know you're coming.</p>
              </div>

              {/* The Form Card */}
              <div className="card border-0 shadow-lg" style={{backgroundColor: 'rgba(255, 255, 255, 0.05)', backdropFilter: 'blur(10px)'}}>
                <div className="card-body p-4 p-md-5">
                  <form onSubmit={handleBooking}>
                    <div className="row g-3">
                      <div className="col-md-6">
                        <div className="form-floating">
                          <input type="text" className="form-control bg-transparent text-white border-secondary" id="nameInput" placeholder="Your Name" required />
                          <label htmlFor="nameInput" className="text-white-50">Your Name</label>
                        </div>
                      </div>
                      <div className="col-md-6">
                        <div className="form-floating">
                          <input type="email" className="form-control bg-transparent text-white border-secondary" id="emailInput" placeholder="name@example.com" required />
                          <label htmlFor="emailInput" className="text-white-50">Email Address</label>
                        </div>
                      </div>
                      <div className="col-md-6">
                        <div className="form-floating">
                          <input type="datetime-local" className="form-control bg-transparent text-white border-secondary" id="dateInput" required />
                          <label htmlFor="dateInput" className="text-white-50">Date & Time</label>
                        </div>
                      </div>
                      <div className="col-md-6">
                        <div className="form-floating">
                          <select className="form-select bg-transparent text-white border-secondary" id="guestInput" aria-label="Select guests">
                            <option className="text-dark" value="1">1 Person</option>
                            <option className="text-dark" value="2">2 People</option>
                            <option className="text-dark" value="3">3 People</option>
                            <option className="text-dark" value="4+">4+ People</option>
                          </select>
                          <label htmlFor="guestInput" className="text-white-50">Number of Guests</label>
                        </div>
                      </div>
                      <div className="col-12">
                        <div className="form-floating">
                          <textarea className="form-control bg-transparent text-white border-secondary" placeholder="Leave a comment here" id="messageInput" style={{height: '120px'}}></textarea>
                          <label htmlFor="messageInput" className="text-white-50">Special Requests (Optional)</label>
                        </div>
                      </div>
                      <div className="col-12 text-center mt-4">
                        <button type="submit" className="btn btn-warning btn-lg rounded-pill px-5 py-3 fw-bold shadow-sm">
                          <i className="bi bi-calendar-check me-2"></i> Confirm Booking
                        </button>
                      </div>
                    </div>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="text-center py-4 text-white-50 small">
        <p>© 2024 Macrotek Digital Solutions Demo. All rights reserved.</p>
      </footer>

      {/* 8. CUSTOM DEMO MODAL (POP-UP) */}
      {/* Conditionally rendered based on 'showModal' state */}
      {showModal && (
        <>
          {/* The Backdrop */}
          <div className="modal-backdrop fade show"></div>
          
          {/* The Modal */}
          <div className="modal fade show d-block" tabIndex="-1" role="dialog">
            <div className="modal-dialog modal-dialog-centered">
              <div className="modal-content text-dark border-0 shadow-lg">
                <div className="modal-header bg-warning border-0">
                  <h5 className="modal-title fw-bold"><i className="bi bi-info-circle-fill me-2"></i>Demo Mode</h5>
                  <button type="button" className="btn-close" onClick={() => setShowModal(false)}></button>
                </div>
                <div className="modal-body p-4 text-center">
                  <p className="lead mb-4">This is a demo storefront simulation. No actual booking has been made.</p>
                  <hr />
                  <p className="fw-bold mb-2">Need a digital solution like this?</p>
                  <p className="mb-4">Visit <a href="https://macrotekdigitalsolutions.com" target="_blank" rel="noreferrer" className="link-primary fw-bold">macrotekdigitalsolutions.com</a><br/>or call us at <a href="tel:09563355850" className="link-dark fw-bold">0956 335 5850</a></p>
                  <button type="button" className="btn btn-dark rounded-pill px-4" onClick={() => setShowModal(false)}>Understood</button>
                </div>
              </div>
            </div>
          </div>
        </>
      )}

    </div>
  );
};

export default CoffeeShop;