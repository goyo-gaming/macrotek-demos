import React from 'react';
import { useNavigate } from 'react-router-dom'; // Hook for navigation

const Home = () => {
  const navigate = useNavigate();

  const projects = [
    { id: 1, title: "Coffee Shop", description: "A cozy, aromatic experience.", icon: "bi-cup-hot-fill", path: "/coffee-shop" },
    { id: 2, title: "Retail Store", description: "Full-featured e-commerce.", icon: "bi-bag-check-fill", path: "/retail-store" },
    { id: 3, title: "Hotel & Resort", description: "Luxury booking system.", icon: "bi-building-fill", path: "/hotel-resort" },
    { id: 4, title: "Legal Services", description: "Professional law office.", icon: "bi-briefcase-fill", path: "/law-office" }
  ];

  return (
    // We apply the Purple Theme specifically to this page wrapper
    <div className="macrotek-gradient">
      <div className="container py-5">
        <header className="text-center mb-5 text-white">
          <h1 className="display-4 fw-bold">Welcome to Macrotek Digital Solutions</h1>
          <h2 className="h4 text-light opacity-75">Demo Gallery</h2>
          <p className="lead mt-3">Please see our live demo for storefronts below.</p>
        </header>

        <div className="row g-4">
          {projects.map((project) => (
            <div key={project.id} className="col-12 col-md-6 col-lg-3">
              {/* Added onClick event to navigate to the path */}
              <div 
                className="card h-100 hover-card text-dark border-0" 
                onClick={() => navigate(project.path)}
              >
                <div className="card-body text-center d-flex flex-column justify-content-center align-items-center p-4">
                  <div className="mb-3"><i className={`bi ${project.icon} icon-large`}></i></div>
                  <h3 className="card-title h5 fw-bold">{project.title}</h3>
                  <p className="card-text text-muted small">{project.description}</p>
                  <button className="btn btn-outline-purple mt-auto mt-3" style={{borderColor: '#662d91', color: '#662d91'}}>
                    View Demo
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Home;