import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const HotelResort = () => {
  const [isNavCollapsed, setIsNavCollapsed] = useState(true);
  const [currentSlide, setCurrentSlide] = useState(0);

  // --- MODAL STATE ---
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);

  // --- THEME CONFIGURATION ---
  const themeColors = {
    navy: '#0a192f',
    gold: '#D4AF37',
    paleYellow: '#FFFACD',
    white: '#ffffff',
    gradient: 'linear-gradient(90deg, #0a192f 0%, #112240 100%)' 
  };

  // --- DATA ---
  const galleryImages = [
    "/imgs/coffeshop-res/rs1.jpg",
    "/imgs/coffeshop-res/rs2.jpg",
    "/imgs/coffeshop-res/rs3.jpg",
    "/imgs/coffeshop-res/rs4.jpg",
    "/imgs/coffeshop-res/rs5.jpg",
    "/imgs/coffeshop-res/rs6.jpg",
    "/imgs/coffeshop-res/rs7.jpg"
  ];

  const rooms = [
    { id: 1, title: "Deluxe King", price: 8500, capacity: "2 Adults", img: "https://images.unsplash.com/photo-1611892440504-42a792e24d32?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" },
    { id: 2, title: "Ocean Suite", price: 12500, capacity: "2 Adults, 1 Child", img: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" },
    { id: 3, title: "Garden Villa", price: 15000, capacity: "4 Adults", img: "https://images.unsplash.com/photo-1566665797739-1674de7a421a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" },
    { id: 4, title: "Family Loft", price: 18000, capacity: "5 Guests", img: "https://images.unsplash.com/photo-1590490360182-c33d57733427?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" },
    { id: 5, title: "Presidential", price: 45000, capacity: "VIP Access", img: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" }
  ];

  const amenities = [
    { id: 1, title: "Infinity Pool", desc: "Relax in our glass-edged pool merging with the horizon.", icon: "bi-water", img: "https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" },
    { id: 2, title: "Serenity Spa", desc: "World-class treatments to rejuvenate your mind and body.", icon: "bi-stars", img: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" },
    { id: 3, title: "Fine Dining", desc: "Culinary masterpieces crafted by Michelin-star chefs.", icon: "bi-cup-straw", img: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" },
    { id: 4, title: "Fitness Center", desc: "State-of-the-art equipment for your daily workout routine.", icon: "bi-activity", img: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" },
    { id: 5, title: "Private Beach", desc: "Exclusive access to pristine white sands and clear waters.", icon: "bi-umbrella", img: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" },
    { id: 6, title: "Sunset Bar", desc: "Handcrafted cocktails served with a breathtaking view.", icon: "bi-wine", img: "https://images.unsplash.com/photo-1572116469696-31de0f17cc34?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" }
  ];

  // --- ACTIONS ---
  useEffect(() => {
    const slideInterval = setInterval(() => {
      setCurrentSlide((prev) => (prev === galleryImages.length - 1 ? 0 : prev + 1));
    }, 4000); 
    return () => clearInterval(slideInterval);
  }, [galleryImages.length]);

  const goToSlide = (index) => setCurrentSlide(index);

  const handleBookingSubmit = (e) => {
    e.preventDefault(); 
    setShowBookingModal(false); 
    setShowSuccessModal(true); 
  };

  return (
    <div style={{ backgroundColor: '#f4f4f4', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      
      {/* --- CUSTOM CSS STYLES --- */}
      <style>
        {`
          @import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@300;400;500;600&family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400&display=swap');

          .font-heading { fontFamily: 'Playfair Display', serif; }
          .font-body { fontFamily: 'Montserrat', sans-serif; }

          /* Navbar Link Effects */
          .luxe-nav-link {
            color: rgba(255, 255, 255, 0.8) !important;
            font-family: 'Montserrat', sans-serif;
            font-weight: 500;
            font-size: 0.8rem;
            letter-spacing: 2px;
            text-transform: uppercase;
            transition: all 0.4s ease;
            position: relative;
            padding-bottom: 5px;
          }
          .luxe-nav-link:hover {
            color: ${themeColors.gold} !important;
            transform: translateY(-2px);
          }
          .luxe-nav-link::after {
            content: '';
            position: absolute;
            width: 0;
            height: 1px;
            bottom: 0;
            left: 50%;
            background-color: ${themeColors.gold};
            transition: all 0.3s ease;
            transform: translateX(-50%);
          }
          .luxe-nav-link:hover::after {
            width: 100%;
          }
          
          /* Button Shine Effect */
          .btn-book-now {
            background-color: ${themeColors.gold};
            color: ${themeColors.navy};
            transition: all 0.3s ease;
            position: relative;
            overflow: hidden;
            border: 1px solid ${themeColors.gold};
          }
          .btn-book-now:hover {
            background-color: transparent;
            color: ${themeColors.gold};
          }

          /* Carousel Styles */
          .carousel-container {
            position: relative;
            overflow: hidden;
            border-radius: 8px; 
            box-shadow: 0 15px 40px rgba(0,0,0,0.1);
          }
          .carousel-slide {
            transition: transform 1s ease-in-out; 
            height: 500px; 
          }
          @media (max-width: 768px) {
            .carousel-slide {
              height: 300px; 
            }
          }
          .carousel-dot {
            width: 12px;
            height: 12px;
            background-color: rgba(255,255,255,0.4);
            border-radius: 50%;
            cursor: pointer;
            transition: all 0.3s ease;
          }
          .carousel-dot.active {
            background-color: ${themeColors.gold};
            transform: scale(1.2);
          }

          /* Room Card Hover Effect */
          .room-card {
            transition: transform 0.3s ease, box-shadow 0.3s ease;
          }
          .room-card:hover {
            transform: translateY(-10px);
            box-shadow: 0 10px 30px rgba(0,0,0,0.15) !important;
          }

          /* Amenity Card Styling */
          .amenity-icon-box {
            width: 60px;
            height: 60px;
            background-color: ${themeColors.navy};
            color: ${themeColors.gold};
            display: flex;
            align-items: center;
            justify-content: center;
            border-radius: 50%;
            border: 2px solid ${themeColors.gold};
            position: absolute;
            top: -30px;
            left: 50%;
            transform: translateX(-50%);
            z-index: 2;
          }
          
          /* Footer Link Hover */
          .footer-link {
            color: rgba(255,255,255,0.6);
            text-decoration: none;
            transition: color 0.3s ease;
          }
          .footer-link:hover {
            color: ${themeColors.gold};
          }
        `}
      </style>

      {/* 1. TOP BAR */}
      <div className="py-2 text-white font-body small" style={{ backgroundColor: themeColors.navy, borderBottom: `1px solid rgba(255,255,255,0.05)` }}>
        <div className="container-fluid px-lg-5 d-flex justify-content-between align-items-center">
          <div className="d-flex align-items-center gap-4">
            <span className="opacity-75"><i className="bi bi-geo-alt me-2" style={{ color: themeColors.gold }}></i>Paradise Island, Palawan</span>
            <span className="d-none d-md-inline opacity-75"><i className="bi bi-envelope me-2" style={{ color: themeColors.gold }}></i>demo@luxeresort.com</span>
          </div>
          <div>
            <span className="fw-bold text-white"><i className="bi bi-telephone-fill me-2" style={{ color: themeColors.gold }}></i>+63 917 123 XXXX</span>
          </div>
        </div>
      </div>

      {/* 2. MAIN NAVBAR */}
      <nav className="navbar navbar-expand-xl navbar-dark sticky-top shadow-lg py-3" style={{ background: themeColors.gradient }}>
        <div className="container-fluid px-lg-5">
          <Link className="navbar-brand d-flex align-items-center me-5" to="/hotel-resort">
            <div className="border border-white border-opacity-25 p-2 me-3 rounded-circle d-flex align-items-center justify-content-center" style={{width:'45px', height:'45px'}}>
               <i className="bi bi-gem" style={{ color: themeColors.gold, fontSize: '1rem' }}></i>
            </div>
            <div className="d-flex flex-column font-heading">
               <span className="fs-5 fw-bold lh-1 text-white" style={{ letterSpacing: '3px' }}>LUXE</span>
               <span className="text-white-50" style={{ fontSize: '0.6rem', letterSpacing: '3px', marginTop: '2px' }}>RESORT & SPA</span>
            </div>
          </Link>
          <button className="navbar-toggler border-0 focus-ring" type="button" onClick={() => setIsNavCollapsed(!isNavCollapsed)}>
            <span className="navbar-toggler-icon" style={{filter: 'brightness(0.8)'}}></span>
          </button>
          <div className={`${isNavCollapsed ? 'collapse' : ''} navbar-collapse`} id="luxeNav">
            <ul className="navbar-nav mx-auto mb-2 mb-xl-0 align-items-center gap-4">
              <li className="nav-item"><Link className="nav-link luxe-nav-link" to="/hotel-resort">Home</Link></li>
              <li className="nav-item"><a className="nav-link luxe-nav-link" href="#gallery">Gallery</a></li>
              <li className="nav-item"><a className="nav-link luxe-nav-link" href="#rooms">Rooms & Suites</a></li>
              <li className="nav-item"><a className="nav-link luxe-nav-link" href="#amenities">Amenities</a></li>
              <li className="nav-item"><a className="nav-link luxe-nav-link" href="#offers">Offers</a></li>
              <li className="nav-item"><a className="nav-link luxe-nav-link" href="#location">Location</a></li>
              <li className="nav-item"><a className="nav-link luxe-nav-link" href="#contact">Contact Us</a></li>
            </ul>
            <div className="d-flex align-items-center gap-4 mt-4 mt-xl-0">
               <button className="btn btn-link text-white-50 p-0 hover-gold"><i className="bi bi-search"></i></button>
               <button 
                className="btn btn-book-now rounded-0 px-4 py-2 font-body fw-bold text-uppercase small" 
                style={{ letterSpacing: '1px' }}
                onClick={() => setShowBookingModal(true)}
               >
                 Book Now
               </button>
               <Link to="/" className="text-white-50 small text-decoration-none font-body opacity-50 hover-opacity-100">Exit</Link>
            </div>
          </div>
        </div>
      </nav>

      {/* 3. HERO HEADER */}
      <header className="position-relative d-flex align-items-center justify-content-center" style={{ height: '85vh', background: '#0a192f' }}>
        <div className="position-absolute top-0 start-0 w-100 h-100" 
             style={{ 
               backgroundImage: 'url("https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80")',
               backgroundSize: 'cover',
               backgroundPosition: 'center',
               opacity: 0.6
             }}>
        </div>
        <div className="container position-relative text-center text-white z-1">
          <div className="mb-4 d-inline-block border-top border-bottom border-warning py-2 px-4">
             <span className="font-body text-uppercase text-warning small fw-bold" style={{ letterSpacing: '4px' }}>The Ultimate Escape</span>
          </div>
          <h1 className="display-1 font-heading mb-4">Paradise Awaits.</h1>
          <p className="font-body lead mb-5 opacity-75 mx-auto fw-light" style={{ maxWidth: '600px', lineHeight: '1.8' }}>
            Experience the harmony of modern luxury and nature's untouched beauty. Your sanctuary in Palawan is ready.
          </p>
          <div className="d-flex justify-content-center gap-3">
             <button className="btn btn-outline-light rounded-0 px-5 py-3 font-body fw-bold text-uppercase" style={{ letterSpacing: '2px' }}>View Suites</button>
          </div>
        </div>
      </header>

      {/* 4. GALLERY SECTION */}
      <section id="gallery" className="py-5 bg-white">
        <div className="container py-4">
          <div className="text-center mb-5">
            <span className="text-muted text-uppercase small fw-bold font-body" style={{letterSpacing: '3px'}}>Visual Journey</span>
            <h2 className="display-5 font-heading mt-2" style={{color: themeColors.navy}}>Our Gallery</h2>
            <div className="mx-auto mt-3" style={{width: '60px', height: '3px', backgroundColor: themeColors.gold}}></div>
          </div>
          <div className="carousel-container w-100 bg-dark">
            <div className="d-flex h-100" style={{ transform: `translateX(-${currentSlide * 100}%)`, transition: 'transform 1s ease-in-out' }}>
              {galleryImages.map((imgSrc, index) => (
                <div key={index} className="flex-shrink-0 w-100 h-100">
                  <img src={imgSrc} alt={`Gallery Slide ${index + 1}`} className="carousel-slide w-100 d-block" style={{ objectFit: 'cover' }} />
                </div>
              ))}
            </div>
            <div className="position-absolute bottom-0 start-0 w-100 p-4 text-white d-flex justify-content-between align-items-end" 
                 style={{background: 'linear-gradient(to top, rgba(0,0,0,0.7), transparent)'}}>
               <div>
                  <h5 className="font-heading mb-0">Captured Moments</h5>
                  <p className="small opacity-75 font-body mb-0">{currentSlide + 1} / {galleryImages.length}</p>
               </div>
               <div className="d-flex gap-2">
                 {galleryImages.map((_, idx) => (
                   <div key={idx} onClick={() => goToSlide(idx)} className={`carousel-dot ${currentSlide === idx ? 'active' : ''}`}></div>
                 ))}
               </div>
            </div>
          </div>
          <div className="row mt-5 justify-content-center">
            <div className="col-lg-8 text-center">
               <p className="text-muted font-body" style={{lineHeight: '1.8'}}>
                 Immerse yourself in the breathtaking views of Luxe Resort. From our pristine private beaches to our world-class dining halls, every corner is designed to inspire.
               </p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. ROOMS & SUITES SECTION */}
      <section id="rooms" className="py-5" style={{backgroundColor: '#f8f9fa'}}>
        <div className="container py-4">
          <div className="text-center mb-5">
            <span className="text-muted text-uppercase small fw-bold font-body" style={{letterSpacing: '3px'}}>Accommodations</span>
            <h2 className="display-5 font-heading mt-2" style={{color: themeColors.navy}}>Rooms & Suites</h2>
            <div className="mx-auto mt-3" style={{width: '60px', height: '3px', backgroundColor: themeColors.gold}}></div>
          </div>
          <div className="row row-cols-1 row-cols-sm-2 row-cols-lg-5 g-4">
            {rooms.map((room) => (
              <div key={room.id} className="col">
                <div className="card room-card h-100 border-0 shadow-sm bg-white overflow-hidden">
                  <div style={{ height: '200px', overflow: 'hidden' }}>
                    <img 
                      src={room.img} 
                      className="w-100 h-100" 
                      alt={room.title} 
                      style={{ objectFit: 'cover' }} 
                    />
                  </div>
                  <div className="card-body p-3 text-center d-flex flex-column">
                    <h5 className="font-heading fs-5 mb-1" style={{color: themeColors.navy}}>{room.title}</h5>
                    <p className="small text-muted font-body mb-2">{room.capacity}</p>
                    <div className="mt-auto pt-3 border-top">
                      <p className="text-muted small mb-0 font-body">Starts at</p>
                      <h6 className="fw-bold mb-3" style={{color: themeColors.gold}}>₱{room.price.toLocaleString()} <span className="small text-muted fw-normal">/ night</span></h6>
                      <button 
                        className="btn btn-outline-dark rounded-0 w-100 btn-sm font-body text-uppercase" 
                        style={{fontSize: '0.75rem', letterSpacing: '1px'}}
                        onClick={() => setShowBookingModal(true)}
                      >
                        View Details
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. AMENITIES SECTION */}
      <section id="amenities" className="py-5 bg-white mb-auto">
        <div className="container py-4">
          <div className="text-center mb-5">
            <span className="text-muted text-uppercase small fw-bold font-body" style={{letterSpacing: '3px'}}>Experience</span>
            <h2 className="display-5 font-heading mt-2" style={{color: themeColors.navy}}>World-Class Amenities</h2>
            <div className="mx-auto mt-3" style={{width: '60px', height: '3px', backgroundColor: themeColors.gold}}></div>
          </div>
          <div className="row g-5">
             {amenities.map((item) => (
               <div key={item.id} className="col-lg-4 col-md-6">
                 <div className="card border-0 shadow-sm h-100" style={{ borderRadius: '10px' }}>
                    <div style={{ height: '240px', overflow: 'hidden', borderTopLeftRadius: '10px', borderTopRightRadius: '10px' }}>
                       <img 
                          src={item.img} 
                          alt={item.title} 
                          className="w-100 h-100" 
                          style={{ objectFit: 'cover', transition: 'transform 0.5s ease' }}
                          onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.1)'}
                          onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1.0)'}
                       />
                    </div>
                    <div className="card-body text-center pt-5 position-relative">
                       <div className="amenity-icon-box shadow">
                          <i className={`bi ${item.icon} fs-4`}></i>
                       </div>
                       <h4 className="font-heading mb-3" style={{ color: themeColors.navy }}>{item.title}</h4>
                       <p className="font-body text-muted small px-3">{item.desc}</p>
                    </div>
                 </div>
               </div>
             ))}
          </div>
        </div>
      </section>

      {/* 7. WOZ: NEW FOOTER SECTION */}
      <footer className="pt-5 pb-3 text-white" style={{backgroundColor: themeColors.navy}}>
        <div className="container py-4">
          <div className="row g-5">
            
            {/* Brand Column */}
            <div className="col-lg-4">
              <Link className="d-flex align-items-center text-decoration-none mb-4" to="/hotel-resort">
                <div className="border border-white p-2 me-3 rounded-circle d-flex align-items-center justify-content-center" style={{width:'50px', height:'50px'}}>
                   <i className="bi bi-gem" style={{ color: themeColors.gold, fontSize: '1.2rem' }}></i>
                </div>
                <div className="d-flex flex-column font-heading">
                   <span className="fs-4 fw-bold lh-1 text-white" style={{ letterSpacing: '2px' }}>LUXE</span>
                   <span className="small text-white-50" style={{ fontSize: '0.65rem', letterSpacing: '4px' }}>RESORT & SPA</span>
                </div>
              </Link>
              <p className="font-body small opacity-75" style={{lineHeight: '1.8'}}>
                Escape to a sanctuary of serenity where modern luxury meets the untouched beauty of nature. Your story of paradise begins here.
              </p>
              <div className="d-flex gap-3 mt-4">
                <a href="#" className="text-white opacity-50 hover-gold"><i className="bi bi-facebook fs-5"></i></a>
                <a href="#" className="text-white opacity-50 hover-gold"><i className="bi bi-instagram fs-5"></i></a>
                <a href="#" className="text-white opacity-50 hover-gold"><i className="bi bi-twitter fs-5"></i></a>
                <a href="#" className="text-white opacity-50 hover-gold"><i className="bi bi-linkedin fs-5"></i></a>
              </div>
            </div>

            {/* Quick Links */}
            <div className="col-lg-2 col-md-6">
              <h5 className="font-heading text-uppercase mb-4" style={{color: themeColors.gold, letterSpacing: '2px', fontSize: '1rem'}}>Explore</h5>
              <ul className="list-unstyled font-body small d-flex flex-column gap-3">
                <li><a href="#rooms" className="footer-link">Rooms & Suites</a></li>
                <li><a href="#amenities" className="footer-link">Amenities</a></li>
                <li><a href="#dining" className="footer-link">Dining</a></li>
                <li><a href="#offers" className="footer-link">Special Offers</a></li>
                <li><a href="#events" className="footer-link">Events</a></li>
              </ul>
            </div>

            {/* Support Links */}
            <div className="col-lg-2 col-md-6">
              <h5 className="font-heading text-uppercase mb-4" style={{color: themeColors.gold, letterSpacing: '2px', fontSize: '1rem'}}>Support</h5>
              <ul className="list-unstyled font-body small d-flex flex-column gap-3">
                <li><a href="#" className="footer-link">Contact Us</a></li>
                <li><a href="#" className="footer-link">Privacy Policy</a></li>
                <li><a href="#" className="footer-link">Terms of Service</a></li>
                <li><a href="#" className="footer-link">FAQ</a></li>
              </ul>
            </div>

            {/* Contact Info */}
            <div className="col-lg-4">
              <h5 className="font-heading text-uppercase mb-4" style={{color: themeColors.gold, letterSpacing: '2px', fontSize: '1rem'}}>Contact</h5>
              <ul className="list-unstyled font-body small d-flex flex-column gap-3">
                <li className="d-flex">
                  <i className="bi bi-geo-alt me-3 text-warning"></i>
                  <span className="opacity-75">Paradise Island, Palawan, Philippines</span>
                </li>
                <li className="d-flex">
                  <i className="bi bi-telephone me-3 text-warning"></i>
                  <span className="opacity-75">+63 917 123 XXXX</span>
                </li>
                <li className="d-flex">
                  <i className="bi bi-envelope me-3 text-warning"></i>
                  <span className="opacity-75">demo@luxeresort.com</span>
                </li>
              </ul>
            </div>

          </div>

          <hr className="my-5 border-secondary opacity-25" />

          <div className="row align-items-center font-body small">
            <div className="col-md-6 text-center text-md-start mb-3 mb-md-0 opacity-50">
              &copy; 2025 Luxe Resort & Spa. All Rights Reserved.
            </div>
            <div className="col-md-6 text-center text-md-end">
               <span className="opacity-50 me-2">Demo Developed by</span>
               <a href="https://macrotekdigitalsolutions.com" target="_blank" className="text-warning fw-bold text-decoration-none">Macrotek Digital Solutions</a>
            </div>
          </div>
        </div>
      </footer>


      {/* --- MODALS --- */}
      
      {/* 1. BOOKING FORM MODAL */}
      {showBookingModal && (
        <>
          <div className="modal-backdrop show" style={{opacity: 0.5}}></div>
          <div className="modal d-block" tabIndex="-1">
            <div className="modal-dialog modal-dialog-centered">
              <div className="modal-content border-0 shadow-lg" style={{borderRadius: '0'}}>
                <div className="modal-header text-white" style={{background: themeColors.navy}}>
                  <h5 className="modal-title font-heading fw-bold" style={{color: themeColors.gold, letterSpacing: '1px'}}>
                    Reserve Your Paradise
                  </h5>
                  <button type="button" className="btn-close btn-close-white" onClick={() => setShowBookingModal(false)}></button>
                </div>
                <div className="modal-body p-4 font-body">
                  <p className="text-muted small mb-4">Please fill in your details to check availability.</p>
                  <form onSubmit={handleBookingSubmit}>
                    <div className="mb-3">
                      <label className="form-label small fw-bold text-uppercase">Full Name</label>
                      <input type="text" className="form-control rounded-0" placeholder="e.g. Juan Dela Cruz" required />
                    </div>
                    <div className="row">
                       <div className="col-md-6 mb-3">
                         <label className="form-label small fw-bold text-uppercase">Mobile Number</label>
                         <input type="tel" className="form-control rounded-0" placeholder="09XX XXX XXXX" required />
                       </div>
                       <div className="col-md-6 mb-3">
                         <label className="form-label small fw-bold text-uppercase">Email Address</label>
                         <input type="email" className="form-control rounded-0" placeholder="name@example.com" required />
                       </div>
                    </div>
                    <div className="row">
                       <div className="col-md-6 mb-3">
                         <label className="form-label small fw-bold text-uppercase">Check-in Date</label>
                         <input type="date" className="form-control rounded-0" required />
                       </div>
                       <div className="col-md-6 mb-3">
                         <label className="form-label small fw-bold text-uppercase">No. of Persons</label>
                         <select className="form-select rounded-0">
                           <option>1</option>
                           <option>2</option>
                           <option>3</option>
                           <option>4+</option>
                         </select>
                       </div>
                    </div>
                    <button 
                      type="submit" 
                      className="btn w-100 py-3 mt-3 fw-bold text-uppercase"
                      style={{backgroundColor: themeColors.gold, color: themeColors.navy}}
                    >
                      Confirm Booking
                    </button>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </>
      )}

      {/* 2. SUCCESS / DEMO MODAL */}
      {showSuccessModal && (
        <>
          <div className="modal-backdrop show" style={{opacity: 0.5}}></div>
          <div className="modal d-block" tabIndex="-1">
            <div className="modal-dialog modal-dialog-centered">
              <div className="modal-content border-0 shadow-lg text-center p-4" style={{borderRadius: '0'}}>
                <div className="modal-body font-body">
                  <div className="mb-4">
                     <i className="bi bi-info-circle-fill" style={{fontSize: '4rem', color: themeColors.gold}}></i>
                  </div>
                  <h3 className="font-heading fw-bold mb-3" style={{color: themeColors.navy}}>Simulation Mode</h3>
                  <p className="lead text-muted mb-4">
                    This is a demo storefront simulation. <br/>
                    <strong>No actual booking has been made.</strong>
                  </p>
                  <div className="alert alert-light border border-secondary border-opacity-25 p-4 d-inline-block rounded-0 text-start bg-white shadow-sm">
                    <p className="fw-bold mb-2 text-uppercase small text-muted" style={{letterSpacing: '1px'}}>Developer Contact</p>
                    <p className="fw-bold mb-2 fs-5" style={{color: themeColors.navy}}>Need a digital solution like this?</p>
                    <p className="mb-1"><i className="bi bi-globe me-2 text-warning"></i>Visit <a href="https://macrotekdigitalsolutions.com" target="_blank" className="link-dark fw-bold">macrotekdigitalsolutions.com</a></p>
                    <p className="mb-0"><i className="bi bi-phone me-2 text-warning"></i>or call us at <span className="fw-bold text-dark">0956 335 5850</span></p>
                  </div>
                  <div className="mt-4">
                    <button 
                      className="btn btn-outline-dark rounded-0 px-5 py-2 text-uppercase fw-bold"
                      onClick={() => setShowSuccessModal(false)}
                    >
                      Understood
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </>
      )}

    </div>
  );
};

export default HotelResort;