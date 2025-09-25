import React from "react";
import {
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaLinkedinIn,
} from "react-icons/fa";
import { IoLocationSharp } from "react-icons/io5";
import { MdEmail, MdPhone, MdPrint } from "react-icons/md";

const Footer = () => {
  return (
    <>
      {/* ===== Footer Section ===== */}
      <footer className="bg-light text-dark pt-5 pb-3">
        <div className="container">
          <div className="row">
            {/* Company */}
            <div className="col-md-3 mb-4">
              <h5 className="fw-bold mb-3 "style={{ color: "#7839edff" }}>Company</h5>
              <ul className="list-unstyled">
                <li>
                  <a href="/" className="footer-link">
                    Home
                  </a>
                </li>
                <li>
                  <a href="/about" className="footer-link">
                    About Us
                  </a>
                </li>
                <li>
                  <a href="/services" className="footer-link">
                    Our Services
                  </a>
                </li>
                <li>
                  <a href="/contact" className="footer-link">
                    Contact Us
                  </a>
                </li>
              </ul>
            </div>

            {/* Services */}
            <div className="col-md-3 mb-4">
              <h5 className="fw-bold mb-3"style={{ color: "#7839edff" }}>Services</h5>
              <ul className="list-unstyled">
                <li>
                  <a href="#" className="footer-link">
                    SMS
                  </a>
                </li>
                <li>
                  <a href="#" className="footer-link">
                    Email
                  </a>
                </li>
                <li>
                  <a href="#" className="footer-link">
                    WhatsApp
                  </a>
                </li>
                <li>
                  <a href="#" className="footer-link">
                    RCS
                  </a>
                </li>
              </ul>
            </div>

            {/* Contact Info */}
            <div className="col-md-3 mb-4">
              <h5 className="fw-bold mb-3 " style={{ color: "#7839edff" }}>Contact Info</h5>
              <ul className="list-unstyled">
                <li className="d-flex align-items-center mb-2">
                  <IoLocationSharp className="text-danger me-2" />
                  123 Street, New York, USA
                </li>
                <li className="d-flex align-items-center mb-2">
                  <MdEmail className="text-danger me-2" />
                  info@goshareby.com
                </li>
                <li className="d-flex align-items-center mb-2">
                  <MdPhone className="text-danger me-2" />
                  +012 345 67890
                </li>
                <li className="d-flex align-items-center mb-2">
                  <MdPrint className="text-danger me-2" />
                  +012 345 67890
                </li>
              </ul>
            </div>

            {/* Social Icons */}
            <div className="col-md-3 mb-4">
              <h5 className="fw-bold mb-3 "style={{ color: "#7839edff" }}>Follow Us</h5>
              <div className="d-flex gap-2 mt-3">
                <a href="#" className="social-icon">
                  <FaFacebookF />
                </a>
                <a href="#" className="social-icon">
                  <FaTwitter />
                </a>
                <a href="#" className="social-icon">
                  <FaInstagram />
                </a>
                <a href="#" className="social-icon">
                  <FaLinkedinIn />
                </a>
              </div>
            </div>
          </div>
        </div>
      </footer>

      {/* ===== Copyright ===== */}
      <div className="container-fluid py-3 bg-black">
        {" "}
        <div className="container text-center">
          {" "}
          <p className="mb-0 text-light">
            {" "}
            © {new Date().getFullYear()}{" "}
            <a href="#" className="text-decoration-none">
              {" "}
              <span className="text-danger fw-bold">goshareby</span>{" "}
            </a>{" "}
            , All rights reserved.{" "}
          </p>{" "}
        </div>{" "}
      </div>
    </>
  );
};

export default Footer;
