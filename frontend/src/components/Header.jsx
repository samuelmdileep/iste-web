import React from 'react';
import { Link } from 'react-router-dom';
// import './Header.css';

const Header = () => {
    return (
        <header className="header">
            <div className="logo">
                <img src="/logo.png" alt="Logo" height={30} width={30}/>
            </div>
            <nav>
                <ul>
                    <li><Link to="/">Home</Link></li>
                    <li><Link to="/about">About</Link></li>
                    <li><Link to="/events">Events</Link></li>
                    <li><Link to="/membership">Membership</Link></li>
                    <li><Link to="/contact">Contact</Link></li>
                    <li><Link to="/login">Login</Link></li>
                </ul>
            </nav>
        </header>
    );
};

export default Header;