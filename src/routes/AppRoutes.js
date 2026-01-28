import React from "react";
import { Routes, Route } from "react-router-dom";
import Homepage from "../pages/Homepage";
import Insights from "../pages/Insights";
import Industries from "../pages/industries";
import ContactUs from "../pages/ContactUs";
import BusinessVerticals from "../pages/BusinessVerticals";
import Gallery from "../pages/Gallery";
import Carrers from "../pages/Carrers";
import About from "../pages/About";
import Leadership from "../pages/Leadership";
import CapitalMarket from "../pages/CapitalMarket";
import MergersandAcquisitions from "../pages/MergersandAcquisitions";
import PrivateEquity from "../pages/PrivateEquity";
import ValuationService from "../pages/ValuationService";
import InvestorLanding from "../pages/InvestorLanding";
import Termofuse from "../pages/Termofuse";
import Pantonews from "../pages/Pantonews";
import Transactions from "../pages/Transactions";
import Privacypolicy from "../pages/Privacypolicy";
import Disclaimer from "../pages/Disclaimer";
import BusinessOwnlandpage from "../pages/BusinessOwnlandpage";
import Compliance from "../pages/Compliance";

const AppRoutes = () => {
    return (
        <>
            <Routes>
                <Route path="/" element={<Homepage />} />
                <Route path="/contactus" element={<ContactUs />} />
                <Route path="/industry" element={<Industries />} />
                <Route path="/insight" element={<Insights />} />
                <Route path="/carrers" element={<Carrers />} />
                <Route path="/services" element={<BusinessVerticals />} />
                <Route path="/gallery" element={<Gallery />} />
                <Route path="/about" element={<About />} />
                <Route path='/leadership' element = {<Leadership/>} />
                <Route path='/services/capital-market' element = {<CapitalMarket/>} />
                <Route path='/services/mergers-acquisitions' element = {<MergersandAcquisitions/>} />
                <Route path='/services/private-equity' element = {<PrivateEquity/>} />
                <Route path='/services/valuation-services' element = {<ValuationService/>} />
                <Route path='/investors' element = {<InvestorLanding/>} />
                <Route path='/terms-and-condition' element = {<Termofuse/>} />
                <Route path='/pantonews' element = {<Pantonews/>} />
                <Route path='/transactions' element = {<Transactions/>} />
                <Route path='/privacy-policy' element = {<Privacypolicy/>} />
                <Route path='/disclaimer' element = {<Disclaimer/>} />
                <Route path='/business-owners' element = {<BusinessOwnlandpage/>} />
                <Route path='/compliance' element={<Compliance/>}/>
            </Routes>
        </>
    );
};

export default AppRoutes;