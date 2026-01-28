import React from "react";
import { useEffect } from "react";
import { useState, useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay, EffectFade, Navigation } from "swiper/modules";
import "../assets/css/mystyle.css";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/effect-fade";
import branclrarow from "../assets/images/home/branclrarow.svg";
import swiiperleftarw from "../assets/images/home/swiiper-leftarw.svg";
import swiperrightarw from "../assets/images/home/swiperrightarw.svg";

import arowIcn from "../assets/images/home/brandclrdiagonalarw.svg";

import Frame1 from "../assets/images/home/Frame 1.png";
import Frame2 from "../assets/images/home/Frame 2.png";
import Frame3 from "../assets/images/home/Frame 3.png";
import Frame4 from "../assets/images/home/Frame 4.png";
import leftimage from "../assets/images/home/investmentbank.webp";
import cap1 from "../assets/images/home/eqcapital.webp";
import cap2 from "../assets/images/home/mergeandaqu.webp";
import cap3 from "../assets/images/home/privequ.webp";
import insight1 from "../assets/images/home/insight1.png";
import insight2 from "../assets/images/home/insight2.png";
import insight3 from "../assets/images/home/insight3.png";
import HomePageBanner from "../components/HomePageBanner";
import branddigonalarw from "../assets/images/home/branddigonalarw.svg";
import offerdocument from '../assets/images/home/offerdocument.svg';
import investorchart from '../assets/images/home/investorchart.svg';
import trackrecord from '../assets/images/home/trackrecord.svg';
import glottis from '../assets/images/home/glottis.svg';
import regaal from '../assets/images/home/regaal.svg';
import sar from '../assets/images/home/sar.svg';
import vikran from '../assets/images/home/vikran.svg';

import mission from '../assets/images/about/missioncircle.svg';
import pantalogo from '../assets/images/about/pantologo.svg';
import HomePageHOverVideoSec from "../components/HomePageHOverVideoSec";
import HomeInsightsSlider from "../components/HomeInsightsSlider";

import logo1 from "../assets/images/home/sicn1.svg";
import logo2 from "../assets/images/home/sicn2.svg";
import logo3 from "../assets/images/home/sicn3.svg";
import logo4 from "../assets/images/home/sicn4.svg";
import logo5 from "../assets/images/home/sicn5.svg";
import logo6 from "../assets/images/home/sicn6.svg";
import invimg1 from "../assets/images/businessv/slidv1.webp";
import invimg2 from "../assets/images/businessv/slidv2.webp";
import invimg3 from "../assets/images/businessv/slidv3.webp";
import servsl1 from "../assets/images/businessv/sicon1.svg";
import servsl2 from "../assets/images/businessv/sicon2.svg";
import "../assets/css/Homepage.css";



