import React from "react";
import aboutImg from "../assets/about-1.png";
import heroImg from "../assets/hero-img-1.png";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faCommentDots,
  faSms,
  faChartLine,
  faCogs,
} from "@fortawesome/free-solid-svg-icons";
const About = () => {
  return (
    <>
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
              <h1 className="display-5 fw-bold mb-4" style={{ color: "#7839edff" }}>
                Powering Customer Engagement Through Messaging Innovation
              </h1>
              <p className="mb-4 text-primery fs-5">
                We help brands connect with their customers at scale using our
                enterprise-grade messaging platform. Whether it’s WhatsApp, RCS,
                or SMS, our campaign system ensures high deliverability,
                real-time engagement, and measurable results. Built for
                performance, our platform handles millions of messages per
                second with the reliability your business needs.
              </p>
              <a href="#" className="btn btn-danger rounded-pill py-3 px-5">
                About More
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* <!-- Feature Start --> */}
      <div className="container-fluid feature overflow-hidden py-5 ">
        <div className="container py-5">
          <div
            className="text-center mx-auto mb-5 wow fadeInUp"
            data-wow-delay="0.1s"
            style={{ maxWidth: "900px" }}
          >
            <h4 className="text-pink">Our Feature</h4>
            <h1 className="display-5 mb-4  fw-bold" style={{ color: "#7839edff" }}>
              Powerful Features for Messaging Campaigns
            </h1>

            <p className="mb-0 text-primery fs-5">
              Deliver personalized communication at scale through WhatsApp, SMS,
              and RCS. Our platform ensures maximum engagement, message
              deliverability, and performance tracking—all from one unified
              dashboard.
            </p>
          </div>

          {/* Features Grid */}
          <div className="row g-4 justify-content-center text-center mb-5">
            {/* RCS Messaging */}
            <div
              className="col-md-6 col-lg-4 col-xl-3 wow fadeInUp"
              data-wow-delay="0.1s"
            >
              <div className="service-card text-center rounded p-4 bg-white">
                <div className="d-inline-block rounded bg-light p-4 mb-4">
                  <FontAwesomeIcon
                    icon={faCommentDots}
                    size="3x"
                    className="service-icon"
                  />
                </div>
                <div className="feature-content">
                  <a href="#" className="h4 " style={{ color: "#7839edff" }}>
                    Multi-Channel Messaging{" "}
                    <FontAwesomeIcon  />
                  </a>
                  <p className="mt-4 mb-0 text-primery">
                    Send campaigns via WhatsApp, SMS, and RCS with ease and
                    consistency across channels.
                  </p>
                </div>
              </div>
            </div>

            {/* SMS Campaigns */}
            <div
              className="col-md-6 col-lg-4 col-xl-3 wow fadeInUp"
              data-wow-delay="0.5s"
            >
              <div className="service-card text-center rounded p-4 bg-white">
                <div className="d-inline-block rounded bg-light p-4 mb-4">
                  <FontAwesomeIcon
                    icon={faSms}
                    size="3x"
                    className="service-icon"
                  />
                </div>
                <div className="feature-content">
                  <a href="#" className="h4 " style={{ color: "#7839edff" }}>
                    Campaign Automation <FontAwesomeIcon  />
                  </a>
                  <p className="mt-4 mb-0 text-primery">
                    Set up automated workflows and schedule campaigns with
                    trigger-based logic.
                  </p>
                </div>
              </div>
            </div>

            {/* Analytics */}
            <div
              className="col-md-6 col-lg-4 col-xl-3 wow fadeInUp"
              data-wow-delay="0.7s"
            >
              <div className="service-card text-center rounded p-4 bg-white">
                <div className="d-inline-block rounded bg-light p-4 mb-4">
                  <FontAwesomeIcon
                    icon={faChartLine}
                    size="3x"
                    className="service-icon"
                  />
                </div>
                <div className="feature-content">
                  <a href="#" className="h4 " style={{ color: "#7839edff" }}>
                    Real-Time Analytics <FontAwesomeIcon  />
                  </a>
                  <p className="mt-4 mb-0 text-primery">
                    Track opens, clicks, delivery rates, and engagement metrics
                    with instant reporting.
                  </p>
                </div>
              </div>
            </div>

            {/* Automation & Integrations */}
            <div
              className="col-md-6 col-lg-4 col-xl-3 wow fadeInUp"
              data-wow-delay="0.9s"
            >
              <div className="service-card text-center rounded p-4 bg-white">
                <div className="d-inline-block rounded bg-light p-4 mb-4">
                  <FontAwesomeIcon
                    icon={faCogs}
                    size="3x"
                    className="service-icon"
                  />
                </div>
                <div className="feature-content">
                  <a href="#" className="h4 "style={{ color: "#7839edff" }}>
                    Smart Audience Segmentation{" "}
                    <FontAwesomeIcon  />
                  </a>
                  <p className="mt-4 mb-0 text-primery">
                    Group contacts by behavior, demographics, or channel
                    preference to maximize impact.
                  </p>
                </div>
              </div>
            </div>

            {/* Button */}
            <div className="col-12 wow fadeInUp" data-wow-delay="1.3s">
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
        </div>
      </div>

      {/* Bottom Section */}
      <div className="row g-5 pt-5" style={{ marginTop: "6rem" }}>
        <div className="col-lg-6 wow fadeInLeft" data-wow-delay="0.1s">
          <div
            className="feature-img RotateMoveLeft h-100"
            style={{ objectFit: "cover" }}
          >
            <img
              src={heroImg}
              className="img-fluid w-100 h-100"
              alt="Messaging Platform Features"
            />
          </div>
        </div>
        <div className="col-lg-6 wow fadeInRight" data-wow-delay="0.1s">
          <h4 className="text-pink ">Highlights</h4>
          <h1 className="display-5 mb-4  fw-bold"style={{ color: "#7839edff" }}>
            Transform Visitors Into Engaged Customer
          </h1>
          <p className="mb-4 text-primery ">
            Our CPaaS platform helps enterprises build meaningful connections
            with customers using scalable and intelligent messaging. From
            acquisition to retention, we streamline every interaction for better
            ROI.
          </p>
          <div className="row g-4">
            <div className="col-6">
              <div className="d-flex">
                <i className="fas fa-paper-plane fa-4x text-secondary"></i>
                <div className="d-flex flex-column ms-3">
                  <h2 className="mb-0 fw-bold">12M+</h2>
                  <small className="text-dark">Messages Delivered Daily</small>
                </div>
              </div>
            </div>
            <div className="col-6">
              <div className="d-flex">
                <i className="fas fa-users fa-4x text-secondary"></i>
                <div className="d-flex flex-column ms-3">
                  <h2 className="mb-0 fw-bold">10,000+</h2>
                  <small className="text-dark">Active Clients</small>
                </div>
              </div>
            </div>
          </div>
          <div className="my-4">
            <a href="#" className="btn btn-danger  rounded-pill py-3 px-5">
              Learn More
            </a>
          </div>
        </div>
      </div>

      {/* <!-- Blog Start --> */}
    </>
  );
};

export default About;
