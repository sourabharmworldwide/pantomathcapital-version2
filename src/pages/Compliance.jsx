import React, { useState } from "react";
import drpdwnangle from "../assets/images/compliance/drpdwnangle.svg";
import dropupangle from "../assets/images/compliance/dropupangle.svg";
import viewicn from "../assets/images/compliance/viewicn.svg";
import dwnldicn from "../assets/images/compliance/dwnldicn.svg";

import asiangranitoindialimited from "../assets/images/compliance/odpdf/abridgedLooPdfs/asian-granito-india-limited.pdf";
import caf from "../assets/images/compliance/odpdf/cafPDF/caf.pdf";
import summetindustry from "../assets/images/compliance/odpdf/dlooPDF/summetindustry.pdf";
import asiangranito from "../assets/images/compliance/odpdf/dlooPDF/asiangranito.pdf";
import intrasoft from "../assets/images/compliance/odpdf/dlooPDF/intrasoft.pdf";

import dictum from "../assets/images/compliance/khpdf/dictum/dictum.pdf";

import hydrabaditat from "../assets/images/compliance/khpdf/taxconect/hydrabad-itat.pdf";
import taxnutrality from "../assets/images/compliance/khpdf/taxconect/taxnutrality.pdf";
import cbdt from "../assets/images/compliance/khpdf/taxconect/cbdt.pdf";

import digedi2 from "../assets/images/compliance/khpdf/newsleter/digest-of-regular-update-edit2.pdf";
import digedi1 from "../assets/images/compliance/khpdf/newsleter/digest-of-regular-update-edit1.pdf";
import pnedi28 from "../assets/images/compliance/khpdf/newsleter/pnedi28.pdf";
import pnedi29 from "../assets/images/compliance/khpdf/newsleter/pnedi29.pdf";
import pnedi30 from "../assets/images/compliance/khpdf/newsleter/pnedi30.pdf";
import pnedi31 from "../assets/images/compliance/khpdf/newsleter/pnedi31.pdf";
import pnedi32 from "../assets/images/compliance/khpdf/newsleter/pnedi32.pdf";
import pnedi33 from "../assets/images/compliance/khpdf/newsleter/pnedi33.pdf";

import trper from "../assets/images/compliance/khpdf/pantoprecu/trading-restriction-period.pdf";
import cifoc from "../assets/images/compliance/khpdf/pantoprecu/change-in-format-of-compliance-report-on-corporate.pdf";
import sdodl from "../assets/images/compliance/khpdf/pantoprecu/scope-document-on-direct-listing.pdf";
import mcaup from "../assets/images/compliance/khpdf/pantoprecu/mcs-updates.pdf";

import wgwbis from "../assets/images/compliance/khpdf/othreresour/what-2024-gave-what-2025-brings-in-store.pdf";
import mkq from "../assets/images/compliance/khpdf/othreresour/market-kaleidoscope-q2-FY25.pdf";
import mkqmif from "../assets/images/compliance/khpdf/othreresour/Market-Kaleidoscope-Quarterly-Market-Insights-Final.pdf";
import recape2024 from "../assets/images/compliance/khpdf/othreresour/Recap-2024-Crystal-Gaze-2025.pdf";
import recap2023 from "../assets/images/compliance/khpdf/othreresour/2023-Recap-and-2024-Outlook.pdf";
import unibudg from "../assets/images/compliance/khpdf/othreresour/Union-Budget-2021-22.pdf";
import indiaremonat from "../assets/images/compliance/khpdf/othreresour/India-Re-monetised.pdf";

import nov62021 from "../assets/images/compliance/khpdf/weekrecap/wiu-nov6-2021.pdf";
import nov12021 from "../assets/images/compliance/khpdf/weekrecap/wiu-nov1-2021.pdf";
import oct252021 from "../assets/images/compliance/khpdf/weekrecap/wiu-oct-25-2021.pdf";
import oct152021 from "../assets/images/compliance/khpdf/weekrecap/wiu-oct15-2021.pdf";
import oct82021 from "../assets/images/compliance/khpdf/weekrecap/wiu-oct8-2021.pdf";
import oct22021 from "../assets/images/compliance/khpdf/weekrecap/wiu-oct2-2021.pdf";
import sept252021 from "../assets/images/compliance/khpdf/weekrecap/wiu-se25-2021.pdf";
import sept172021 from "../assets/images/compliance/khpdf/weekrecap/wiu-sep17-2021.pdf";
import sept42021 from "../assets/images/compliance/khpdf/weekrecap/wiu-sept04-2021.pdf";
import aug282021 from "../assets/images/compliance/khpdf/weekrecap/wiu-aug28-2021.pdf";
import aug202021 from "../assets/images/compliance/khpdf/weekrecap/wiu-aug20-2021.pdf";
import aug132021 from "../assets/images/compliance/khpdf/weekrecap/wiu-aug13-2021.pdf";
import aug62021 from "../assets/images/compliance/khpdf/weekrecap/wiu-06aug-2021.pdf";
import jul232021 from "../assets/images/compliance/khpdf/weekrecap/wiu-jul-23-2021.pdf";
import jul162021 from "../assets/images/compliance/khpdf/weekrecap/wiu-jul16-2021.pdf";
import jul032021 from "../assets/images/compliance/khpdf/weekrecap/wiu-jul3-2021.pdf";
import jun252021 from "../assets/images/compliance/khpdf/weekrecap/wiu-jun25-2021.pdf";
import jul132019 from "../assets/images/compliance/khpdf/weekrecap/wiu-ju13-2019.pdf";
import sep92019 from "../assets/images/compliance/khpdf/weekrecap/wiu-sept9-2019.pdf";

// Investor Charter PDFS
import smeIPO from "../assets/images/compliance/icpdf/invchart/SME-IPO-and-FPO-including-OFS.pdf";
import buyback from "../assets/images/compliance/icpdf/invchart/Buyback-of-Securities.pdf";
import delisting from "../assets/images/compliance/icpdf/invchart/Delisting-of-Equity-Shares.pdf";
import saost from "../assets/images/compliance/icpdf/invchart/Substantial-Acquisitions-of-Shares-and-Takeovers.pdf";
import publicissu from "../assets/images/compliance/icpdf/invchart/1.-Public-issue-of-debt-securities.pdf";
import publicisuofnon from "../assets/images/compliance/icpdf/invchart/2.-Public-issue-of-non-convertible-redeemable-preference-shares.pdf";
import privateplacmnt from "../assets/images/compliance/icpdf/invchart/3.-Private-placement-of-Non-Convertible-Securities.pdf";
import icpmd from "../assets/images/compliance/icpdf/invchart/Investor-Charter_Private-Placement_Municipal_Debt.pdf";
import icopii from "../assets/images/compliance/icpdf/invchart/Investor-Charter-for-Public-Issue-of-INVITS.pdf";
import privinvits from "../assets/images/compliance/icpdf/invchart/Investor-Charter-for-Private-Placement-of-units-by-INVITS.pdf";
import pubreits from "../assets/images/compliance/icpdf/invchart/Investor-Charter-for-Public-Issue-of-REITS.pdf";

// Grievance - Status PDFs
import JulSept25 from "../assets/images/compliance/icpdf/grstatus/Jul-Sep2025-IG.pdf";
import Sept25 from "../assets/images/compliance/icpdf/grstatus/Sep2025-IG.pdf";
import Aug25 from "../assets/images/compliance/icpdf/grstatus/Aug_2025_IG.pdf";
import Jul25 from "../assets/images/compliance/icpdf/grstatus/July25_IG.pdf";
import AprJun25 from "../assets/images/compliance/icpdf/grstatus/Apr-25-Jun25.pdf";
import June25 from "../assets/images/compliance/icpdf/grstatus/June25-IG.pdf";
import May25 from "../assets/images/compliance/icpdf/grstatus/MAY_25-IG_Report.pdf";
import April25 from "../assets/images/compliance/icpdf/grstatus/APR-25.pdf";
import JanMar25 from "../assets/images/compliance/icpdf/grstatus/Jan25-Mar25.pdf";
import Marc25 from "../assets/images/compliance/icpdf/grstatus/MAR-25.pdf";
import Feb25 from "../assets/images/compliance/icpdf/grstatus/Feb25.pdf";
import Jan25 from "../assets/images/compliance/icpdf/grstatus/Jan25.pdf";

import OctDec24 from "../assets/images/compliance/icpdf/grstatus/Oct24-Dec24-revised.pdf";
import Dec24 from "../assets/images/compliance/icpdf/grstatus/Dec-2024.pdf";
import Nov24 from "../assets/images/compliance/icpdf/grstatus/Nov-2024.pdf";
import Oct24 from "../assets/images/compliance/icpdf/grstatus/IG-Oct-24.pdf";
import JulSept24 from "../assets/images/compliance/icpdf/grstatus/QE-July-24-September-24.pdf";
import Sept24 from "../assets/images/compliance/icpdf/grstatus/Sep-2024.pdf";
import Aug24 from "../assets/images/compliance/icpdf/grstatus/Aug-24.pdf";
import July24 from "../assets/images/compliance/icpdf/grstatus/July-24.pdf";
import AprJun24 from "../assets/images/compliance/icpdf/grstatus/Apr24-Jun24.pdf";
import June24 from "../assets/images/compliance/icpdf/grstatus/June-24.pdf";
import May24 from "../assets/images/compliance/icpdf/grstatus/May-24.pdf";
import Aprl24 from "../assets/images/compliance/icpdf/grstatus/Apr-24.pdf";
import JanMarch24 from "../assets/images/compliance/icpdf/grstatus/Jan24-Mar24.pdf";
import March24 from "../assets/images/compliance/icpdf/grstatus/Mar24.pdf";
import Feb24 from "../assets/images/compliance/icpdf/grstatus/Feb24.pdf";
import Jan24 from "../assets/images/compliance/icpdf/grstatus/Jan24.pdf";

import OctDec23 from "../assets/images/compliance/icpdf/grstatus/Oct23-Dec23.pdf";
import Dec23 from "../assets/images/compliance/icpdf/grstatus/December-2023.pdf";
import Nov23 from "../assets/images/compliance/icpdf/grstatus/Nov23.pdf";
import Oct23 from "../assets/images/compliance/icpdf/grstatus/October-2023.pdf";
import JulSept23 from "../assets/images/compliance/icpdf/grstatus/July23-Sep23.pdf";
import Sept23 from "../assets/images/compliance/icpdf/grstatus/September-2023.pdf";
import Aug23 from "../assets/images/compliance/icpdf/grstatus/Aug-2023.pdf";
import APrJun23 from "../assets/images/compliance/icpdf/grstatus/April-to-Jun 2023.pdf";
import JanMarc23 from "../assets/images/compliance/icpdf/grstatus/Jan-2023-to-Mar-2023.pdf";
import July23 from "../assets/images/compliance/icpdf/grstatus/July-2023.pdf";
import June23 from "../assets/images/compliance/icpdf/grstatus/June-2023.pdf";
import May23 from "../assets/images/compliance/icpdf/grstatus/May-2023.pdf";
import Aprl23 from "../assets/images/compliance/icpdf/grstatus/April-2023.pdf";
import Marc23 from "../assets/images/compliance/icpdf/grstatus/March-2023.pdf";
import Feb23 from "../assets/images/compliance/icpdf/grstatus/February-2023.pdf";
import Jan23 from "../assets/images/compliance/icpdf/grstatus/January-2023.pdf";

import OctDec22 from "../assets/images/compliance/icpdf/grstatus/Oct-to-Dec-2022.pdf";
import JulSept22 from "../assets/images/compliance/icpdf/grstatus/July-to-Sept-2022.pdf";
import AprJun22 from "../assets/images/compliance/icpdf/grstatus/April-to-Jun-2022.pdf";
import JanMar22 from "../assets/images/compliance/icpdf/grstatus/Jan-2022-to-Mar-2022.pdf";
import Dec22 from "../assets/images/compliance/icpdf/grstatus/December-22.pdf";
import Nov22 from "../assets/images/compliance/icpdf/grstatus/November-22.pdf";
import Oct22 from "../assets/images/compliance/icpdf/grstatus/October-2022.pdf";
import Sept22 from "../assets/images/compliance/icpdf/grstatus/September-22.pdf";
import Aug22 from "../assets/images/compliance/icpdf/grstatus/August-22.pdf";
import July22 from "../assets/images/compliance/icpdf/grstatus/July-22.pdf";
import June22 from "../assets/images/compliance/icpdf/grstatus/June-22.pdf";
import May22 from "../assets/images/compliance/icpdf/grstatus/May-22.pdf";
import April22 from "../assets/images/compliance/icpdf/grstatus/April-22.pdf";
import March22 from "../assets/images/compliance/icpdf/grstatus/March-22.pdf";
import Feb22 from "../assets/images/compliance/icpdf/grstatus/Feb-22.pdf";
import Jan22 from "../assets/images/compliance/icpdf/grstatus/Jan-2022.pdf";

// Track record - Main Board Public Issues
import GlotisLtd from "../assets/images/compliance/trpdf/mbpi/Glottis_Limited.pdf";
import DevAccLtd from "../assets/images/compliance/trpdf/mbpi/Dev-Accelerator.pdf";
import VikranLtd from "../assets/images/compliance/trpdf/mbpi/Vikran-Engineering.pdf";
import RegallRsc from "../assets/images/compliance/trpdf/mbpi/Regaal-Resources.pdf";
import HighwayInfra from "../assets/images/compliance/trpdf/mbpi/Highway-Infrastructure.pdf";
import qpeelfm from "../assets/images/compliance/trpdf/mbpi/Quality-Power-Electric-Equipments-Limited_Final_March-31-2025.pdf";
import SanstarLtd from "../assets/images/compliance/trpdf/mbpi/Sanstar_Mainboard.pdf";
import KronoxLtd from "../assets/images/compliance/trpdf/mbpi/Kronox_Mainboard.pdf";
import PlazaWireLtd from "../assets/images/compliance/trpdf/mbpi/Plaza_Wires_Limited-Mainboard.pdf";
import VishnuPraksLtd from "../assets/images/compliance/trpdf/mbpi/VPRPL_Mainboard.pdf";
import AeroFlexLtd from "../assets/images/compliance/trpdf/mbpi/Aeroflex-Industries-Limited-Final_31.03.2025.pdf";
import SahPolymerLtd from "../assets/images/compliance/trpdf/mbpi/Sah_Polymers_Limited-Mainboard.pdf";
import ExxaroLtd from "../assets/images/compliance/trpdf/mbpi/Exxaro-Tiles-Limited_Main-Board.pdf";
import AstronPaperLtd from "../assets/images/compliance/trpdf/mbpi/Astron Paper & Board Mill Limited - March 2020.pdf";