const Homepage = () => {
  const hasAnimatedRef = useRef(false);

  const stats = [
    { value: 12, suffix: "+", label: "Years since inception", icon: logo4 },
    { value: 10, suffix: "K Cr+", label: "Client Assets", icon: logo6 },
    { value: 150, suffix: "+", label: "ECM Transactions Executed", icon: logo3 },
    { value: 400, suffix: "+", label: "Human Capital", icon: logo5 },
    { value: 5, suffix: "K+", label: "Corporate Connects", icon: logo2 },
    { value: 114, suffix: "", label: "City Presence", icon: logo1 },
  ];

  const Counter = ({ value, suffix, hasAnimatedRefC }) => {
    const [count, setCount] = useState(hasAnimatedRef.current ? value : 0);


    useEffect(() => {
      if (hasAnimatedRef.current) return;

      let start = 0;
      const duration = 1200;
      const increment = value / (duration / 16);

      const timer = setInterval(() => {
        start += increment;

        if (start >= value) {
          setCount(value);
          hasAnimatedRef.current = true; // persist across remounts
          clearInterval(timer);
        } else {
          setCount(Math.floor(start));
        }
      }, 16);

      return () => clearInterval(timer);
    }, [value, hasAnimatedRef]);

    return (
      <span className="impact-value">
        {count}
        {suffix}
      </span>
    );
  };

  const insights = [
    {
      date: "20th May 2025",
      category: "Investment Banking",
      title:
        "Understanding the IPO Journey: A Complete Guide for Entrepreneurs",
      image: insight1,
    },
    {
      date: "20th May 2025",
      category: "Investment Banking",
      title: "AI and Technology Transformation in Investment Banking",
      image: insight2,
    },
    {
      date: "20th May 2025",
      category: "Investment Banking",
      title:
        "Valuation Methodologies in Investment Banking: From DCF to Comparable Analysis",
      image: insight3,
    },
    {
      date: "20th May 2025",
      category: "Investment Banking",
      title:
        "Understanding the IPO Journey: A Complete Guide for Entrepreneurs",
      image: insight1,
    },
    {
      date: "20th May 2025",
      category: "Investment Banking",
      title: "AI and Technology Transformation in Investment Banking",
      image: insight2,
    },
    {
      date: "20th May 2025",
      category: "Investment Banking",
      title:
        "Valuation Methodologies in Investment Banking: From DCF to Comparable Analysis",
      image: insight3,
    },
  ];

  const visible = window.innerWidth <= 780 ? 1 : 3;

  const [current, setCurrent] = useState(0);

  const maxVisualIndex = insights.length - visible;
  const maxCounterIndex = insights.length - 1;

  const next = () => {
    if (current < maxCounterIndex) {
      setCurrent(current + 1);
    }
  };

  const prev = () => {
    if (current > 0) {
      setCurrent(current - 1);
    }
  };

  const services = [
    {
      title: "Equity Capital Markets (ECM)",
      desc: "SEBI-registered Category I Merchant Banker leading India’s mid-market IPO and ECM space with 150+ completed transactions, ₹35,000+ Cr in pipeline, and record investor response across QIB, NII, and Retail segments.",
      image: cap1,
    },
    {
      title: "Mergers & Acquisitions (M&A)",
      desc: "Independent, senior-led M&A and strategic advisory delivering precise, confidential, value-maximizing outcomes across acquisitions, divestitures, and recapitalizations.",
      image: cap2,
    },
    {
      title: "Private Equity & Valuations",
      desc: "Independent, senior-led M&A and strategic advisory delivering precise, confidential, value-maximizing outcomes across acquisitions, divestitures, and recapitalizations.",
      image: cap3,
    },
  ];

  const companies = [
    {
      logo: Frame1,
      title: "Pantomath Capital",
      desc: [
        "India’s largest independent investment bank for emerging enterprises.",
        "Executed IPO, ECM transactions across sectors.",
        "Strong deal pipeline with global and domestic investors.",
        "Specialises in IPOs, M&A, QIP, Private Equity transactions.",
        "Strong research and compliance-driven process infrastructure.",
      ],
      link: "Read More Our Investment Banking Vertical →",
    },
    {
      logo: Frame2,
      title: "The Wealth Company AIF",
      desc: [
        "SEBI-registered Category I AIF.",
        "Curates sector-specific and thematic private investments.",
        "Successfully managing 10,000 Cr+ AUM through 4 seperate funds",
        "Focus on mid-market growth capital by hand-picking value-creation opportunities.",
        "Driven by fundamental research, governance and exit visibility.",
      ],
      link: "Read More about Wealth Company →",
    },
    {
      logo: Frame3,
      title: "The Wealth Company MF",
      desc: [
        "Incorporated to drive retail & HNI participation in public markets.",
        "SEBI application for mutual fund AMC Approved",
        "Launching Multiple MF schemes in 2025 for retail MF Investors",
        "AI-enabled portfolio construction & risk management.",
        "Plans to introduce India’s first thematic, rules-based MF schemes with active management",
      ],
      link: "Read More about TWC AMC →",
    },
    {
      logo: Frame4,
      title: "ACMIL",
      desc: [
        "SEBI-registered stockbroker & DP with 40+ years of legacy.",
        "Retail and institutional brokerage services.",
        "Led by Asit C. Mehta and Deena Mehta, visionary industry stalwarts",
        "Digital-first experience across equities, derivatives, commodities.",
        "Subsidiary of Pantomath Group.",
      ],
      link: "Read More about our Broking Vertical →",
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

  const partners = [
    {
      logo: glottis,
      name: "Glottis Limited",
      description:
        "The company provides end-to-end logistics solutions with multimodal capabilities across various sectors, optimizing the movement of goods across different regions.",
      lastdate: '07-Oct-25',
      issusize: '₹307 Cr'
    },
    {
      logo: regaal,
      name: "Glottis Limited",
      description:
        "The company provides end-to-end logistics solutions with multimodal capabilities across various sectors, optimizing the movement of goods across different regions.",
      lastdate: '07-Oct-25',
      issusize: '₹307 Cr'
    },
    {
      logo: sar,
      name: "Glottis Limited",
      description:
        "The company provides end-to-end logistics solutions with multimodal capabilities across various sectors, optimizing the movement of goods across different regions.",
      lastdate: '07-Oct-25',
      issusize: '₹307 Cr'
    },
    {
      logo: vikran,
      name: "Glottis Limited",
      description:
        "The company provides end-to-end logistics solutions with multimodal capabilities across various sectors, optimizing the movement of goods across different regions.",
      lastdate: '07-Oct-25',
      issusize: '₹307 Cr'
    },
  ];

  return (
    <>
      {/* banner  section new */}
      <HomePageBanner />

      <section className="impact-section topgap100">
        <div className="cust-container">
          <h3 className="common-sec-title mb-5 mb-md-5">Key Highlights of Pantomath Capital</h3>
          <div className="impact-container">
            {stats.map((item, index) => (
              <div className="impact-card" key={index}>
                <img className="impact-icon" src={item.icon} />
                <Counter key={item.id} value={item.value} suffix={item.suffix}
                  hasAnimatedRefC={hasAnimatedRef} />
                <p className="impact-label">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Investment Banking section new */}
      <section className="investment-outlook toreverserwoonmob topgap100">
        <div className="io-container">
          {/* LEFT IMAGE */}
          <div className="io-image">
            <img src={leftimage} alt="Investment Banking Outlook" />
          </div>

          {/* RIGHT CONTENT */}
          <div className="io-content">
            <span className="io-tag">Investment Banking</span>

            <h2 className="common-sec-title">
              India’s Capital Markets: A Guide<br /> for Family-Run & Founder-Led<br /> Businesses
            </h2>

            <p className="comon-desc">
              Explore how family-run and founder-led businesses in India can leverage capital markets for growth, covering financing options, governance, and strategic planning in 2025.
            </p>

            <a href="" className="hero-link comon-cta brandcolor">
              <span>Read More</span>
              <span className="arowbtnicn"><img src={branclrarow} /></span>
            </a>
          </div>
        </div>
      </section>

      {/*our-resource-sec new */}
      <section className="service-slider-sec our-resource-sec-home">
        <div className="cust-container">
          <div className="ibf-wrapper">
            <div className="ibf-grid">
              <div className="ibf-left">
                <div className="ibf-head ibf-head-ver-two">
                  <div className="commcon-head">
                    <h3 className="outlined-text">Our</h3>
                    <h3 className="common-sec-title brandcolor">Resources</h3>
                  </div>
                </div>
              </div>

              <div className="ibf-right">
                <div className="aboutus-vis-mison-sec">
                  <div className="aboutus-vis-mis-inner-sec">
                    <div className="vision-wrapper">
                      <div className="vision-shadow"></div>

                      <div className="vision-card">
                        <div className="vision-content">
                          <a href="#">Offer Documents <img src={arowIcn} /></a>
                        </div>

                        <div className="vision-icon">
                          <img src={offerdocument} alt="" />
                        </div>
                      </div>

                    </div>
                    <div className="vision-wrapper">
                      <div className="vision-shadow"></div>

                      <div className="vision-card">
                        <div className="vision-content">
                          <a href="#">Track Record of Public Issues<img src={arowIcn} /></a>
                        </div>

                        <div className="vision-icon">
                          <img src={trackrecord} alt="" />
                        </div>
                      </div>

                    </div>
                    <div className="vision-wrapper">
                      <div className="vision-shadow"></div>

                      <div className="vision-card">
                        <div className="vision-content">
                          <a href="#">Investor Charter & Grievance Redressal <img src={arowIcn} /></a>
                        </div>

                        <div className="vision-icon">
                          <img src={investorchart} alt="" />
                        </div>
                      </div>

                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <HomePageHOverVideoSec />

      <section className="testimonials-sec our-recent-transaction topgap100">
        <div className="cust-container">
          <div className="testimonials-header tobreakonmobile">
            <h3 className="common-sec-title">Our Recent Transactions</h3>
            <a href="" className="hero-link comon-cta brandcolor d-inline-flex">
              <span>View All</span>
              <span className="arowbtnicn"><img src={branclrarow} /></span>
            </a>
          </div>

          <div className="partners-section">
            <div className="partners-grid">
              {partners.map((item, index) => (
                <div className="partner-card" key={index}>
                  <div className="partner-card-inner">
                    <div className="partner-logo">
                      <img src={item.logo} alt={item.name} />
                    </div>

                    <h3>{item.name}</h3>

                    <p>{item.description}</p>
                    <div className="partner-card-botom-part">
                      <div className="partner-card--botom-part-item">
                        <p><b>Listing Date:</b>{item.lastdate}</p>
                      </div>
                      <div className="partner-card--botom-part-item">
                        <p><b>Issue Size:</b>{item.issusize}</p>
                      </div>
                    </div>

                  </div>
                  <div className="card-footer">
                    <span>Sole Book Running Lead Manager</span>
                    <img src={pantalogo} alt="" />
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </section>


      {/* Services We Provide section new */}
      <section className="service-slider-sec topgap100">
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
      {/* Capital. Advisory. section new */}
      <section className="financial-section topgap100">
        <div className="cust-container">
          <h2 className="common-sec-title">
            Integrated Financial Solutions Powered by Pantomath Capital
          </h2>
          <p className="comon-desc">
            A full-service investment bank delivering strategic, capital, and transaction advisory across equity markets, M&A, private funding, and valuation services.
          </p>

          <div className="financial-cards">
            {services.map((item, index) => (
              <div className="financial-card" key={index}>
                <img src={item.image} alt={item.title} />
                <div className="card-overlay">
                  <a href="#" className="card-arrow"><img src={branddigonalarw} /></a>
                  <h3>{item.title}</h3>
                  {item.desc && <p>{item.desc}</p>}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>


      <HomeInsightsSlider />
    </>
  );
};

export default Homepage;
