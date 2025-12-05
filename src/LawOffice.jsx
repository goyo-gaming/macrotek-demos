import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const LawOffice = () => {
  const [isNavCollapsed, setIsNavCollapsed] = useState(true);
  
  // --- MODAL STATE ---
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);

  // --- WOZ: SCROLL BUTTON STATE ---
  const [showScrollBtn, setShowScrollBtn] = useState(false);

  // --- THEME CONFIGURATION ---
  const themeColors = {
    gray: '#2C3E50',       
    woodland: '#2F4F4F',   
    gold: '#C5A059',       
    white: '#ffffff',
    lightGray: '#F8F9FA',
    gradient: 'linear-gradient(to right, #2C3E50, #2F4F4F)' 
  };

  // --- WOZ: SCROLL LISTENER EFFECT ---
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 300) {
        setShowScrollBtn(true);
      } else {
        setShowScrollBtn(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // --- WOZ: SCROLL TO TOP FUNCTION ---
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  // --- DATA ---
  const practiceAreas = [
    { id: "civil", title: "Civil Law", desc: "Resolving disputes between individuals and organizations including property, contracts, and torts.", img: "https://images.unsplash.com/photo-1589391886645-d51941baf7fb?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" },
    { id: "criminal", title: "Criminal Defense", desc: "Aggressive representation for those accused of crimes, ensuring your rights are protected at every step.", img: "https://images.unsplash.com/photo-1505664194779-8beaceb93744?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" },
    { id: "family", title: "Family Law", desc: "Compassionate guidance for divorce, child custody, adoption, and other sensitive domestic matters.", img: "https://images.unsplash.com/photo-1544717305-2782549b5136?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" },
    { id: "corporate", title: "Corporate Law", desc: "Strategic legal counsel for businesses, covering mergers, acquisitions, and regulatory compliance.", img: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" }
  ];

  const teamMembers = [
    { id: 1, name: "Atty. Antonio Ibarra", role: "Managing Partner", school: "University of the Republic", exp: "28 Years", spec: "Corporate & Civil Litigation", img: "https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80" },
    { id: 2, name: "Atty. Maria Elena Cruz", role: "Senior Partner", school: "St. Ignatius School of Law", exp: "22 Years", spec: "Criminal Defense", img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80" },
    { id: 3, name: "Atty. Roberto 'Bobby' Tan", role: "Partner", school: "San Lorenzo College of Law", exp: "18 Years", spec: "Family Law & Custody", img: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80" },
    { id: 4, name: "Atty. Sofia Mendoza", role: "Senior Associate", school: "Royal Pontifical University", exp: "12 Years", spec: "Intellectual Property", img: "https://images.unsplash.com/photo-1580489944761-15a19d654956?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80" },
    { id: 5, name: "Atty. Marco Dalisay", role: "Associate", school: "City of Pines Law School", exp: "8 Years", spec: "Real Estate Law", img: "https://images.unsplash.com/photo-1480455624313-e29b44bbfde1?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80" },
    { id: 6, name: "Atty. Olivia Santos", role: "Associate", school: "Southern Islands College", exp: "6 Years", spec: "Labor & Employment", img: "https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80" },
    { id: 7, name: "Atty. David Chua", role: "Junior Associate", school: "Manila Premier Law", exp: "4 Years", spec: "General Practice", img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80" }
  ];

  const caseResults = [
    { category: "Medical Malpractice", amount: "₱15.5 Million", desc: "Settlement for surgical error resulting in long-term damage." },
    { category: "Corporate Litigation", amount: "₱250 Million", desc: "Verdict recovered in a breach of contract dispute." },
    { category: "Criminal Defense", amount: "Not Guilty", desc: "Full acquittal in high-profile federal fraud case." },
    { category: "Product Liability", amount: "₱45 Million", desc: "Settlement for defective automotive equipment." }
  ];

  const testimonials = [
    { name: "Ramon M.", role: "Business Owner", quote: "Justice & Co. saved my company during a hostile takeover. Their strategic thinking is unmatched.", img: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80" },
    { name: "Sarah L.", role: "Family Law Client", quote: "They handled my divorce with such compassion and strength. I felt protected every step of the way.", img: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80" },
    { name: "Michael T.", role: "Former Client", quote: "I was facing serious charges. Atty. Cruz fought for me like I was family. The outcome speaks for itself.", img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80" }
  ];

  const resources = [
    { id: 1, category: "Family Law", date: "October 12, 2024", title: "Understanding Child Custody Laws in the Philippines", excerpt: "Navigating the complexities of parental authority and custody rights under the Family Code.", img: "https://images.unsplash.com/photo-1628155930542-3c7a64e2c833?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" },
    { id: 2, category: "Corporate Law", date: "September 28, 2024", title: "Starting a Business: Legal Compliance Checklist", excerpt: "Essential steps for registering your corporation with the SEC and local government units.", img: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" },
    { id: 3, category: "Criminal Law", date: "September 15, 2024", title: "Know Your Rights: What to Do During an Arrest", excerpt: "A comprehensive guide on your constitutional rights and immediate legal steps to take.", img: "https://images.unsplash.com/photo-1589829085413-56de8ae18c73?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" }
  ];

  const faqs = [
    { q: "What should I bring to my initial consultation?", a: "Please bring any relevant documents, such as contracts, police reports, or court notices, along with a valid ID." },
    { q: "How are your legal fees structured?", a: "We offer various fee structures including hourly rates, flat fees, and contingency fees depending on the case type." },
    { q: "Do you handle cases outside of Metro Manila?", a: "Yes, we have a network of partner firms and can represent clients in key regional trial courts across the Philippines." },
    { q: "How long will my case take to resolve?", a: "Timelines vary greatly. A simple settlement may take weeks, while complex litigation can take years. We will provide an estimate during review." },
    { q: "Is my consultation confidential?", a: "Absolutely. Attorney-client privilege begins the moment you speak with us, even if you don't hire us." },
    { q: "Can I settle my dispute out of court?", a: "Yes, we prioritize mediation and arbitration whenever possible to save you time and emotional stress." },
    { q: "What areas of Corporate Law do you cover?", a: "We handle incorporation, compliance, mergers & acquisitions, labor disputes, and intellectual property." },
    { q: "Do you offer pro bono services?", a: "We dedicate a percentage of our practice to pro bono work for indigent clients on a case-by-case basis." },
    { q: "How can I check the status of my case?", a: "Our clients receive a dedicated portal login for real-time updates, or you can call your assigned paralegal." },
    { q: "What if I cannot afford a lawyer?", a: "We can refer you to the Public Attorney's Office (PAO) or relevant legal aid organizations if we cannot assist." }
  ];

  // --- ACTIONS ---
  const handleBookingSubmit = (e) => {
    e.preventDefault();
    setShowBookingModal(false);
    setShowSuccessModal(true);
  };

  return (
    <div style={{ backgroundColor: themeColors.lightGray, minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      
      {/* --- CUSTOM CSS STYLES --- */}
      <style>
        {`
          @import url('https://fonts.googleapis.com/css2?family=Lato:wght@300;400;700&family=Merriweather:ital,wght@0,300;0,400;0,700;1,400&display=swap');

          .font-legal-heading { fontFamily: 'Merriweather', serif; }
          .font-legal-body { fontFamily: 'Lato', sans-serif; }

          .legal-nav-link { color: rgba(255, 255, 255, 0.9) !important; font-family: 'Lato', sans-serif; font-weight: 600; text-transform: uppercase; font-size: 0.7rem; letter-spacing: 0px; transition: color 0.3s ease; white-space: nowrap; padding-left: 0.5rem !important; padding-right: 0.5rem !important; }
          .legal-nav-link:hover { color: ${themeColors.gold} !important; }

          .dropdown-menu { background-color: ${themeColors.gray}; border-top: 2px solid ${themeColors.gold}; border-radius: 0; padding: 0; }
          .dropdown-item { color: rgba(255,255,255,0.8); padding: 8px 15px; font-size: 0.8rem; border-bottom: 1px solid rgba(255,255,255,0.05); transition: all 0.2s ease; }
          .dropdown-item:hover { background-color: ${themeColors.woodland}; color: ${themeColors.gold}; padding-left: 20px; }

          .btn-consultation { background-color: ${themeColors.gold}; color: #fff; font-family: 'Lato', sans-serif; font-weight: 700; text-transform: uppercase; font-size: 0.65rem; letter-spacing: 0.5px; border: none; padding: 6px 15px; white-space: nowrap; transition: all 0.3s ease; }
          .btn-consultation:hover { background-color: #b08d45; color: #fff; transform: translateY(-1px); box-shadow: 0 4px 10px rgba(197, 160, 89, 0.3); }

          .practice-card:hover, .team-card:hover, .resource-card:hover { transform: translateY(-5px); box-shadow: 0 10px 25px rgba(0,0,0,0.1); }
          .result-card { background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.1); transition: all 0.3s ease; }
          .result-card:hover { background: rgba(255,255,255,0.1); border-color: ${themeColors.gold}; transform: scale(1.02); }
          .testimonial-card { border: none; border-top: 4px solid ${themeColors.gray}; transition: transform 0.3s ease; }
          .testimonial-card:hover { transform: translateY(-5px); border-top-color: ${themeColors.gold}; box-shadow: 0 10px 30px rgba(0,0,0,0.08) !important; }
          .team-img-container { overflow: hidden; height: 300px; }
          .team-img { width: 100%; height: 100%; object-fit: cover; transition: transform 0.5s ease; }
          .team-card:hover .team-img { transform: scale(1.1); filter: grayscale(100%); }

          .accordion-item { border: none; border-radius: 0 !important; margin-bottom: 10px; overflow: hidden; }
          .accordion-button { font-family: 'Merriweather', serif; font-weight: 700; font-size: 0.95rem; color: ${themeColors.gray}; background-color: #fff; box-shadow: none !important; }
          .accordion-button:not(.collapsed) { background-color: ${themeColors.gold} !important; color: white !important; }
          .accordion-button::after { transition: all 0.3s ease; }
          .accordion-button:not(.collapsed)::after { filter: brightness(0) invert(1); }
          .accordion-body { font-family: 'Lato', sans-serif; color: #555; line-height: 1.7; font-size: 0.95rem; }
          
          .footer-link { color: rgba(255,255,255,0.6); text-decoration: none; transition: color 0.3s ease; font-size: 0.8rem;}
          .footer-link:hover { color: ${themeColors.gold}; }

          /* WOZ: Scroll To Top Button Styles */
          .scroll-top-btn {
            position: fixed;
            bottom: 30px;
            right: 30px;
            z-index: 9999;
            background-color: ${themeColors.gold};
            color: white;
            width: 50px;
            height: 50px;
            border-radius: 50%;
            border: none;
            display: flex;
            align-items: center;
            justify-content: center;
            box-shadow: 0 4px 15px rgba(0,0,0,0.3);
            transition: all 0.4s ease;
            opacity: 0;
            visibility: hidden;
            transform: translateY(20px);
          }
          
          .scroll-top-btn.show {
            opacity: 1;
            visibility: visible;
            transform: translateY(0);
          }
          
          .scroll-top-btn:hover {
            background-color: ${themeColors.woodland};
            transform: translateY(-5px);
          }
        `}
      </style>

      {/* 1. TOP BAR */}
      <div className="py-1 font-legal-body text-white" style={{ backgroundColor: '#1a252f', fontSize: '0.7rem' }}>
        <div className="container-fluid px-3 d-flex justify-content-between align-items-center">
          <div className="d-flex gap-3">
            <span><i className="bi bi-telephone-fill me-1" style={{color: themeColors.gold}}></i>(555) 123-4567</span>
            <span className="d-none d-md-inline"><i className="bi bi-envelope-fill me-1" style={{color: themeColors.gold}}></i>justice@firm.com</span>
          </div>
          <div><span className="opacity-75">Est. 1995</span></div>
        </div>
      </div>

      {/* 2. MAIN NAVBAR */}
      <nav className="navbar navbar-expand-xl navbar-dark sticky-top shadow-sm py-0" style={{ background: themeColors.gradient, zIndex: 1000 }}>
        <div className="container-fluid px-2 px-md-4">
          <Link className="navbar-brand d-flex align-items-center me-2" to="/law-office">
            <div className="me-2 d-flex align-items-center justify-content-center" style={{width: '32px', height: '32px', border: `1px solid ${themeColors.gold}`, borderRadius: '50%'}}>
               <i className="bi bi-scales" style={{ color: themeColors.gold, fontSize: '0.8rem' }}></i>
            </div>
            <div className="d-flex flex-column font-legal-heading">
               <span className="fw-bold text-white lh-1" style={{fontSize: '1.1rem'}}>JUSTICE & CO.</span>
               <span className="text-white-50 text-uppercase d-none d-sm-block" style={{ fontSize: '0.5rem', letterSpacing: '1px' }}>Attorneys at Law</span>
            </div>
          </Link>
          <button className="navbar-toggler border-0 p-1" type="button" onClick={() => setIsNavCollapsed(!isNavCollapsed)} style={{ fontSize: '0.8rem' }}>
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className={`${isNavCollapsed ? 'collapse' : ''} navbar-collapse justify-content-end`} id="legalNav">
            <ul className="navbar-nav mb-2 mb-xl-0 align-items-center" style={{gap: '2px'}}>
              <li className="nav-item"><Link className="nav-link legal-nav-link" to="/law-office">Home</Link></li>
              <li className="nav-item"><a className="nav-link legal-nav-link" href="#about">About</a></li>
              <li className="nav-item dropdown">
                <a className="nav-link dropdown-toggle legal-nav-link" href="#" role="button" data-bs-toggle="dropdown">Practice Areas</a>
                <ul className="dropdown-menu shadow-lg font-legal-body">
                  <li><a className="dropdown-item" href="#civil">Civil Law</a></li>
                  <li><a className="dropdown-item" href="#criminal">Criminal Defense</a></li>
                  <li><a className="dropdown-item" href="#family">Family Law</a></li>
                  <li><a className="dropdown-item" href="#corporate">Corporate Law</a></li>
                </ul>
              </li>
              <li className="nav-item"><a className="nav-link legal-nav-link" href="#team">Our Team</a></li>
              <li className="nav-item"><a className="nav-link legal-nav-link" href="#results">Results</a></li>
              <li className="nav-item"><a className="nav-link legal-nav-link" href="#blog">Resources</a></li>
              <li className="nav-item"><a className="nav-link legal-nav-link" href="#faq">FAQ</a></li>
              <li className="nav-item"><a className="nav-link legal-nav-link" href="#contact">Contact</a></li>
              <li className="nav-item ms-xl-2 mt-2 mt-xl-0">
                 <button 
                   className="btn btn-consultation rounded-0 shadow-sm"
                   onClick={() => setShowBookingModal(true)}
                 >
                   Book Appointment
                 </button>
              </li>
              <li className="nav-item ms-1 mt-2 mt-xl-0"><Link to="/" className="text-white-50 text-decoration-none font-legal-body" style={{fontSize: '0.65rem'}}>Exit</Link></li>
            </ul>
          </div>
        </div>
      </nav>

      {/* 3. HERO SECTION */}
      <header className="position-relative d-flex align-items-center" style={{ height: '85vh', backgroundColor: themeColors.gray }}>
        <div className="position-absolute top-0 start-0 w-100 h-100" style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1589829085413-56de8ae18c73?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80")', backgroundSize: 'cover', backgroundPosition: 'center', opacity: 0.4 }}></div>
        <div className="container position-relative text-white z-1">
          <div className="row">
            <div className="col-lg-8">
              <div className="d-inline-block border-start border-4 ps-4 mb-4" style={{borderColor: themeColors.gold}}>
                 <h5 className="text-uppercase font-legal-body fw-bold" style={{ letterSpacing: '3px', color: themeColors.gold, fontSize: '0.9rem' }}>Unwavering Dedication</h5>
              </div>
              <h1 className="display-4 font-legal-heading fw-bold mb-4">Defending Your Rights. <br/>Protecting Your Future.</h1>
              <p className="lead font-legal-body opacity-90 mb-5" style={{ maxWidth: '600px', fontSize: '1rem' }}>With over 25 years of experience in Civil, Criminal, and Corporate law, we provide the aggressive representation you need.</p>
              <div className="d-flex gap-3">
                 <button 
                   className="btn btn-consultation rounded-0 px-4 py-3 fs-6"
                   onClick={() => setShowBookingModal(true)}
                 >
                   Book Appointment
                 </button>
                 <button className="btn btn-outline-light rounded-0 px-4 py-3 font-legal-body fw-bold text-uppercase" style={{fontSize: '0.75rem'}}>Meet Our Team</button>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* 4. SECTIONS (Condensed) */}
      <section id="about" className="py-5 bg-white"><div className="container py-5"><div className="row align-items-center gx-5"><div className="col-lg-6 mb-5 mb-lg-0"><div className="d-inline-block border-start border-4 ps-3 mb-3" style={{borderColor: themeColors.gold}}><h6 className="text-uppercase font-legal-body fw-bold mb-0" style={{ letterSpacing: '2px', color: themeColors.woodland, fontSize: '0.85rem' }}>About The Firm</h6></div><h2 className="display-5 font-legal-heading fw-bold mb-4" style={{color: themeColors.gray}}>Committed to Excellence & Integrity.</h2><p className="font-legal-body text-muted mb-4" style={{lineHeight: '1.8', fontSize: '1.05rem'}}>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p><p className="font-legal-body text-muted mb-5" style={{lineHeight: '1.8'}}>Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.</p><div className="d-flex gap-5 border-top pt-4"><div><h3 className="fw-bold mb-0 font-legal-heading" style={{color: themeColors.gold}}>25+</h3><span className="small text-uppercase font-legal-body fw-bold text-muted">Years Exp.</span></div><div><h3 className="fw-bold mb-0 font-legal-heading" style={{color: themeColors.gold}}>98%</h3><span className="small text-uppercase font-legal-body fw-bold text-muted">Success Rate</span></div><div><h3 className="fw-bold mb-0 font-legal-heading" style={{color: themeColors.gold}}>500+</h3><span className="small text-uppercase font-legal-body fw-bold text-muted">Cases Won</span></div></div></div><div className="col-lg-6"><div className="position-relative"><img src="https://images.unsplash.com/photo-1556761175-5973dc0f32e7?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" alt="Meeting" className="img-fluid shadow-lg" style={{borderBottom: `5px solid ${themeColors.gold}`}} /><div className="position-absolute bottom-0 start-0 bg-white p-4 shadow-lg d-none d-md-block" style={{maxWidth: '300px', transform: 'translate(-30px, 30px)', borderLeft: `4px solid ${themeColors.woodland}`}}><p className="font-legal-heading fst-italic mb-2 text-dark small">"Justice consists not in being neutral between right and wrong, but in finding out the right and upholding it."</p><span className="font-legal-body fw-bold small text-muted text-uppercase">- Theodore Roosevelt</span></div></div></div></div></div></section>
      <section id="practice-areas" className="py-5 text-white" style={{backgroundColor: themeColors.gray}}><div className="container py-5"><div className="text-center mb-5"><span className="text-uppercase font-legal-body fw-bold" style={{ color: themeColors.gold, letterSpacing: '2px', fontSize: '0.85rem' }}>How We Help</span><h2 className="display-4 font-legal-heading fw-bold mt-2">Practice Areas</h2><div className="mx-auto mt-3" style={{width: '60px', height: '3px', backgroundColor: themeColors.gold}}></div></div><div className="row row-cols-1 row-cols-md-2 row-cols-lg-4 g-4">{practiceAreas.map((area) => (<div key={area.id} className="col"><div className="card h-100 border-0 shadow-sm practice-card bg-white"><div style={{height: '180px', overflow: 'hidden'}}><img src={area.img} className="card-img-top w-100 h-100 practice-card-img" alt={area.title} style={{objectFit: 'cover'}}/></div><div className="card-body p-4 d-flex flex-column"><h4 className="font-legal-heading fw-bold mb-3 fs-5" style={{color: themeColors.gray}}>{area.title}</h4><p className="card-text font-legal-body text-muted small flex-grow-1" style={{lineHeight: '1.6'}}>{area.desc}</p><div className="mt-3"><button className="btn btn-link text-decoration-none p-0 font-legal-body fw-bold text-uppercase small" style={{color: themeColors.woodland, letterSpacing: '1px', fontSize: '0.75rem'}}>Learn More <i className="bi bi-arrow-right ms-1"></i></button></div></div></div></div>))}</div></div></section>
      <section id="team" className="py-5 bg-white"><div className="container py-5"><div className="text-center mb-5"><span className="text-uppercase font-legal-body fw-bold" style={{ color: themeColors.woodland, letterSpacing: '2px', fontSize: '0.85rem' }}>Legal Experts</span><h2 className="display-4 font-legal-heading fw-bold mt-2" style={{color: themeColors.gray}}>Our Attorneys</h2><div className="mx-auto mt-3" style={{width: '60px', height: '3px', backgroundColor: themeColors.gold}}></div><p className="font-legal-body text-muted mt-4 mx-auto" style={{maxWidth: '600px'}}>Our diverse team of experienced attorneys is dedicated to providing superior legal representation across a wide range of practice areas.</p></div><div className="row row-cols-1 row-cols-sm-2 row-cols-lg-4 g-4 justify-content-center">{teamMembers.map((member) => (<div key={member.id} className="col"><div className="card h-100 bg-white team-card"><div className="team-img-container position-relative"><img src={member.img} alt={member.name} className="team-img"/><div className="position-absolute bottom-0 start-0 w-100 p-2 text-center" style={{background: 'rgba(44, 62, 80, 0.9)'}}><span className="text-white font-legal-body text-uppercase small fw-bold" style={{fontSize: '0.7rem', letterSpacing: '1px'}}>{member.role}</span></div></div><div className="card-body text-center p-4"><h5 className="font-legal-heading fw-bold mb-1" style={{color: themeColors.gray}}>{member.name}</h5><p className="text-muted small font-legal-body fst-italic mb-3">{member.spec}</p><hr className="opacity-25 mx-auto my-3" style={{width: '50px'}} /><div className="text-start small font-legal-body text-secondary ps-2"><div className="mb-2 d-flex align-items-center"><i className="bi bi-mortarboard-fill me-2" style={{color: themeColors.gold}}></i><span>{member.school}</span></div><div className="d-flex align-items-center"><i className="bi bi-briefcase-fill me-2" style={{color: themeColors.gold}}></i><span>{member.exp} Experience</span></div></div></div></div></div>))}</div><div className="row mt-5 justify-content-center"><div className="col-lg-8"><div className="alert alert-light border border-secondary border-opacity-25 text-center shadow-sm" role="alert"><i className="bi bi-info-circle-fill me-2 text-muted"></i><span className="font-legal-body small text-muted"><strong>Disclaimer:</strong> The attorneys listed above are fictional personas created for this website demonstration.</span></div></div></div></div></section>
      <section id="results" className="py-0"><div className="py-5 text-white" style={{backgroundColor: themeColors.gray}}><div className="container py-4"><div className="text-center mb-5"><span className="text-uppercase font-legal-body fw-bold" style={{ color: themeColors.gold, letterSpacing: '2px', fontSize: '0.85rem' }}>Proven Track Record</span><h2 className="display-4 font-legal-heading fw-bold mt-2">Recent Victories</h2><div className="mx-auto mt-3" style={{width: '60px', height: '3px', backgroundColor: themeColors.gold}}></div></div><div className="row g-4">{caseResults.map((result, idx) => (<div key={idx} className="col-md-6 col-lg-3"><div className="p-4 h-100 text-center rounded result-card d-flex flex-column justify-content-center"><div className="mb-3 text-uppercase small font-legal-body fw-bold text-white-50">{result.category}</div><h3 className="display-6 font-legal-heading fw-bold mb-3" style={{color: themeColors.gold}}>{result.amount}</h3><p className="font-legal-body small opacity-75 mb-0">{result.desc}</p></div></div>))}</div></div></div><div className="py-5 bg-light"><div className="container py-4"><div className="text-center mb-5"><h2 className="display-5 font-legal-heading fw-bold" style={{color: themeColors.woodland}}>Client Stories</h2><p className="font-legal-body text-muted">Don't just take our word for it.</p></div><div className="row g-4">{testimonials.map((t, idx) => (<div key={idx} className="col-md-4"><div className="card h-100 bg-white p-4 text-center testimonial-card shadow-sm"><div className="mx-auto mb-3"><img src={t.img} alt={t.name} className="rounded-circle shadow-sm" style={{width: '80px', height: '80px', objectFit: 'cover', border: `3px solid ${themeColors.white}`}}/></div><div className="mb-3"><i className="bi bi-star-fill text-warning small mx-1"></i><i className="bi bi-star-fill text-warning small mx-1"></i><i className="bi bi-star-fill text-warning small mx-1"></i><i className="bi bi-star-fill text-warning small mx-1"></i><i className="bi bi-star-fill text-warning small mx-1"></i></div><p className="font-legal-body fst-italic text-muted mb-4 flex-grow-1">"{t.quote}"</p><div><h6 className="font-legal-heading fw-bold mb-0" style={{color: themeColors.gray}}>{t.name}</h6><span className="small text-uppercase font-legal-body text-secondary" style={{fontSize: '0.7rem', letterSpacing: '1px'}}>{t.role}</span></div></div></div>))}</div></div></div></section>
      <section id="blog" className="py-5" style={{ backgroundColor: themeColors.lightGray }}><div className="container py-5"><div className="text-center mb-5"><span className="text-uppercase font-legal-body fw-bold" style={{ color: themeColors.gold, letterSpacing: '2px', fontSize: '0.85rem' }}>Legal Insights</span><h2 className="display-4 font-legal-heading fw-bold mt-2" style={{ color: themeColors.gray }}>Latest Resources</h2><div className="mx-auto mt-3" style={{width: '60px', height: '3px', backgroundColor: themeColors.gold}}></div></div><div className="row row-cols-1 row-cols-md-3 g-4">{resources.map((res) => (<div key={res.id} className="col"><div className="card h-100 border-0 shadow-sm resource-card bg-white"><div style={{height: '220px', overflow: 'hidden'}}><img src={res.img} className="w-100 h-100" alt={res.title} style={{objectFit: 'cover', transition: 'transform 0.5s ease'}}/></div><div className="card-body p-4 d-flex flex-column"><div className="mb-3 small fw-bold font-legal-body" style={{color: themeColors.gold}}><span className="text-uppercase">{res.category}</span><span className="mx-2 text-muted">|</span><span className="text-muted">{res.date}</span></div><h5 className="card-title font-legal-heading fw-bold mb-3"><a href="#" className="text-decoration-none" style={{color: themeColors.gray}}>{res.title}</a></h5><p className="card-text text-muted font-legal-body small flex-grow-1" style={{lineHeight: '1.6'}}>{res.excerpt}</p><div className="mt-3"><a href="#" className="font-legal-body fw-bold small text-uppercase text-decoration-none" style={{color: themeColors.woodland, letterSpacing: '1px'}}>Read More <i className="bi bi-arrow-right ms-1"></i></a></div></div></div></div>))}</div><div className="text-center mt-5"><button className="btn btn-outline-dark rounded-0 px-5 py-3 font-legal-body fw-bold text-uppercase small" style={{letterSpacing: '1px'}}>View All Articles</button></div></div></section>
      <section id="faq" className="py-5" style={{ background: themeColors.gradient }}><div className="container py-5"><div className="text-center mb-5 text-white"><span className="text-uppercase font-legal-body fw-bold" style={{ color: themeColors.gold, letterSpacing: '2px', fontSize: '0.85rem' }}>Common Questions</span><h2 className="display-4 font-legal-heading fw-bold mt-2">Frequently Asked Questions</h2><div className="mx-auto mt-3" style={{width: '60px', height: '3px', backgroundColor: themeColors.gold}}></div></div><div className="row"><div className="col-lg-6"><div className="accordion" id="faqAccordionLeft">{faqs.slice(0, 5).map((faq, index) => (<div className="accordion-item shadow-sm" key={index}><h2 className="accordion-header" id={`headingLeft${index}`}><button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target={`#collapseLeft${index}`}>{faq.q}</button></h2><div id={`collapseLeft${index}`} className="accordion-collapse collapse" data-bs-parent="#faqAccordionLeft"><div className="accordion-body">{faq.a}</div></div></div>))}</div></div><div className="col-lg-6 mt-3 mt-lg-0"><div className="accordion" id="faqAccordionRight">{faqs.slice(5, 10).map((faq, index) => (<div className="accordion-item shadow-sm" key={index + 5}><h2 className="accordion-header" id={`headingRight${index}`}><button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target={`#collapseRight${index}`}>{faq.q}</button></h2><div id={`collapseRight${index}`} className="accordion-collapse collapse" data-bs-parent="#faqAccordionRight"><div className="accordion-body">{faq.a}</div></div></div>))}</div></div></div></div></section>
      <section id="contact" className="py-5 bg-white mb-auto"><div className="container py-5"><div className="row g-5"><div className="col-lg-5"><div className="d-inline-block border-start border-4 ps-3 mb-3" style={{borderColor: themeColors.gold}}><h6 className="text-uppercase font-legal-body fw-bold mb-0" style={{ letterSpacing: '2px', color: themeColors.woodland, fontSize: '0.85rem' }}>Get In Touch</h6></div><h2 className="display-5 font-legal-heading fw-bold mb-4" style={{color: themeColors.gray}}>We're Here To Help.</h2><p className="font-legal-body text-muted mb-5" style={{lineHeight: '1.8'}}>Facing a legal issue can be overwhelming. Reach out to us today to discuss your case.</p><div className="d-flex flex-column gap-4 font-legal-body"><div className="d-flex align-items-center"><div className="me-4 text-center" style={{width: '50px'}}><i className="bi bi-geo-alt-fill fs-2" style={{color: themeColors.gold}}></i></div><div><h6 className="fw-bold mb-1 text-uppercase small">Our Office</h6><p className="mb-0 text-muted">123 Justice Blvd, BGC, Taguig City, Metro Manila</p></div></div><div className="d-flex align-items-center"><div className="me-4 text-center" style={{width: '50px'}}><i className="bi bi-telephone-fill fs-2" style={{color: themeColors.gold}}></i></div><div><h6 className="fw-bold mb-1 text-uppercase small">Phone Number</h6><p className="mb-0 text-muted">(02) 8555-1234 / +63 917 123 4567</p></div></div><div className="d-flex align-items-center"><div className="me-4 text-center" style={{width: '50px'}}><i className="bi bi-envelope-fill fs-2" style={{color: themeColors.gold}}></i></div><div><h6 className="fw-bold mb-1 text-uppercase small">Email Address</h6><p className="mb-0 text-muted">consult@justiceandco.com</p></div></div></div></div><div className="col-lg-7"><div className="bg-light p-5 h-100 shadow-sm border-top border-5" style={{borderColor: themeColors.gray}}><h4 className="font-legal-heading fw-bold mb-4" style={{color: themeColors.gray}}>Send Us a Message</h4><form><div className="row g-3 mb-3"><div className="col-md-6"><input type="text" className="form-control rounded-0 p-3" placeholder="Your Name" /></div><div className="col-md-6"><input type="email" className="form-control rounded-0 p-3" placeholder="Your Email" /></div></div><div className="mb-3"><input type="text" className="form-control rounded-0 p-3" placeholder="Subject" /></div><div className="mb-4"><textarea className="form-control rounded-0 p-3" rows="5" placeholder="How can we help you?"></textarea></div><button className="btn btn-consultation rounded-0 w-100 py-3 fs-6">Send Message</button></form></div></div></div></div></section>

      {/* 11. WOZ: NEW FOOTER */}
      <footer className="py-5 text-white border-top" style={{backgroundColor: '#1a252f', borderColor: themeColors.gold}}>
        <div className="container pt-4">
          <div className="row g-5">
            {/* Brand */}
            <div className="col-lg-4">
              <div className="d-flex align-items-center mb-3">
                <div className="me-2 d-flex align-items-center justify-content-center" style={{width: '32px', height: '32px', border: `1px solid ${themeColors.gold}`, borderRadius: '50%'}}>
                   <i className="bi bi-scales" style={{ color: themeColors.gold, fontSize: '0.8rem' }}></i>
                </div>
                <span className="fw-bold lh-1 font-legal-heading" style={{fontSize: '1.2rem'}}>JUSTICE & CO.</span>
              </div>
              <p className="font-legal-body small opacity-75" style={{lineHeight: '1.8'}}>
                Providing unwavering dedication and superior legal representation to the Filipino community since 1995. Your fight is our fight.
              </p>
              <div className="d-flex gap-3 mt-4">
                <a href="#" className="text-white opacity-50 hover-gold"><i className="bi bi-facebook fs-5"></i></a>
                <a href="#" className="text-white opacity-50 hover-gold"><i className="bi bi-twitter fs-5"></i></a>
                <a href="#" className="text-white opacity-50 hover-gold"><i className="bi bi-linkedin fs-5"></i></a>
              </div>
            </div>
            
            {/* Links */}
            <div className="col-lg-2 col-6">
              <h6 className="text-uppercase fw-bold mb-3 font-legal-body" style={{color: themeColors.gold, fontSize: '0.8rem'}}>Quick Links</h6>
              <ul className="list-unstyled small font-legal-body d-flex flex-column gap-2 opacity-75">
                <li><a href="#" className="footer-link">Home</a></li>
                <li><a href="#about" className="footer-link">About Us</a></li>
                <li><a href="#team" className="footer-link">Our Attorneys</a></li>
                <li><a href="#results" className="footer-link">Case Results</a></li>
              </ul>
            </div>

            <div className="col-lg-2 col-6">
              <h6 className="text-uppercase fw-bold mb-3 font-legal-body" style={{color: themeColors.gold, fontSize: '0.8rem'}}>Practice Areas</h6>
              <ul className="list-unstyled small font-legal-body d-flex flex-column gap-2 opacity-75">
                <li><a href="#" className="footer-link">Civil Litigation</a></li>
                <li><a href="#" className="footer-link">Criminal Defense</a></li>
                <li><a href="#" className="footer-link">Family Law</a></li>
                <li><a href="#" className="footer-link">Corporate Law</a></li>
              </ul>
            </div>

            <div className="col-lg-4">
              <h6 className="text-uppercase fw-bold mb-3 font-legal-body" style={{color: themeColors.gold, fontSize: '0.8rem'}}>Contact Us</h6>
              <ul className="list-unstyled small font-legal-body d-flex flex-column gap-3 opacity-75">
                <li className="d-flex"><i className="bi bi-geo-alt me-2 text-warning"></i> 123 Justice Blvd, BGC, Taguig City</li>
                <li className="d-flex"><i className="bi bi-telephone me-2 text-warning"></i> +63 917 123 4567</li>
                <li className="d-flex"><i className="bi bi-envelope me-2 text-warning"></i> consult@justiceandco.com</li>
              </ul>
            </div>
          </div>
          
          <hr className="my-5 border-secondary" />
          
          <div className="row align-items-center font-legal-body small">
            <div className="col-md-6 text-center text-md-start mb-3 mb-md-0 opacity-50">
              &copy; 2025 Justice & Co. All Rights Reserved.
            </div>
            <div className="col-md-6 text-center text-md-end">
               <span className="opacity-50 me-2">Demo Developed by</span>
               <a href="https://macrotekdigitalsolutions.com" target="_blank" className="text-warning fw-bold text-decoration-none">Macrotek Digital Solutions</a>
            </div>
          </div>
        </div>
      </footer>

      {/* --- MODALS --- */}
      {showBookingModal && (
        <>
          <div className="modal-backdrop show" style={{opacity: 0.5}}></div>
          <div className="modal d-block" tabIndex="-1">
            <div className="modal-dialog modal-dialog-centered">
              <div className="modal-content border-0 shadow-lg" style={{borderRadius: '0'}}>
                <div className="modal-header text-white" style={{background: themeColors.gray, borderBottom: `3px solid ${themeColors.gold}`}}>
                  <h5 className="modal-title font-legal-heading fw-bold" style={{color: '#fff', letterSpacing: '1px'}}>Book an Appointment</h5>
                  <button type="button" className="btn-close btn-close-white" onClick={() => setShowBookingModal(false)}></button>
                </div>
                <div className="modal-body p-4 font-legal-body">
                  <p className="text-muted small mb-4">Please fill in your details to schedule a consultation with our experts.</p>
                  <form onSubmit={handleBookingSubmit}>
                    <div className="mb-3"><label className="form-label small fw-bold text-uppercase">Full Name</label><input type="text" className="form-control rounded-0" placeholder="e.g. Juan Dela Cruz" required /></div>
                    <div className="row"><div className="col-md-6 mb-3"><label className="form-label small fw-bold text-uppercase">Mobile Number</label><input type="tel" className="form-control rounded-0" placeholder="09XX XXX XXXX" required /></div><div className="col-md-6 mb-3"><label className="form-label small fw-bold text-uppercase">Email Address</label><input type="email" className="form-control rounded-0" placeholder="name@example.com" required /></div></div>
                    <div className="mb-3"><label className="form-label small fw-bold text-uppercase">Type of Legal Concern</label><select className="form-select rounded-0"><option>Civil Law Litigation</option><option>Criminal Defense</option><option>Family Law (Custody/Annulment)</option><option>Corporate Law</option><option>Real Estate / Property</option><option>Labor / Employment</option><option>Other</option></select></div>
                    <div className="mb-4"><label className="form-label small fw-bold text-uppercase">Desired Schedule</label><input type="datetime-local" className="form-control rounded-0" required /></div>
                    <button type="submit" className="btn w-100 py-3 fw-bold text-uppercase btn-consultation" style={{fontSize: '0.9rem'}}>Confirm Appointment</button>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </>
      )}

      {showSuccessModal && (
        <>
          <div className="modal-backdrop show" style={{opacity: 0.5}}></div>
          <div className="modal d-block" tabIndex="-1">
            <div className="modal-dialog modal-dialog-centered">
              <div className="modal-content border-0 shadow-lg text-center p-4" style={{borderRadius: '0'}}>
                <div className="modal-body font-legal-body">
                  <div className="mb-4"><i className="bi bi-calendar-check-fill" style={{fontSize: '4rem', color: themeColors.gold}}></i></div>
                  <h3 className="font-legal-heading fw-bold mb-3" style={{color: themeColors.gray}}>Simulation Mode</h3>
                  <p className="lead text-muted mb-4">This is a demo storefront simulation. <br/><strong>No actual booking has been made.</strong></p>
                  <div className="alert alert-light border border-secondary border-opacity-25 p-4 d-inline-block rounded-0 text-start bg-white shadow-sm w-100"><p className="fw-bold mb-2 text-uppercase small text-muted" style={{letterSpacing: '1px'}}>Developer Contact</p><p className="fw-bold mb-2 fs-5" style={{color: themeColors.gray}}>Need a digital solution like this?</p><p className="mb-1"><i className="bi bi-globe me-2 text-warning"></i>Visit <a href="https://macrotekdigitalsolutions.com" target="_blank" className="link-dark fw-bold">macrotekdigitalsolutions.com</a></p><p className="mb-0"><i className="bi bi-phone me-2 text-warning"></i>or call us at <span className="fw-bold text-dark">0956 335 5850</span></p></div>
                  <div className="mt-4"><button className="btn btn-outline-dark rounded-0 px-5 py-2 text-uppercase fw-bold" onClick={() => setShowSuccessModal(false)}>Understood</button></div>
                </div>
              </div>
            </div>
          </div>
        </>
      )}

      {/* --- WOZ: SCROLL TO TOP BUTTON --- */}
      <button 
        className={`scroll-top-btn ${showScrollBtn ? 'show' : ''}`} 
        onClick={scrollToTop}
        title="Back to Top"
      >
        <i className="bi bi-arrow-up text-white fs-5"></i>
      </button>

    </div>
  );
};

export default LawOffice;