// Track record - SME Public Issues
import SARTeLtd from "../assets/images/compliance/trpdf/smepublic/SAR_Televenture_Limited_Composite_Issue.pdf";
import TransSteeleLtd from "../assets/images/compliance/trpdf/smepublic/Transteel_Seating_Technologies_Limited-SME.pdf";
import SarteleVLtd from "../assets/images/compliance/trpdf/smepublic/SAR_Televenture_Limited_SME.pdf";
import urbanEnvwLtd from "../assets/images/compliance/trpdf/smepublic/Urban_Enviro_Waste_Management_Limited-SME.pdf";
import ABCotspinLtd from "../assets/images/compliance/trpdf/smepublic/A-B-Cotspin-India-Limited_SME.pdf";
import VmarcIndLtd from "../assets/images/compliance/trpdf/smepublic/V-Marc-India-Limited_SME.pdf";
import MadhavCopLtd from "../assets/images/compliance/trpdf/smepublic/Madhav_Copper_Limited.pdf";
import ManglamGLobLtd from "../assets/images/compliance/trpdf/smepublic/Mangalam-Global-Enterprise-Limited.pdf";
import GensolEngLtd from "../assets/images/compliance/trpdf/smepublic/Gensol-Engineering-Limited.pdf";
import ParDrugsLtd from "../assets/images/compliance/trpdf/smepublic/Par-drugs-ltd.pdf";
import RitcoLogiLtd from "../assets/images/compliance/trpdf/smepublic/Ritco-Logistics-Limited.pdf";
import SuraniTubeLtd from "../assets/images/compliance/trpdf/smepublic/Surani-Steel-Tubes-Limited.pdf";
import DecaanheaLtd from "../assets/images/compliance/trpdf/smepublic/Decca-Health-Care-Limited.pdf";
import ShubhlaxmiLtd from "../assets/images/compliance/trpdf/smepublic/Shubhlaxmi-Jewel-Art-Limited_ March-31-2021.pdf";
import VinnyOversesLtd from "../assets/images/compliance/trpdf/smepublic/Vinny-Overseas.pdf";
import InnovativeIdlLtd from "../assets/images/compliance/trpdf/smepublic/Innovative-Ideals-and-services-India-Limited.pdf";
import ManoramInduLtd from "../assets/images/compliance/trpdf/smepublic/Manorama-Industires-Limited.pdf";
import UshantiCOlLtd from "../assets/images/compliance/trpdf/smepublic/Ushanti-Colorchem.pdf";
import GangaForgingLtd from "../assets/images/compliance/trpdf/smepublic/Ganga-Forging.pdf";
import AccuracyShiLtd from "../assets/images/compliance/trpdf/smepublic/Accuracy-Shipping.pdf";
import PritiInterLtd from "../assets/images/compliance/trpdf/smepublic/Priti-International-Limited.pdf";
import ShreeOswalLtd from "../assets/images/compliance/trpdf/smepublic/Shree-Oswal-Seeds-and-chemicals-Limited.pdf";
import SoniSoyaLtd from "../assets/images/compliance/trpdf/smepublic/Soni-Soya-Products-Limited.pdf";
import SSInfraLtd from "../assets/images/compliance/trpdf/smepublic/SS-Infra.pdf";
import VeraSynthLtd from "../assets/images/compliance/trpdf/smepublic/Vera-Synthetic.pdf";
import BeneraBearingLtd from "../assets/images/compliance/trpdf/smepublic/Benara-Bearings-and-Pistons-Limited.pdf";
import MacPowerLtd from "../assets/images/compliance/trpdf/smepublic/Macpower-CNC-Machines-Limited.pdf";
import SouthWestPinnLtd from "../assets/images/compliance/trpdf/smepublic/South-West-Pinnacle-Exploration-Limited.pdf";
import MohiniHealthLtd from "../assets/images/compliance/trpdf/smepublic/Mohini-Health-and-Hygiene-Limited.pdf";
import SintercomLtd from "../assets/images/compliance/trpdf/smepublic/Sintercom-India-Limited.pdf";
import AandMJumboLtd from "../assets/images/compliance/trpdf/smepublic/A-and-M-Jumbo-Bags-Limited.pdf";
import GujratHyLtd from "../assets/images/compliance/trpdf/smepublic/Gujarat-Hy-Spin-Limited.pdf";
import ShreeramProtiLtd from "../assets/images/compliance/trpdf/smepublic/Shree-Ram-Proteins-Limited.pdf";
import OnePointOneSoluLtd from "../assets/images/compliance/trpdf/smepublic/One-point-one-solution.pdf";
import AmbitionmicaLtd from "../assets/images/compliance/trpdf/smepublic/Ambition-Mica-Limited.pdf";
import BetDrugsLtd from "../assets/images/compliance/trpdf/smepublic/Beta-Drugs-Limited.pdf";
import TirupatiforgLtd from "../assets/images/compliance/trpdf/smepublic/Tirupati-Forge-Ltd.pdf";
import IrisBusiSerLtd from "../assets/images/compliance/trpdf/smepublic/IRIS-Business-Services-Limited.pdf";
import GoldStarPoLtd from "../assets/images/compliance/trpdf/smepublic/Goldstar-Power-Limited.pdf";
import AiroLamLtd from "../assets/images/compliance/trpdf/smepublic/Airo-Lam-Limited.pdf";
import ShreeTirupatiFibcLtd from "../assets/images/compliance/trpdf/smepublic/Shree-Tirupati-Balajee-FIBC-Limited.pdf";
import InnovativeTyreLtd from "../assets/images/compliance/trpdf/smepublic/Innovative-Tyres-and-Tubes-Limited.pdf";
import PoojawesternLtd from "../assets/images/compliance/trpdf/smepublic/Poojawestern-Metaliks-Limited.pdf";
import RMDripSprinkLtd from "../assets/images/compliance/trpdf/smepublic/RM-Drip-and-Sprinklers-Systems-Ltd.pdf";
import WorthPeriLtd from "../assets/images/compliance/trpdf/smepublic/Worth-Peripherals-Limited.pdf";
import LexusGrantLtd from "../assets/images/compliance/trpdf/smepublic/Lexus-Granito-india-Limited.pdf";
import VaishaliphraLtd from "../assets/images/compliance/trpdf/smepublic/Vaishali-Pharma-Limited.pdf";
import JigarCablesLtd from "../assets/images/compliance/trpdf/smepublic/Jigar-Cables-Limited.pdf";
import ShrenikLtd from "../assets/images/compliance/trpdf/smepublic/Shrenik-Limited.pdf";
import BansalMultiLtd from "../assets/images/compliance/trpdf/smepublic/Bansal-Multiflex-Limited.pdf";
import GautamEximLtd from "../assets/images/compliance/trpdf/smepublic/Gautam-Exim-Limited.pdf";
import ZotHealthLtd from "../assets/images/compliance/trpdf/smepublic/Zota-Health-Care-Limited.pdf";
import PanachadigiLtd from "../assets/images/compliance/trpdf/smepublic/Panache-Digilife-Limited.pdf";
import CreativePeriphlLtd from "../assets/images/compliance/trpdf/smepublic/Creative-Peripherals-and-Distribution-Ltd.pdf";
import BohraIndustLtd from "../assets/images/compliance/trpdf/smepublic/Bohra-Industries-Ltd.pdf";
import OceanicFoodLtd from "../assets/images/compliance/trpdf/smepublic/Oceanic-Foods-Limited.pdf";
import EuroIndiafreshLtd from "../assets/images/compliance/trpdf/smepublic/Euro-India-Fresh-Foods-Limited.pdf";
import ManomayTex from "../assets/images/compliance/trpdf/smepublic/Manomay-Tex.pdf";
import ChemCruxLtd from "../assets/images/compliance/trpdf/smepublic/Chemcrux-Enterprises.pdf";
import MadhavCoperLtd from "../assets/images/compliance/trpdf/smepublic/Madhav-Copper-Limited.pdf";
import MaheshwariLtd from "../assets/images/compliance/trpdf/smepublic/Maheshwari-Logistics-Limited.pdf";
import majesticResrchLtd from "../assets/images/compliance/trpdf/smepublic/Majestic-Research-Services-and-Solutions.docx";
import AgroPhosLtd from "../assets/images/compliance/trpdf/smepublic/Agro-Phos-India-Limited.pdf";
import ShashijitLtd from "../assets/images/compliance/trpdf/smepublic/Shashijit-Infraprojects-Limited.pdf";
import BindalYearLtd from "../assets/images/compliance/trpdf/smepublic/Bindal-Year-Ended.pdf";
import MewarHitechLtd from "../assets/images/compliance/trpdf/smepublic/Mewar-Hi-Tech-Engineering-Limited.pdf";
import SakarHealthLtd from "../assets/images/compliance/trpdf/smepublic/Sakar-halthcare-Limited.pdf";
import GretexLtd from "../assets/images/compliance/trpdf/smepublic/Gretex-Industries-Limited.pdf";
import DRAConsultLtd from "../assets/images/compliance/trpdf/smepublic/DRA-Consultants-Limited.pdf";
import NandiniCreatLtd from "../assets/images/compliance/trpdf/smepublic/Nandani-Creation-Limited.pdf";
import NrayaniSteelLtd from "../assets/images/compliance/trpdf/smepublic/Narayani-steels-Limited.pdf";
import SpraykingLtd from "../assets/images/compliance/trpdf/smepublic/Sprayking.pdf";
import ShivaExportLtd from "../assets/images/compliance/trpdf/smepublic/Shiva-Export.pdf";
import TitaniumEnterLtd from "../assets/images/compliance/trpdf/smepublic/Titaanium-Ten-Enterprise-Limited.pdf";
import CommercialsynLtd from "../assets/images/compliance/trpdf/smepublic/Commercial-Syn-Bags-Limited.pdf";
import YashChemxLtd from "../assets/images/compliance/trpdf/smepublic/Yash-Chemex-Limited.pdf";
import SyscoLtd from "../assets/images/compliance/trpdf/smepublic/Sysco-Limited.pdf";
import LancerLtd from "../assets/images/compliance/trpdf/smepublic/Lancer-ltd.pdf";
import VidliLtd from "../assets/images/compliance/trpdf/smepublic/Vidli-Limited-2nd-FY.pdf";
import PatadimLtd from "../assets/images/compliance/trpdf/smepublic/Patdiam-ltd.pdf";
import SriKrishnaLtd from "../assets/images/compliance/trpdf/smepublic/Sri-krishna-ltd.pdf";
import ManglamseedLtd from "../assets/images/compliance/trpdf/smepublic/Mangalam-seeds-ltd.pdf";
import MDInductoLtd from "../assets/images/compliance/trpdf/smepublic/MD-Inducto.pdf";
import JiyaecoLtd from "../assets/images/compliance/trpdf/smepublic/Jiya-eco.pdf";
import MRSSLtd from "../assets/images/compliance/trpdf/smepublic/MRSS-ltd.pdf";
import Ambitionmica2Ltd from "../assets/images/compliance/trpdf/smepublic/Ambition-Mica-Limited-FPO-March31-2020.pdf";
import FiltraconsultLtd from "../assets/images/compliance/trpdf/smepublic/Filtra-consult-ltd.pdf";
import SupremeIndiaimpexLtd from "../assets/images/compliance/trpdf/smepublic/Supreme-India-Impex-Limited.pdf";
import JetInfraventureLtd from "../assets/images/compliance/trpdf/smepublic/Jet-Infraventure.pdf";
import MomaiApparelsLtd from "../assets/images/compliance/trpdf/smepublic/Momai-Apparels.pdf";
import UltracabTrackLtd from "../assets/images/compliance/trpdf/smepublic/Ultracab-Track-ltd.pdf";
import WomenNextLtd from "../assets/images/compliance/trpdf/smepublic/Women-Next-ltd.pdf";
import SIVInayakLtd from "../assets/images/compliance/trpdf/smepublic/SI-VInayak-ltd.pdf";

// Offer docu - composite - draft offer document
import sarTelevltd from "../assets/images/compliance/odpdf/composite/dod/Draft-Offer-Document-SAR-Televenture-Limited.pdf";

// Offer docu - composite - draft offer document
import sarFPOLtd from "../assets/images/compliance/odpdf/composite/od/SAR-Televenture-Limited-FPO-Corrigendum-ad-2.pdf";
import sarStatPriceLtd from "../assets/images/compliance/odpdf/composite/od/SAR-Stat-And-Price-Band-Ad.pdf";
import sarTeleCorreigedLtd from "../assets/images/compliance/odpdf/composite/od/SAR-Televenture-Limited-Corrigendum.pdf";
import sarTeleOdLtd from "../assets/images/compliance/odpdf/composite/od/SAR-Televenture-Limited-Offer-Document.pdf";

// Offer docu - composite - Prospectus
import sarbasicallotLtd from "../assets/images/compliance/odpdf/composite/prospectus/SAR-Basis-of-allotment.pdf";
import sarTeleventQrLtd from "../assets/images/compliance/odpdf/composite/prospectus/SAR-Televenture-Limited-Prospectus-with-QR.pdf";

