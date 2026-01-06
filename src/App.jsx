import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import ServiceDetail from './pages/ServiceDetail';
import ScrollToTop from './components/ScrollToTop'; // Utility helper we will create inline or skip



import StickyMobileCTA from './components/StickyMobileCTA';

function App() {
  return (
    <Router>
      <ScrollToTop />
      <StickyMobileCTA />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/services/:id" element={<ServiceDetail />} />
      </Routes>
    </Router>
  );
}

export default App;
