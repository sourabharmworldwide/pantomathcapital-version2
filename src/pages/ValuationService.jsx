import React from 'react'
import { useState } from "react";
import "swiper/css";
import "swiper/css/navigation";
import imgstruct from '../assets/images/valueservc/valuserrght.webp';
import branclrarow from "../assets/images/home/branclrarow.svg";
import InvestmentBankCovrage from '../components/InvestmentBankCovrage';

import myicon1 from '../assets/images/valueservc/vic1.svg';
import myicon2 from '../assets/images/valueservc/vic2.svg'
import myicon3 from '../assets/images/valueservc/vic3.svg';
import myicon4 from '../assets/images/valueservc/vic4.svg';
import imgCenter from "../assets/images/capitalmarket/postisue.webp";

const ValuationService = () => {
    const [activeTab, setActiveTab] = useState(1);

    return (
        <>
            <section className="innerbannercontactus innerbancapital-market first-section">
                <div className="cust-container">
                    <div className="banniner-title">
                        <h1>Valuation Services</h1>
                        <ul className="breadcrumb">
                            <li className="breadcrumb-item">
                                <a href="/">Home</a>
                            </li>
                            <li className="breadcrumb-item">
                                <a href="/services">Business Verticals</a>
                            </li>
                            <li className="breadcrumb-item">Valuation Services</li>
                        </ul>
                    </div>
                </div>
            </section>

            <section className="innerpage-des-blk topgap100 lightpinkbg">
                <div className="cust-container">
                    <div className="slide-content-wrapper">
                        <div className="left-col">
                            <div className="left-col-inner">
                                <span className="io-tag d-inline-block mb-3 mb-md-4">Trusted valuation expertise across complex financial and regulatory landscapes.</span>
                                <h2 className="common-sec-title">
                                    Valuation Services
                                </h2>
                                <p className="comon-desc">Pantomath’s Valuation Division is a leading provider of independent, high-quality valuation and financial advisory services. We deliver precise and well-documented valuation reports that meet the highest standards of scrutiny under multiple regulatory regimes, including Income-tax, Companies Act, FEMA, and SEBI.</p>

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
                                    <p>Senior-led execution with strong transaction expertise</p>
                                </div>
                            </div>
                        </div>
                        <div className="newAboutbox">
                            <div className="three-col-item lightpink-bg consumerTradefourcardflexstyle">
                                <div className="threecol-itm-img">
                                    <img src={myicon2} className='defapng' alt="" />
                                </div>
                                <div className="threecol-desc">
                                    <p>Sector-focused insights across diverse industries</p>
                                </div>
                            </div>
                        </div>
                        <div className="newAboutbox">
                            <div className="three-col-item lightpink-bg consumerTradefourcardflexstyle">
                                <div className="threecol-itm-img">
                                    <img src={myicon3} className='defapng' alt="" />
                                </div>
                                <div className="threecol-desc">
                                    <p>Extensive network of strategic and financial buyers</p>
                                </div>
                            </div>
                        </div>
                        <div className="newAboutbox">
                            <div className="three-col-item lightpink-bg consumerTradefourcardflexstyle">
                                <div className="threecol-itm-img">
                                    <img src={myicon4} className='defapng' alt="" />
                                </div>
                                <div className="threecol-desc">
                                    <p>Independent, conflict-free advisory focused on value</p>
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
                            onClick={() => setActiveTab(1)}>Statutory & Regulatory Valuations</div>

                        <div className={`about-tab-item myaboutspecialtab ${activeTab === 2 ? "active" : ""}`}
                            onClick={() => setActiveTab(2)}>Transaction & Event-Based Valuations</div>

                        <div className={`about-tab-item myaboutspecialtab ${activeTab === 3 ? "active" : ""}`}
                            onClick={() => setActiveTab(3)}>Portfolio-Based Valuations</div>

                        <div className={`about-tab-item myaboutspecialtab ${activeTab === 4 ? "active" : ""}`}
                            onClick={() => setActiveTab(4)}>Cross-Border Transactions & Transfer Pricing Valuations</div>
                    </div>

                    {/* ---------- TAB CONTENT ---------- */}
                    <div className="about-tab-content">

                        {/* ---------- TAB 1 CONTENT ---------- */}
                        {activeTab === 1 && (
                            <div className="tab1-layout">
                                <div className="tab1-desc drivingpurpose">
                                    <div className="about-tab-heading">
                                        <h3 className="common-sec-title">Statutory & Regulatory Valuations</h3>
                                    </div>
                                    <div className="about-tab-desc">
                                        <p>Pantomath provides comprehensive valuation services compliant with statutory requirements under Income-tax laws, Companies Act, FEMA regulations, and SEBI guidelines. Our meticulous approach ensures defensible and transparent valuations that withstand regulatory review and audit scrutiny
                                        </p>
                                    </div>

                                </div>

                                <div className="multileadfounder-sec">
                                    <div className="csr-layout">
                                        <div className="csr-images">
                                            <img src={imgCenter} alt="Plant" className="plant-img" />
                                        </div>
                                        <div className="csr-card">
                                            {/* <h2 className="common-sec-title text-white mb-3">IPOs & FPOs</h2> */}

                                            <ul><li>Valuations for tax and financial reporting purposes</li><li>Compliance with Income-tax and Companies Act provisions</li><li>FEMA-mandated valuations for cross-border transactions</li><li>SEBI-compliant valuations for listed entities</li><li>Detailed documentation supporting regulatory submissions</li></ul>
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
                                        <h3 className="common-sec-title">Transaction & Event-Based Valuations</h3>
                                    </div>

                                    <div className="about-tab-desc">
                                        <p>Our team delivers precise valuation advisory for mergers & acquisitions, corporate restructurings, fund raising, and strategic investments.</p>

                                        <p>We support clients with fairness opinions, buyout valuations, and due diligence to facilitate informed decision-making and successful deal execution</p>
                                    </div>
                                </div>
                                <div className="multileadfounder-sec">
                                    <div className="csr-layout">
                                        <div className="csr-images">
                                            <img src={imgCenter} alt="Plant" className="plant-img" />
                                        </div>
                                        <div className="csr-card">
                                            {/* <h2 className="common-sec-title text-white mb-3">IPOs & FPOs</h2> */}

                                            <ul><li>M&amp;A and corporate restructuring valuations</li><li>Fund raising and equity financing valuations</li><li>Fairness opinions and transaction advisory</li><li>Buyouts, divestments, and price discovery</li><li>Event-driven and special situation valuations</li></ul>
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
                                        <h3 className="common-sec-title">Portfolio-Based Valuations</h3>
                                    </div>
                                    <div className="about-tab-desc">
                                        <p>Pantomath specializes in the valuation of intangible assets including intellectual property, brands, goodwill, and other non-physical assets. Our rigorous methodologies quantify the economic value of these assets, aiding financial reporting, licensing, and strategic planning</p>
                                    </div>

                                </div>

                                <div className="multileadfounder-sec">
                                    <div className="csr-layout">
                                        <div className="csr-images">
                                            <img src={imgCenter} alt="Plant" className="plant-img" />
                                        </div>
                                        <div className="csr-card">
                                            {/* <h2 className="common-sec-title text-white mb-3">IPOs & FPOs</h2> */}

                                            <ul><li>Brand and trademark valuations</li><li>Goodwill and intellectual property valuation</li><li>Valuations for licensing and royalty determination</li><li>Portfolio valuations of intangible assets</li><li>Support for financial reporting and impairment testing</li></ul>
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
                                        <h3 className="common-sec-title">Cross-Border Transactions & Transfer Pricing Valuations</h3>
                                    </div>

                                    <div className="about-tab-desc">
                                        <p>Pantomath offers expert valuation advisory for cross-border transactions, inbound and outbound investments, and global intercompany dealings. Our team delivers independent, defensible valuations that meet the requirements of Indian and international tax authorities, regulators, and auditors.</p>
                                        <p>We help clients navigate complex regulatory frameworks, optimize cross-border deal structures, and ensure arm’s length compliance in alignment with OECD guidelines, Indian Income Tax law, and FEMA regulations</p>
                                    </div>

                                </div>
                                <div className="multileadfounder-sec">
                                    <div className="csr-layout">
                                        <div className="csr-images">
                                            <img src={imgCenter} alt="Plant" className="plant-img" />
                                        </div>
                                        <div className="csr-card">
                                            {/* <h2 className="common-sec-title text-white mb-3">IPOs & FPOs</h2> */}

                                            <ul><li>Valuation of cross-border acquisitions, divestitures, and joint ventures</li><li>Transfer pricing valuations for intercompany transactions involving goods, services, IP, and intangibles</li><li>Arm’s length pricing studies aligned with OECD BEPS framework and Indian transfer pricing rules</li><li>Valuation support for FEMA-compliant inbound/outbound investments and share issuances</li><li>Price benchmarking for international capital structuring, equity infusions, and debt instruments</li><li>Preparation of audit-ready valuation reports and regulatory submissions</li></ul>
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
export default ValuationService;