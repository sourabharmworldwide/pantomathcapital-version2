import React, { useEffect, useRef, useState } from "react";
import slideone from "../assets/images/home/hsli1.webp";
import slidetwo from "../assets/images/home/hsli2.webp";
import slidethree from "../assets/images/home/hsli3.webp";
import whitearw from "../assets/images/home/whitearw.svg";

const TABS = [
  {
    id: 0,
    label: "Investment Banking Leadership",
    title: "Empowering Growth Through<br/> Capital Markets Expertise",
    link: "Explore Capital Markets",
    linkUrl: '#',
    image: slideone,
  },
  {
    id: 1,
    label: "Equity Market Capital Excellence",
    title: "150+ECM Transaction | ₹35,000 Cr+<br/> Pipeline | Record Subscriptions",
    link: "View Our ECM Credentials",
    linkUrl: '#',
    image: slidetwo,
  },
  {
    id: 2,
    label: "M&A and Private Capital Advisory",
    title: "Strategic Transaction and PE<br/> Solution for Long-Term Value",
    link: "Explore M&A & PE Advisory ",
    linkUrl: '#',
    image: slidethree,
  },
];

const AUTO_DELAY = 4000;

const HeroTabs = () => {
  const [activeTab, setActiveTab] = useState(0);
  const intervalRef = useRef(null);

  const startAutoSlide = () => {
    clearInterval(intervalRef.current);

    intervalRef.current = setInterval(() => {
      setActiveTab((prev) => (prev + 1) % TABS.length);
    }, AUTO_DELAY);
  };

  useEffect(() => {
    startAutoSlide();
    return () => clearInterval(intervalRef.current);
  }, []);

  const handleTabClick = (index) => {
    setActiveTab(index);
    startAutoSlide(); //  reset timer on click
  };

  return (
    <section className="homr-hero-banner">
      {TABS.map((tab, index) => (
        <div
          key={tab.id}
          className={`hero-slide ${activeTab === index ? "active" : ""}`}
          style={{ backgroundImage: `url(${tab.image})` }}
        >
          {activeTab === index && (
            <div className="hero-content">
              <span className="eyebrow">{tab.label}</span>
              <h1 dangerouslySetInnerHTML={{ __html: tab.title }} />
              <a href={tab.linkUrl} className="hero-link comon-cta">
                <span>{tab.link}</span>
                <span className="arowbtnicn"><img src={whitearw} /></span>
              </a>
            </div>
          )}
        </div>
      ))}

      {/* Tabs */}
        <div className="hero-tabs-nav">
          {TABS.map((tab, index) => (
            <button
              key={tab.id}
              className={`tab-btn ${activeTab === index ? "active" : ""}`}
              onClick={() => handleTabClick(index)}
            >
              {tab.label}
            </button>
          ))}
        </div>
    </section>
  );
};

export default HeroTabs;
