import React from 'react'
import '../css/Home.css'
import {
  FaRegClock,
  FaUserDoctor,
  FaRegCalendarCheck, FaHeart, FaCheck, FaHeartPulse, 
  FaBriefcaseMedical, FaRegStar, FaArrowLeft,
   FaArrowRight, FaBehance, FaTwitter,FaUser,FaEnvelope,FaPhone,FaCalendar,FaBookmark,FaChevronDown,FaQuoteLeft,FaStar,FaPinterestP


} from "react-icons/fa6";
import { FaXTwitter, FaLinkedinIn, FaFacebookF, FaArrowUpRightFromSquare } from "react-icons/fa6";
import { FiBell } from 'react-icons/fi';
function Footer() {
  return (
    <div>
        <footer className="footer">
      <div className="footer-container">
        {/* Top Row */}
        <div className="footer-top">
          <div className="logo">
            <span className="logo-icon">+</span>
            <h2>Mediket</h2>
          </div>

          <h3 className="tagline">Award Wining Medical</h3>
        </div>

        <div className="footer-line"></div>

        {/* Main Columns */}
        <div className="footer-grid">
          {/* About */}
          <div>
            <h4>About Us</h4>
            <p className="about-text">
              Completely e-enable covalent functionalities and medical
              positioning infomediarie interactively
            </p>

            <p className="contact">
              17/B New Division Road <br />
              NY 10003 - USA
            </p>

            <p className="contact">+123 (4567) 890</p>
            <p className="contact">example@gmail.com</p>
          </div>

          {/* Links */}
          <div>
            <h4>Site Links</h4>
            <ul className="links">
              <li>Our Services</li>
              <li>About us</li>
              <li>Our Team</li>
              <li>Testimonial</li>
              <li>Contact Us</li>
              <li>Blog Grid</li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4>Subscribe Newsletter</h4>

            <div className="newsletter-text">
              <FiBell />
              <p>
                Signup our newsletter for lates updates from our medical anytime
              </p>
            </div>

            <div className="newsletter-box">
              <input type="email" placeholder="hello@gmail.com" />
              <button>
                <FaArrowRight />
              </button>
            </div>

            <div className="socials">
              <span><FaFacebookF /></span>
              <span><FaTwitter /></span>
              <span><FaLinkedinIn /></span>
              <span><FaPinterestP /></span>
            </div>
          </div>
        </div>

        <div className="footer-line"></div>

        {/* Bottom */}
        <div className="footer-bottom">
          <p>Copyright © 2024 Mediket. Design By - aonetheme</p>

          <div className="footer-links">
            <span>FACEBOOK</span>
            <span>TWITTER</span>
            <span>INSTAGRAM</span>
          </div>
        </div>
      </div>
    </footer>
    </div>
  )
}

export default Footer
