export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        {/* ABOUT */}
        <div className="footer-col">
          <h3>GharLelo</h3>
          <p>
            GharLelo is a modern real estate platform to help you buy
            verified properties across India with ease and trust.
          </p>
        </div>

        {/* HELP */}
        <div className="footer-col">
          <h4>Help</h4>
          <ul>
            <li>How to Buy</li>
            <li>How to Rent</li>
            <li>FAQs</li>
            <li>Support</li>
          </ul>
        </div>

        {/* CONTACT */}
        <div className="footer-col">
          <h4>Contact Us</h4>
          <p>Email: support@gharlelo.com</p>
          <p>Phone: +91 98765 43210</p>
          <p>Delhi, India</p>
        </div>
      </div>

      <div className="footer-bottom">
        © {new Date().getFullYear()} GharLelo. All rights reserved.
      </div>
    </footer>
  );
}
