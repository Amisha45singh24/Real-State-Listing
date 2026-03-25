import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import PageWrapper from "../components/PageWrapper";

export default function Favorites() {
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    setFavorites(JSON.parse(localStorage.getItem("favorites")) || []);
  }, []);

  return (
    <PageWrapper>
      <div className="container">
        <h2 className="page-title">Your Favorites</h2>

        {favorites.length === 0 ? (
          <p>No favorites added yet ❤️</p>
        ) : (
          <div className="property-grid">
            {favorites.map(p => (
              <div className="property-card" key={p._id}>
                <div className="image-box">
                  <img src={p.image} alt={p.title} />
                </div>
                <div className="property-body">
                  <h3>{p.title}</h3>
                  <p className="location">{p.location}</p>
                  <div className="price-row">
                    <span className="price">₹{p.price}</span>
                    <Link to={`/property/${p._id}`} className="btn">
                      See More
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </PageWrapper>
  );
}
