import React, { useRef } from "react";
import emailjs from "emailjs-com";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faHome,
  faPhoneAlt,
  faEnvelopeOpen,
  faShareAlt,
} from "@fortawesome/free-solid-svg-icons";
import {
  faFacebookF,
  faTwitter,
  faInstagram,
  faLinkedinIn,
} from "@fortawesome/free-brands-svg-icons";

function Contect() {
  const form = useRef();

  // EmailJS function
  const sendEmail = (e) => {
    e.preventDefault();

    emailjs
      .sendForm(
        "service_fdctxe3", // ✅ Your EmailJS Service ID
        "template_rwuv62l", // ✅ Your EmailJS Template ID
        form.current,
        "82IDAoUCw4UyDAt1P" // ✅ Your EmailJS Public Key
      )
      .then(
        () => {
          alert("✅ Message sent successfully!");
          form.current.reset();
        },
        (error) => {
          console.error("EmailJS Error:", error);
          alert("❌ Failed to send message, please try again.");
        }
      );
  };

  return (
    <div className="container-fluid py-5 mt-5">
      <div className="container py-5">
        {/* Heading */}
        <div className="text-center mb-5">
          <h3 className="text-danger text-uppercase">Contact Us</h3>
          <h1 className="display-5 mb-4 mt-3 fw-bold"style={{ color: "#7839edff" }}>Get In Touch With Us</h1>
          <p>
            Dolor sit amet consectetur, adipisicing elit. Ipsam, beatae maxime.
            Vel animi eveniet doloremque reiciendis soluta iste provident non
            rerum illum perferendis earum est architecto dolores vitae quia vero
            quod incidunt culpa corporis, porro doloribus. Voluptates nemo
            doloremque cum.
          </p>
        </div>

        <div className="row g-5">
          {/* LEFT SIDE - Contact Form */}
          <div className="col-lg-8">
            <h2 className="mb-4 fw-bold text-center" style={{ color: "#7839edff" }}>Our Contact Form</h2>
            <p className="text-center">
              The contact form is currently inactive. <br /> Get a functional
              and working contact form with Ajax & PHP in a few minutes. <br />
              Just copy and paste the files, add a little code and you're done.{" "}
            </p>
            <div className="bg-light rounded p-5 shadow-sm">
              <form ref={form} onSubmit={sendEmail}>
                <div className="row g-3">
                  <div className="col-md-6">
                    <input
                      type="text"
                      name="user_name" // ✅ must match template
                      className="form-control border-0 p-3"
                      placeholder="Your Name"
                      required
                    />
                  </div>
                  <div className="col-md-6">
                    <input
                      type="text"
                      name="user_phone" // ✅ must match template
                      className="form-control border-0 p-3"
                      placeholder="Your Phone"
                      required
                    />
                  </div>
                  <div className="col-12">
                    <input
                      type="email"
                      name="user_email" // ✅ must match template
                      className="form-control border-0 p-3"
                      placeholder="Email Address"
                      required
                    />
                  </div>
                  <div className="col-12">
                    <textarea
                      name="message" // ✅ must match template
                      className="form-control border-0 p-3"
                      rows="5"
                      placeholder="Message"
                      required
                    ></textarea>
                  </div>
                  <div className="col-12">
                    <button
                      className="btn btn-danger w-100 py-3"
                      type="submit"
                    >
                      Send Message
                    </button>
                  </div>
                </div>
              </form>
            </div>
          </div>

          {/* RIGHT SIDE - Contact Info */}
          <div className="col-lg-4">
            <div className="d-flex align-items-start mb-4">
              <FontAwesomeIcon
                icon={faHome}
                className="fa-2x text-danger me-3"
              />
              <div>
                <h5>Address</h5>
                <p>123 Street, Varanasi, India</p>
              </div>
            </div>

            <div className="d-flex align-items-start mb-4">
              <FontAwesomeIcon
                icon={faPhoneAlt}
                className="fa-2x text-danger me-3"
              />
              <div>
                <h5>Call Us</h5>
                <p>+91 98765 43210</p>
              </div>
            </div>

            <div className="d-flex align-items-start mb-4">
              <FontAwesomeIcon
                icon={faEnvelopeOpen}
                className="fa-2x text-danger me-3"
              />
              <div>
                <h5>Email Us</h5>
                <p>info@goshareby.com</p>
              </div>
            </div>

            <div className="d-flex align-items-start">
              <FontAwesomeIcon
                icon={faShareAlt}
                className="fa-2x text-danger me-3"
              />
              <div>
                <h5>Follow Us</h5>
                <div className="d-flex mt-2">
                  <a
                    className="btn btn-danger rounded-circle d-flex align-items-center justify-content-center me-2"
                    style={{ width: "45px", height: "45px" }}
                    href="#"
                  >
                    <FontAwesomeIcon icon={faFacebookF} size="lg" />
                  </a>
                  <a
                    className="btn btn-danger rounded-circle d-flex align-items-center justify-content-center mx-2"
                    style={{ width: "45px", height: "45px" }}
                    href="#"
                  >
                    <FontAwesomeIcon icon={faTwitter} size="lg" />
                  </a>
                  <a
                    className="btn btn-danger rounded-circle d-flex align-items-center justify-content-center mx-2"
                    style={{ width: "45px", height: "45px" }}
                    href="#"
                  >
                    <FontAwesomeIcon icon={faInstagram} size="lg" />
                  </a>
                  <a
                    className="btn btn-danger rounded-circle d-flex align-items-center justify-content-center ms-2"
                    style={{ width: "45px", height: "45px" }}
                    href="#"
                  >
                    <FontAwesomeIcon icon={faLinkedinIn} size="lg" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Contect;
