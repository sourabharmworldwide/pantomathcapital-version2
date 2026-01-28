import React from 'react'
import { useState } from "react";
import "swiper/css";
import "swiper/css/navigation";
import imgstruct from '../assets/images/merger/mandargh.webp';
import branclrarow from "../assets/images/home/branclrarow.svg";
import InvestmentBankCovrage from '../components/InvestmentBankCovrage';

import myicon1 from '../assets/images/merger/mic1.svg';
import myicon2 from '../assets/images/merger/mic2.svg'
import myicon3 from '../assets/images/merger/mic3.svg';
import myicon4 from '../assets/images/merger/mic4.svg';
import imgCenter from "../assets/images/capitalmarket/postisue.webp";

const MergersandAcquisitions = () => {
    const [activeTab, setActiveTab] = useState(1);

    return (
        <>
            <section className="innerbannercontactus innerbancapital-market first-section">
                <div className="cust-container">
                    <div className="banniner-title">
                        <h1>Mergers & Acquisitions</h1>
                        <ul className="breadcrumb">
                            <li className="breadcrumb-item">
                                <a href="/">Home</a>
                            </li>
                            <li className="breadcrumb-item">
                                <a href="/services">Business Verticals</a>
                            </li>
                            <li className="breadcrumb-item">Mergers & Acquisitions</li>
                        </ul>
                    </div>
                </div>
            </section>

            <section className="innerpage-des-blk topgap100 lightpinkbg">
                <div className="cust-container">
                    <div className="slide-content-wrapper">
                        <div className="left-col">
                            <div className="left-col-inner">
                                <span className="io-tag d-inline-block mb-3 mb-md-4">Comprehensive M&A advisory with global expertise.</span>
                                <h2 className="common-sec-title">
                                    Mergers & Acquisitions
                                </h2>
                                <p className="comon-desc">Pantomath provides independent, senior-led M&A advisory to mid-market companies navigating transformational decisions. Whether evaluating strategic growth through acquisitions, preparing for a divestiture, or exploring recapitalization, we deliver insight-driven solutions with precision, discretion, and impact.</p>

                                <a href="/contactus" className="hero-link comon-cta brandcolor mt-3">
                                    <span>Contact with us</span>
                                    <span className="arowbtnicn"><img src={branclrarow} alt=''/></span>
                                </a>
                            </div>
                        </div>
                        <div className="right-col">
                            <img src={imgstruct} alt="slide visual" />
                        </div>
                    </div>
                </div>
            </section>

            <section className="aboutuspage-three-col-sec topgap100">
                <div className="cust-container">
                    <div className='consumerTradeonlyheadingwithanchortag'>
                        <h2 className="common-sec-title">
                            Why Pantomath Leads the Way
                        </h2>
                    </div>
                    <div className="myaboutthreecolinnercardcontainer">
                        <div className="newAboutbox">
                            <div className="three-col-item lightpink-bg consumerTradefourcardflexstyle">
                                <div className="threecol-itm-img">
                                    <img src={myicon1} className='defapng' alt="" />
                                </div>
                                <div className="threecol-desc">
                                    <p>500+ valuation engagements across multiple industries</p>
                                </div>
                            </div>
                        </div>
                        <div className="newAboutbox">
                            <div className="three-col-item lightpink-bg consumerTradefourcardflexstyle">
                                <div className="threecol-itm-img">
                                    <img src={myicon2} className='defapng' alt="" />
                                </div>
                                <div className="threecol-desc">
                                    <p>Multidisciplinary team with strong financial expertise</p>
                                </div>
                            </div>
                        </div>
                        <div className="newAboutbox">
                            <div className="three-col-item lightpink-bg consumerTradefourcardflexstyle">
                                <div className="threecol-itm-img">
                                    <img src={myicon3} className='defapng' alt="" />
                                </div>
                                <div className="threecol-desc">
                                    <p>Independent and regulator-compliant valuation opinions</p>
                                </div>
                            </div>
                        </div>
                        <div className="newAboutbox">
                            <div className="three-col-item lightpink-bg consumerTradefourcardflexstyle">
                                <div className="threecol-itm-img">
                                    <img src={myicon4} className='defapng' alt="" />
                                </div>
                                <div className="threecol-desc">
                                    <p>Expertise in complex and cross-border cases</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section className="about-tab-wrapper lightpink-bg topgap100">
                <div className="cust-container">
                    {/* ---------- TABS HEADER ---------- */}
                    <div className="about-tabs-header customizinghead">
                        <div className={`about-tab-item myaboutspecialtab ${activeTab === 1 ? "active" : ""}`}
                            onClick={() => setActiveTab(1)}>Buy-Side Advisory</div>

                        <div className={`about-tab-item myaboutspecialtab ${activeTab === 2 ? "active" : ""}`}
                            onClick={() => setActiveTab(2)}>Sell-Side Advisory</div>

                        <div className={`about-tab-item myaboutspecialtab ${activeTab === 3 ? "active" : ""}`}
                            onClick={() => setActiveTab(3)}>Deal Structuring & Negotiations</div>

                        <div className={`about-tab-item myaboutspecialtab ${activeTab === 4 ? "active" : ""}`}
                            onClick={() => setActiveTab(4)}>Post-Transaction Integration</div>
                    </div>

                    {/* ---------- TAB CONTENT ---------- */}
                    <div className="about-tab-content">

                        {/* ---------- TAB 1 CONTENT ---------- */}
                        {activeTab === 1 && (
                            <div className="tab1-layout">
                                <div className="tab1-desc drivingpurpose">
                                    <div className="about-tab-heading">
                                        <h3 className="common-sec-title">Buy-Side Advisory</h3>
                                    </div>
                                    <div className="about-tab-desc">
                                        <p>Pantomath advises mid-market enterprises on strategic acquisitions, delivering insight-driven guidance across every stage of the transaction lifecycle from target identification to post-deal integration.
                                        </p>
                                        <p>We help clients pursue growth through carefully structured acquisitions that align with long-term business objectives.</p>
                                    </div>

                                </div>

                                <div className="multileadfounder-sec">
                                    <div className="csr-layout">
                                        <div className="csr-images">
                                            <img src={imgCenter} alt="Plant" className="plant-img" />
                                        </div>
                                        <div className="csr-card">
                                            {/* <h2 className="common-sec-title text-white mb-3">IPOs & FPOs</h2> */}

                                            <ul>
                                                <li>Deep understanding of sector and market dynamics across 20+ industries
                                                </li>
                                                <li>Strategic target sourcing and outreach through an extensive global network
                                                </li>
                                                <li>Sophisticated valuation, synergy modeling, and bid structuring
                                                </li>
                                                <li>Expert negotiation tactics and deal execution support
                                                </li>
                                                <li>Operational and financial due diligence coordination</li>
                                                <li>Post-acquisition integration planning to unlock long-term value</li>
                                            </ul>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* ---------- TAB 2 CONTENT ---------- */}
                        {activeTab === 2 && (
                            <div className="tab1-layout">
                                <div className="tab1-desc drivingpurpose">
                                    <div className="about-tab-heading">
                                        <h3 className="common-sec-title">Sell-Side Advisory</h3>
                                    </div>

                                    <div className="about-tab-desc">
                                        <p>We partner with business owners, founders, and institutional stakeholders to execute divestitures and recapitalizations that maximize value and support smooth transitions.</p>

                                        <p>Our team guides clients through all stages of the sale process, from strategic preparation to transaction close.</p>
                                    </div>
                                </div>
                                <div className="multileadfounder-sec">
                                    <div className="csr-layout">
                                        <div className="csr-images">
                                            <img src={imgCenter} alt="Plant" className="plant-img" />
                                        </div>
                                        <div className="csr-card">
                                            {/* <h2 className="common-sec-title text-white mb-3">IPOs & FPOs</h2> */}

                                            <ul>
                                                <li>Pre-transaction readiness and business positioning for optimal valuation
                                                </li>
                                                <li>Preparation of marketing materials and management presentations
                                                </li>
                                                <li>Access to a global network of strategic and financial buyers
                                                </li>
                                                <li>Competitive process management and deal term optimization
                                                </li>
                                                <li>Valuation support, bid evaluation, and negotiation guidance</li>
                                                <li>Oversight of transaction close and post-sale considerations</li>
                                            </ul>
                                        </div>
                                    </div>
                                </div>

                            </div>
                        )}

                        {/* ---------- TAB 3 CONTENT ---------- */}
                        {activeTab === 3 && (
                            <div className="tab1-layout">
                                <div className="tab1-desc drivingpurpose">
                                    <div className="about-tab-heading">
                                        <h3 className="common-sec-title">Deal Structuring & Negotiations</h3>
                                    </div>
                                    <div className="about-tab-desc">
                                        <p>We provide expert advice on the structuring and negotiation of complex transactions, helping clients optimize deal economics, manage risk, and align stakeholder interests.</p>
                                    </div>

                                </div>

                                <div className="multileadfounder-sec">
                                    <div className="csr-layout">
                                        <div className="csr-images">
                                            <img src={imgCenter} alt="Plant" className="plant-img" />
                                        </div>
                                        <div className="csr-card">
                                            {/* <h2 className="common-sec-title text-white mb-3">IPOs & FPOs</h2> */}

                                            <ul>
                                                <li>Bespoke transaction structuring across varied regulatory and tax landscapes
                                                </li>
                                                <li>Design of term sheets, letters of intent, and key commercial terms
                                                </li>
                                                <li>Cross-border structuring expertise and capital alignment
                                                </li>
                                                <li>Risk allocation strategies and mitigation frameworks
                                                </li>
                                                <li>Support in negotiation strategy and execution alongside legal advisors</li>
                                                <li>Stakeholder management and regulatory alignment throughout the process</li>
                                            </ul>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* ---------- TAB 4 CONTENT ---------- */}
                        {activeTab === 4 && (
                            <div className="tab1-layout">
                                <div className="tab1-desc drivingpurpose">
                                    <div className="about-tab-heading">
                                        <h3 className="common-sec-title">Post-Transaction Integration</h3>
                                    </div>

                                    <div className="about-tab-desc">
                                        <p>A successful transaction extends beyond closing. Pantomath supports clients in aligning operations, systems, and teams to fully realize intended synergies and long-term value.</p>
                                    </div>

                                </div>
                                <div className="multileadfounder-sec">
                                    <div className="csr-layout">
                                        <div className="csr-images">
                                            <img src={imgCenter} alt="Plant" className="plant-img" />
                                        </div>
                                        <div className="csr-card">
                                            {/* <h2 className="common-sec-title text-white mb-3">IPOs & FPOs</h2> */}

                                            <ul>
                                                <li>Development of integration frameworks and execution roadmaps
                                                </li>
                                                <li>Governance planning, organizational design, and change management
                                                </li>
                                                <li>Operational and financial system alignment
                                                </li>
                                                <li>Synergy tracking, performance KPIs, and reporting mechanisms
                                                </li>
                                                <li>Talent retention and communication strategies</li>
                                                <li>Strategic guidance through the transition period and beyond</li>
                                            </ul>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </section>


            <InvestmentBankCovrage />
        </>
    )
}
export default MergersandAcquisitions;