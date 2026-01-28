import React, { useState } from 'react'
import branclrarow from "../assets/images/home/branclrarow.svg";
import pantalogo from '../assets/images/about/pantologo.svg';
import glottis from '../assets/images/home/glottis.svg';
import regaal from '../assets/images/home/regaal.svg';
import sar from '../assets/images/home/sar.svg';
import vikran from '../assets/images/home/vikran.svg';
import trasacfiltericon from '../assets/images/businessv/trasacfiltericon.svg'
import trasaccrossicon from '../assets/images/businessv/transaction-crossicon.svg'

const Transactions = () => {
    const [isFilterOpen, setIsFilterOpen] = useState(false);

    const [selectedYears, setSelectedYears] = useState([]);
    const [selectedDealSize, setSelectedDealSize] = useState(null);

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

    const filterCount = selectedYears.length + (selectedDealSize ? 1 : 0);

    const filteredPartners = partners.filter((item) => {
        // YEAR FILTER
        if (selectedYears.length) {
            const year = new Date(item.lastdate).getFullYear();
            if (!selectedYears.includes(year)) return false;
        }

        // DEAL SIZE FILTER
        if (selectedDealSize) {
            const size = parseInt(item.issusize.replace(/[₹ Cr]/g, ""));

            if (selectedDealSize === "less100" && size >= 100) return false;
            if (selectedDealSize === "100to500" && (size < 100 || size > 500)) return false;
            if (selectedDealSize === "above500" && size <= 500) return false;
        }

        return true;
    });


    return (
        <>
            <section className="innerbannercontactus innerbantransactions first-section">
                <div className="cust-container">
                    <div className="banniner-title">
                        <h1>Transactions</h1>
                        <ul className="breadcrumb">
                            <li className="breadcrumb-item">
                                <a href="/">Home</a>
                            </li>
                            <li className="breadcrumb-item">Transactions</li>
                        </ul>
                    </div>
                </div>
            </section>

            <section className="testimonials-sec our-recent-transaction topgap100 bottomgap100">
                <div className="cust-container">
                    <div className=" transaction-filter-wrapper testimonials-header tobreakonmobile">

                        <button
                            className="transaction-filter-btn"
                            onClick={() => setIsFilterOpen(true)}
                        >
                            <img className='transaction-filter-icon' src={trasacfiltericon} alt="" />
                            Filters ({filterCount})
                        </button>
                        {filterCount >= 0 && (
                            <a
                                className="hero-link comon-cta brandcolor d-inline-flex"
                                onClick={() => {
                                    setSelectedYears([]);
                                    setSelectedDealSize(null);
                                }}
                            >
                                Clear All
                            </a>
                        )}

                    </div>

                    {isFilterOpen && (
                        <div className="transaction-filter-popup">
                            <div className="transaction-filter-inner">

                                <div className="transcrossiconwrapper">
                                    <h4 className='common-desc'>Year</h4>
                                    <span
                                        className="transaction-filter-close"
                                        onClick={() => setIsFilterOpen(false)}
                                    >
                                        <img src={trasaccrossicon} alt="" />
                                    </span>

                                    {/* YEAR */}

                                </div>
                                <div className="transaction-filter-options">
                                    {[2025, 2024, 2023, 2022, 2021, 2020, 2019, 2018, 2017].map((year) => (
                                        <button
                                            key={year}
                                            className={`transaction-filter-chip ${selectedYears.includes(year) ? "active" : ""
                                                }`}
                                            onClick={() =>
                                                setSelectedYears((prev) =>
                                                    prev.includes(year)
                                                        ? prev.filter((y) => y !== year)
                                                        : [...prev, year]
                                                )
                                            }
                                        >
                                            {year}
                                        </button>
                                    ))}
                                </div>

                                {/* DEAL SIZE */}
                                <h4>Deal Size</h4>
                                <div className="transaction-filter-options">
                                    <button
                                        className={`transaction-filter-chip ${selectedDealSize === "less100" ? "active" : ""
                                            }`}
                                        onClick={() => setSelectedDealSize("less100")}
                                    >
                                        Less than ₹100 Cr
                                    </button>

                                    <button
                                        className={`transaction-filter-chip ${selectedDealSize === "100to500" ? "active" : ""
                                            }`}
                                        onClick={() => setSelectedDealSize("100to500")}
                                    >
                                        ₹100 Cr - ₹500 Cr
                                    </button>

                                    <button
                                        className={`transaction-filter-chip ${selectedDealSize === "above500" ? "active" : ""
                                            }`}
                                        onClick={() => setSelectedDealSize("above500")}
                                    >
                                        Above ₹500 Cr
                                    </button>
                                </div>

                                <button
                                    className="transaction-apply-btn"
                                    onClick={() => setIsFilterOpen(false)}
                                >
                                    Apply Filter
                                </button>
                            </div>
                        </div>
                    )}


                    <div className="partners-section">
                        <div className="partners-grid">
                            {filteredPartners.map((item, index) => (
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

        </>
    )
}

export default Transactions
