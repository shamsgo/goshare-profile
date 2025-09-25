import React from "react";

// import images from assets
import heroImg from "../assets/hero-img-1.png";
import aboutImg from "../assets/about-1.png";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faCommentDots,
  faSms,
  faChartLine,
} from "@fortawesome/free-solid-svg-icons";
import { faWhatsapp } from "@fortawesome/free-brands-svg-icons";

const services = [
  {
    icon: faCommentDots,
    title: "RCS Messaging",
    desc: "Deliver rich, interactive messaging experiences directly to your customers with RCS technology, elevating your brand communication.",
  },
  {
    icon: faWhatsapp,
    title: "WhatsApp Business API",
    desc: "Engage your audience on the world’s most popular messaging app with automated, personalized WhatsApp conversations that boost loyalty.",
  },
  {
    icon: faSms,
    title: "SMS Messaging",
    desc: "Reach customers instantly with reliable, high-delivery-rate SMS campaigns that keep your brand top of mind across all devices.",
  },
  {
    icon: faChartLine,
    title: "Advanced Analytics",
    desc: "Gain actionable insights with our detailed analytics dashboard to measure campaign effectiveness and optimize customer engagement.",
  },
];

function Home() {
  const cardStyle = {
    flex: "1 1 calc(33.33% - 1rem)",
    maxWidth: "300px",
    minWidth: "280px",
    background: "white",
    borderRadius: "0.5rem",
    padding: "1.5rem",
    textAlign: "center",
    boxShadow: "0 0 10px rgba(0,0,0,0.1)",
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-between",
    height: "420px",
  };

  const iconStyle = {
    background: "#f8f9fa",
    borderRadius: "50%",
    width: "96px",
    height: "96px",
    margin: "0 auto 1.5rem",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  };
  return (
    <>
      {/* Hero Section */}
      <div className="hero-header overflow-hidden px-5 mt-5">
        <div className="row gy-5 align-items-center">
          {/* Left Side Content */}
          <div className="col-lg-6 wow fadeInLeft" data-wow-delay="0.1s">
            <h1
              className="display-4 mb-4 fw-bold wow fadeInUp"
              data-wow-delay="0.3s"
              style={{ color: "#7839edff" }} // Bootstrap purple shade
            >
              Unlock Revenue with <br /> Cloud Messaging Solutions
            </h1>

            <p
              className="fs-4 -text-primery mb-4 wow fadeInUp"
              data-wow-delay="0.5s"
            >
              Win new customers with the #1 messaging automation platform for
              <strong> WhatsApp, SMS, and RCS</strong> — designed to boost
              engagement, conversions, and revenue.
            </p>

            <a
              href="#"
              className="btn btn-danger rounded-pill py-3 px-5 fw-semibold wow fadeInUp"
              data-wow-delay="0.7s"
            >
              Get Started
            </a>
          </div>

          {/* Right Side Image */}
          <div
            className="col-lg-6 wow fadeInRight text-center"
            data-wow-delay="0.2s"
          >
            <img src={heroImg} className="img-fluid hero-img" alt="hero" />
          </div>
        </div>
      </div>

      {/* About  Section */}
      <div
        className="container-fluid overflow-hidden py-5 mt-5"
        style={{ marginTop: "6rem" }}
      >
        <div className="container py-5">
          <div className="row g-5">
            {/* Left Side Image */}
            <div className="col-lg-6 wow fadeInUp" data-wow-delay="0.1s">
              <div className="RotateMoveLeft">
                <img
                  src={aboutImg}
                  className="img-fluid w-100 image-move"
                  alt="About"
                />
              </div>
            </div>

            {/* Right Side Content */}
            <div className="col-lg-6 wow fadeInUp" data-wow-delay="0.3s">
              <h4 className="mb-1 text-pink">About Us</h4>
              <h1 className="display-5 fw-bold mb-4"
                style={{ color: "#7839edff" }}>
                Get Started Easily With a Personalized Product Tour
              </h1>
              <p className="mb-4 text-primery fs-5">
                Start your journey with GoShareBy by taking a quick, custom
                product tour that helps you master your messaging campaigns
                instantly.
              </p>
              <a href="#" className="btn btn-danger rounded-pill py-3 px-5">
                About More
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* service section  */}

      <div className="container-fluid service py-5">
        <div
          className="text-center mx-auto mb-5 wow fadeInUp"
          data-wow-delay="0.1s"
          style={{ maxWidth: "900px" }}
        >
          <h4 className="text-pink">Our Feature</h4>
          <h1 className="display-5 mb-4  fw-bold" style={{ color: "#7839edff" }}>
            Important Features for Messaging &amp; Analytics
          </h1>

          <p className="mb-0 -text-primary">
            Our platform offers a comprehensive suite of messaging solutions
            designed to elevate customer engagement and deliver measurable
            results. With Rich Communication Services (RCS), you can send
            interactive, media-rich messages that transform traditional SMS into
            dynamic conversations, enhancing user experience and boosting
            response rates. Our WhatsApp messaging integration allows you to
            reach millions instantly through a trusted and widely-used channel,
            enabling personalized and secure communication. For rapid and
            reliable outreach, SMS marketing ensures your <br /> messages are
            delivered promptly with high deliverability, perfect for
            time-sensitive campaigns. Complementing these <br /> messaging
            tools, our advanced analytics provide deep insights into campaign
            performance, helping you make data- <br /> driven decisions to
            optimize engagement and maximize ROI.{" "}
          </p>
        </div>

        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center",
            gap: "1.5rem",
          }}
        >
          {services.map((service, index) => (
            <div key={index} className="service-card text-center p-4 rounded">
              <div className="icon-box mb-5">
                <FontAwesomeIcon icon={service.icon} className="service-icon" />
              </div>

              <h4 className="fw-bold mb-3" style={{ color: "#7839edff" }}>{service.title}</h4>
              <p className="mb-4">{service.desc}</p>

              <a
                href="#"
                className="btn btn-danger rounded-pill px-4 py-2"
              >
                Read More
              </a>
            </div>
          ))}
        </div>

        {/* More Features Button */}
        <div
          className="col-12 wow fadeInUp text-center mt-5"
          data-wow-delay="1.3s"
        >
          <div className="my-3">
            <a
              href="#"
              className="btn btn-danger d-inline rounded-pill px-5 py-3"
            >
              More Features
            </a>
          </div>
        </div>
      </div>

      {/* <!-- FAQ Start --> */}
      <div className="container-fluid FAQ bg-light overflow-hidden py-5">
        <div className="container py-5">
          <div className="row g-5 align-items-center">
            {/* Left Side Accordion */}
            <div className="col-lg-6 wow fadeInLeft" data-wow-delay="0.1s">
              <div className="accordion" id="accordionExample">
                {/* Accordion Item 1 */}
                <div className="accordion-item border-0 mb-4">
                  <h2 className="accordion-header" id="headingOne">
                    <button
                      className="accordion-button rounded-top custom-accordion-btn text-primery  "
                      type="button"
                      data-bs-toggle="collapse"
                      data-bs-target="#collapseOne"
                      aria-expanded="true"
                      aria-controls="collapseOne"
                    >
                      Why should I choose your messaging platform?
                    </button>
                  </h2>
                  <div
                    id="collapseOne"
                    className="accordion-collapse collapse show"
                    aria-labelledby="headingOne"
                    data-bs-parent="#accordionExample"
                  >
                    <div className="accordion-body my-2 text">
                      <h5 style={{ color: "#7839edff" }}>Omni-Channel Communication Made Easy</h5>
                      <p className="text-primery">
                        Our platform integrates WhatsApp, SMS, and RCS messaging
                        in a single dashboard, enabling seamless multi-channel
                        campaigns with real-time analytics and automation.
                      </p>
                      <p className="text-primery">
                        We prioritize message deliverability, personalized
                        customer engagement, and user-friendly campaign
                        management to boost your marketing ROI.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Accordion Item 2 */}
                <div className="accordion-item border-0 mb-4">
                  <h2 className="accordion-header" id="headingTwo">
                    <button
                      className="accordion-button collapsed rounded-top custom-accordion-btn text-primery "
                      type="button"
                      data-bs-toggle="collapse"
                      data-bs-target="#collapseTwo"
                      aria-expanded="false"
                      aria-controls="collapseTwo"
                    >
                      Are there any hidden charges or fees?
                    </button>
                  </h2>
                  <div
                    id="collapseTwo"
                    className="accordion-collapse collapse"
                    aria-labelledby="headingTwo"
                    data-bs-parent="#accordionExample"
                  >
                    <div className="accordion-body my-2">
                      <h5 style={{ color: "#7839edff" }}>Transparent Pricing</h5>
                      <p className="text-primery">
                        We offer clear pricing plans based on message volume and
                        channels used. There are no hidden fees, setup costs, or
                        surprise charges.
                      </p>
                      <p className="text-primery">
                        Our goal is to provide cost-effective solutions tailored
                        to your needs, with optional add-ons for advanced
                        features and support.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Accordion Item 3 */}
                <div className="accordion-item border-0">
                  <h2 className="accordion-header" id="headingThree">
                    <button
                      className="accordion-button collapsed rounded-top custom-accordion-btn text-primery "
                      type="button"
                      data-bs-toggle="collapse"
                      data-bs-target="#collapseThree"
                      aria-expanded="false"
                      aria-controls="collapseThree"
                    >
                      What challenges does your platform solve?
                    </button>
                  </h2>
                  <div
                    id="collapseThree"
                    className="accordion-collapse collapse"
                    aria-labelledby="headingThree"
                    data-bs-parent="#accordionExample"
                  >
                    <div className="accordion-body my-2">
                      <h5 style={{ color: "#7839edff" }}>Effective Customer Reach and Engagement</h5>
                      <p className="text-primery">
                        We address common communication challenges such as low
                        engagement, message deliverability, and channel
                        fragmentation by unifying messaging under one platform.
                      </p>
                      <p className="text-primery">
                        Our intelligent campaign manager and analytics help you
                        optimize outreach strategies to maximize customer
                        response and retention.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Side Image */}
            <div className="col-lg-6 wow fadeInRight" data-wow-delay="0.3s">
              <div className="FAQ-img RotateMoveRight rounded">
                <img
                  src={aboutImg}
                  className="img-fluid w-100"
                  alt="Messaging Platform FAQ"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Home;
