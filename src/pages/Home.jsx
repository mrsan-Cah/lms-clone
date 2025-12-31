import React from "react";
import { Link } from "react-router-dom";

function Home() {
  return (
    <div style={{ padding: "2rem", textAlign: "center" }}>
      <h1>Welcome to Coursera Clone</h1>
      <p>Learn anything, anytime, anywhere!</p>
      <Link to="/login">
        <button style={{ padding: "0.5rem 1rem", marginTop: "1rem" }}>
          Login
        </button>
      </Link>
    </div>
  );
}

export default Home;
