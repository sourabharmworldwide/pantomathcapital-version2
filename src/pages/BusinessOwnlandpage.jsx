import React from 'react'
import cap1 from "../assets/images/businessv/cap1.webp";
import cap2 from "../assets/images/businessv/cap2.webp";
import cap3 from "../assets/images/businessv/cap3.webp";
import branclrarow from "../assets/images/home/branclrarow.svg";
import myicon1 from "../assets/images/businessv/myicon1.svg"
import myicon2 from "../assets/images/businessv/myicon2.svg"
import myicon3 from "../assets/images/businessv/myicon3.svg"
import myicon4 from "../assets/images/businessv/myicon4.svg"
import myicon5 from "../assets/images/businessv/myicon5.svg"
import myicon6 from "../assets/images/businessv/myicon6.svg"
import BusinessOwnerlandpagecoverage from '../components/Businessownerbankcoverage';
import step1 from '../assets/images/investor/step1.svg';
import step2 from '../assets/images/investor/step2.svg';
import step3 from '../assets/images/investor/step3.svg';
import step4 from '../assets/images/investor/step4.svg';
import step5 from '../assets/images/investor/step5.svg';
import step6 from '../assets/images/investor/step6.svg';
import step7 from '../assets/images/investor/step7.svg';
import step8 from '../assets/images/investor/step8.svg';
import imgCenter from '../assets/images/businessv/businessownerfirstsectionimage.webp'


const BusinessOwnlandpage = () => {
    const services = [
        {
            title: "Get Prepared",
            desc: "Financial markets have evolved rapidly, and new means of funding with innovative financial instruments have emerged overshadowing the legacy routes.We provide various fund-raise options with access to one of the largest pool of IPO investors, venture capital and private equity funds, corporates and other accredited investors in India and across the globe.",
            image: cap1,
        },
        {
            title: "Explore a Better Way to Raise Capital",
            desc: "Financial markets have evolved rapidly, and new means of funding with innovative financial instruments have emerged overshadowing the legacy routes.We provide various fund-raise options with access to one of the largest pool of IPO investors, venture capital and private equity funds, corporates and other accredited investors in India and across the globe.",
            image: cap2,
        },
        {
            title: "More Than a Fundraising Platform",
            desc: "Financial markets have evolved rapidly, and new means of funding with innovative financial instruments have emerged overshadowing the legacy routes.We provide various fund-raise options with access to one of the largest pool of IPO investors, venture capital and private equity funds, corporates and other accredited investors in India and across the globe.",
            image: cap3,
        },
    ];
    const chooseusArr = [
        { icon: myicon1, title: '5,000+ Corporate Connect', desc: 'Industry-wide network enabling exploration of multiple opportunities.' },
        { icon: myicon2, title: 'Professional Team', desc: 'Qualified team of 100+ professionals spread across 12 countries.' },
        { icon: myicon3, title: 'Thought Leadership', desc: 'Advising regulators and contributing to market policy frameworks.' },
        { icon: myicon4, title: 'Industry Insights', desc: 'Access timely insights with ground-level intelligence for tracking.' },
        { icon: myicon5, title: 'Curated Opportunities', desc: 'Pre-evaluated investment options aligned with your mandate.' },
        { icon: myicon6, title: 'Exit Assistance', desc: 'Expertise in IPOs, up-rounds, and strategic exits in mid-market.' },
    ]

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
    return (
        <>
            <section className="innerbannercontactus banbusinessowner first-section">
                <div className="cust-container">
                    <div className="banniner-title">
                        <h1>Business-Owners</h1>
                        <ul className="breadcrumb">
                            <li className="breadcrumb-item">
                                <a href="/">Home</a>
                            </li>
                            <li className="breadcrumb-item">Business-Owners</li>
                        </ul>
                    </div>
                </div>
            </section>

            <section className="multileadfounder-sec topgap100">
                <div className="cust-container">
                    <div className="csr-layout">
                        <div className="csr-card">
                            <h2 className="common-sec-title text-white mb-3">Our Strength & Reach</h2>

                            <p className="comon-desc text-white">Pantomath Capital's credibility speaks for itself with its successful track record of closing more than 100+ transactions. Over the years, we have cultivated connections and forged astrong pool of investors with long-term interests across multiple sectors and industries. <br/>We save your precious time by acting as a single point of contact for all your capital raising and strategic objectives, while you focus on strengthening the business.</p>
                        </div>

                        <div className="csr-images businessownerlandpagefirstourstrenghtreachsection">
                            <img src={imgCenter} alt="Plant" className="plant-img" />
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
                        Trusted Due Diligence & Long-Term Partnerships
                    </p>

                    <div className="financial-cards">
                        {services.map((item, index) => (
                            <div className="financial-card" key={index}>
                                <img src={item.image} alt={item.title} />
                                <div className="card-overlay">
                                    <h3>{item.title}</h3>
                                    {item.desc && <p>{item.desc}</p>}
                                </div>
                            </div>
                        ))}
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

            <section className="integrated-sec why-chooseus-sec topgap100">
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

            <BusinessOwnerlandpagecoverage />
        </>
    )
}

export default BusinessOwnlandpage
