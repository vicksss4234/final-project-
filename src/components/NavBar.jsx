import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';

const NavBar = () => {
    const [isExpanded, setIsExpanded] = useState(false);

    return (
        <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
            <div className="container-fluid">
                <a className="navbar-brand" href="/">Proyecto final por Victor</a>
                <button
                    className="navbar-toggler"
                    type="button"
                    onClick={() => setIsExpanded(!isExpanded)}
                    aria-controls="navbarNav"
                    aria-expanded={isExpanded}
                    aria-label="Toggle navigation"
                >
                    <span className="navbar-toggler-icon"></span>
                </button>
                <div className={`collapse navbar-collapse ${isExpanded ? 'show' : ''}`} id="navbarNav">
                    <ul className="navbar-nav ms-auto">
                        <li className="nav-item">
                            <NavLink className="nav-link" to="/html" onClick={() => setIsExpanded(false)}>HTML</NavLink>
                        </li>
                        <li className="nav-item">
                            <NavLink className="nav-link" to="/css" onClick={() => setIsExpanded(false)}>CSS</NavLink>
                        </li>
                        <li className="nav-item">
                            <NavLink className="nav-link" to="/javascript" onClick={() => setIsExpanded(false)}>JavaScript</NavLink>
                        </li>
                        <li className="nav-item">
                            <NavLink className="nav-link" to="/react" onClick={() => setIsExpanded(false)}>React</NavLink>
                        </li>
                        <li className="nav-item">
                            <NavLink className="nav-link" to="/contacto" onClick={() => setIsExpanded(false)}>Contacto</NavLink>
                        </li>
                    </ul>
                </div>
            </div>
        </nav>
    );
};

export default NavBar;