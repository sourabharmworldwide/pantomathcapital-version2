import React from 'react'
import { useState } from "react";
import "swiper/css";
import "swiper/css/navigation";
import imgstruct from '../assets/images/privatequt/preqrght.webp';
import branclrarow from "../assets/images/home/branclrarow.svg";
import InvestmentBankCovrage from '../components/InvestmentBankCovrage';

import myicon1 from '../assets/images/privatequt/pic1.svg';
import myicon2 from '../assets/images/privatequt/pic2.svg'
import myicon3 from '../assets/images/privatequt/pic3.svg';
import myicon4 from '../assets/images/privatequt/pic4.svg';
import imgCenter from "../assets/images/capitalmarket/postisue.webp";

const PrivateEquity = () => {
    const [activeTab, setActiveTab] = useState(1);

    return (
        <>
            <section className="innerbannercontactus innerbancapital-market first-section">
                <div className="cust-container">
                    <div className="banniner-title">
                        <h1>Private Equity</h1>
                        <ul className="breadcrumb">
                            <li className="breadcrumb-item">
                                <a href="/">Home</a>
                            </li>
                            <li className="breadcrumb-item">
                                <a href="/services">Business Verticals</a>
                            </li>
                            <li className="breadcrumb-item">Private Equity</li>
                        </ul>
                    </div>
                </div>
            </section>

            <section className="innerpage-des-blk topgap100 lightpinkbg">
                <div className="cust-container">
                    <div className="slide-content-wrapper">
                        <div className="left-col">
                            <div className="left-col-inner">
                                <span className="io-tag d-inline-block mb-3 mb-md-4">Strategic private equity solutions tailored to long-term value creation.</span>
                                <h2 className="common-sec-title">
                                    Private Equity
                                </h2>
                                <p className="comon-desc">Pantomath partners with private equity firms, family offices, and institutional investors to deliver end-to-end support across the investment lifecycle. From deal origination and due diligence to portfolio optimization and exit strategies, we provide deep market intelligence, execution excellence, and access to proprietary opportunities.</p>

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
                                    <p>Access to 100+ niche capital providers</p>
                                </div>
                            </div>
                        </div>
                        <div className="newAboutbox">
                            <div className="three-col-item lightpink-bg consumerTradefourcardflexstyle">
                                <div className="threecol-itm-img">
                                    <img src={myicon2} className='defapng' alt="" />
                                </div>
                                <div className="threecol-desc">
                                    <p>Over 15 years of private market experience</p>
                                </div>
                            </div>
                        </div>
                        <div className="newAboutbox">
                            <div className="three-col-item lightpink-bg consumerTradefourcardflexstyle">
                                <div className="threecol-itm-img">
                                    <img src={myicon3} className='defapng' alt="" />
                                </div>
                                <div className="threecol-desc">
                                    <p>End-to-end support across investment lifecycle</p>
                                </div>
                            </div>
                        </div>
                        <div className="newAboutbox">
                            <div className="three-col-item lightpink-bg consumerTradefourcardflexstyle">
                                <div className="threecol-itm-img">
                                    <img src={myicon4} className='defapng' alt="" />
                                </div>
                                <div className="threecol-desc">
                                    <p>Focus on long-term sustainable value creation</p>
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
                            onClick={() => setActiveTab(1)}>PE Advisory Services</div>

                        <div className={`about-tab-item myaboutspecialtab ${activeTab === 2 ? "active" : ""}`}
                            onClick={() => setActiveTab(2)}>Capital Raising & Fund Sourcing</div>

                        <div className={`about-tab-item myaboutspecialtab ${activeTab === 3 ? "active" : ""}`}
                            onClick={() => setActiveTab(3)}>Investment Origination & Deal Execution</div>

                        <div className={`about-tab-item myaboutspecialtab ${activeTab === 4 ? "active" : ""}`}
                            onClick={() => setActiveTab(4)}>Exit Advisory & Monetization</div>
                    </div>

                    {/* ---------- TAB CONTENT ---------- */}
                    <div className="about-tab-content">

                        {/* ---------- TAB 1 CONTENT ---------- */}
                        {activeTab === 1 && (
                            <div className="tab1-layout">
                                <div className="tab1-desc drivingpurpose">
                                    <div className="about-tab-heading">
                                        <h3 className="common-sec-title">PE Advisory Services</h3>
                                    </div>
                                    <div className="about-tab-desc">
                                        <p>Pantomath bridges the gap between companies and private capital sources, facilitating liquidity and financing value-accretive investments.</p>
                                        <p>Our extensive relationships with alternative asset managers including family offices, sovereign wealth funds, private equity firms, hedge funds, and institutional investors enable access to diverse funding channels.</p>
                                    </div>

                                </div>

                                <div className="multileadfounder-sec">
                                    <div className="csr-layout">
                                        <div className="csr-images">
                                            <img src={imgCenter} alt="Plant" className="plant-img" />
                                        </div>
                                        <div className="csr-card">
                                            {/* <h2 className="common-sec-title text-white mb-3">IPOs & FPOs</h2> */}

                                            <ul><li>Access to diverse private capital sources across family offices, sovereign wealth funds, and institutional investors</li><li>Structuring and execution of growth capital, recapitalizations, and buyouts</li><li>Strategic investor identification and relationship management</li><li>Due diligence coordination and transaction support</li><li>Negotiation and documentation support aligned with client objectives</li><li>Post-investment advisory to optimize capital deployment and value creation</li></ul>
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
                                        <h3 className="common-sec-title">Capital Raising & Fund Sourcing</h3>
                                    </div>

                                    <div className="about-tab-desc">
                                        <p>Pantomath supports businesses in raising growth capital by leveraging its extensive network of private equity firms, family offices, sovereign wealth funds, hedge funds, and other institutional investors.</p>

                                        <p>We provide tailored capital raising strategies designed to meet client-specific objectives, whether for expansion, liquidity, or value-accretive investments. Our senior-led team facilitates investor outreach, deal structuring, and negotiation, ensuring alignment between capital providers and business goals throughout the fundraising process.</p>
                                    </div>
                                </div>
                                <div className="multileadfounder-sec">
                                    <div className="csr-layout">
                                        <div className="csr-images">
                                            <img src={imgCenter} alt="Plant" className="plant-img" />
                                        </div>
                                        <div className="csr-card">
                                            {/* <h2 className="common-sec-title text-white mb-3">IPOs & FPOs</h2> */}

                                            <ul><li>Targeted capital raising from private equity funds, family offices, and institutional investors</li><li>Customized investor outreach leveraging our extensive alternative asset manager network</li><li>Structuring capital solutions to optimize financial and operational flexibility</li><li>Negotiation support and deal execution to ensure alignment with business goals</li></ul>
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
                                        <h3 className="common-sec-title">Investment Origination & Deal Execution</h3>
                                    </div>
                                    <div className="about-tab-desc">
                                        <p>Pantomath identifies, evaluates, and executes proprietary and competitive investment opportunities that align with clients’ strategic and financial criteria.</p>
                                        <p>We support clients across the entire transaction cycle, from pipeline development to final close.</p>
                                    </div>

                                </div>

                                <div className="multileadfounder-sec">
                                    <div className="csr-layout">
                                        <div className="csr-images">
                                            <img src={imgCenter} alt="Plant" className="plant-img" />
                                        </div>
                                        <div className="csr-card">
                                            {/* <h2 className="common-sec-title text-white mb-3">IPOs & FPOs</h2> */}

                                           <ul><li>Proprietary deal sourcing through deep local and regional relationships</li><li>Commercial, financial, and operational due diligence coordination</li><li>Business model assessment and risk-adjusted return analysis</li><li>Financial modeling, valuation, and transaction structuring</li><li>Regulatory, tax, and legal advisory coordination</li><li>Full execution support with tight timelines and confidentiality</li></ul>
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
                                        <h3 className="common-sec-title">Exit Advisory & Monetization</h3>
                                    </div>

                                    <div className="about-tab-desc">
                                        <p>Pantomath advises on optimal exit strategies to maximize investor returns through IPOs, strategic sales, or secondary transactions.</p>
                                        <p>We assist clients in navigating the complexities of deal timing, positioning, and execution across exit channels.</p>
                                    </div>

                                </div>
                                <div className="multileadfounder-sec">
                                    <div className="csr-layout">
                                        <div className="csr-images">
                                            <img src={imgCenter} alt="Plant" className="plant-img" />
                                        </div>
                                        <div className="csr-card">
                                            {/* <h2 className="common-sec-title text-white mb-3">IPOs & FPOs</h2> */}

                                            <ul><li>Timing strategy based on market conditions and business readiness</li><li>Valuation benchmarking and buyer universe mapping</li><li>Preparation of marketing materials and investment thesis</li><li>Process management across competitive and bilateral scenarios</li><li>Negotiation support and regulatory coordination</li><li>Coordination with tax, legal, and capital markets advisors</li></ul>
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
export default PrivateEquity;