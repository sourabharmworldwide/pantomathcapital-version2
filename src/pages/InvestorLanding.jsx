import React, { useState, useRef } from 'react'

import "swiper/css";
import "swiper/css/navigation";

import ifsic1 from '../assets/images/investor/invic1.svg';
import ifsic2 from '../assets/images/investor/invic2.svg';
import ifsic3 from '../assets/images/investor/invic3.svg';
import ifsic4 from '../assets/images/investor/invic4.svg';
import fivethous from '../assets/images/investor/fivethous.svg';
import twlplus from '../assets/images/investor/twlplus.svg';
import corpoconcern from '../assets/images/investor/corpoconcern.svg';

import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay, EffectFade, Navigation } from "swiper/modules";
import branclrarow from "../assets/images/home/branclrarow.svg";
import swiiperleftarw from "../assets/images/home/swiiper-leftarw.svg";
import swiperrightarw from "../assets/images/home/swiperrightarw.svg";
import invimg1 from "../assets/images/businessv/slidv1.webp";
import invimg2 from "../assets/images/businessv/slidv2.webp";
import invimg3 from "../assets/images/businessv/slidv3.webp";
import servsl1 from "../assets/images/businessv/sicon1.svg";
import servsl2 from "../assets/images/businessv/sicon2.svg";
import arowIcn from "../assets/images/home/brandclrdiagonalarw.svg";
import mainImg from "../assets/images/investor/investrrght.webp";
import branddigonalarw from "../assets/images/home/branddigonalarw.svg";
import cap1 from "../assets/images/investor/cap1.webp";
import cap2 from "../assets/images/investor/cap2.webp";
import cap3 from "../assets/images/investor/cap3.webp";
import offerdocument from '../assets/images/home/offerdocument.svg';
import investorchart from '../assets/images/home/investorchart.svg';
import trackrecord from '../assets/images/home/trackrecord.svg';
import step1 from '../assets/images/investor/step1.svg';
import step2 from '../assets/images/investor/step2.svg';
import step3 from '../assets/images/investor/step3.svg';
import step4 from '../assets/images/investor/step4.svg';
import step5 from '../assets/images/investor/step5.svg';
import step6 from '../assets/images/investor/step6.svg';
import step7 from '../assets/images/investor/step7.svg';
import step8 from '../assets/images/investor/step8.svg';

import choose1 from '../assets/images/investor/choose1.svg';
import choose2 from '../assets/images/investor/choose2.svg';
import choose3 from '../assets/images/investor/choose3.svg';
import choose4 from '../assets/images/investor/choose4.svg';
import choose5 from '../assets/images/investor/choose5.svg';
import choose6 from '../assets/images/investor/choose6.svg';

