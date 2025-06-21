import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import About from './pages/About';
import Events from './pages/Events';
import Membership from './pages/Membership';
import Contact from './pages/Contact';
import Certificate from './pages/Certificate';
import AdminDashboard from './pages/AdminDashboard';
import './App.css';

const LandingPage = () => (
  <>
    <Home />
    <About />
    <Events />
    <Contact />
  </>
);

const App = () => {
  return (
    <Router>
      <div className="App">
        <Header />
        <main>
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/certificate" element={<Certificate />} />
            <Route path="/admin" element={<AdminDashboard />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
};

export default App;
