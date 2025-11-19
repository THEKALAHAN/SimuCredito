import React from "react";
import { Link } from "react-router-dom";
import { Navbar } from "./sections/navbar";
import "./../styles/home.css";
import { Simulador } from "./sections/simulador";

export function Home() {
    return (
        <div>
            <Navbar />
            <div className="home-container">
            <Simulador />
            </div>
        </div>
    );
}