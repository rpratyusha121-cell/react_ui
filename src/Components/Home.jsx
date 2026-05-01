import React from "react";
import "./Home.css";

const Home = () => {
  return (
    <div className="home-container">
      <h1 className="title">What are you looking for?</h1>

      <div className="search-box">
        <span className="icon">🔍</span>
        <input
          type="text"
          placeholder="Ask anything..."
          className="search-input"
        />
      </div>

      <div className="suggestions">
        <div className="card">Explain Kubernetes simply</div>
        <div className="card">Deploy Angular app using Docker</div>
        <div className="card">React interview questions</div>
        <div className="card">AWS architecture for beginners</div>
      </div>
    </div>
  );
};

export default Home;