// Public issue - DRHP- SME PUBLIC
import SARTeleltd from "../assets/images/compliance/odpdf/publicissue/DRHP/SMEpublicissue/SAR_Televenture-Limited.pdf";
import DRHPTRANST from "../assets/images/compliance/odpdf/publicissue/DRHP/SMEpublicissue/DRHP_Transteel.pdf";
import UEWASTELTD from "../assets/images/compliance/odpdf/publicissue/DRHP/SMEpublicissue/Urban-Enviro-Waste-Limited.pdf";
import PDACHEMLTD from "../assets/images/compliance/odpdf/publicissue/DRHP/SMEpublicissue/ParDrugsandChemicalsLimited.pdf";
import DRHPGELTD from "../assets/images/compliance/odpdf/publicissue/DRHP/SMEpublicissue/DRHP-Gensol-Engineering-Limited_Redacted.pdf";
import MANGALAMGELTD  from "../assets/images/compliance/odpdf/publicissue/DRHP/SMEpublicissue/MangalamGlobalEnterpriseLimited.pdf";
import MADHAVCLTD from "../assets/images/compliance/odpdf/publicissue/DRHP/SMEpublicissue/MadhavCopper_FPO_DRHP-unlocked_Redacted.pdf";
import VMARCILTD from "../assets/images/compliance/odpdf/publicissue/DRHP/SMEpublicissue/V-Marc-DRHP-unlocked_Redacted.pdf";
import ABCOTSPINILTD from "../assets/images/compliance/odpdf/publicissue/DRHP/SMEpublicissue/A-B-Cotspin_DRHP-unlocked_Redacted.pdf";
import SUICHILTD from "../assets/images/compliance/odpdf/publicissue/DRHP/SMEpublicissue/Suich.pdf";
import ARTEDZFLTD from "../assets/images/compliance/odpdf/publicissue/DRHP/SMEpublicissue/Artedz.pdf";
import RITCOLLTD from "../assets/images/compliance/odpdf/publicissue/DRHP/SMEpublicissue/Ritco.pdf";
import SURANISTTLTD from "../assets/images/compliance/odpdf/publicissue/DRHP/SMEpublicissue/SuraniSteel.pdf";
import DECCANHCLTD from "../assets/images/compliance/odpdf/publicissue/DRHP/SMEpublicissue/DeccanHealthcare.pdf";
import SUBHLAJLTD from "../assets/images/compliance/odpdf/publicissue/DRHP/SMEpublicissue/Shubhalaxmi.pdf";
import MANORAMILTD from "../assets/images/compliance/odpdf/publicissue/DRHP/SMEpublicissue/Manorama.pdf";
import INNOVISILTD from "../assets/images/compliance/odpdf/publicissue/DRHP/SMEpublicissue/InnovativeIdeals.pdf";
import VINNYOLTD from "../assets/images/compliance/odpdf/publicissue/DRHP/SMEpublicissue/Vinny.pdf";
import USHANTICCLTD from "../assets/images/compliance/odpdf/publicissue/DRHP/SMEpublicissue/Ushanti.pdf";
import GANGAFLTD from "../assets/images/compliance/odpdf/publicissue/DRHP/SMEpublicissue/Ganga_Forging.pdf";
import ACCURACYSLTD from "../assets/images/compliance/odpdf/publicissue/DRHP/SMEpublicissue/Accuracy.pdf";
import OSWALSEEDCLTD from "../assets/images/compliance/odpdf/publicissue/DRHP/SMEpublicissue/Shreeoswal.pdf";
import PRITIILTD from "../assets/images/compliance/odpdf/publicissue/DRHP/SMEpublicissue/Priti.pdf";
import AFFORDRALTD from "../assets/images/compliance/odpdf/publicissue/DRHP/SMEpublicissue/Affordable.pdf";
import INNOFSLTD from "../assets/images/compliance/odpdf/publicissue/DRHP/SMEpublicissue/Innovators_Facade.pdf";
import NAKODAGILTD from "../assets/images/compliance/odpdf/publicissue/DRHP/SMEpublicissue/nakoda.pdf";
import LATTEYSILTD from "../assets/images/compliance/odpdf/publicissue/DRHP/SMEpublicissue/Latteys.pdf";
import SOFTTECHLTD from "../assets/images/compliance/odpdf/publicissue/DRHP/SMEpublicissue/Softtech.pdf";
import MAHICKRACLTD from "../assets/images/compliance/odpdf/publicissue/DRHP/SMEpublicissue/Mahickra.pdf";
import AKSHARSLTD from "../assets/images/compliance/odpdf/publicissue/DRHP/SMEpublicissue/Askhar.pdf";
import SSIDCLTD from "../assets/images/compliance/odpdf/publicissue/DRHP/SMEpublicissue/SS_Infra.pdf";
import VERASLTD from "../assets/images/compliance/odpdf/publicissue/DRHP/SMEpublicissue/Vera_Synthetic.pdf";
import SONISOYALTD from "../assets/images/compliance/odpdf/publicissue/DRHP/SMEpublicissue/SOni_SOya.pdf";
import MACPOWERLTD from "../assets/images/compliance/odpdf/publicissue/DRHP/SMEpublicissue/Macpower_CNC_Machines_Limited.pdf";
import BENARABLTD from "../assets/images/compliance/odpdf/publicissue/DRHP/SMEpublicissue/Benara.pdf";
import SWPELTD from "../assets/images/compliance/odpdf/publicissue/DRHP/SMEpublicissue/South_West.pdf";
import SINTERCOMILTD from "../assets/images/compliance/odpdf/publicissue/DRHP/SMEpublicissue/Sintercom.pdf";
import MOHINIHLTD from "../assets/images/compliance/odpdf/publicissue/DRHP/SMEpublicissue/Mohini.pdf";
import SHRERAMPLTD from "../assets/images/compliance/odpdf/publicissue/DRHP/SMEpublicissue/Shree_Ram.pdf";
import AMJUMBOLTD from "../assets/images/compliance/odpdf/publicissue/DRHP/SMEpublicissue/A&M.pdf";
import FOCUSSSLTD from "../assets/images/compliance/odpdf/publicissue/DRHP/SMEpublicissue/Focus.pdf";
import GUJARATHSLTD from "../assets/images/compliance/odpdf/publicissue/DRHP/SMEpublicissue/Gujarat_Hy-SPin.pdf";
import ONEPOINTLTD from "../assets/images/compliance/odpdf/publicissue/DRHP/SMEpublicissue/One_Point_One.pdf";
import AMBITIONMLTD from "../assets/images/compliance/odpdf/publicissue/DRHP/SMEpublicissue/Ambition.pdf";
import AIROLAMLTD from "../assets/images/compliance/odpdf/publicissue/DRHP/SMEpublicissue/Airo_Lam.pdf";
import TIRUPATIFIBCLTD from "../assets/images/compliance/odpdf/publicissue/DRHP/SMEpublicissue/Shree_Tirupati.pdf";
import INNOTTLTD from "../assets/images/compliance/odpdf/publicissue/DRHP/SMEpublicissue/Innovative_Tyres.pdf";
import RMDRIPLTD from "../assets/images/compliance/odpdf/publicissue/DRHP/SMEpublicissue/RM_Drip.pdf";
import IRISBSLTD from "../assets/images/compliance/odpdf/publicissue/DRHP/SMEpublicissue/IRIS.pdf";
import TIRUPATIFLTD from "../assets/images/compliance/odpdf/publicissue/DRHP/SMEpublicissue/Tirupati.pdf";
import WORTHPLTD from "../assets/images/compliance/odpdf/publicissue/DRHP/SMEpublicissue/Worth.pdf";
import GOLDSTARPLTD from "../assets/images/compliance/odpdf/publicissue/DRHP/SMEpublicissue/Goldstar.pdf";
import BETADLTD from "../assets/images/compliance/odpdf/publicissue/DRHP/SMEpublicissue/Beta_Drugs.pdf";
import POOJAMETLTD from "../assets/images/compliance/odpdf/publicissue/DRHP/SMEpublicissue/Poojawestern.pdf";
import LEXUSGILTD from "../assets/images/compliance/odpdf/publicissue/DRHP/SMEpublicissue/Lexus_Granito.pdf";
import VAISHALIPLTD from "../assets/images/compliance/odpdf/publicissue/DRHP/SMEpublicissue/Vaishali.pdf";
import JIGARCLTD from "../assets/images/compliance/odpdf/publicissue/DRHP/SMEpublicissue/JIgar.pdf";
import SHRENIKLTD from "../assets/images/compliance/odpdf/publicissue/DRHP/SMEpublicissue/Shrenik.pdf";
import BANSALMLTD from "../assets/images/compliance/odpdf/publicissue/DRHP/SMEpublicissue/Bansal_Multiflex.pdf";
import GAUTAMELTD from "../assets/images/compliance/odpdf/publicissue/DRHP/SMEpublicissue/Gautam_Exim.pdf";
import ZOTAHCLTD from "../assets/images/compliance/odpdf/publicissue/DRHP/SMEpublicissue/Zota.pdf";
import PANACHEDLTD from "../assets/images/compliance/odpdf/publicissue/DRHP/SMEpublicissue/Panache.pdf";
import CREATIVEPLTD from "../assets/images/compliance/odpdf/publicissue/DRHP/SMEpublicissue/Creative.pdf";
import BOHRAILTD from "../assets/images/compliance/odpdf/publicissue/DRHP/SMEpublicissue/Bohra.pdf";
import MANOMAYTLTD from "../assets/images/compliance/odpdf/publicissue/DRHP/SMEpublicissue/Manomay_Tex.pdf";
import OCEANICFLTD from "../assets/images/compliance/odpdf/publicissue/DRHP/SMEpublicissue/Oceanic.pdf";
import EUROFFLTD from "../assets/images/compliance/odpdf/publicissue/DRHP/SMEpublicissue/Euro_India.pdf";
import CHEMCRUXLTD from "../assets/images/compliance/odpdf/publicissue/DRHP/SMEpublicissue/Chemcrux.pdf";
import MAHESHWARILTD from "../assets/images/compliance/odpdf/publicissue/DRHP/SMEpublicissue/Maheswari.pdf";
import MAJESTICRSLTD from "../assets/images/compliance/odpdf/publicissue/DRHP/SMEpublicissue/MRSS.pdf";
import AGROPHOSILTD from "../assets/images/compliance/odpdf/publicissue/DRHP/SMEpublicissue/Agro.pdf";
import SAKARHLTD from "../assets/images/compliance/odpdf/publicissue/DRHP/SMEpublicissue/Sakar.pdf";
import GRETEXILTD from "../assets/images/compliance/odpdf/publicissue/DRHP/SMEpublicissue/Gretex.pdf";
import SHASHIJITLTD from "../assets/images/compliance/odpdf/publicissue/DRHP/SMEpublicissue/Shasijit.pdf";
import MEWARHTLTD from "../assets/images/compliance/odpdf/publicissue/DRHP/SMEpublicissue/Mewar.pdf";
import DRACLTD from "../assets/images/compliance/odpdf/publicissue/DRHP/SMEpublicissue/DRA.pdf";
import BINDALELTD from "../assets/images/compliance/odpdf/publicissue/DRHP/SMEpublicissue/Bindal.pdf";
import NANDANICLTD from "../assets/images/compliance/odpdf/publicissue/DRHP/SMEpublicissue/Nandani.pdf";
import SPRAYKINGLTD from "../assets/images/compliance/odpdf/publicissue/DRHP/SMEpublicissue/Sprayking_Agro.pdf";
import SHIVAGELTD from "../assets/images/compliance/odpdf/publicissue/DRHP/SMEpublicissue/Shiva_Granito.pdf";
import TITANIUMLTD from "../assets/images/compliance/odpdf/publicissue/DRHP/SMEpublicissue/Titanium.pdf";
import COMMSYNLTD from "../assets/images/compliance/odpdf/publicissue/DRHP/SMEpublicissue/COmsyn.pdf";
import YASHCLTD from "../assets/images/compliance/odpdf/publicissue/DRHP/SMEpublicissue/Yash_CHem.pdf";
import LANCERCLTD from "../assets/images/compliance/odpdf/publicissue/DRHP/SMEpublicissue/Lancer.pdf";
import SYSCOILTD from "../assets/images/compliance/odpdf/publicissue/DRHP/SMEpublicissue/Sysco_Industries.pdf";
import RUBYCLTD from "../assets/images/compliance/odpdf/publicissue/DRHP/SMEpublicissue/Ruby_Cable.pdf";
import VIDLIRLTD from "../assets/images/compliance/odpdf/publicissue/DRHP/SMEpublicissue/Vidli.pdf";
import PATDIAMLTD from "../assets/images/compliance/odpdf/publicissue/DRHP/SMEpublicissue/Patdiam.pdf";
import SRIKCLTD from "../assets/images/compliance/odpdf/publicissue/DRHP/SMEpublicissue/Sri_Krishna_Cons..pdf";
import NARAYANISLTD from "../assets/images/compliance/odpdf/publicissue/DRHP/SMEpublicissue/Narayani.pdf";
import MANGALAMSLTD from "../assets/images/compliance/odpdf/publicissue/DRHP/SMEpublicissue/Mangalam_Seeds.pdf";
import MAJESTICRSSLTD from "../assets/images/compliance/odpdf/publicissue/DRHP/SMEpublicissue/MRSS_1.pdf";
import MDINDUCTOLTD from "../assets/images/compliance/odpdf/publicissue/DRHP/SMEpublicissue/MD_Inducto.pdf";
import JIYAECOLTD from "../assets/images/compliance/odpdf/publicissue/DRHP/SMEpublicissue/Jiya_Eco.pdf";
import AMBITIONMLTD1 from "../assets/images/compliance/odpdf/publicissue/DRHP/SMEpublicissue/Ambition_1.pdf";
import FILTRACLTD from "../assets/images/compliance/odpdf/publicissue/DRHP/SMEpublicissue/Filtra.pdf";
import SUPREMEILTD from "../assets/images/compliance/odpdf/publicissue/DRHP/SMEpublicissue/Supreme_India.pdf";
import JETINFRALTD from "../assets/images/compliance/odpdf/publicissue/DRHP/SMEpublicissue/jet_Infra.pdf";
import MOMAILTD from "../assets/images/compliance/odpdf/publicissue/DRHP/SMEpublicissue/Momai.pdf";
import ULTRACABILTD from "../assets/images/compliance/odpdf/publicissue/DRHP/SMEpublicissue/Ultracab_India.pdf";
import WOMENSNLLTD from "../assets/images/compliance/odpdf/publicissue/DRHP/SMEpublicissue/Women.pdf";
import SIVISHIPLTD from "../assets/images/compliance/odpdf/publicissue/DRHP/SMEpublicissue/SIIV_Shipping.pdf";


// Public issue - DRHP- Main Board Public Issues
import RAYSPILTD from "../assets/images/compliance/odpdf/publicissue/DRHP/MBPI/Rays-Power-Infra-Limited-DRHP.pdf";
import OSWALCLTD from "../assets/images/compliance/odpdf/publicissue/DRHP/MBPI/OswalCablesLtdDRHP.pdf";
import ARDEEILTD from "../assets/images/compliance/odpdf/publicissue/DRHP/MBPI/ArdeeIndustriesLimited-DRHP.pdf";
import BONBLOCTLTD from "../assets/images/compliance/odpdf/publicissue/DRHP/MBPI/Bonbloc-Technologies-Limited-DRHP.pdf";
import COTECHLTD from "../assets/images/compliance/odpdf/publicissue/DRHP/MBPI/CotechealthcareLimited.pdf";
import KNACKPLTD from "../assets/images/compliance/odpdf/publicissue/DRHP/MBPI/KnackPackagingLimited.pdf";
import SILLVERTONLTD from "../assets/images/compliance/odpdf/publicissue/DRHP/MBPI/SillvertonIndustriesLimited.pdf";
import MANIKAPLTD from "../assets/images/compliance/odpdf/publicissue/DRHP/MBPI/ManikaPlastechLimited.pdf";
import VINIRELTD from "../assets/images/compliance/odpdf/publicissue/DRHP/MBPI/VinirEngineeringLimited-AddendumcumCorrigendumtotheDRHP2.pdf";
import VINIRELTD2 from "../assets/images/compliance/odpdf/publicissue/DRHP/MBPI/VinirEngineeringLimited-AddendumcumcorrigendumtoDRHP.pdf";
import VINIRELTD3 from "../assets/images/compliance/odpdf/publicissue/DRHP/MBPI/Vidya-Wires-Limited-Addendum-Cum-Corrigendum.pdf";
import DEVACCLTD from "../assets/images/compliance/odpdf/publicissue/DRHP/MBPI/DevAcceleratorLimited-DRHP.pdf";
import DEVACCLTD2 from "../assets/images/compliance/odpdf/publicissue/DRHP/MBPI/Dev-Accelerator-Limited_Notice-to-investors-and-Corrigendum-to-DRHP.pdf";
import DEVACCLTD3 from "../assets/images/compliance/odpdf/publicissue/DRHP/MBPI/Dev-Accelerator-Limited.pdf";
import GLOTTISLTD from "../assets/images/compliance/odpdf/publicissue/DRHP/MBPI/GlottisLimitedDRHP.pdf";
import GLOTTISLTD2 from "../assets/images/compliance/odpdf/publicissue/DRHP/MBPI/Glottis-Limited.pdf";
import VIDYAWLACCTDLTD from "../assets/images/compliance/odpdf/publicissue/DRHP/MBPI/Vidya-Wires-Limited-Addendum-Cum-Corrigendum.pdf";
import VIDYAWLTD from "../assets/images/compliance/odpdf/publicissue/DRHP/MBPI/VidyaWiresLimited.pdf";
import REGAALRLTD from "../assets/images/compliance/odpdf/publicissue/DRHP/MBPI/RegaalResourcesLimited.pdf";
import PARAMESUBLTD from "../assets/images/compliance/odpdf/publicissue/DRHP/MBPI/ParamesuBiotechLimited.pdf";
import VIKRANELTD from "../assets/images/compliance/odpdf/publicissue/DRHP/MBPI/VIKRAN-ENGINEERING-LIMITED.pdf";
import HIGHWAYILTD from "../assets/images/compliance/odpdf/publicissue/DRHP/MBPI/Highway-Infrastructure-Limited-DRHP.pdf";
import QUALITYPELTD from "../assets/images/compliance/odpdf/publicissue/DRHP/MBPI/Quality-Power-Electrical-Equipments-Limited.pdf";
import SANSTARLTD from "../assets/images/compliance/odpdf/publicissue/DRHP/MBPI/Sanstar-Limited-DRHP.pdf";
import GRETEXSBLTD from "../assets/images/compliance/odpdf/publicissue/DRHP/MBPI/DRHP_Final_Gretex.pdf";
import KRONOXLTD from "../assets/images/compliance/odpdf/publicissue/DRHP/MBPI/Kronox-Lab-Sciences-Limited-DRHP.pdf";
import PLAZAWLTD from "../assets/images/compliance/odpdf/publicissue/DRHP/MBPI/Plaza-wires-Limited-DRHP.pdf";
import AEROFLEXILTD from "../assets/images/compliance/odpdf/publicissue/DRHP/MBPI/AEROFLEX-INDUSTRIES-LIMITED_ADDENDUM-FOR-PRE-IPO.pdf";
import AEROFLEXILTD2 from "../assets/images/compliance/odpdf/publicissue/DRHP/MBPI/AEROFLEX-INDUSTRIES-LIMITED_Opt_2.pdf";
import AEROFLEXILTD3 from "../assets/images/compliance/odpdf/publicissue/DRHP/MBPI/DRHP-Aeroflex-Industries-Limited.pdf";
import VISHNUPRLTD from "../assets/images/compliance/odpdf/publicissue/DRHP/MBPI/VISHNU-PRAKASH-R-PUNGLIA-LIMITED.pdf";
import EXXAROTLTD from "../assets/images/compliance/odpdf/publicissue/DRHP/MBPI/Exxaro-Tiles-Limited_DRHP-unlocked_Redacted.pdf";
import SAHPOLYLTD from "../assets/images/compliance/odpdf/publicissue/DRHP/MBPI/Sah-Polymers-Limited-Addendum.pdf";
import SAHPOLYLTD2 from "../assets/images/compliance/odpdf/publicissue/DRHP/MBPI/Sah-Polymers-Limited_Corrigendum.pdf";
import SAHPOLYLTD3 from "../assets/images/compliance/odpdf/publicissue/DRHP/MBPI/Sah_Polymers_Limited-Addendum.pdf";
import SAHPOLYLTD4 from "../assets/images/compliance/odpdf/publicissue/DRHP/MBPI/Sah_Polymers_Limited.pdf";
import COLDEXLTD from "../assets/images/compliance/odpdf/publicissue/DRHP/MBPI/Coldex.pdf";
import NARMADABLTD from "../assets/images/compliance/odpdf/publicissue/DRHP/MBPI/Narmada_Bio-Chem.pdf";
import ASTRONPBMLTD from "../assets/images/compliance/odpdf/publicissue/DRHP/MBPI/Astron_Paper.pdf";

