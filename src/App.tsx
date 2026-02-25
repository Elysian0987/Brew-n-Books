import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';

import Home from './pages/Home';
import Review from './pages/Review';
import About from './pages/About';
// import AddReview from './pages/AddReview';
// import './App.css';

function App() {
  return (
    <Router>
      <div className="App">
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/reviews" element={<Review />} />
          <Route path="/about" element={<About />} />
          {/* <Route path="/add-review" element={<AddReview />} /> */}
        </Routes>
        <Footer />
      </div>
    </Router>
  );
}

export default App;