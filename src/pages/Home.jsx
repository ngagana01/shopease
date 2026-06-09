import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="hero">
      <div className="hero-content">
        <h1>Modern Shopping Experience</h1>

        <p>
          Discover amazing products with
          the best prices.
        </p>

        <Link to="/products">
          <button className="hero-btn">
            Shop Now
          </button>
        </Link>
      </div>
    </div>
  );
}

export default Home;