// offerdocument ---> public ----> RHP -----> SME
import rhpt from '../assets/images/compliance/odpdf/publicissue/RHPPdf/SME/RHP_Transteel.pdf';
import srhp from '../assets/images/compliance/odpdf/publicissue/RHPPdf/SME/SAR-Red-Herring-Prospectus.pdf';
import mcfrr from '../assets/images/compliance/odpdf/publicissue/RHPPdf/SME/MadhavCopper_FPO_RHP_Redacted.pdf';
import etlrur from '../assets/images/compliance/odpdf/publicissue/RHPPdf/SME/Exxaro-Tiles-Limited_RHP-unlocked_Redacted.pdf';
import abcrur from '../assets/images/compliance/odpdf/publicissue/RHPPdf/SME/A-B-Cotspin_RHP-unlocked_Redacted.pdf';
import vmrur from '../assets/images/compliance/odpdf/publicissue/RHPPdf/SME/V-MarcIndia_RHP-unlocked_Redacted.pdf';
import rgelr from '../assets/images/compliance/odpdf/publicissue/RHPPdf/SME/RHP-Gensol-Engineering-Limited_Redacted.pdf';
import rhpsils from '../assets/images/compliance/odpdf/publicissue/RHPPdf/SME/Red-herring-prospectus_suich-industries-limited-secured.pdf';
import aflrhps from '../assets/images/compliance/odpdf/publicissue/RHPPdf/SME/Artedz-fabs-ltd.-red-herring-prospectus-secured.pdf';
import rrlls from '../assets/images/compliance/odpdf/publicissue/RHPPdf/SME/RHP_ritco-logistics-limited-(Secured).pdf';
import rssstl from '../assets/images/compliance/odpdf/publicissue/RHPPdf/SME/RHP-secured-surani-steel-tubes-limited.pdf';
import dhclhpsv from '../assets/images/compliance/odpdf/publicissue/RHPPdf/SME/Deccan-health-care-limitedRed-herring-prospectus-secured-version.pdf';
import rcsmil from '../assets/images/compliance/odpdf/publicissue/RHPPdf/SME/RHP-Clean-SecuredManorama-industries-limited.pdf';
import rhpsiisil from '../assets/images/compliance/odpdf/publicissue/RHPPdf/SME/Red-Herring-Prospectus-secured.Innovative-ideals-&-services-(India)-limited.pdf';
import rav2 from '../assets/images/compliance/odpdf/publicissue/RHPPdf/SME/RHP-Accuracy-V2.pdf';
import sorhp from '../assets/images/compliance/odpdf/publicissue/RHPPdf/SME/ShreeOswal_RHP.pdf';
import rhparal from '../assets/images/compliance/odpdf/publicissue/RHPPdf/SME/Red-herring-prospectus-affordable-robotic-&-automation-limited.pdf';
import rifs from '../assets/images/compliance/odpdf/publicissue/RHPPdf/SME/RHP-Innvators-facade_Secured.pdf';
import rhpstel from '../assets/images/compliance/odpdf/publicissue/RHPPdf/SME/Red-herring-prospectusSoftTech-engineers-limited.pdf';
import rsmcl from '../assets/images/compliance/odpdf/publicissue/RHPPdf/SME/RHP-SecuredMahickra-chemicals-limited.pdf';
import rssis from '../assets/images/compliance/odpdf/publicissue/RHPPdf/SME/RHP-S.S.Infra-secured.pdf';
import rmcml from '../assets/images/compliance/odpdf/publicissue/RHPPdf/SME/RHP-Macpower-CNC-Machines-Limited.pdf';
import rhpswpel from '../assets/images/compliance/odpdf/publicissue/RHPPdf/SME/Red-Herring-Prospectus-South-West-Pinnacle-Exploration-Limited.pdf';
import rhpswpel2 from '../assets/images/compliance/odpdf/publicissue/RHPPdf/SME/Red-Herring-Prospectus-South-West-Pinnacle-Exploration-Limited-2.pdf';
import rhpfmhhl from '../assets/images/compliance/odpdf/publicissue/RHPPdf/SME/Red-Herring-Prospectus-FinalMHHL.pdf';
import rhpfmhhl2 from '../assets/images/compliance/odpdf/publicissue/RHPPdf/SME/Red-Herring-Prospectus-FinalMHHL-2.pdf';
import rsrpl from '../assets/images/compliance/odpdf/publicissue/RHPPdf/SME/RHP-Shree-Ram-Proteins-Limited.pdf';
import roposl from '../assets/images/compliance/odpdf/publicissue/RHPPdf/SME/RHP-One-Point-One-Solutions-Limited.pdf';
import rfwd1a from '../assets/images/compliance/odpdf/publicissue/RHPPdf/SME/RHP-Final-without-declaration_1ALL.pdf';
import stbrhp from '../assets/images/compliance/odpdf/publicissue/RHPPdf/SME/Shree-tirupati-balajee-RHP.pdf';
import itatlrhp from '../assets/images/compliance/odpdf/publicissue/RHPPdf/SME/Innovative-tyres-and-Tubes-Limited-RHP.pdf';
import rmdrhp from '../assets/images/compliance/odpdf/publicissue/RHPPdf/SME/RMD_RHP.pdf';
import wplrhp2 from '../assets/images/compliance/odpdf/publicissue/RHPPdf/SME/WPL_RHP-2.pdf';
import lexrhp from '../assets/images/compliance/odpdf/publicissue/RHPPdf/SME/Lexus_RHP.pdf';
import rhpzhcl from '../assets/images/compliance/odpdf/publicissue/RHPPdf/SME/Red-Herring-Prospectus-Zota-Health-Care-Limited.pdf';
import pdlrhp from '../assets/images/compliance/odpdf/publicissue/RHPPdf/SME/PDL_RHP.pdf';
import cpadlrhp from '../assets/images/compliance/odpdf/publicissue/RHPPdf/SME/Creative-Peripherals-and-Distribution-Limited-RHP.pdf';
import bilrhp from '../assets/images/compliance/odpdf/publicissue/RHPPdf/SME/Bohra-Industries-Limited-Red-Herring-Prospectus.pdf';
import mtilrhp from '../assets/images/compliance/odpdf/publicissue/RHPPdf/SME/Manomay-Tex-India-Limited-rhp.pdf';
import rhpapil from '../assets/images/compliance/odpdf/publicissue/RHPPdf/SME/Red-Herring-ProspectusAPIL.pdf';
import onesrhps from '../assets/images/compliance/odpdf/publicissue/RHPPdf/SME/1.Sakar-RHP-secured.pdf';
import emalrhp from '../assets/images/compliance/odpdf/publicissue/RHPPdf/SME/emerge_MAL_RHP.pdf';

// offerdocument ---> public ----> RHP -----> MBPI 
import glotlap from '../assets/images/compliance/odpdf/publicissue/RHPPdf/MBPI/1758775315608-GLOTTISLIMITED-AbridgedProspectus.pdf';
import glotlpba from '../assets/images/compliance/odpdf/publicissue/RHPPdf/MBPI/1758706325308-GlottisLimited_PriceBandAdvertisment.pdf';
import glotlbfop from '../assets/images/compliance/odpdf/publicissue/RHPPdf/MBPI/1758706290630-GlottisLimited-BasisforOfferPrice.pdf';
import glotltd from '../assets/images/compliance/odpdf/publicissue/RHPPdf/MBPI/1758629490248-GlottisLimited-RHP.pdf';
import dalap from '../assets/images/compliance/odpdf/publicissue/RHPPdf/MBPI/1757569506304-DevAcceleratorLimited-AbridgedProspectus.pdf';
import dalbfip from '../assets/images/compliance/odpdf/publicissue/RHPPdf/MBPI/1757085737681-DevAcceleratorLimited-BasisforIssuePrice.pdf';
import dalpba from '../assets/images/compliance/odpdf/publicissue/RHPPdf/MBPI/1756990248987-DevAcceleratorLimited-Pricebandadvertisment.pdf';
import dalrhp from '../assets/images/compliance/odpdf/publicissue/RHPPdf/MBPI/1756885326371-DevAcceleratorLimited-RedHerringProspectus.pdf';
import velboop from '../assets/images/compliance/odpdf/publicissue/RHPPdf/MBPI/1756723043732-VIKRANENGINEERINGLIMITED-BasisofOfferPrice.pdf';
import velpbpa from '../assets/images/compliance/odpdf/publicissue/RHPPdf/MBPI/1755580796271-VIKRANENGINEERINGLIMITED-PriceBandPublicAnnouncement.pdf';
import velrhp from '../assets/images/compliance/odpdf/publicissue/RHPPdf/MBPI/1755580329841-VIKRANENGINEERINGLIMITED-RHP.pdf';
import rrbfop from '../assets/images/compliance/odpdf/publicissue/RHPPdf/MBPI/1754574350757-RegaalResources-BasisforOfferPrice.pdf';
import rrlpbafe from '../assets/images/compliance/odpdf/publicissue/RHPPdf/MBPI/1754571517959-RegaalResourcesLimited_PriceBandAd_FinancialExpress.pdf';
import rrlrhp from '../assets/images/compliance/odpdf/publicissue/RHPPdf/MBPI/1754489412741-RegaalResourcesLimited_RedHerringProspectus.pdf';
import hilbfop from '../assets/images/compliance/odpdf/publicissue/RHPPdf/MBPI/1754389851838-HighwayInfrastructureLimited-BasisforOfferPrice.pdf';
import hilpbpa from '../assets/images/compliance/odpdf/publicissue/RHPPdf/MBPI/1754371932318-HIGHWAYINFRASTRUCTURELIMITEDPRICEBANDPUBLICANNOUCEMENT.pdf';
import hiltd from '../assets/images/compliance/odpdf/publicissue/RHPPdf/MBPI/1753442240058-Highway-Infrastructure-Limited-RHP.pdf';
import qpeel from '../assets/images/compliance/odpdf/publicissue/RHPPdf/MBPI/1738934165984-QualityPowerElectricalEquipmentsLimited.pdf';
import sanslpba from '../assets/images/compliance/odpdf/publicissue/RHPPdf/MBPI/Sanstar-Limited-Price-Band-Advertisement.pdf';
import sansltd from '../assets/images/compliance/odpdf/publicissue/RHPPdf/MBPI/Sanstar-Limited-RHP.pdf';
import klslc from '../assets/images/compliance/odpdf/publicissue/RHPPdf/MBPI/Kronox-Lab-Sciences-Limited-Corrigendum-to-RHP.pdf';
import klsltd from '../assets/images/compliance/odpdf/publicissue/RHPPdf/MBPI/Kronox-Lab-Sciences-Limited-RHP.pdf';
import pwltd from '../assets/images/compliance/odpdf/publicissue/RHPPdf/MBPI/Plaza-RHP-V8-220923-Final-with-RSF-Chapter.pdf';
import gid from '../assets/images/compliance/odpdf/publicissue/RHPPdf/MBPI/GID-RHP.pdf';
import apvprpl from '../assets/images/compliance/odpdf/publicissue/RHPPdf/MBPI/ABRIDGED-PROSPECTUS_VPRPL.pdf';
import vprpltd from '../assets/images/compliance/odpdf/publicissue/RHPPdf/MBPI/Vishnu-Prakash-R-Punglia-Limited-RHP.pdf';
import ailtd from '../assets/images/compliance/odpdf/publicissue/RHPPdf/MBPI/RHP-Aeroflex-Industries-Ltd.pdf';
import ssadv from '../assets/images/compliance/odpdf/publicissue/RHPPdf/MBPI/1671716622_StatAd-Sah.pdf';
import spltd from '../assets/images/compliance/odpdf/publicissue/RHPPdf/MBPI/Sah-Polymers-Limited-RHP.pdf';
import etltd from '../assets/images/compliance/odpdf/publicissue/RHPPdf/MBPI/Exxaro-RHP-1.pdf';
import apabmltd from '../assets/images/compliance/odpdf/publicissue/RHPPdf/MBPI/Astron-Paper-and-Board-Mill-Limited-RHP.pdf';

// offerdocument ---> public ----> prospectus -----> SME
import piproststl from '../assets/images/compliance/odpdf/publicissue/Prospectuspdf/SME/Transteel-Seating-Technologies-Limited.pdf';
import piprossarp from '../assets/images/compliance/odpdf/publicissue/Prospectuspdf/SME/SAR-Prospectus.pdf';
import piprosuewmlp from '../assets/images/compliance/odpdf/publicissue/Prospectuspdf/SME/Urbna-Enviro-Waste-Management-Limited-Prospectus-without-QR-Code.pdf';
import piprosabcpur from '../assets/images/compliance/odpdf/publicissue/Prospectuspdf/SME/A-B-Cotspin_Prospectus-unlocked_Redacted.pdf';
import piprosvmpur from '../assets/images/compliance/odpdf/publicissue/Prospectuspdf/SME/V-Marc-Prospectus-unlocked_Redacted.pdf';
import piprosmcfpopr from '../assets/images/compliance/odpdf/publicissue/Prospectuspdf/SME/MadhavCopper_FPO_PROSP_Redacted.pdf';
import piprospmgels from '../assets/images/compliance/odpdf/publicissue/Prospectuspdf/SME/Prospectus-MGEL-Secured.pdf';
import piprospgelr from '../assets/images/compliance/odpdf/publicissue/Prospectuspdf/SME/Prospectus-Gensol-Engineering-Limited_Redacted.pdf';
import piprospsil from '../assets/images/compliance/odpdf/publicissue/Prospectuspdf/SME/Prospectus_Suich-Industries-Limited.pdf';
import piprosppdacl from '../assets/images/compliance/odpdf/publicissue/Prospectuspdf/SME/Prospectus-Par-Drugs-and-Chemicals-Limited.pdf';

import piprosafl from '../assets/images/compliance/odpdf/publicissue/Prospectuspdf/SME/Prospectus-clean.Artedz-Fabs-Limited.pdf';
import piprosrll from '../assets/images/compliance/odpdf/publicissue/Prospectuspdf/SME/Ritco-Logistics-Limited-Prospectus.pdf';
import piprossstl from '../assets/images/compliance/odpdf/publicissue/Prospectuspdf/SME/Prospectus-Secured-Surani-Steel-Tubes-Limited.pdf';
import piprosdhcl from '../assets/images/compliance/odpdf/publicissue/Prospectuspdf/SME/Pro_DHCL.pdf';
import piprossjal from '../assets/images/compliance/odpdf/publicissue/Prospectuspdf/SME/Prospectus-Shubhlaxmi-Jewel-Art-Limited.pdf';
import piprosmiltd from '../assets/images/compliance/odpdf/publicissue/Prospectuspdf/SME/Prospectus_SecuredManorama-Industries-Limited.pdf';
import piprosiiasiltd from '../assets/images/compliance/odpdf/publicissue/Prospectuspdf/SME/Prospectus-Innovative-Ideals-&-Services-(India)-Limited.pdf';
import piprosvoltd from '../assets/images/compliance/odpdf/publicissue/Prospectuspdf/SME/vinny-overseas.pdf';
import piprosuccltd from '../assets/images/compliance/odpdf/publicissue/Prospectuspdf/SME/Prospectus-Ushanti-Colour-Chem-Limited.pdf';
import piprosgfltd from '../assets/images/compliance/odpdf/publicissue/Prospectuspdf/SME/Ganga-Forging-Prospectus_Final.pdf';

import piprosasl from '../assets/images/compliance/odpdf/publicissue/Prospectuspdf/SME/Prospectus_ASL_Final_Secured.pdf';
import piprossosacl from '../assets/images/compliance/odpdf/publicissue/Prospectuspdf/SME/Propsectus_ShreeOswal-Seeds-And-Chemicals-Limited.pdf';
import piprospil from '../assets/images/compliance/odpdf/publicissue/Prospectuspdf/SME/Final-Prospectus-SecuredPriti-International-Limited.pdf';
import piprosaraal from '../assets/images/compliance/odpdf/publicissue/Prospectuspdf/SME/Prospectus_Affordable-Robotic-&-Automation-limited.pdf';
import piprosifsl from '../assets/images/compliance/odpdf/publicissue/Prospectuspdf/SME/Final-Prospectus_SecuredInnovators-Facades-Systems-Limited.pdf';
import piprosngoil from '../assets/images/compliance/odpdf/publicissue/Prospectuspdf/SME/Prospectus-Nakoda-Group-Of-Industries-Limited.pdf';
import piproslil from '../assets/images/compliance/odpdf/publicissue/Prospectuspdf/SME/Prospectus-finalLatteys-Industries-limited.pdf';
import piprossvll from '../assets/images/compliance/odpdf/publicissue/Prospectuspdf/SME/ProspectusShree-Vasu-Logistics-Limited.pdf';
import piprossel from '../assets/images/compliance/odpdf/publicissue/Prospectuspdf/SME/Prospectus_SoftTech-Engineers-Limited.pdf';
import piprosmcl from '../assets/images/compliance/odpdf/publicissue/Prospectuspdf/SME/Prospectus-Mahickra-Chemicals-Ltd..pdf';

import piprosaksharsl from '../assets/images/compliance/odpdf/publicissue/Prospectuspdf/SME/Prospectus-SecuredAkshar.pdf';
import piprosssidcl from '../assets/images/compliance/odpdf/publicissue/Prospectuspdf/SME/Prospectus-S.S.Infrastructure-Development-Consultants-Limited.pdf';
import piprosvsl from '../assets/images/compliance/odpdf/publicissue/Prospectuspdf/SME/Prospectus-Vera-Synthetic-Limited-Secured.pdf';
import piprossspl from '../assets/images/compliance/odpdf/publicissue/Prospectuspdf/SME/ProspectuS-Soni-Soya-Products-Limited-Secured.pdf';
import piprosmcncml from '../assets/images/compliance/odpdf/publicissue/Prospectuspdf/SME/Prospectus-Macpower-CNC-Machines-Limited.pdf';
import piprosbbapl from '../assets/images/compliance/odpdf/publicissue/Prospectuspdf/SME/Prospectus-Benara-Bearings-andPistons-Limited.pdf';
import piprosswpel from '../assets/images/compliance/odpdf/publicissue/Prospectuspdf/SME/Prospectus-South-West-Pinnacle-Exploration-Limited.pdf';
import piprossil from '../assets/images/compliance/odpdf/publicissue/Prospectuspdf/SME/Prospectus-sintercom-India-Limited_Secured.pdf';
import piprosmhahl from '../assets/images/compliance/odpdf/publicissue/Prospectuspdf/SME/ProspectusMHHL.pdf';
import piprossrpl from '../assets/images/compliance/odpdf/publicissue/Prospectuspdf/SME/SHREE-RAM-PROTEINS-LIMITED-Prospectus.pdf';

