import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import PageWrapper from "../components/PageWrapper";

export default function Home() {
  const [properties, setProperties] = useState([]);
  const [favorites, setFavorites] = useState(
    JSON.parse(localStorage.getItem("favorites")) || []
  );

  const [search, setSearch] = useState("");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");

  useEffect(() => {
    fetch("http://localhost:5000/api/properties")
      .then(res => res.json())
      .then(data => setProperties(Array.isArray(data) ? data : []))
      .catch(() => setProperties([]));
  }, []);

  const toggleFavorite = (property) => {
    const updated =
      favorites.find(f => f._id === property._id)
        ? favorites.filter(f => f._id !== property._id)
        : [...favorites, property];

    setFavorites(updated);
    localStorage.setItem("favorites", JSON.stringify(updated));
  };

  const filteredProperties = properties.filter(p => {
    const matchSearch =
      p.title.toLowerCase().includes(search.toLowerCase()) ||
      p.location.toLowerCase().includes(search.toLowerCase());

    const matchMin = minPrice ? p.price >= Number(minPrice) : true;
    const matchMax = maxPrice ? p.price <= Number(maxPrice) : true;

    return matchSearch && matchMin && matchMax;
  });

  return (
    <PageWrapper>
      <div className="hero">
        <div className="hero-overlay">
          <h1>Find Your Dream Home</h1>
          <p>Search & filter properties across India</p>
        </div>
      </div>

      <div className="container">
        <div className="filter-bar">
          <input
            placeholder="Search by title or location"
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
          <input
            type="number"
            placeholder="Min ₹"
            value={minPrice}
            onChange={e => setMinPrice(e.target.value)}
          />
          <input
            type="number"
            placeholder="Max ₹"
            value={maxPrice}
            onChange={e => setMaxPrice(e.target.value)}
          />
        </div>

        <div className="property-grid">
          {filteredProperties.map(p => {
            const isFav = favorites.some(f => f._id === p._id);

            return (
              <div className="property-card" key={p._id}>
                <div className="image-box">
                  <img src={p.image} alt={p.title} />
                  <span className="badge">Buy</span>
                  <button
                    className="fav-btn"
                    onClick={() => toggleFavorite(p)}
                  >
                    {isFav ? "❤️" : "🤍"}
                  </button>
                </div>

                <div className="property-body">
                  <h3>{p.title}</h3>
                  <p className="location">{p.location}</p>
                  <p className="info">{p.info}</p>

                  <div className="price-row">
                    <span className="price">₹{p.price}</span>
                    <Link to={`/property/${p._id}`} className="btn">
                      See More
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {filteredProperties.length === 0 && (
          <p style={{ marginTop: 30 }}>No properties found.</p>
        )}
      </div>
    </PageWrapper>
  );
}
