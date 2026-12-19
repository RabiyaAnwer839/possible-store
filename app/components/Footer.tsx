import {
  FaFacebookF,
  FaInstagram,
  FaTiktok,
} from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="footer">

      <div className="footer-main">

        {/* Contact */}
        <div className="footer-contact">
          <h3>CONTACT US</h3>

          <div className="contact-details">
            <p>
              2025 © Possible. Allama Iqbal
              <br />
              town Khanewal
              <br />
              Helpline 1) 0300-6782013
            </p>

            <p>
              Helpline 2) 0327-6911569
              <br />
              bui.possible@outlook.com
              <br />
              8:00 AM To 4:00 PM Monday - Saturday
            </p>
          </div>
        </div>


        {/* Newsletter */}
        <div className="footer-newsletter">

          <h2>NEWSLETTER</h2>

          <form className="newsletter-form">
            <input
              type="email"
              placeholder="Your Email Id"
              aria-label="Your Email Id"
            />

            <button type="submit">
              SUBMIT NOW
            </button>
          </form>

          <p className="newsletter-note">
            By subscribing, you accept the Privacy Policy
          </p>

          <div className="footer-socials">

            <a href="#" aria-label="Facebook">
              <FaFacebookF />
            </a>

            <a href="#" aria-label="Instagram">
              <FaInstagram />
            </a>

            <a href="#" aria-label="TikTok">
              <FaTiktok />
            </a>

          </div>

        </div>

      </div>


      {/* Copyright */}
      <div className="footer-bottom">
        <p>
          © Copyright 2025 | <strong>Possible Skin</strong> All Rights Reserved | Terms of Service
        </p>
      </div>

    </footer>
  );
}