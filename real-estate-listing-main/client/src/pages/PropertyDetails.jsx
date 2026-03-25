import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import PageWrapper from "../components/PageWrapper";

export default function PropertyDetails() {
  const { id } = useParams();
  const [property, setProperty] = useState(null);

  useEffect(() => {
    fetch(`http://localhost:5000/api/properties/${id}`)
      .then(res => res.json())
      .then(data => setProperty(data));
  }, [id]);

  if (!property) return <p style={{ padding: 20 }}>Loading...</p>;

  return (
    <PageWrapper>
      <div className="details-container">
        <img src={property.image} className="details-image" />

        <div className="details-box">
          <h2>{property.title}</h2>
          <p className="details-location">{property.location}</p>
          <p className="details-info">{property.info}</p>

          <h3 className="details-price">₹{property.price}</h3>

          <div className="details-section">
            <h4>Facilities</h4>
            <ul>
              <li>✔ Parking</li>
              <li>✔ Power Backup</li>
              <li>✔ 24×7 Water</li>
            </ul>
          </div>

          <div className="details-section">
            <h4>Broker Contact</h4>
            <p>📞 +91 98765 43210</p>
          </div>
        </div>
      </div>
    </PageWrapper>
  );
}
