import React from "react";
import { useState, useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay, EffectFade, Navigation } from "swiper/modules";
import "../assets/css/mystyle.css";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/effect-fade";

import {
  Accordion,
  AccordionSummary,
  AccordionDetails,

} from "@mui/material";
import { BiPlus, BiX } from "react-icons/bi";
import exploreOur from "../assets/images/businessv/expovertical.webp";
import mainImg from "../assets/images/businessv/fsp.webp";
import imgCenter from "../assets/images/businessv/mlfounder.webp";
import arowIcn from "../assets/images/home/brandclrdiagonalarw.svg";
import branclrarow from "../assets/images/home/branclrarow.svg";
import swiiperleftarw from "../assets/images/home/swiiper-leftarw.svg";
import swiperrightarw from "../assets/images/home/swiperrightarw.svg";
import invimg1 from "../assets/images/businessv/slidv1.webp";
import invimg2 from "../assets/images/businessv/slidv2.webp";
import invimg3 from "../assets/images/businessv/slidv3.webp";
import servsl1 from "../assets/images/businessv/sicon1.svg";
import servsl2 from "../assets/images/businessv/sicon2.svg";


const Businessverticals = () => {
  const [expandedIndex, setExpandedIndex] = useState(0);

  const toggle = (index) => {
    setExpandedIndex(expandedIndex === index ? null : index);
  };

  const verticalsData = [
    {
      title: "Capital Markets",
      content:
        "Pantomath partners with issuers to raise capital through IPOs, FPOs, QIPs, rights issues, and private placements.  We bring deep regulatory expertise, market insight, and institutional relationships to deliver efficient capital-raising strategies.  As one of India’s leading ECM advisors, Pantomath has executed 150+ equity transactions, building lasting value for issuers and investors alike.",
    },
    {
      title: "Mergers & Acquisitions",
      content:
        "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, ",
    },
    {
      title: "Private Equity",
      content:
        "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, ",
    },
    {
      title: "Valuation Services",
      content:
        "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, ",
    },
  ];


  const swiperRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const ServiceData = [
    {
      icon: servsl1,
      cardimg: invimg1,
      category: "AI Powered Investment Tech",
      title: "Capital Markets Platforms",
      desc: "Raising capital through IPOs, FPOs, QIPs, Rights Issues, and Private Placements with deep regulatory expertise and strong institutional investor access.",
    },
    {
      icon: servsl2,
      cardimg: invimg2,
      category: "Capital Markets Advisory",
      title: "Mergers & Acquisitions",
      desc: "Pantomath supports mid-market businesses through major financial transitions—buying, selling, or restructuring—by delivering senior-led, data-driven M&A advice.",
    },
    {
      icon: servsl1,
      cardimg: invimg3,
      category: "Private Equity",
      title: "Private Equity",
      desc: "Pantomath helps investors find, evaluate, improve, and exit investments with strong insights and execution.",
    },
    {
      icon: servsl2,
      cardimg: invimg2,
      category: "Capital Markets Advisory",
      title: "Mergers & Acquisitions",
      desc: "Pantomath supports mid-market businesses through major financial transitions—buying, selling, or restructuring—by delivering senior-led, data-driven M&A advice.",
    },
    {
      icon: servsl1,
      cardimg: invimg3,
      category: "Private Equity",
      title: "Private Equity",
      desc: "Pantomath helps investors find, evaluate, improve, and exit investments with strong insights and execution.",
    },
  ];

  return (
    <>

      <section className="innerbannercontactus businessvertical-page-sec first-section">
        <div className="cust-container">
          <div className="banniner-title">
            <h1>Business Verticals</h1>
            <ul className="breadcrumb">
              <li className="breadcrumb-item">
                <a href="/">Home</a>
              </li>
              <li className="breadcrumb-item">Business Verticals</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="finance-section">
        <div className="cust-container">
          <div className="finance-sec-inner">
            <div className="finance-sec-img">
              <img src={mainImg} alt="Financial analysis" />
            </div>

            <div className="finance-content">
              <span className="io-tag">Multi-Vertical Architecture Backed by Domain Expertise</span>

              <h2 className="common-sec-title mtb20">Our Financial Services Platform</h2>

              <p className="comon-desc">Pantomath Capital is a full-service financial solutions house, offering integrated capabilities across Investment Banking, Asset Management, Broking, Research, and Fintech. Backed by over a decade of leadership in India’s mid-market ecosystem, we enable businesses and investors to achieve sustainable value creation through innovation, precision, and regulatory excellence.</p>

              <p className="comon-desc">With a 12-year track record and a legacy spanning 40 years of financial expertise, Pantomath operates through a diversified ecosystem that bridges capital, advisory, and technology. Our integrated model empowers companies through every stage of their growth journey — from private funding to public listing, institutional coverage, and post-listing capital management.</p>

              <p className="comon-desc">We combine regulatory depth, investor access, and execution excellence to deliver end-to-end solutions. This synergy across verticals ensures Pantomath remains at the forefront of India’s evolving financial landscape — driving capital efficiency, innovation, and long-term value for our clients and partners.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="explore-our-sec topgap100">
        <div className="explore-our-sec-inner">
          <div className="side-space">
            <h2 className="common-sec-title brandcolor mb-3">Explore Our Verticals</h2>
            <p className="comon-desc">
              Each Pantomath vertical complements the others — combining transaction excellence, research intelligence, and digital innovation. Together, they form a 360° financial ecosystem that connects opportunity with capital and insight.
            </p>
            <div className="explore-accordion accordion">
              {verticalsData.map((item, index) => (
                <Accordion
                  key={index}
                  expanded={expandedIndex === index}
                  onChange={() => toggle(index)}
                  className="acc-item"
                >
                  <AccordionSummary className="acc-summary">
                    <span className="acc-title">{item.title}</span>

                    <span className="acc-icon">
                      {expandedIndex === index ? <BiX /> : <BiPlus />}
                    </span>
                  </AccordionSummary>

                  <AccordionDetails className="acc-details">
                    <p className="acc-content">{item.content}</p>
                  </AccordionDetails>
                </Accordion>
              ))}
            </div>
          </div>
          <div className="explore-img">
            <img
              src={exploreOur}
              alt="Explore Our Verticals"
              width="100%"
              height={800}
            />
          </div>
        </div>
      </section>

      {/* Services We Provide section new */}
      <section className="service-slider-sec topgap100 bottomgap100">
        <div className="ibf-wrapper">
          <div className="ibf-grid">
            <div className="ibf-left">
              <div className="ibf-head">
                <p className="pinktitle">Services We Provide</p>
                <div className="commcon-head">
                  <h3 className="common-sec-title">Investment Banking & Financial Services</h3>
                </div>
                <a href="" className="hero-link comon-cta brandcolor">
                  <span>Learn More</span>
                  <span className="arowbtnicn"><img src={branclrarow} /></span>
                </a>

                <div className="custom-pagination desktop-visible">
                  <button
                    className="nav-btn prev"
                    onClick={() => swiperRef.current.slidePrev()}
                  >
                    <img src={swiiperleftarw} />
                  </button>

                  {/* <div className="dots">
                    {ServiceData.map((_, idx) => (
                      <span
                        key={idx}
                        className={`dot ${activeIndex === idx ? "active" : ""}`}
                        onClick={() => swiperRef.current.slideToLoop(idx)}
                      />
                    ))}
                  </div> */}

                  <button
                    className="nav-btn next"
                    onClick={() => swiperRef.current.slideNext()}
                  >
                    {" "}
                    <img src={swiperrightarw} />{" "}
                  </button>
                </div>
              </div>

            </div>

            <div className="ibf-right">

              {/* SLIDER */}
              <div className="slider-wrapper">
                <Swiper
                  modules={[Navigation, Autoplay]}
                  autoplay={{
                    delay: 4000,
                    disableOnInteraction: false,
                    pauseOnMouseEnter: true,
                  }}
                  loop={true}
                  spaceBetween={24}
                  slidesPerView={2.5}
                  onSwiper={(swiper) => (swiperRef.current = swiper)}
                  onSlideChange={(swiper) => setActiveIndex(swiper.realIndex)}
                  breakpoints={{
                    1024: { slidesPerView: 2.5 },
                    768: { slidesPerView: 2.5 },
                    0: { slidesPerView: 1.6 },
                  }}
                  className="ibf-swiper"
                >
                  {ServiceData.map((item, i) => (
                    <SwiperSlide key={i}>
                      <div className="card">
                        <div className="ibf-card-image">
                          <img src={item.cardimg} />
                          <div className="ibfcard-icn">
                            <img src={item.icon} className="card-icon" alt="" />
                          </div>
                        </div>
                        <div className="ibf-card-desc">
                          {/* <span className="card-category">{item.category}</span> */}
                          <h3 className="card-title">{item.title}</h3>
                          <p className="card-desc">{item.desc}</p>
                          <a className="learn-more mt-0" href="#">
                            Learn More <img src={arowIcn} />
                          </a>
                        </div>
                      </div>
                    </SwiperSlide>
                  ))}
                </Swiper>
              </div>
            </div>
          </div>
          <div className="custom-pagination mobile-visible">
            <button
              className="nav-btn prev"
              onClick={() => swiperRef.current.slidePrev()}
            >
              <img src={swiiperleftarw} />
            </button>

            <button
              className="nav-btn next"
              onClick={() => swiperRef.current.slideNext()}
            >
              {" "}
              <img src={swiperrightarw} />{" "}
            </button>
          </div>
        </div>
      </section>
    </>
  );
};
export default Businessverticals;
