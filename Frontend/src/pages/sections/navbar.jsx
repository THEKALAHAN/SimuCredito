import React from "react";
import { Link } from "react-router-dom";
import "./../../styles/navbar.css";
import Icon from '../../assets/IconPng.png';

export function Navbar() {
    return (
        <nav>
            <ul>
                <li><Link to="/"><img src={Icon} alt="" className="IconNav"/> </Link></li>
            </ul>
            {/* <ul>
                <li><Link className="navButton" to="/about">Nosotros</Link></li>
                <li><Link className="navButton" to="/contact">Contáctanos</Link></li>
            </ul> */}
        </nav>
    );
}