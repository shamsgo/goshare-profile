import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faCommentDots,
  faSms,
  faChartLine,
  faCogs,
  faShieldAlt,
} from "@fortawesome/free-solid-svg-icons";
import { faWhatsapp } from "@fortawesome/free-brands-svg-icons";
import aboutImg from "../assets/about-1.png";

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
  {
    icon: faCogs,
    title: "Automation & Integrations",
    desc: "Simplify your workflows with powerful automation tools and seamless integrations that connect your messaging with existing systems.",
  },
  {
    icon: faShieldAlt,
    title: "Security & Compliance",
    desc: "Ensure your communications meet global security and privacy standards, protecting your data and building customer trust.",
  },
  {
    icon: faSms,
    title: "SMS Messaging",
    desc: "Reach customers instantly with reliable, high-delivery-rate SMS campaigns that keep your brand top of mind across all devices.",
  },
  {
    icon: faCogs,
    title: "Automation & Integrations",
    desc: "Simplify your workflows with powerful automation tools and seamless integrations that connect your messaging with existing systems.",
  },
];

const Service = () => {
  return (
    <>
      <div
        className="container-fluid service py-5"
        style={{ marginTop: "90px" }} // 👈 navbar ke neeche jagah banayi
      >
        <div className="text-center mx-auto mb-5" style={{ maxWidth: "900px" }}>
          <h4 className="text-danger">Our Feature</h4>
          <h1
            className="display-5 mb-4  fw-bold"
            style={{ color: "#7839edff" }}
          >
            Important Features for Messaging &amp; Analytics
          </h1>
          <p className="mb-0 text-primery">
            Our platform offers a comprehensive suite of messaging solutions...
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
            <div
              key={index}
              className="service-card d-flex flex-column p-4 bg-white rounded"
            >
              <div className="d-inline-block rounded bg-light p-4 mb-4 text-center">
                <FontAwesomeIcon icon={service.icon} className="service-icon" />
              </div>

              <h4 className="mb-3" style={{ color: "#7839edff" }}>{service.title}</h4>
              <p className="flex-grow-1 mb-3">{service.desc}</p>
              <a
                href="#"
                className="btn btn-danger rounded-pill px-4 py-2 text-white"
                style={{ color: "rgba(253, 13, 181, 1)", fontWeight: 500 }}
              >
                Read More
              </a>
            </div>
          ))}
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
};

export default Service;
