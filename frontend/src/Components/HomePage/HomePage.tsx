import React, { useState } from "react";
import "./HomePage.css";
import SearchInputs from "../SearchInputs/SearchInputs";

const HomePage = () => {
  const [tripType, setTripType] = useState("oneway");

  return (
    <div className="container">
      {/* Header */}
      <div className="header">
        <h1 className="logo">
          mana<span>Bus</span>
        </h1>
        <button className="signin-btn">Sign In</button>
      </div>

      {/* Hero */}
      <div className="hero">
        <p className="hero-badge">🚌 India's Smartest Bus Network</p>

        <h2 className="hero-title">
          Travel <span>Smarter,</span>
        </h2>
        <h2 className="hero-title">Reach Further</h2>

        <p className="hero-desc">Book buses — fast, safe, and affordable.</p>
      </div>

      {/* Search Card */}
      <div className="search-card">
        {/* Tabs */}
        <div className="tabs">
          {["oneway", "round", "multi"].map((type) => (
            <button
              key={type}
              onClick={() => setTripType(type)}
              className={`tab ${tripType === type ? "active" : ""}`}
            >
              {type}
            </button>
          ))}
        </div>

        {/* Inputs */}
        <div>
          <SearchInputs/>
        </div>
        {/* <div className="inputs-grid">
          <input className="input" placeholder="From (Hyderabad)" />
          <input className="input" placeholder="To (Vijayawada)" />
          <input className="input" placeholder="Departure Date" />
          <input className="input" placeholder="Passengers" />
        </div> */}

        {/* Button */}
        <button className="search-btn">Search Buses →</button>
      </div>

      {/* Stats */}
      <div className="stats">
        {[
          { num: "500+", label: "Routes" },
          { num: "2M+", label: "Passengers" },
          { num: "98%", label: "On Time" },
          { num: "4.8★", label: "Rating" },
        ].map((item, i) => (
          <div key={i} className="stat">
            <p className="stat-num">{item.num}</p>
            <p className="stat-label">{item.label}</p>
          </div>
        ))}
      </div>

      {/* Popular Routes */}
      <div className="routes-section">
        <div className="routes-header">
          <h2>Popular Routes</h2>
          <span>See all</span>
        </div>

        <div className="routes-grid">
          {[
            {
              tag: "Most Booked",
              route: "HYD → VJA",
              time: "5h 30m",
              price: "₹350",
            },
            {
              tag: "New Route",
              route: "HYD → VSK",
              time: "11h 0m",
              price: "₹750",
            },
            {
              tag: "Flash Sale",
              route: "VJA → TPTY",
              time: "6h 45m",
              price: "₹280",
            },
            {
              tag: "Premium",
              route: "HYD → TPTY",
              time: "9h 0m",
              price: "₹620",
              highlight: true,
            },
          ].map((item, i) => (
            <div
              key={i}
              className={`route-card ${item.highlight ? "highlight" : ""}`}
            >
              <span className="badge">{item.tag}</span>

              <h3 className="route-title">{item.route}</h3>

              <p className="route-time">⏱ {item.time}</p>

              <p className="route-price">{item.price}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Why manaBus */}
      <div className="why-section">
        <h2 className="section-title">Why mana<span>Bus?</span></h2>

        <div className="why-grid">
          <div className="why-card">
            <div className="icon">💺</div>
            <h3>Comfy Seats</h3>
            <p>Recliner & sleeper options on all routes</p>
          </div>

          <div className="why-card">
            <div className="icon">⚡</div>
            <h3>Fast Booking</h3>
            <p>Confirm your seat in under 60 seconds</p>
          </div>

          <div className="why-card">
            <div className="icon">🛡️</div>
            <h3>Safe Travel</h3>
            <p>GPS tracked buses, verified drivers</p>
          </div>
        </div>
      </div>

      {/*Footer */}
      <div className="bottom-nav">
        <div className="nav-item active">
          <span>🏠</span>
          <p>Home</p>
        </div>

        <div className="nav-item">
          <span>🔍</span>
          <p>Search</p>
        </div>

        <div className="nav-item">
          <span>📅</span>
          <p>My Trips</p>
        </div>

        <div className="nav-item">
          <span>👤</span>
          <p>Profile</p>
        </div>
      </div>
    </div>
  );
};

export default HomePage;
