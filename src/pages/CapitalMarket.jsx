import React from 'react'
import { useState } from "react";
import "swiper/css";
import "swiper/css/navigation";
import imgstruct from '../assets/images/capitalmarket/capimarright.webp';
import branclrarow from "../assets/images/home/branclrarow.svg";
import investkeyhigh from '../assets/images/investbank/invest-key-highl.webp';
import grow from '../assets/images/investbank/grow.svg';
import hand from '../assets/images/investbank/capital.svg';
import people from '../assets/images/investbank/buysell.svg';
import handshake from '../assets/images/investbank/pmstructre.svg';
import cycle from '../assets/images/investbank/reaserchanly.svg';
import puzzle from '../assets/images/investbank/sebi.svg';

import pantologo from '../assets/images/investbank/pantologo.svg';
import pantologowhite from '../assets/images/investbank/panotwhite.svg';
import equilogo from '../assets/images/investbank/equigini.svg';
import equigiwhite from '../assets/images/investbank/equigiwhite.svg';
import InvestmentBankCovrage from '../components/InvestmentBankCovrage';

import myicon1 from '../assets/images/capitalmarket/lead1.svg';
import myicon2 from '../assets/images/capitalmarket/lead2.svg'
import myicon3 from '../assets/images/capitalmarket/lead3.svg';
import myicon4 from '../assets/images/capitalmarket/lead4.svg';
import building2 from '../assets/images/about/abttab1.webp';
import trophy from '../assets/images/about/tab2.webp';
import imgCenter from "../assets/images/capitalmarket/postisue.webp";