import piprosaamjbl from '../assets/images/compliance/odpdf/publicissue/Prospectuspdf/SME/Prospectus_A-and-M-jumbo-Bags-Limited.pdf';
import piprosfssasl from '../assets/images/compliance/odpdf/publicissue/Prospectuspdf/SME/Prospectus-Focus_Signed_Secured.pdf';
import piprosghsl from '../assets/images/compliance/odpdf/publicissue/Prospectuspdf/SME/Gujarat-HY-spin-Prospectus.pdf';
import piprosoposl from '../assets/images/compliance/odpdf/publicissue/Prospectuspdf/SME/Prospectus-ONE-POINT-ONE-SOLUTIONS-LIMITED.pdf';
import piprosaml from '../assets/images/compliance/odpdf/publicissue/Prospectuspdf/SME/PRO_AML.pdf';
import piprosall from '../assets/images/compliance/odpdf/publicissue/Prospectuspdf/SME/Prospectus_ALL.pdf';
import piprosstbfibcl from '../assets/images/compliance/odpdf/publicissue/Prospectuspdf/SME/Prospectus-Shree-Tirupati-Balajee-FIBC-Limited_final.pdf';
import piprositatl from '../assets/images/compliance/odpdf/publicissue/Prospectuspdf/SME/Innovative-Tyres-and-Tubes-Limited-with-Decl-PRO.pdf';
import piprosrmdassl from '../assets/images/compliance/odpdf/publicissue/Prospectuspdf/SME/Prospectus-RMDSP_.pdf';
import piprosirisbsl from '../assets/images/compliance/odpdf/publicissue/Prospectuspdf/SME/IRIS-Prospectus.pdf';

import piprostfl from '../assets/images/compliance/odpdf/publicissue/Prospectuspdf/SME/Prospectus_FinalTFL.pdf';
import piproswpl from '../assets/images/compliance/odpdf/publicissue/Prospectuspdf/SME/Prospectus-Worth-Peripherals-Limited.pdf';
import piprosgpl from '../assets/images/compliance/odpdf/publicissue/Prospectuspdf/SME/Prospectus-FinalGPL.pdf';
import piprosbdl from '../assets/images/compliance/odpdf/publicissue/Prospectuspdf/SME/Prospectus-Final.pdf';
import piprospml from '../assets/images/compliance/odpdf/publicissue/Prospectuspdf/SME/Pooja_Prospectus_Final.pdf';
import piproslgil from '../assets/images/compliance/odpdf/publicissue/Prospectuspdf/SME/Lexus-Granito-(India)-Limited_Secured.pdf';
import piprosvpl from '../assets/images/compliance/odpdf/publicissue/Prospectuspdf/SME/Vaishali-Pharma-Limited-Prospectus-(Secured).pdf';
import piprosjcl from '../assets/images/compliance/odpdf/publicissue/Prospectuspdf/SME/Prospectus-Jigar-Cables-Limited.pdf';
import piprossl from '../assets/images/compliance/odpdf/publicissue/Prospectuspdf/SME/Shrenik-Limited-Prospectus.pdf';
import piprosbml from '../assets/images/compliance/odpdf/publicissue/Prospectuspdf/SME/Bansal-multiplex-prospectus.pdf';

import piprosgel from '../assets/images/compliance/odpdf/publicissue/Prospectuspdf/SME/Gautam-Exim-Limited-Prospectus_unsecured.pdf';
import piproszhcl from '../assets/images/compliance/odpdf/publicissue/Prospectuspdf/SME/Prospectus-Zota-Health-Care-Limited.pdf';
import piprospdl from '../assets/images/compliance/odpdf/publicissue/Prospectuspdf/SME/PDL_PROSP.pdf';
import piproscpadl from '../assets/images/compliance/odpdf/publicissue/Prospectuspdf/SME/Creative-Peripherals-and-Distribution-Limited-Prospectus.pdf';
import piprosbil from '../assets/images/compliance/odpdf/publicissue/Prospectuspdf/SME/Bohra-Industries-Limited-Prospectus.pdf';
import piprosmtil from '../assets/images/compliance/odpdf/publicissue/Prospectuspdf/SME/Manomay_Prospectus.pdf';
import piprosofl from '../assets/images/compliance/odpdf/publicissue/Prospectuspdf/SME/oceanic-foods-prospectus.pdf';
import piproseiffl from '../assets/images/compliance/odpdf/publicissue/Prospectuspdf/SME/Euro-India-Fresh-Foods-Limited-p.pdf';
import piproscel from '../assets/images/compliance/odpdf/publicissue/Prospectuspdf/SME/Prospectus_Unsecured_CEL.pdf';
import piprosmadhavcl from '../assets/images/compliance/odpdf/publicissue/Prospectuspdf/SME/Madhav-Copper-Final-Prospectus-Unsigned.pdf';

import piprosmll from '../assets/images/compliance/odpdf/publicissue/Prospectuspdf/SME/MLL_PROSP.pdf';
import piprosmrsasl from '../assets/images/compliance/odpdf/publicissue/Prospectuspdf/SME/MRSS-Prospectus_25.06.2015_Final.pdf';
import piprosapil from '../assets/images/compliance/odpdf/publicissue/Prospectuspdf/SME/Agro-phos-india-limited-Prospectus_.pdf';
import piprosshl from '../assets/images/compliance/odpdf/publicissue/Prospectuspdf/SME/1.Prospectus_final-Secured-Sakar.pdf';
import piprosgil from '../assets/images/compliance/odpdf/publicissue/Prospectuspdf/SME/Gretex-Industries-Limited.pdf';
import piprosshashijitil from '../assets/images/compliance/odpdf/publicissue/Prospectuspdf/SME/PRO_SIL.pdf';
import piprosmhtel from '../assets/images/compliance/odpdf/publicissue/Prospectuspdf/SME/Mewar-Hi-Tech-Engineering-Limited-Prospectus.pdf';
import piprosdracl from '../assets/images/compliance/odpdf/publicissue/Prospectuspdf/SME/1.DRA-Prospectus-secured.pdf';
import piprosbel from '../assets/images/compliance/odpdf/publicissue/Prospectuspdf/SME/Prospectus-Secured-with-CoverpageBEL.pdf';
import piprosncl from '../assets/images/compliance/odpdf/publicissue/Prospectuspdf/SME/Prospectus-Nandani-Creation-Ltd.pdf';

import piprossael from '../assets/images/compliance/odpdf/publicissue/Prospectuspdf/SME/Sprayking-Agro-Equipment-Limited.pdf';
import piprossgel from '../assets/images/compliance/odpdf/publicissue/Prospectuspdf/SME/Shiva-Granito-prospectus.pdf';
import piprosttel from '../assets/images/compliance/odpdf/publicissue/Prospectuspdf/SME/Prospectus-Final-secured.pdf';
import piprosycl from '../assets/images/compliance/odpdf/publicissue/Prospectuspdf/SME/Prospectus-clean-version-Final-Secured.pdf';
import piproslcll from '../assets/images/compliance/odpdf/publicissue/Prospectuspdf/SME/Prospectus-Lancer-Container-Lines-Limited.pdf';
import piprossyscoil from '../assets/images/compliance/odpdf/publicissue/Prospectuspdf/SME/Sysco-Industries-Limited.pdf';
import piprosrcl from '../assets/images/compliance/odpdf/publicissue/Prospectuspdf/SME/Ruby-Cables-Limited-Prospectus_(secured).pdf';
import piprosvrl from '../assets/images/compliance/odpdf/publicissue/Prospectuspdf/SME/Prospectus_Final_secured.pdf';
import piprospatdiamjl from '../assets/images/compliance/odpdf/publicissue/Prospectuspdf/SME/Final-Prospectus_Secured-Version.pdf';

import piprosskc from '../assets/images/compliance/odpdf/publicissue/Prospectuspdf/SME/Prospectus_Secured-Version.pdf';
import piprosnsl from '../assets/images/compliance/odpdf/publicissue/Prospectuspdf/SME/Narayani-Steels-Limited-prospec.pdf';
import piprosmsl from '../assets/images/compliance/odpdf/publicissue/Prospectuspdf/SME/Mangalam-Seeds-Limited-Secured-prospectus.pdf';
import piprosmajesticrsasl from '../assets/images/compliance/odpdf/publicissue/Prospectuspdf/SME/PRO_MRSSL-FPO-Prospectus.pdf';
import piprosmdicl from '../assets/images/compliance/odpdf/publicissue/Prospectuspdf/SME/Prospectus-23.06.2015-Final-v3.1-Secured.pdf';
import piprosjepl from '../assets/images/compliance/odpdf/publicissue/Prospectuspdf/SME/Prospectus_22.06.2015_Secured-Version.pdf';
import piprosfcael from '../assets/images/compliance/odpdf/publicissue/Prospectuspdf/SME/prospectus.pdf';
import piprossiil from '../assets/images/compliance/odpdf/publicissue/Prospectuspdf/SME/Supreme_Impex_Prospectus.pdf';
import piprosjil from '../assets/images/compliance/odpdf/publicissue/Prospectuspdf/SME/Prospectus_with-declaration-sheet.pdf';
import piprosmomaial from '../assets/images/compliance/odpdf/publicissue/Prospectuspdf/SME/emerge_MAL_Prospectus.pdf';
import piprosul from '../assets/images/compliance/odpdf/publicissue/Prospectuspdf/SME/Final-Prospectus-For-Uploading-Secured.pdf';
import piproswnll from '../assets/images/compliance/odpdf/publicissue/Prospectuspdf/SME/PROSPECTUS_Final-Secured.pdf';
import piprossvscl from '../assets/images/compliance/odpdf/publicissue/Prospectuspdf/SME/Final-Prospectus-10-02-2014.pdf';

// offerdocument ---> public ----> prospectus -----> MBPI

import piprosglboa from '../assets/images/compliance/odpdf/publicissue/Prospectuspdf/MBPI/1759898523693-GLOTTISBasisofallotment.pdf';
import piprosglp from '../assets/images/compliance/odpdf/publicissue/Prospectuspdf/MBPI/1759469177239-GlottisLimited-Prospectus.pdf';
import piprosdalboa from '../assets/images/compliance/odpdf/publicissue/Prospectuspdf/MBPI/1758108220141-DevAcceleratorLimited-Basisofallotment.pdf';
import piprosdalp from '../assets/images/compliance/odpdf/publicissue/Prospectuspdf/MBPI/1757854555353-DevAcceleratorLimited-Prospectus.pdf';
import piprosvelboa from '../assets/images/compliance/odpdf/publicissue/Prospectuspdf/MBPI/1756903704643-VIKRANENGINEERINGLIMITED-Basisofallotment.pdf';
import piprosvelp from '../assets/images/compliance/odpdf/publicissue/Prospectuspdf/MBPI/1756886056799-VIKRANENGINEERINGLIMITED-PROSPECTUS.pdf';
import piprosrrlp from '../assets/images/compliance/odpdf/publicissue/Prospectuspdf/MBPI/1755495527354-RegaalResourcesLimited-Prospectus.pdf';
import piprosrrlap from '../assets/images/compliance/odpdf/publicissue/Prospectuspdf/MBPI/1755168990764-REGAALRESOURCESLIMITED-AbridgedProspectus.pdf';
import piproshilp from '../assets/images/compliance/odpdf/publicissue/Prospectuspdf/MBPI/1754889548411-HighwayInfrastructureLimited-Prospectus.pdf';
import piprosqpeel from '../assets/images/compliance/odpdf/publicissue/Prospectuspdf/MBPI/1740221613839-QP-Prospectus.pdf';

import piprosslboa from '../assets/images/compliance/odpdf/publicissue/Prospectuspdf/MBPI/Sanstar-Limited-Basis-of-allotment.pdf';
import piprossanstarl from '../assets/images/compliance/odpdf/publicissue/Prospectuspdf/MBPI/Sanstar-Limited-Prospectus.pdf';
import piprosklslboa from '../assets/images/compliance/odpdf/publicissue/Prospectuspdf/MBPI/Kronox-Lab-Sciences-Limited-Basis-of-allotment.pdf';
import piprosklsl from '../assets/images/compliance/odpdf/publicissue/Prospectuspdf/MBPI/Kronox-Lab-Sciences-Limited-Prospectus.pdf';
import piprosplazawl from '../assets/images/compliance/odpdf/publicissue/Prospectuspdf/MBPI/Plaza-Prospectus-V2-071023.pdf';
import piprosvprpl from '../assets/images/compliance/odpdf/publicissue/Prospectuspdf/MBPI/VPRPL-Prospectus.pdf';
import piprosail from '../assets/images/compliance/odpdf/publicissue/Prospectuspdf/MBPI/Prospectus-with-RFS-AIL_v2.0.pdf';
import piprossplp from '../assets/images/compliance/odpdf/publicissue/Prospectuspdf/MBPI/Sah-Polymers-Limited-Prospectus.pdf';
import piprosetl from '../assets/images/compliance/odpdf/publicissue/Prospectuspdf/MBPI/Exxaro-Tiles-Limited_Prospectus-unlocked_Redacted.pdf';
import piprosapabml from '../assets/images/compliance/odpdf/publicissue/Prospectuspdf/MBPI/Prospectus-Astron-Paper-&-Board-Mill-Limited.pdf';


const dropdownOptions = [
  "Offer Documents",
  "Track Record",
  "Investor Charter & Grievance Redressal",
  "Knowledge Hub",
];

const abridgedLooPdfs = [
  { name: "Asian Granito India Limited", url: asiangranitoindialimited },
];
const CAFLooPdfs = [
  { name: "CAF - Application form", url: caf },
];
const DlooLooPdfs = [
  { name: "Sumeet Industries Limited", url: summetindustry },
  { name: "Asian Granito India Limited", url: asiangranito },
  { name: "Intrasoft Technologies Limited", url: intrasoft }
];
const LooLooPdfs = [
  { name: "Sumeet Industries Limited", url: summetindustry },
  { name: "Asian Granito India Limited", url: asiangranito }
];
const DicLooPdfs = [
  { name: "Rejection of Scheme of Amalgamation countering approval from Regulatory Authorities", url: dictum },
];
const TaxConnectLooPdfs = [
  { name: "Hyderabad ITAT allows assessee’sclaim of depreciation on goodwill arising on amalgamation of acquired business entity", url: hydrabaditat },
  { name: "Tax neutrality on succession of partnership firm by existing company", url: taxnutrality },
  { name: "CBDT increases focus on assessment of Partnership Firms", url: cbdt },
];
const NewsLtrLooPdfs = [
  { name: "Pantomath Newsletter - Digest of regulatory update - Edition 2", url: digedi2 },
  { name: "Pantomath Newsletter - Digest of regulatory update - Edition 1", url: digedi1 },
  { name: "Pantomath Newsletter - Edition 28", url: pnedi28 },
  { name: "Pantomath Newsletter - Edition 29", url: pnedi29 },
  { name: "Pantomath Newsletter - Edition 30", url: pnedi30 },
  { name: "Pantomath Newsletter - Edition 31", url: pnedi31 },
  { name: "Pantomath Newsletter - Edition 32", url: pnedi32 },
  { name: "Pantomath Newsletter - Edition 33", url: pnedi33 },
];
const PantoPrecuLooPdfs = [
  { name: "Trading Restriction Period - SEBI (Prohibition of Insider Trading Regulations), 2015", url: trper },
  { name: "Change in format of compliance report on corporate governance", url: cifoc },
  { name: "Scope document on direct listing", url: sdodl },
  { name: "MCA Updates - Spending of CSR funds for COVID care", url: mcaup },
];
const OtherREsourLooPdfs = [
  { name: "What 2024 Gave: What 2025 Brings in Store", url: wgwbis },
  { name: "Market Kaleidoscope Q2 FY25", url: mkq },
  { name: "Market Kaleidoscope - Quarterly Market Insights", url: mkqmif },
  { name: "Recap 2024 - Crystal Gaze 2025", url: recape2024 },
  { name: "2023 Recap & 2024 Outlook", url: recap2023 },
  { name: "Union Budget FY 2021-22", url: unibudg },
  { name: "India Re-monetised : Key highlights on major tax and policy reforms", url: indiaremonat },
]
const WeekRecLooPdfs =[
  { name: "Weekly Industry Update 06th November 2021", url: nov62021 },
  { name: "Weekly Industry Update 1st November 2021", url: nov12021 },
  { name: "Weekly Industry Update 25th October 2021", url: oct252021 },
  { name: "Weekly Industry Update 15th October 2021", url: oct152021 },
  { name: "Weekly Industry Update 8th October 2021", url: oct82021 },
  { name: "Weekly Industry Update 2nd October 2021", url: oct22021 },
  { name: "Weekly Industry Update 25th September 2021", url:sept252021 },
  { name: "Weekly Industry Update 17th September 2021", url:sept172021 },
  { name: "Weekly Industry Update 4th September 2021", url:sept42021},
  { name: "Weekly Industry Update 28th August 2021", url:aug282021},
  { name: "Weekly Industry Update 20 August 2021", url:aug202021},
  { name: "Weekly Industry Update 13th August 2021", url:aug132021},
  { name: "Weekly Industry Update 06th August 2021", url:aug62021},
  { name: "Weekly Industry Update 23rd July 2021", url:jul232021},
  { name: "Weekly Industry Update 16th July 2021", url:jul162021},
  { name: "Weekly Industry Update 3rd July 2021", url:jul032021},
  { name: "Weekly Industry Update 25th June 2021", url:jun252021},
  { name: "Week July 8, 2019 - July 13, 2019", url:jul132019},
  { name: "Week September 9, 2019 - September 14, 2019", url:sep92019},
]

