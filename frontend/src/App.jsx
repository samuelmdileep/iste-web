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

const App = () => {
    return (
        <Router>
            <div className="App">
                <Header />
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/about" element={<About />} />
                    <Route path="/events" element={<Events />} />
                    <Route path="/membership" element={<Membership />} />
                    <Route path="/contact" element={<Contact />} />
                    <Route path="/certificate" element={<Certificate />} />
                    <Route path="/admin" element={<AdminDashboard />} />
                </Routes>
                
                
            </div>
        </Router>
    );
};

export default App;