const InvestorLanding = () => {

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

    const services = [
        {
            title: "We Source Businesses With a Far Sighted Mindset",
            desc: "With years of investment banking experience, we have engaged with 5,000+ corporates across 30+ industries, leveraging deep-rooted relationships to deliver tailored investment solutions.",
            image: cap1,
        },
        {
            title: "Simplifying Your Due Diligence Process",
            desc: "We at Pantomath Capital, understand the importance of due diligence in the investment management, hence after an initial review, we comprehensively evaluate the business & financials, perform a background check and analyse industry, competition, traction and other parameters before we decide to move forward.We maintain complete transparency with investors and make disclosures embodied with trust.",
            image: cap2,
        },
        {
            title: "Investing and Beyond",
            desc: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s.",
            image: cap3,
        },
    ];

    const howWorksArr = [
        { img: step1, title: 'Step 01 - Sign Up with Us', desc: 'Sign up using the DSA Registration Link.' },
        { img: step2, title: 'Step 02 - Explore Opportunities', desc: 'Access curated investment opportunities with detailed insights.' },
        { img: step3, title: 'Step 03 - Iterative Engagement', desc: 'Engage with our bankers for opportunity evaluation and insights.' },
        { img: step4, title: 'Step 04 - Initial Contact', desc: 'Connect with the investee company for initial discussions.' },
        { img: step5, title: 'Step 05 - Follow-on Meetings', desc: 'Conduct subsequent meetings and due diligence discussions.' },
        { img: step6, title: 'Step 06 - Negotiate Deal Terms', desc: 'Work with our team to finalize commercial terms.' },
        { img: step7, title: 'Step 07 - Investment Framework', desc: 'Complete the transaction and invest through our platform.' },
        { img: step8, title: 'Step 08 - Manage Investments', desc: 'Monitor your portfolio and access periodic performance updates.' },
    ]

    const chooseusArr = [
        { icon: choose1, title: '5,000+ Corporate Connect', desc: 'Industry-wide network enabling exploration of multiple opportunities.' },
        { icon: choose2, title: 'Professional Team', desc: 'Qualified team of 100+ professionals spread across 12 countries.' },
        { icon: choose3, title: 'Thought Leadership', desc: 'Advising regulators and contributing to market policy frameworks.' },
        { icon: choose4, title: 'Industry Insights', desc: 'Access timely insights with ground-level intelligence for tracking.' },
        { icon: choose5, title: 'Curated Opportunities', desc: 'Pre-evaluated investment options aligned with your mandate.' },
        { icon: choose6, title: 'Exit Assistance', desc: 'Expertise in IPOs, up-rounds, and strategic exits in mid-market.' },
    ]

    return (
        <>
            <section className="innerbannercontactus innerban-investor first-section">
                <div className="cust-container">
                    <div className="banniner-title">
                        <h1>Investors</h1>
                        <ul className="breadcrumb">
                            <li className="breadcrumb-item">
                                <a href="/">Home</a>
                            </li>
                            <li className="breadcrumb-item">Investors</li>
                        </ul>
                    </div>
                </div>
            </section>

            <section className="finance-section toreversmobrow" style={{ background: "none" }}>
                <div className="cust-container">
                    <div className="finance-sec-inner investorfinanceinner">
                        <div className="finance-sec-img">
                            <img src={mainImg} alt="Financial analysis" />
                        </div>

                        <div className="finance-content">
                            <span className="io-tag">Pantomath Capital</span>

                            <h2 className="common-sec-title mtb20">Driving Market Leadership With Trusted Expertise</h2>

                            <p className="comon-desc">Pantomath Group offers investors a transparent, compliant, and structured platform to participate in capital markets. With a proven record of successful IPOs and fundraises, we enable investors to identify opportunities early and grow with emerging enterprises.</p>

                            <ul>
                                <li>110+ IPOs Successfully Executed</li>
                                <li>25+ Years Domain Expertise</li>
                                <li>Pan-India Entrepreneurial Network</li>
                            </ul>

                            <a href="" className="hero-link comon-cta brandcolor mt-3 mt-md-4">
                                <span>Pantomath Capital</span>
                                <span className="arowbtnicn"><img src={branclrarow} /></span>
                            </a>
                        </div>
                    </div>
                </div>
            </section>

            <section className="financial-section topgap100">
                <div className="cust-container">
                    <h2 className="common-sec-title">
                        Our Philosophy
                    </h2>
                    <p className="comon-desc">
                        Trusted Due Diligence & End-to-End Investor Support
                    </p>

                    <div className="financial-cards">
                        {services.map((item, index) => (
                            <div className="financial-card" key={index}>
                                <img src={item.image} alt={item.title} />
                                <div className="card-overlay">
                                    {/* <a href="#" className="card-arrow"><img src={branddigonalarw} /></a> */}
                                    <h3>{item.title}</h3>
                                    {item.desc && <p>{item.desc}</p>}
                                </div>
                            </div>
                        ))}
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

            <section className="integrated-sec corporateconcernsec topgap100">
                <div className="cust-container">
                    <div className="integrated-inner">
                        <div className="three-col-inner">
                            <div className="myaboutthreecolinnercardcontainer">
                                <div className="newAboutbox">
                                    <div className="three-col-item lightpink-bg">
                                        <div className="threecol-itm-img">
                                            <img src={fivethous} className='defapng' alt="" />
                                        </div>
                                        <div className="threecol-desc">
                                            <h4>5,000+Cr.</h4>
                                            <p>Assets Under Management</p>
                                        </div>
                                    </div>
                                </div>
                                <div className="newAboutbox">
                                    <div className="three-col-item lightpink-bg">
                                        <div className="threecol-itm-img">
                                            <img src={twlplus} className='defapng' alt="" />
                                        </div>
                                        <div className="threecol-desc">
                                            <h4>12+</h4>
                                            <p>Years since inception</p>
                                        </div>
                                    </div>
                                </div>
                                <div className="newAboutbox">
                                    <div className="three-col-item lightpink-bg">
                                        <div className="threecol-itm-img">
                                            <img src={corpoconcern} className='defapng' alt="" />
                                        </div>
                                        <div className="threecol-desc">
                                            <h4>5000+</h4>
                                            <p>Corporate Connects</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section className="how-it-works-sec topgap100">
                <div className="cust-container">
                    <h3 className="common-sec-title mb-2 mb-md-3">How it Works?</h3>
                    <p className="comon-desc">A simple, transparent, and value-driven investor journey</p>

                    <div className="how-it-works-inner">
                        {howWorksArr.map((item, index) => (
                            <div className="how-itworks-item">
                                <div className="how-it-workimg">
                                    <img src={item.img} />
                                </div>
                                <h4 className="howworktitle">{item.title}</h4>
                                <p className="howworkdesc">{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="integrated-sec invesnt-opprtu-sec topgap100">
                <div className="cust-container">
                    <div className="integrated-inner">
                        <h3 className="common-sec-title mb-2 mb-md-3">Investment Opportunities</h3>
                        <p className="comon-desc">Gain clarity on investment opportunities with access to key regulatory disclosures, compliance policies, and essential investor documents.</p>

                        <div className="three-col-inner">
                            <div className="myaboutthreecolinnercardcontainer">
                                <div className="newAboutbox">
                                    <div className="three-col-item lightpink-bg">
                                        <div className="threecol-itm-img">
                                            <img src={ifsic1} className='defapng' alt="" />
                                        </div>
                                        <div className="threecol-desc">
                                            <h4>Global Standards in Pharma</h4>
                                            <p>Active Pharmaceutical Ingredients and intermediates manufacturer with USFDA approved facilities.</p>

                                        </div>
                                        <a href="#" className="learn-more">
                                            Learn More <img src={branddigonalarw} />
                                        </a>
                                    </div>
                                </div>
                                <div className="newAboutbox">
                                    <div className="three-col-item lightpink-bg">
                                        <div className="threecol-itm-img">
                                            <img src={ifsic2} className='defapng' alt="" />
                                        </div>
                                        <div className="threecol-desc">
                                            <h4>Wellness Redefined</h4>
                                            <p>Leading organization providing holistic wellness services across major South Indian cities.</p>
                                        </div>
                                        <a href="#" className="learn-more">
                                            Learn More <img src={branddigonalarw} />
                                        </a>
                                    </div>
                                </div>
                                <div className="newAboutbox">
                                    <div className="three-col-item lightpink-bg">
                                        <div className="threecol-itm-img">
                                            <img src={ifsic3} className='defapng' alt="" />
                                        </div>
                                        <div className="threecol-desc">
                                            <h4>Diverse Industrial Needs</h4>
                                            <p>Polymer compounder serving multiple industries with quality materials.</p>
                                        </div>
                                        <a href="#" className="learn-more">
                                            Learn More <img src={branddigonalarw} />
                                        </a>
                                    </div>
                                </div>
                                <div className="newAboutbox">
                                    <div className="three-col-item lightpink-bg">
                                        <div className="threecol-itm-img">
                                            <img src={ifsic4} className='defapng' alt="" />
                                        </div>
                                        <div className="threecol-desc">
                                            <h4>Tier IV Certified Data Center</h4>
                                            <p>One of India's largest Uptime Institute Tier IV certified Data Centers.</p>
                                        </div>
                                        <a href="#" className="learn-more">
                                            Learn More <img src={branddigonalarw} />
                                        </a>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/*our-resource-sec new */}
            <section className="service-slider-sec our-resource-sec-home topgap100">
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


            <section className="integrated-sec why-chooseus-sec topgap100 bottomgap100">
                <div className="cust-container">
                    <div className="integrated-inner">
                        <h3 className="common-sec-title mb-2 mb-md-3">Why Choose Us?</h3>
                        <p className="comon-desc">Join and get access to one of the largest networks of mid-sized corporates.</p>

                        <div className="three-col-inner">
                            <div className="myaboutthreecolinnercardcontainer whychoose-us-inner">
                                {chooseusArr.map((item, index) => (
                                    <div className="newAboutbox">
                                        <div className="three-col-item lightpink-bg">
                                            <div className="threecol-itm-img">
                                                <img src={item.icon} className='defapng' alt="" />
                                            </div>
                                            <div className="threecol-desc">
                                                <h4>{item.title}</h4>
                                                <p>{item.desc}</p>
                                            </div>
                                        </div>
                                    </div>
                                ))}


                            </div>
                        </div>
                    </div>
                </div>
            </section>


        </>
    )
}
export default InvestorLanding