// Investor Charter Loop
const InvestroCharterLoopdf =[
  { name: "SME IPO and FPO including OFS", url: smeIPO },
  { name: "Buyback of Securities", url: buyback },
  { name: "Delisting of Equity Shares", url: delisting },
  { name: "Substantial Acquisitions of Shares and Takeovers", url: saost },
  { name: "Public Issue of Debt Securities", url: publicissu },
  { name: "Public Issue of Non Convertible Redeemable Preference Shares", url: publicisuofnon },
  { name: "Private Placement of Non Convertible Securities", url: privateplacmnt },
  { name: "Private Placement of Municipal Debt", url: icpmd},
  { name: "Public Issue of INVITS", url: icopii},
  { name: "Private Placement of units by INVITS", url: privinvits},
  { name: "Public Issue of REITS", url: pubreits},
]
// Grievance - Status loop
const GrStatusLoopPdf =[
  { name: "Investor Complaint July 2025 to September 2025", url: JulSept25},
  { name: "Investor Complaint September 2025", url: Sept25},
  { name: "Investor Complaint August 2025", url: Aug25},
  { name: "Investor Complaint July 2025", url: Jul25},
  { name: "Investor Complaint April 2025 to June 2025", url:AprJun25},
  { name: "Investor Complaint June 2025", url:June25},
  { name: "Investor Complaint May 2025", url:May25},
  { name: "Investor Complaint April 2025", url: April25},
  { name: "Investor Complaint January 2025 to March 2025", url:JanMar25},
  { name: "Investor Complaint March 2025", url:Marc25},
  { name: "Investor Complaint February 2025", url:Feb25},
  { name: "Investor Complaint January 2025", url:Jan25},

  { name: "Investor Complaint October 2024 to December 2024", url:OctDec24},
  { name: "Investor Complaint December 2024", url:Dec24},
  { name: "Investor Complaint November 2024", url:Nov24},
  { name: "Investor Complaint October 2024", url:Oct24},
  { name: "Investor Complaint July 2024 to September 2024", url:JulSept24},
  { name: "Investor Complaint September 2024", url:Sept24},
  { name: "Investor Complaint August 2024", url:Aug24},
  { name: "Investor Complaint July 2024", url:July24},
  { name: "Investor Complaint April 2024 to June 2024", url:AprJun24},
  { name: "Investor Complaint June 2024", url:June24},
  { name: "Investor Complaint May 2024", url:May24},
  { name: "Investor Complaint April 2024", url:Aprl24},
  { name: "Investor Complaint January 2024 to March 2024", url:JanMarch24},
  { name: "Investor Complaint March 2024", url:March24},
  { name: "Investor Complaint February 2024", url:Feb24},
  { name: "Investor Complaint January 2024", url:Jan24},

  { name: "Investor Complaint October 2023 to December 2023", url:OctDec23},
  { name: "Investor Complaint December 2023", url:Dec23},
  { name: "Investor Complaint November 2023", url:Nov23},
  { name: "Investor Complaint October 2023", url:Oct23},
  { name: "Investor Complaint July 2023 to September 2023", url:JulSept23},
  { name: "Investor Complaint September 2023", url:Sept23},
  { name: "Investor Complaint August 2023", url:Aug23},
  { name: "Investor Complaint April 2023 to June 2023", url:APrJun23},
  { name: "Investor Complaint January 2023 to March 2023", url:JanMarc23},
  { name: "Investor Complaint July 2023", url:July23},
  { name: "Investor Complaint June 2023", url:June23},
  { name: "Investor Complaint May 2023", url:May23},
  { name: "Investor Complaint April 2023", url:Aprl23},
  { name: "Investor Complaint March 2023", url:Marc23},
  { name: "Investor Complaint February 2023", url:Feb23},
  { name: "Investor Complaint January 2023", url:Jan23},

  { name: "Investor Complaint October 2022 to December 2022", url: OctDec22},
  { name: "Investor Complaint July 2022 to September 2022", url: JulSept22},
  { name: "Investor Complaint April 2022 to June 2022", url: AprJun22},
  { name: "Investor Complaint January 2022 to March 2022", url:JanMar22 },
  { name: "Investor Complaint December 2022", url: Dec22},
  { name: "Investor Complaint November 2022", url: Nov22},
  { name: "Investor Complaint October 2022", url: Oct22},
  { name: "Investor Complaint September 2022", url: Sept22},
  { name: "Investor Complaint August 2022", url: Aug22},
  { name: "Investor Complaint July 2022", url: July22},
  { name: "Investor Complaint June 2022", url: June22},
  { name: "Investor Complaint May 2022", url: May22},
  { name: "Investor Complaint April 2022", url: April22},
  { name: "Investor Complaint March 2022", url: March22},
  { name: "Investor Complaint February 2022", url: Feb22},
  { name: "Investor Complaint January 2022", url: Jan22},
]
// Track record - Main Board Public Issues
const mainBoardPblicIssue =[
  { name: "Glottis Limited", url:GlotisLtd },
  { name: "Dev Accelerator Limited", url:DevAccLtd},
  { name: "Vikran Engineering Limited", url: VikranLtd},
  { name: "Regaal Resources Limited", url: RegallRsc},
  { name: "Highway Infrastructure Limited", url: HighwayInfra},
  { name: "Quality Power Electrical Equipments Limited", url: qpeelfm},
  { name: "Sanstar Limited", url: SanstarLtd},
  { name: "Kronox Lab Sciences Limited", url: KronoxLtd},
  { name: "Plaza Wires Limited", url: PlazaWireLtd},
  { name: "Vishnu Prakash R Punglia Limited", url: VishnuPraksLtd},
  { name: "Aeroflex Industries Limited", url: AeroFlexLtd},
  { name: "Sah Polymers Limited", url: SahPolymerLtd},
  { name: "Exxaro tiles Limited", url: ExxaroLtd},
  { name: "Astron Paper & Board Mill Limited", url: AstronPaperLtd},
]
// Track record - SME Public Issues
const SMEPublicIssue = [
  { name: "SAR Televenture Limited – Composite Issue", url:SARTeLtd },
  { name: "Transteel Seating Technologies Limited", url:TransSteeleLtd },
  { name: "SAR Televenture Limited", url:SarteleVLtd },
  { name: "Urban Enviro Waste Management Limited", url:urbanEnvwLtd },
  { name: "A B Cotspin India Limited", url:ABCotspinLtd },
  { name: "V-Marc India Limited", url:VmarcIndLtd },
  { name: "Madhav Copper Limited - FPO", url:MadhavCopLtd },
  { name: "Mangalam Global Enterprises Limited", url:ManglamGLobLtd },
  { name: "Gensol Engineering Limited", url:GensolEngLtd },
  { name: "Par Drugs & Chemicals Limited", url:ParDrugsLtd },
  { name: "Ritco Logistics Limited", url:RitcoLogiLtd },
  { name: "Surani Steel Tubes Limited", url:SuraniTubeLtd },
  { name: "Deccan Health Care Limited", url:DecaanheaLtd },
  { name: "Shubhlaxmi Jewel Art Limited", url:ShubhlaxmiLtd },
  { name: "Vinny Overseas Limited", url:VinnyOversesLtd },
  { name: "Innovative Ideals and Services India Limited", url:InnovativeIdlLtd },
   { name: "Manorama Industries Limited", url:ManoramInduLtd },
  { name: "Ushanti Colour chem limited", url:UshantiCOlLtd },
  { name: "Ganga Forging Limited", url:GangaForgingLtd },
  { name: "Accuracy Shipping Limited", url:AccuracyShiLtd },
  { name: "Priti International Limited", url:PritiInterLtd },
  { name: "ShreeOswal Seeds and Chemicals Limited", url:ShreeOswalLtd },
  
  { name: "Soni Soya Products Limited", url:SoniSoyaLtd },
  { name: "S.S. Infrastructure Development Consultants Limited", url:SSInfraLtd },
  { name: "Vera Synthetic Limited", url:VeraSynthLtd },
  { name: "Benara Bearings and Pistons Limited", url:BeneraBearingLtd },
  { name: "Macpower CNC Machines Limited", url:MacPowerLtd },
  { name: "South West Pinnacle Exploration Limited", url:SouthWestPinnLtd },
  { name: "Mohini Health & Hygiene Limited", url:MohiniHealthLtd },
  { name: "Sintercom India Limited", url:SintercomLtd },
  { name: "A and M Jumbo Bags Limited", url:AandMJumboLtd },
  { name: "Gujarat Hy - Spin Limited", url:GujratHyLtd },
  { name: "Shree Ram Proteins Limited", url:ShreeramProtiLtd },
  { name: "One Point One Solutions Limited", url:OnePointOneSoluLtd },
  { name: "Ambition Mica Limited-FPO", url:AmbitionmicaLtd },
  { name: "Beta Drugs Limited", url:BetDrugsLtd },
  { name: "Tirupati Forge Limited", url:TirupatiforgLtd },
  { name: "IRIS Business Services Limited", url:IrisBusiSerLtd },
  { name: "Goldstar Power Limited", url:GoldStarPoLtd },
  { name: "Airo Lam Limited", url:AiroLamLtd },
   { name: "Shree Tirupati Balajee FIBC Limited", url:ShreeTirupatiFibcLtd },
  { name: "Innovative Tyres and Tubes Limited", url:InnovativeTyreLtd },
  { name: "Poojawestern Metalinks Limited", url:PoojawesternLtd },
  { name: "R M Drip and Sprinklers Systems Limited", url:RMDripSprinkLtd },
  { name: "Worth Peripherals Limited", url:WorthPeriLtd },
  { name: "Lexus Granito (India) Limited", url:LexusGrantLtd },
  { name: "Vaishali Pharma Limited", url:VaishaliphraLtd },
  { name: "Jigar Cables Limited", url:JigarCablesLtd },
  { name: "Shrenik Limited", url:ShrenikLtd },
  { name: "Bansal Multiflex Limited", url:BansalMultiLtd },
  { name: "Gautam Exim Limited", url:GautamEximLtd },
  { name: "Zota Health Care Limited", url:ZotHealthLtd },
  { name: "Panache Digilife Limited", url:PanachadigiLtd },
  { name: "Creative Peripherals and Distribution Ltd", url:CreativePeriphlLtd },
  { name: "Bohra Industries Limited", url:BohraIndustLtd },
  { name: "Oceanic Foods Ltd", url:OceanicFoodLtd },
  { name: "Euro India Fresh Foods Ltd", url:EuroIndiafreshLtd },
  { name: "Manomay Tex India Ltd", url:ManomayTex },
  { name: "Chemcrux Enterprises Ltd", url:ChemCruxLtd },
  { name: "Madhav Copper Limited", url:MadhavCoperLtd },
  { name: "Maheshwari Logistics Limited", url:MaheshwariLtd },
  { name: "Majestic Research Services & Solutions Ltd - FPO", url:majesticResrchLtd },
  { name: "Agro Phos India Limited", url:AgroPhosLtd },
  { name: "Shashijit Infraprojects Limited", url:ShashijitLtd },
  { name: "Bindal Exports Limited", url:BindalYearLtd },
  { name: "Mewar Hi-Tech Engineering Limited", url:MewarHitechLtd },
  { name: "Sakar Healthcare Limited", url:SakarHealthLtd },
  { name: "Gretex Industries Limited", url:GretexLtd },
  { name: "DRA Consultants Limited", url:DRAConsultLtd },
  { name: "Nandani Creation Limited", url:NandiniCreatLtd },
  { name: "Narayani Steels Limited", url:NrayaniSteelLtd },
  { name: "Sprayking Agro Equipment Limited", url:SpraykingLtd },
  { name: "Shiva Granito Export Limited", url:ShivaExportLtd },
  { name: "Titaanium Ten Enterprise Limited", url:TitaniumEnterLtd },
  { name: "Commercial Syn Bags Limited", url:CommercialsynLtd },
  { name: "Yash Chemex Limited", url:YashChemxLtd },
  { name: "Sysco Industries Ltd", url:SyscoLtd },
  { name: "Lancer Containers Lines Ltd", url:LancerLtd },
  { name: "Vidli Restaurants Ltd", url:VidliLtd },
  { name: "Patdiam Jewellery Ltd", url:PatadimLtd },
  { name: "Sri Krishna Constructions (India) Ltd", url:SriKrishnaLtd },
  { name: "Mangalam Seeds Ltd", url:ManglamseedLtd },
  { name: "M.D. Inducto Cast Ltd", url:MDInductoLtd },
  { name: "Jiya Eco Products Ltd", url:JiyaecoLtd },
  { name: "Majestic Research Services & Solutions Ltd", url:MRSSLtd },
  { name: "Ambition Mica Ltd", url:Ambitionmica2Ltd },
  { name: "Filtra Consultants & Engineers Ltd", url:FiltraconsultLtd },
  { name: "Supreme (India) Impex Ltd", url:SupremeIndiaimpexLtd },
  { name: "Jet Infraventure Ltd", url:JetInfraventureLtd },
  { name: "Momai Apparels Ltd", url:MomaiApparelsLtd },
  { name: "Ultracab (India) Ltd", url:UltracabTrackLtd },
  { name: "Womens Next Loungeries Ltd", url:WomenNextLtd },
  { name: "Siddhi Vinayak Shipping Corporation Ltd", url:SIVInayakLtd },
]
// Offer docu - composite - draft offer document
const offerdocComposDOD = [
  { name: "SAR Televenture Limited", url:sarTelevltd },
]
// Offer docu - composite - offer document
const offerdocComposOD = [
  { name: "SAR Televenture Limited - FPO Corrigendum ad 2", url:sarFPOLtd },
  { name: "SAR Televenture Limited - Statutory ad and Price Band Ad", url:sarStatPriceLtd },
  { name: "SAR Televenture Limited - Corrigendum", url:sarTeleCorreigedLtd },
  { name: "SAR Televenture Limited", url:sarTeleOdLtd },
]
// Offer docu - composite - Prospectus
const offerdocComposProspectus = [
  { name: "SAR Televenture Limited - Basis of allotment", url:sarbasicallotLtd },
  { name: "SAR Televenture Limited - Prospectus", url:sarTeleventQrLtd },
]

// Offer docu - Public issue  - Audio Visual Presentation - Main Board Public Issues
const offerdocPublicIssueAudioVisualMBPI = [
  { name: "Ardee Industries_AV Hindi", url:'https://www.youtube.com/watch?v=_DMP9MJrp-8' },
  { name: "Ardee Industries_AV English", url:'https://www.youtube.com/watch?v=3xxRocQ4-Hw' },
  { name: "Oswal cables DRHP_AV Hindi", url:'https://www.youtube.com/watch?v=Ss2JE2CdS_I' },
  { name: "Oswal cables DRHP_AV English", url:'https://www.youtube.com/watch?v=ILpQu1r9FCA' },
  { name: "Bonbloc Technologies DRHP Statutory AV IPO HINDI", url:'https://www.youtube.com/watch?v=GgUWJSLzWsA' },
  { name: "Bonbloc Technologies DRHP Statutory AV IPO ENGLISH", url:'https://www.youtube.com/watch?v=4XRJ17JEPhA' },
  { name: "Dev Accelerator Limited Statutory DRHP IPO_AV Hindi", url:'https://www.youtube.com/watch?v=t6VjNwSFZ40' },
  { name: "Dev Accelerator Limited Statutory DRHP IPO_AV English", url:'https://www.youtube.com/watch?v=kVTHAkGdnfc' },
  { name: "Dev Accelerator Limited Statutory RHP IPO_AV Hindi", url:'https://www.youtube.com/watch?v=UuFr4_Bd-7c' },
  { name: "Dev Accelerator Limited Statutory RHP IPO_AV English", url:'https://www.youtube.com/watch?v=ZHuerVM56QY' },
  { name: "Glottis Ltd Statutory RHP IPO AV Hindi", url:'https://www.youtube.com/watch?v=o8z23roCLSI' },
  { name: "Glottis Ltd Statutory RHP IPO AV English", url:'https://www.youtube.com/watch?v=3psveKAfMVM' },
  { name: "Cotec Healthcare_AV Hindi", url:'https://www.youtube.com/watch?v=l-PeKG8dJ1Y' },
  { name: "Cotec Healthcare_AV English", url:'https://www.youtube.com/watch?v=94FGX-J_YcE' },
  { name: "Regaal Resources Limited_AV Hindi", url:'https://www.youtube.com/watch?v=XG5KJTL4J7k' },
  { name: "Regaal Resources Limited_AV English", url:'https://www.youtube.com/watch?v=dgqhkiAHy4k' },
  { name: "SIllverton Industries Limited_Hindi", url:'https://www.youtube.com/watch?v=nv4gvEAGAlU' },
  { name: "SIllverton Industries Limited_English", url:'https://www.youtube.com/watch?v=-Fveb3XMwmY' },
  { name: "Manika Plastech Limited_AV Hindi", url:'https://www.youtube.com/watch?v=PLYKo_5PPeI' },
  { name: "Manika Plastech Limited_AV English", url:'https://www.youtube.com/watch?v=CWg8qi5cXZY' },
  { name: "Glottis Ltd Statutory DRHP IPO AV Hindi", url:'https://www.youtube.com/watch?v=ox38t7bw4yY' },
  { name: "Glottis Ltd Statutory DRHP IPO AV English", url:'https://www.youtube.com/watch?v=5lB06J8QmnI' },
  { name: "Quality Power RHP Hindi AV", url:'https://www.youtube.com/watch?v=cANu9e0kU1g' },
  { name: "Quality Power RHP English AV", url:'https://www.youtube.com/watch?v=hcdtIFbeyOY' },
  { name: "Vinir Engineering Ltd DRHP Statutory AV Hindi", url:'https://www.youtube.com/watch?v=hy08uF4BlTg' },
  { name: "Vinir Engineering Ltd DRHP Statutory AV English", url:'https://www.youtube.com/watch?v=DZJPFc7IiC8' },
  { name: "Vidya Wires Limited_AV Hindi", url:'https://www.youtube.com/watch?v=IuxS7B_IKhA' },
  { name: "Vidya Wires Limited_AV English", url:'https://www.youtube.com/watch?v=3MH-KfvQA-w' },
  { name: "Regaal Resources Limited SEBI Hindi", url:'https://www.youtube.com/watch?v=QcfLzs8FdE8' },
  { name: "Regaal Resources Limited SEBI English", url:'https://www.youtube.com/watch?v=aC2RavJAOlU' },
  { name: "Paramesu Biotech Limited_IPO AV Hindi", url:'https://www.youtube.com/watch?v=9jVN6TkQGkI' },
  { name: "Paramesu Biotech Limited_IPO AV English", url:'https://www.youtube.com/watch?v=VfmallkCtNo' },
]

