import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// Import pages
import Home from './Home';
import CoffeeShop from './CoffeeShop';
import RetailStore from './RetailStore';
import HotelResort from './HotelResort'; 
import LawOffice from './LawOffice'; // WOZ: 1. Add this import

import './App.css'; 

function App() {
  return (
    <Router>
      <Routes>
        {/* Hub */}
        <Route path="/" element={<Home />} />
        
        {/* Demos */}
        <Route path="/coffee-shop" element={<CoffeeShop />} />
        <Route path="/retail-store" element={<RetailStore />} />
        <Route path="/hotel-resort" element={<HotelResort />} />
        
        {/* WOZ: 2. Update this line to use the real component */}
        <Route path="/law-office" element={<LawOffice />} />
      </Routes>
    </Router>
  );
}

export default App;