const CapitalMarket = () => {
    const [activeTab, setActiveTab] = useState(1);

    return (
        <>
            <section className="innerbannercontactus innerbancapital-market first-section">
                <div className="cust-container">
                    <div className="banniner-title">
                        <h1>Capital Market</h1>
                        <ul className="breadcrumb">
                            <li className="breadcrumb-item">
                                <a href="/">Home</a>
                            </li>
                            <li className="breadcrumb-item">
                                <a href="/services">Business Verticals</a>
                            </li>
                            <li className="breadcrumb-item">Capital Market</li>
                        </ul>
                    </div>
                </div>
            </section>

            <section className="innerpage-des-blk topgap100 lightpinkbg">
                <div className="cust-container">
                    <div className="slide-content-wrapper">
                        <div className="left-col">
                            <div className="left-col-inner">
                                <span className="io-tag d-inline-block mb-3 mb-md-4">Extensive capital markets expertise across sectors.</span>
                                <h2 className="common-sec-title">
                                    Capital Markets
                                </h2>
                                <p className="comon-desc">Pantomath partners with issuers to raise capital through public and private markets, delivering customized solutions to support long-term strategic objectives. Whether financing expansion, optimizing capital structure, or unlocking shareholder value, we provide end-to-end execution backed by deep regulatory expertise and institutional relationships.</p>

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
                                    <p>SEBI-registered Category I Merchant Banker</p>
                                </div>
                            </div>
                        </div>
                        <div className="newAboutbox">
                            <div className="three-col-item lightpink-bg consumerTradefourcardflexstyle">
                                <div className="threecol-itm-img">
                                    <img src={myicon2} className='defapng' alt="" />
                                </div>
                                <div className="threecol-desc">
                                    <p>Proven success with IPOs, FPOs, QIPs, and rights issues</p>
                                </div>
                            </div>
                        </div>
                        <div className="newAboutbox">
                            <div className="three-col-item lightpink-bg consumerTradefourcardflexstyle">
                                <div className="threecol-itm-img">
                                    <img src={myicon3} className='defapng' alt="" />
                                </div>
                                <div className="threecol-desc">
                                    <p>Deep regulatory expertise and institutional investor networks</p>
                                </div>
                            </div>
                        </div>
                        <div className="newAboutbox">
                            <div className="three-col-item lightpink-bg consumerTradefourcardflexstyle">
                                <div className="threecol-itm-img">
                                    <img src={myicon4} className='defapng' alt="" />
                                </div>
                                <div className="threecol-desc">
                                    <p>Senior team with sector-specific insights and execution experience</p>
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
                            onClick={() => setActiveTab(1)}>IPOs & FPOs</div>

                        <div className={`about-tab-item myaboutspecialtab ${activeTab === 2 ? "active" : ""}`}
                            onClick={() => setActiveTab(2)}>Rights Issue, QIP, & Private Placement</div>

                        <div className={`about-tab-item myaboutspecialtab ${activeTab === 3 ? "active" : ""}`}
                            onClick={() => setActiveTab(3)}>Post-Issue Corporate Actions</div>

                        <div className={`about-tab-item myaboutspecialtab ${activeTab === 4 ? "active" : ""}`}
                            onClick={() => setActiveTab(4)}>Capital Markets Structuring & Execution</div>
                    </div>

                    {/* ---------- TAB CONTENT ---------- */}
                    <div className="about-tab-content">

                        {/* ---------- TAB 1 CONTENT ---------- */}
                        {activeTab === 1 && (
                            <div className="tab1-layout">
                                <div className="tab1-desc drivingpurpose">
                                    <div className="about-tab-heading">
                                        <h3 className="common-sec-title">IPOs & FPOs</h3>
                                    </div>
                                    <div className="about-tab-desc">
                                        <p>Pantomath is a leading IPO investment banker in India, having raised 2,000+ crore through public offerings. We help companies access public markets to drive growth and create shareholder value. With strong structuring and deep investor relationships, we deliver efficient capital raises even in tough markets. We provide end-to-end support across the IPO lifecycle, from due diligence to regulatory approvals and investor outreach.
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

                                            <ul>
                                                <li>Full-spectrum IPO and FPO advisory, including strategy, structuring, and execution
                                                </li>
                                                <li>Investor positioning and equity story development
                                                </li>
                                                <li>SEBI-compliant documentation and regulatory coordination
                                                </li>
                                                <li>Syndicate management and book-building strategy
                                                </li>
                                                <li>Investor roadshows and pricing guidance</li>
                                                <li>Post-listing support and performance advisory</li>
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
                                        <h3 className="common-sec-title">Rights Issue, QIP, & Private Placement</h3>
                                    </div>

                                    <div className="about-tab-desc">
                                        <p>We assist companies in raising growth capital through rights issues, Qualified Institutional Placements (QIP), and private placements targeting diverse investor segments including High Net Worth Individuals (HNIs), institutional investors, corporate treasuries, and other strategic stakeholders.</p>

                                        <p>Our approach integrates regulatory compliance, market timing, and investor targeting to maximize funding success and optimize capital structure. Leveraging our extensive network and market insights, we guide clients in designing flexible financing solutions tailored to their strategic objectives while ensuring transparency and governance standards are maintained.</p>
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
                                                <li>Rights issues for existing shareholders
                                                </li>
                                                <li>QIPs to attract domestic and foreign institutional investors
                                                </li>
                                                <li>Private placements to HNIs, family offices, and corporate treasuries
                                                </li>
                                                <li>Pricing, structuring, and investor engagement strategies
                                                </li>
                                                <li>Regulatory filings, approvals, and offer document management</li>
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
                                        <h3 className="common-sec-title">Post-Issue Corporate Actions</h3>
                                    </div>
                                    <div className="about-tab-desc">
                                        <p>Pantomath offers expert advisory services for all post-listing corporate actions, supporting clients in executing complex transactions such as delistings, open offers, bonus issues, and buybacks. We facilitate smooth processes for share repurchases, takeover obligations, and transitioning between public and private ownership, ensuring full regulatory compliance and timely execution.
                                            Our integrated approach minimizes operational disruptions and preserves stakeholder confidence, enabling clients to effectively manage corporate restructuring while unlocking shareholder value.</p>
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
                                                <li>Delistings and re-privatization strategies
                                                </li>
                                                <li>Open offers and takeover regulations
                                                </li>
                                                <li>Share buybacks and bonus issues
                                                </li>
                                                <li>Structuring and execution of shareholder liquidity events
                                                </li>
                                                <li>SEBI process management and stakeholder coordination</li>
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
                                        <h3 className="common-sec-title">Capital Markets Structuring & Execution</h3>
                                    </div>

                                    <div className="about-tab-desc">
                                        <p>Pantomath advises issuers on the structuring, pricing, and execution of capital market transactions, delivering solutions tailored to strategic objectives, regulatory frameworks, and prevailing market conditions. Our approach combines in-depth understanding of investor appetite, legal and regulatory nuances, and transaction mechanics to ensure efficient market access and optimized outcomes.</p>
                                        <p>From IPOs and FPOs to QIPs, rights issues, and private placements, we provide full-spectrum support—from transaction design to final execution—aligning capital strategy with long-term business goals and shareholder value creation.</p>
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
                                                <li>Comprehensive transaction lifecycle management and strategic advisory.
                                                </li>
                                                <li>Tailored capital structure solutions aligned with client objectives
                                                </li>
                                                <li>Strategic timing and market entry advisory
                                                </li>
                                                <li>Coordination across legal, compliance, and investor relations teams
                                                </li>
                                                <li>Senior-led execution ensuring seamless transaction closure</li>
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
export default CapitalMarket;