//Public issue - DRHP- Main Board Public Issues Array
const DRHPMAINBPUBLIC = [
  { name: "Rays Power Infra Limited DRHP", url: RAYSPILTD},
  { name: "Oswal Cables Ltd DRHP", url: OSWALCLTD },
  { name: "Ardee Industries Limited", url: ARDEEILTD },
  { name: "Bonbloc Technologies Limited DRHP", url: BONBLOCTLTD },
  { name: "Cotec healthcare Limited", url: COTECHLTD },
  { name: "Knack Packaging Limited", url: KNACKPLTD },
  { name: "Sillverton Industries Limited", url: SILLVERTONLTD },
  { name: "Manika Plastech Limited", url: MANIKAPLTD },
  { name: "Vinir Engineering Limited - Addendum cum Corrigendum to the DRHP 2", url: VINIRELTD },
  { name: "Vinir Engineering Limited - Addendum cum corrigendum to DRHP", url: VINIRELTD2 },
  { name: "Vidya Wires Limited Addendum Cum Corrigendum to DRHP", url: VIDYAWLACCTDLTD },
  { name: "Dev Accelerator Limited", url: DEVACCLTD },
  { name: "Glottis Limited DRHP", url: GLOTTISLTD },
  { name: "Vinir Engineering Limited", url: VINIRELTD3 },
  { name: "Vidya Wires Limited", url: VIDYAWLTD },
  { name: "Regaal Resources Limited", url: REGAALRLTD },
  { name: "Paramesu Biotech Limited", url: PARAMESUBLTD },
  { name: "Dev Accelerator Limited - Notice to investors & Corrigendum to DRHP", url: DEVACCLTD2 },
  { name: "Vikran Engineering Limited", url: VIKRANELTD },
  { name: "Dev Accelerator Limited", url: DEVACCLTD3 },
  { name: "Highway Infrastructure Limited", url: HIGHWAYILTD },
  { name: "Glottis Limited", url: GLOTTISLTD2 },
  { name: "Quality Power Electrical Equipments Limited", url: QUALITYPELTD },
  { name: "Sanstar Limited", url: SANSTARLTD },
  { name: "Gretex Share Broking Limited", url: GRETEXSBLTD },
  { name: "Kronox Lab Sciences Limited", url: KRONOXLTD },
  { name: "Plaza Wires Limited", url: PLAZAWLTD },
  { name: "Aeroflex Industries Limited Addendum for Pre-IPO", url: AEROFLEXILTD },
  { name: "Addendum - Aeroflex Industries Limited", url: AEROFLEXILTD2 },
  { name: "Aeroflex Industries Limited", url: AEROFLEXILTD3 },
  { name: "Vishnu Prakash R Punglia Limited", url: VISHNUPRLTD },
  { name: "Exxaro Tiles Limited", url: EXXAROTLTD },
  { name: "Sah Polymers Limited - Addendum", url: SAHPOLYLTD },
  { name: "SAH Polymers Limited Corrigendum", url: SAHPOLYLTD2 },
  { name: "Sah Polymers Limited- Addendum", url: SAHPOLYLTD3 },
  { name: "Sah Polymers Limited", url: SAHPOLYLTD4 },
  { name: "Coldex Limited", url: COLDEXLTD },
  { name: "Narmada Bio-Chem Limited", url: NARMADABLTD },
  { name: "Astron Paper & Board Mill Limited", url: ASTRONPBMLTD },
  
]

//Public issue - DRHP- SME PUBLIC Array
const DRHPSMEPUBLIC = [
  { name: "SAR Televenture Limited", url: SARTeleltd},
  { name: "Transteel Seating Technologies Limited", url: DRHPTRANST},
  { name: "Urban Enviro Waste Management Limited", url: UEWASTELTD },
 { name: "Par Drugs and Chem Ltd", url: PDACHEMLTD},
  { name: "Gensol Engineering Limited", url: DRHPGELTD },
  { name: "Mangalam Global Enterprise Limited", url: MANGALAMGELTD },
  { name: "Madhav Copper Limited", url:MADHAVCLTD },
  { name: "V-Marc India Limited", url: VMARCILTD },
  { name: "A B Cotspin India Limited", url: ABCOTSPINILTD },
  { name: "Suich Industries Limited", url: SUICHILTD },
  { name: "Artedz Fabs Limited", url: ARTEDZFLTD },
  { name: "Ritco Logistics Limited", url: RITCOLLTD },
  { name: "Surani Steel Tubes Limited", url: SURANISTTLTD },
  { name: "Deccan Health Care Limited", url: DECCANHCLTD },
  { name: "Subhlakshmi Jewel Art Limited", url: SUBHLAJLTD },
  { name: "Manorama Industries Limited", url: MANORAMILTD },
  { name: "Innovative Ideals & Services (India) Limited", url: INNOVISILTD },
  { name: "Vinny Overseas Limited", url: VINNYOLTD },
  { name: "Ushanti Colour Chem Limited", url: USHANTICCLTD },
  { name: "Ganga Forging Limited", url: GANGAFLTD },
  { name: "Accuracy Shipping Limited", url: ACCURACYSLTD },
  { name: "Shree Oswal Seeds and Chemicals Limited", url: OSWALSEEDCLTD },
  { name: "Priti International Limited", url: PRITIILTD },
  { name: "Affordable Robotic & Automation Limited", url: AFFORDRALTD },
  { name: "Innovators Facades Systems Limited", url: INNOFSLTD },
  { name: "Nakoda Group of Industries Limited", url: NAKODAGILTD },
  { name: "Latteys Industries Limited", url: LATTEYSILTD },
  { name: "SoftTech Engineers Limited", url: SOFTTECHLTD },
  { name: "Mahickra Chemicals Limited", url: MAHICKRACLTD },
  { name: "Akshar Spintex Limited", url: AKSHARSLTD },
  { name: "S.S. Infrastructure Development Consultants Limited", url: SSIDCLTD },
  { name: "Vera Synthetic Limited", url: VERASLTD },
  { name: "Soni Soya Products Limited", url: SONISOYALTD },
  { name: "Macpower CNC Machines Limited", url: MACPOWERLTD },
  { name: "Benara Bearings and Pistons Limited", url: BENARABLTD },
  { name: "South West Pinnacle Exploration Limited", url: SWPELTD },
  { name: "Sintercom India Limited", url: SINTERCOMILTD },
  { name: "Mohini Health and Hygiene Limited", url: MOHINIHLTD },
  { name: "Shree Ram Proteins Limited", url: SHRERAMPLTD },
  { name: "A and M Jumbo Bags Limited", url: AMJUMBOLTD },
  { name: "Focus Suites Solutions & Services Limited", url: FOCUSSSLTD },
  { name: "Gujarat Hy-Spin Limited", url: GUJARATHSLTD },
  { name: "One Point One Solutions Limited", url: ONEPOINTLTD },
  { name: "Ambition Mica Limited", url: AMBITIONMLTD },
  { name: "Airo Lam Limited", url: AIROLAMLTD },
  { name: "Shree Tirupati Balajee FIBC Limited", url: TIRUPATIFIBCLTD },
  { name: "Innovative Tyres and Tubes Limited", url: INNOTTLTD },
  { name: "R M Drip and Sprinklers Systems Limited", url: RMDRIPLTD },
  { name: "IRIS Business Services Limited", url: IRISBSLTD },
  { name: "Tirupati Forge Limited", url: TIRUPATIFLTD },
  { name: "Worth Peripherals Limited", url: WORTHPLTD },
  { name: "Goldstar Power Limited", url: GOLDSTARPLTD },
  { name: "Beta Drugs Limited", url: BETADLTD },
  { name: "Poojawestern Metaliks Limited", url: POOJAMETLTD },
  { name: "Lexus Granito (India) Limited", url: LEXUSGILTD },
  { name: "Vaishali Pharma Limited", url: VAISHALIPLTD },
  { name: "Jigar Cables Limited", url: JIGARCLTD },
  { name: "Shrenik Limited", url: SHRENIKLTD },
  { name: "Bansal Multiflex Limited", url: BANSALMLTD },
  { name: "Gautam Exim Limited", url: GAUTAMELTD },
  { name: "Zota Health Care Limited", url: ZOTAHCLTD },
  { name: "Panache Digilife Limited", url: PANACHEDLTD },
  { name: "Creative Peripherals and Distribution Limited", url: CREATIVEPLTD },
  { name: "Bohra Industries Limited", url: BOHRAILTD },
  { name: "Manomay Tex India Limited", url: MANOMAYTLTD },
  { name: "Oceanic Foods Limited", url: OCEANICFLTD },
  { name: "Euro India Fresh Foods Limited", url: EUROFFLTD },
  { name: "Chemcrux Enterprises Limited", url: CHEMCRUXLTD },
  { name: "Maheshwari Logistics Limited", url: MAHESHWARILTD },
  { name: "Majestic Research Services & Solutions Limited", url: MAJESTICRSLTD },
  { name: "Agro Phos India Limited", url: AGROPHOSILTD },
  { name: "Sakar Healthcare Limited", url: SAKARHLTD },
  { name: "Gretex Industries Limited", url: GRETEXILTD },
  { name: "Shashijit Infraprojects Limited", url: SHASHIJITLTD },
  { name: "Mewar Hi-Tech Engineering Limited", url: MEWARHTLTD },
  { name: "DRA Consultants Limited", url: DRACLTD },
  { name: "Bindal Exports Limited", url: BINDALELTD },
  { name: "Nandani Creation Limited", url: NANDANICLTD },
  { name: "Sprayking Agro Equipment Limited", url: SPRAYKINGLTD },
  { name: "Shiva Granito Export Limited", url: SHIVAGELTD },
  { name: "Titanium Ten Enterprise Limited", url: TITANIUMLTD },
  { name: "Commercial Syn Bags Limited", url: COMMSYNLTD },
  { name: "Yash Chemex Limited", url: YASHCLTD },
  { name: "Lancer Container Lines Limited", url: LANCERCLTD },
  { name: "Sysco Industries Limited", url: SYSCOILTD },
  { name: "Ruby Cables Limited", url: RUBYCLTD },
  { name: "Vidli Restaurants Limited", url: VIDLIRLTD },
  { name: "Patdiam Jewellery Limited", url: PATDIAMLTD },
  { name: "Sri Krishna Constructions", url: SRIKCLTD },
  { name: "Narayani Steels Limited", url: NARAYANISLTD },
  { name: "Mangalam Seeds Limited", url: MANGALAMSLTD },
  { name: "Majestic Research Services & Solutions Limited", url: MAJESTICRSSLTD },
  { name: "M.D. Inducto Cast Limited", url: MDINDUCTOLTD },
  { name: "Jiya Eco-Products Limited", url: JIYAECOLTD },
  { name: "Ambition Mica Limited", url: AMBITIONMLTD1 },
  { name: "Filtra Consultants & Engineers Limited", url: FILTRACLTD },
  { name: "Supreme India Impex Limited", url: SUPREMEILTD },
  { name: "Jet Infraventure Limited", url: JETINFRALTD },
  { name: "Momai Apparels Limited", url: MOMAILTD },
  { name: "Ultracab India Limited", url: ULTRACABILTD },
  { name: "Womens Next Loungeries Limited", url: WOMENSNLLTD },
  { name: "SI. VI. Shipping Corporation Limited", url: SIVISHIPLTD },
]
//Public issue - Red Herring Prospectus- SME PUBLIC issue array
const RedherringSME = [
  { name: "RHP Transteel", url: rhpt },
  { name: "SAR Red Herring Prospectus", url: srhp },
  { name: "Madhav Copper Limited", url: mcfrr },
  { name: "Exxaro Tiles Limited", url: etlrur },
  { name: "AB Cotspin India Ltd.", url: abcrur },
  { name: "Vmarc India Limited", url: vmrur },
  { name: "Gensol Engineerings Limited", url: rgelr },
  { name: "Suich Industries Limited", url: rhpsils },
  { name: "Artedz Fabs Limited", url: aflrhps },
  { name: "Ritco Logistics Limited", url: rrlls },
  { name: "Surani Steel Tubes Limited", url: rssstl },
  { name: "Deccan Health Care Limited", url: dhclhpsv },
  { name: "Manorama Industries Limited", url: rcsmil },
  { name: "Innovative Ideals & Services (India) Limited", url: rhpsiisil },
  { name: "Accuracy Shipping Limited", url: rav2 },
  { name: "Shree Oswal Seeds and Chemicals Limited", url: sorhp },
  { name: "Affordable Robotic & Automation Limited", url: rhparal },
  { name: "Innovators Facades Systems Limited", url: rifs },
  { name: "SoftTech Engineers Limited", url: rhpstel },
  { name: "Mahickra Chemicals Limited", url: rsmcl },
  { name: "S.S. Infrastructure Development Consultants Limited", url: rssis },
  { name: "Macpower CNC Machines Limited", url: rmcml },
  { name: "Benara Bearings and Pistons Limited", url: rhpswpel },
  { name: "South West Pinnacle Exploration Limited", url: rhpswpel2 },
  { name: "Sintercom India Limited", url: rhpfmhhl },
  { name: "Mohini Health and Hygiene Limited", url: rhpfmhhl2 },
  { name: "Shree Ram Protiens Limited", url: rsrpl },
  { name: "One Point One Solutions Limited", url: roposl },
  { name: "Airo Lam Limited", url: rfwd1a },
  { name: "Shree Tirupati Balajee FIBC Limited", url: stbrhp },
  { name: "Innovative Tyres and Tubes Limited", url: itatlrhp },
  { name: "R M Drip and Sprinklers Systems Limited", url: rmdrhp },
  { name: "Worth Peripherals Limited", url: wplrhp2 },
  { name: "Lexus Granito (India) Limited", url: lexrhp },
  { name: "Zota Health Care Limited", url: rhpzhcl },
  { name: "Panache Digilife Limited", url: pdlrhp },
  { name: "Creative Peripherals and Distribution Limited", url: cpadlrhp },
  { name: "Bohra Industries Limited", url: bilrhp },
  { name: "Manomay Tex India Limited", url: mtilrhp },
  { name: "Agro Phos India Limited", url: rhpapil },
  { name: "Sakar Healthcare Limited.", url: onesrhps },
  { name: "Momai Apparels Limited", url: emalrhp },
]
//Public issue - Red Herring Prospectus- Main Board Public Issues
const redherringmbpi = [
  { name: "GLOTTIS LIMITED - Abridged Prospectus", url: glotlap },
  { name: "Glottis Limited_Price Band Advertisment", url: glotlpba },
  { name: "Glottis Limited - Basis for Offer Price", url: glotlbfop },
  { name: "Glottis Limited", url: glotltd },
  { name: "Dev Accelerator Limited - Abridged Prospectus", url: dalap },
  { name: "Dev Accelerator Limited - Basis for Issue Price", url: dalbfip },
  { name: "Dev Accelerator Limited - Price band advertisment", url: dalpba },
  { name: "Dev Accelerator Limited - Red Herring Prospectus", url: dalrhp },
  { name: "VIKRAN ENGINEERING LIMITED - Basis of Offer Price", url: velboop },
  { name: "VIKRAN ENGINEERING LIMITED - Price Band Public Announcement", url: velpbpa },
  { name: "VIKRAN ENGINEERING LIMITED - RHP", url: velrhp },
  { name: "Regaal Resources - Basis for Offer Price", url: rrbfop },
  { name: "Regaal Resources Limited_Price Band Ad_Financial Express", url: rrlpbafe },
  { name: "Regaal Resources Limited_Red Herring Prospectus", url: rrlrhp },
  { name: "Highway Infrastructure Limited - Basis for Offer Price", url: hilbfop },
  { name: "Highway Infrastructure Limited Price Band Public Annoucement", url: hilpbpa },
  { name: "Highway Infrastructure Limited", url: hiltd },
  { name: "Quality Power Electrical Equipments Limited", url: qpeel },
  { name: "Sanstar Limited - Price Band Advertisement", url: sanslpba },
  { name: "Sanstar Limited", url: sansltd },
  { name: "Kronox Lab Sciences Limited - Corrigendum", url: klslc },
  { name: "Kronox Lab Sciences Limited", url: klsltd },
  { name: "Plaza Wires Limited", url: pwltd },
  { name: "GID", url: gid },
  { name: "ABRIDGED PROSPECTUS VPRPL", url: apvprpl },
  { name: "Vishnu Prakash R Punglia Limited", url: vprpltd },
  { name: "Aeroflex Industries Limited", url: ailtd },
  { name: "Sah Statutory Advertisement", url: ssadv },
  { name: "Sah Polymers Limited", url: spltd },
  { name: "Exxaro Tiles Limited", url: etltd },
  { name: "Astron Paper and Board Mills Limited", url: apabmltd },

]
//Public issue - Prospectus- SME Public Issue
const prospectusSME = [
  { name: "Transteel Seating Technologies Limited", url: piproststl },
  { name: "SAR Televenture Limited", url: piprossarp },
  { name: "Urban Enviro Waste Management Limited", url: piprosuewmlp },
  { name: "A B Cotspin India Ltd.", url: piprosabcpur },
  { name: "Vmarc India Limited", url: piprosvmpur },
  { name: "Madhav Copper Limited", url: piprosmcfpopr },
  { name: "Mangalam Global Enterprises Limited", url: piprospmgels },
  { name: "Gensol Engineerings Limited", url: piprospgelr },
  { name: "Suich Industries Limited", url: piprospsil },
  { name: "Par Drugs and Chemicals Limited", url: piprosppdacl },

  { name: "Artedz Fabs Limited", url: piprosafl },
  { name: "Ritco Logistics Limited", url: piprosrll },
  { name: "Surani Steel Tubes Limited", url: piprossstl },
  { name: "Deccan Health Care Limited", url: piprosdhcl },
  { name: "Subhlakshmi Jewel Art limited", url: piprossjal },
  { name: "Manorama Industries Limited", url: piprosmiltd },
  { name: "Innovative Ideals & Services (India) Limited", url: piprosiiasiltd },
  { name: "Vinny Overseas Limited", url: piprosvoltd },
  { name: "Ushanti Colour Chem Limited.", url: piprosuccltd },
  { name: "Ganga Forging Limited", url: piprosgfltd },

  { name: "Accuracy Shipping Limited", url: piprosasl },
  { name: "Shree Oswal Seeds and Chemicals Limited", url: piprossosacl },
  { name: "Priti International Limited", url: piprospil },
  { name: "Affordable Robotic & Automation Limited", url: piprosaraal },
  { name: "Innovators Facades Systems Limited", url: piprosifsl },
  { name: "Nakoda Group of Industries Limited", url: piprosngoil },
  { name: "Latteys Industries Limited", url: piproslil },
  { name: "Shree Vasu Logistics Limited", url: piprossvll },
  { name: "SoftTech Engineers Limited", url: piprossel },
  { name: "Mahickra Chemicals Limited", url: piprosmcl },

  { name: "Akshar Spintex Limited", url: piprosaksharsl },
  { name: "S.S. Infrastructure Development Consultants Limited", url: piprosssidcl },
  { name: "Vera Synthetic Limited", url: piprosvsl },
  { name: "Soni Soya Products Limited", url: piprossspl },
  { name: "Macpower CNC Machines Limited", url: piprosmcncml },
  { name: "Benara Bearings and Pistons Limited", url: piprosbbapl },
  { name: "South West Pinnacle Exploration Limited", url: piprosswpel },
  { name: "Sintercom India Limited", url: piprossil },
  { name: "Mohini Health and Hygiene Limited", url: piprosmhahl },
  { name: "Shree Ram Protiens Limited", url: piprossrpl },

  { name: "A and M Jumbo Bags Limited", url: piprosaamjbl },
  { name: "Focus Suites Solutions & Services Limited", url: piprosfssasl },
  { name: "Gujarat Hy-Spin Limited", url: piprosghsl },
  { name: "One Point One Solutions Limited", url: piprosoposl },
  { name: "Ambition Mica Limited", url: piprosaml },
  { name: "Airo Lam Limited", url: piprosall },
  { name: "Shree Tirupati Balajee FIBC Limited", url: piprosstbfibcl },
  { name: "Innovative Tyres and Tubes Limited", url: piprositatl },
  { name: "R M Drip and Sprinklers Systems Limited", url: piprosrmdassl },
  { name: "IRIS Business Services Limited", url: piprosirisbsl },

  { name: "Tirupati Forge Limited", url: piprostfl },
  { name: "Worth Peripherals Limited", url: piproswpl },
  { name: "Goldstar Power Limited", url: piprosgpl },
  { name: "Beta Drugs Limited", url: piprosbdl },
  { name: "Poojawestern Metaliks Limited", url: piprospml },
  { name: "Lexus Granito (India) Limited", url: piproslgil },
  { name: "Vaishali Pharma Limited", url: piprosvpl },
  { name: "Jigar Cables Limited", url: piprosjcl },
  { name: "Shrenik Limited", url: piprossl },
  { name: "Bansal Multiflex Limited", url: piprosbml },

  { name: "Gautam Exim Limited", url: piprosgel },
  { name: "Zota Health Care Limited", url: piproszhcl },
  { name: "Panache Digilife Limited", url: piprospdl },
  { name: "Creative Peripherals and Distribution Limited", url: piproscpadl },
  { name: "Bohra Industries Limited", url: piprosbil },
  { name: "Manomay Tex India Limited", url: piprosmtil },
  { name: "Oceanic Foods Limited", url: piprosofl },
  { name: "Euro India Fresh Foods Limited", url: piproseiffl },
  { name: "Chemcrux Enterprises Limited", url: piproscel },
  { name: "Madhav Copper Limited", url: piprosmadhavcl },

  { name: "Maheshwari Logistics Limited", url: piprosmll },
  { name: "Majestic Research Services & Solutions Limited", url: piprosmrsasl },
  { name: "Agro Phos India Limited", url: piprosapil },
  { name: "Sakar Healthcare Limited.", url: piprosshl },
  { name: "Gretex Industries Limited", url: piprosgil },
  { name: "Shashijit Infraprojects Limited", url: piprosshashijitil },
  { name: "Mewar Hi Tech Engineering Limited", url: piprosmhtel },
  { name: "DRA Consultants Limited", url: piprosdracl },
  { name: "Bindal Exports Limited", url: piprosbel },
  { name: "Nandani Creation Limited", url: piprosncl },

  { name: "Sprayking Agro Equipment Limited", url: piprossael },
  { name: "SHIVA GRANITO EXPORT Limited", url: piprossgel },
  { name: "Titanium Ten Enterprise Limited", url: piprosttel },
  { name: "Yash Chemex Limited", url: piprosycl },
  { name: "Lancer Container Lines Limited", url: piproslcll },
  { name: "Sysco Industries Limited", url: piprossyscoil },
  { name: "Ruby Cables Limited", url: piprosrcl },
  { name: "Vidli Restaurants Limited", url: piprosvrl },
  { name: "Patdiam Jewellery Limited", url: piprospatdiamjl },

  { name: "Sri Krishna Constructions", url: piprosskc },
  { name: "Narayani Steels Limited", url: piprosnsl },
  { name: "Mangalam Seeds Limited", url: piprosmsl },
  { name: "Majestic Research Services & Solutions Limited", url: piprosmajesticrsasl },
  { name: "M.D. Inducto Cast Limited", url: piprosmdicl },
  { name: "Jiya Eco-Products Limited", url: piprosjepl },
  { name: "Filtra Consultants & Engineers Limited", url: piprosfcael },
  { name: "Supreme (India) Impex Limited", url: piprossiil },
  { name: "Jet Infraventure Limited", url: piprosjil },
  { name: "Momai Apparels Limited", url: piprosmomaial },
  { name: "ultracab limited", url: piprosul },
  { name: "WOMENS NEXT LOUNGERIES LIMITED", url: piproswnll },
  { name: "Si.Vi. Shipping Corporation Limited", url: piprossvscl },


]
//Public issue - Prospectus- Main Board Public Issues
const prospectusMBPI = [
  { name: "Glottis Limited - Basis of Allotment", url: piprosglboa },
  { name: "Glottis Limited Prospectus", url: piprosglp },
  { name: "Dev Accelerator Limited - Basis of allotment", url: piprosdalboa },
  { name: "Dev Accelerator Limited - Prospectus", url: piprosdalp },
  { name: "VIKRAN ENGINEERING LIMITED - Basis of Allotment", url: piprosvelboa },
  { name: "VIKRAN ENGINEERING LIMITED - PROSPECTUS", url: piprosvelp },
  { name: "Regaal Resources Limited - Prospectus", url: piprosrrlp },
  { name: "REGAAL RESOURCES LIMITED - Abridged Prospectus", url: piprosrrlap },
  { name: "Highway Infrastructure Limited - Prospectus", url: piproshilp },
  { name: "Quality Power Electrical Equipments Limited", url: piprosqpeel },

  { name: "Sanstar Limited - Basis of allotment", url: piprosslboa },
  { name: "Sanstar Limited", url: piprossanstarl },
  { name: "Kronox Lab Sciences Limited - Basis of allotment", url: piprosklslboa },
  { name: "Kronox Lab Sciences Limited", url: piprosklsl },
  { name: "Plaza Wires Limited", url: piprosplazawl },
  { name: "VISHNU PRAKASH R PUNGLIA LIMITED", url: piprosvprpl },
  { name: "Aeroflex Industries Limited", url: piprosail },
  { name: "Sah Polymers Limited Prospectus", url: piprossplp },
  { name: "Exxaro Tiles Limited", url: piprosetl },
  { name: "Astron Paper & Board Mill Limited", url: piprosapabml },

]

const data = {
  "Offer Documents": {
    tabs: {
      "Rights Issue": [
        { title: "Abridged LOO", items: abridgedLooPdfs },
        { title: "CAF", items: CAFLooPdfs },
        { title: "DLOO", items: DlooLooPdfs },
        { title: "LOO", items: LooLooPdfs },
      ],
      "Public Issue": [
        {
          title: "Red Herring Prospectus",
          children: [
            { title: "SME Public Issue", items: RedherringSME },
            { title: "Main Board Public Issues", items: redherringmbpi },
          ],
        },
        {
          title: "Prospectus",
          children: [
            { title: "SME Public Issue", items: prospectusSME },
            { title: "Main Board Public Issues", items: prospectusMBPI },
          ],
        },
        {
          title: "DRHP",
          children: [
            { title: "SME Public Issue", items: DRHPSMEPUBLIC },
            { title: "Main Board Public Issues", items: DRHPMAINBPUBLIC },
          ],
        },
        {
          title: "Audio Visual Presentation",
          children: [{ title: "Main Board Public Issues", items: offerdocPublicIssueAudioVisualMBPI }],
        },
      ],
      "Composite": [
        { title: "Draft Offer Documents", items: offerdocComposDOD },
        { title: "Offer Documents", items: offerdocComposOD },
        { title: "Prospectus", items: offerdocComposProspectus },
      ],
    },
  },

  "Track Record": [
    { title: "Main Board Public Issues", items: mainBoardPblicIssue },
    { title: "SME Public Issues", items: SMEPublicIssue },
  ],

  "Investor Charter & Grievance Redressal": [
    { title: "Investor Charter", items: InvestroCharterLoopdf },
    {
      title: "Grievance Redressal",
      children: [
        { title: "Status", items: GrStatusLoopPdf },
        {
          title: "Mechanism",
          content: (
            <div className="static-content">
              <p className="brandcolor">Company Secretary & Compliance Officer</p>
              <p>Pantomath Capital Advisors Private Limited</p>
              <p>Mr. Akhilesh Jain</p>
              <p>Email id: investors@pantomathgroup.com</p>
              <p>Mob. No.: 9082848387</p>
              <h3 className="brandcolor">FILING COMPLAINTS ON SCORES – EASY & QUICK</h3>
              <ol type="a">
                <li>Register on SCORES portal</li>
                <li>Mandatory details for filing complaints on SCORES:
                  <ul>
                    <li>Name, PAN, Address, Mobile Number, E-mail ID</li>
                  </ul>
                </li>
                <li>
                  Benefits:
                  <ul>
                    <li>Effective communication</li>
                    <li>Speedy redressal of the grievances</li>
                  </ul>
                </li>
              </ol>


              <p>
                SEBI: <a href="https://www.scores.gov.in/scores/complaintRegister.html" target="_blank" className="brandcolor">https://www.scores.gov.in/scores/complaintRegister.html</a>
              </p>
              <p>
                Smart ODR: <a href="https://smartodr.in/login" target="_blank" className="brandcolor">https://smartodr.in/login</a>
              </p>
            </div>
          ),
        },
      ],
    },
  ],

  "Knowledge Hub": [
    { title: "Dictum", items: DicLooPdfs },
    { title: "Tax Connect", items: TaxConnectLooPdfs },
    { title: "Newsletters", items: NewsLtrLooPdfs },
    { title: "Pantomath Precursor", items: PantoPrecuLooPdfs },
    { title: "Weekly Recap", items: WeekRecLooPdfs },
    { title: "Other Resources", items: OtherREsourLooPdfs },
  ],
};

/* -------------------- COMPONENTS -------------------- */

const Accordion = ({ title, children }) => {
  const [open, setOpen] = useState(false);
  return (
    <div className={`accordion ${open ? "open" : ""}`}>
      <div className="accordion-header" onClick={() => setOpen(!open)}>
        <p className="odcard-title">{title}</p>
        <span>{open ? <img src={dropupangle} /> : <img src={drpdwnangle} />}</span>
      </div>
      {open && <div className="accordion-body">{children}</div>}
    </div>
  );
};

const PdfList = ({ items }) => (
  <ul className="pdf-list">
    {items.map((pdf, i) => (
      <li key={i}>
        <p>{pdf.name}</p>
        <div className="complianceactionbtn">
          <a href={pdf.url} target="_blank" rel="noreferrer"><img src={viewicn} alt="" /> <span>View</span></a>
          <a href={pdf.url} download><img src={dwnldicn} alt="" /> <span>Download</span></a>
        </div>
      </li>
    ))}
  </ul>
);

/* -------------------- MAIN -------------------- */

export default function Documents() {
  const [selected, setSelected] = useState("Offer Documents");
  const [activeTab, setActiveTab] = useState("Rights Issue");

  return (
    <>
      <section className="innerbannercontactus innercompliance-page first-section">
        <div className="cust-container">
          {/* <div className="banner-title-outer"> */}
          <div className="banniner-title">
            <h1>Compliance</h1>
            <ul className="breadcrumb">
              <li className="breadcrumb-item">
                <a href="/">Home</a>
              </li>
              <li className="breadcrumb-item">Compliance</li>
            </ul>
          </div>
          {/* </div> */}
        </div>
      </section>
      <section className="compliance-data-sec topgap100 bottomgap100">
        <div className="cust-container">
          {/* Header */}
          <div className="od-header">
            <h2 className="common-sec-title brandcolor">{selected}</h2>
            <select value={selected} onChange={(e) => {
              setSelected(e.target.value);
              setActiveTab("Rights Issue");
            }}>
              {dropdownOptions.map(opt => (
                <option key={opt}>{opt}</option>
              ))}
            </select>
          </div>

          {/* Offer Documents */}
          {selected === "Offer Documents" && (
            <>
              <div className="od-tabs">
                {Object.keys(data[selected].tabs).map(tab => (
                  <button
                    key={tab}
                    className={activeTab === tab ? "od-tab active" : "od-tab"}
                    onClick={() => setActiveTab(tab)}
                  >
                    {tab}
                  </button>
                ))}
              </div>

              {data[selected].tabs[activeTab].map((acc, i) => (
                <Accordion key={i} title={acc.title}>
                  {acc.children
                    ? acc.children.map((child, j) => (
                      <Accordion key={j} title={child.title}>
                        {child.items && <PdfList items={child.items} />}
                        {child.content}
                      </Accordion>
                    ))
                    : <PdfList items={acc.items} />}
                </Accordion>
              ))}
            </>
          )}

          {/* Other Sections */}
          {selected !== "Offer Documents" &&
            data[selected].map((acc, i) => (
              <Accordion key={i} title={acc.title}>
                {acc.children
                  ? acc.children.map((child, j) => (
                    <Accordion key={j} title={child.title}>
                      {child.items && <PdfList items={child.items} />}
                      {child.content}
                    </Accordion>
                  ))
                  : <PdfList items={acc.items} />}
              </Accordion>
            ))}
        </div>
      </section>
    </>
  );
}