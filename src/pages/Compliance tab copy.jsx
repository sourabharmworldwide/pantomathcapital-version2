import React, { useState } from "react";
import drpdwnangle from "../assets/images/compliance/drpdwnangle.svg";
import viewicn from "../assets/images/compliance/viewicn.svg";
import dwnldicn from "../assets/images/compliance/dwnldicn.svg";

const UI_CONFIG = {
  "Offer Documents": {
    tabs: {
      "Rights Issue": {
        children: {
          "Abridged LOO": [
            {
              id: 1,
              title: "Asian Granito India Limited",
              description: "Asian Granito India Limited",
              viewUrl: "/pdfs/abridged-loo-2023.pdf",
              downloadUrl: "/pdfs/abridged-loo-2023.pdf"
            },
            {
              id: 2,
              title: "Abridged LOO – FY 2022",
              description: "Asian Granito India Limited",
              viewUrl: "/pdfs/abridged-loo-2022.pdf",
              downloadUrl: "/pdfs/abridged-loo-2022.pdf"
            }
          ],
          "CAF": [
            {
              id: 1,
              title: "CAF – Rights Issue 2023",
              description: "Asian Granito India Limited"
            }
          ],
          "DLOO": [
            { id: 1, title: "Draft LOO – Jan 2024", description: "Asian Granito India Limited" },
            { id: 2, title: "Draft LOO – Dec 2023", description: "Asian Granito India Limited" },
            { id: 3, title: "Draft LOO – Nov 2023", description: "Asian Granito India Limited" },
            { id: 4, title: "Draft LOO – Oct 2023", description: "Asian Granito India Limited" },
            { id: 5, title: "Draft LOO – Sep 2023", description: "Asian Granito India Limited" }
          ],
          "LOO": [
            {
              id: 1,
              title: "Letter of Offer – Rights Issue 2023",
              description: "Asian Granito India Limited"
            }
          ]
        }
      },

      "Public Issue": {
        children: {
          "Red Herring Prospectus": {
            children: {
              "SME Public Issue": [
                {
                  id: 1,
                  title: "RHP – SME Public Issue",
                  description: "Asian Granito India Limited",
                  viewUrl: "/pdfs/abridged-loo-2023.pdf",
                  downloadUrl: "/pdfs/abridged-loo-2023.pdf"
                }
              ],
              "Main Board Public Issues": [
                {
                  id: 1,
                  title: "RHP – Main Board Issue",
                  description: "Asian Granito India Limited"
                }
              ]
            }
          },
          "Prospectus": {
            children: {
              "SME Public Issue": [
                {
                  id: 1,
                  title: "Prospectus – SME Issue",
                  description: "Asian Granito India Limited"
                }
              ],
              "Main Board Public Issues": [
                {
                  id: 1,
                  title: "Prospectus – Main Board Issue",
                  description: "Asian Granito India Limited"
                }
              ]
            }
          },
          "DRHP": {
            children: {
              "SME Public Issue": [
                {
                  id: 1,
                  title: "DRHP – SME Issue",
                  description: "Asian Granito India Limited"
                }
              ],
              "Main Board Public Issues": [
                {
                  id: 1,
                  title: "DRHP – Main Board Issue",
                  description: "Asian Granito India Limited"
                }
              ]
            }
          },
          "Audio Visual Presentation": {
            children: {
              "Main Board Public Issues": [
                {
                  id: 1,
                  title: "AV Presentation – Main Board Issue",
                  description: "Asian Granito India Limited"
                }
              ]
            }
          }
        }
      },

      "Composite": {
        children: {
          "Draft Offer Documents": [
            {
              id: 1,
              title: "Draft Composite Offer Document",
              description: "Asian Granito India Limited"
            }
          ],
          "Offer Documents": [
            {
              id: 1,
              title: "Composite Offer Document",
              description: "Asian Granito India Limited"
            }
          ],
          "Prospectus": [

          ]
        }
      }
    }
  },

  "Track Record": {
    tabs: {
      "Main Board Public Issues": [
        {
          id: 1,
          title: "Track Record – Main Board",
          description: "Asian Granito India Limited"
        }
      ],
      "SME Public Issues": [
        {
          id: 1,
          title: "Track Record – SME",
          description: "Asian Granito India Limited"
        }
      ]
    }
  },

  "Investor Charter & Grievance Redressal": {
    tabs: {
      "Investor Charter": [
        {
          id: 1,
          title: "Investor Charter Document",
          description: "Asian Granito India Limited",
          viewUrl: "/pdfs/abridged-loo-2023.pdf",
          downloadUrl: "/pdfs/abridged-loo-2023.pdf"
        }
      ],
      "Grievance Redressal": {
        children: {
          "Status": [
            {
              id: 1,
              title: "Grievance Status Process",
              description: "Asian Granito India Limited",
              viewUrl: "/pdfs/abridged-loo-2023.pdf",
              downloadUrl: "/pdfs/abridged-loo-2023.pdf"
            }
          ],
          "Mechanism": [
            {
              id: 1,
              content: (
                <div className="complaint-mech-data">
                  <p>Company Secretary & Compliance Officer</p>
                  <p>Pantomath Capital Advisors Private Limited</p>
                  <p>Mr. Akhilesh Jain</p>
                  <p>Email id: investors@pantomathgroup.com</p>
                  <p>Mob. No.: 9082848387</p>
                  <h4>FILING COMPLAINTS ON SCORES – EASY & QUICK</h4>
                  <p>a. Register on SCORES portal</p>
                  <p>b. Mandatory details for filing complaints on SCORES:</p>
                  <ul>
                    <li>Name, PAN, Address, Mobile Number, E-mail ID</li>
                  </ul>
                  <p>c. Benefits:</p>
                  <ul>
                    <li>Effective communication</li>
                    <li>Speedy redressal of the grievances</li>
                  </ul>
                  <p>
                    SEBI: <a href="https://www.scores.gov.in/scores/complaintRegister.html" target="_blank">https://www.scores.gov.in/scores/complaintRegister.html</a>
                  </p>
                  <p>
                    Smart ODR: <a href="https://smartodr.in/login" target="_blank">https://smartodr.in/login</a>
                  </p>
                </div>
              )

            }
          ]
        }
      }
    }
  },

  "Knowledge Hub": {
    tabs: {
      "Dictum": [
        {
          id: 1,
          title: "Dictum – Market Insights",
          description: "Asian Granito India Limited"
        }
      ],
      "Tax Connect": [
        {
          id: 1,
          title: "Tax Connect – GST Update",
          description: "Asian Granito India Limited"
        }
      ],
      "Newsletters": [
        {
          id: 1,
          title: "Monthly Newsletter – Jan 2024",
          description: "Asian Granito India Limited"
        }
      ],
      "Pantomath Precursor": [
        {
          id: 1,
          title: "Pantomath Precursor – Vol 1",
          description: "Asian Granito India Limited"
        }
      ],
      "Weekly Recap": [
        {
          id: 1,
          title: "Weekly Market Recap",
          description: "Asian Granito India Limited"
        }
      ],
      "Other Resources": [
        {
          id: 1,
          title: "Other Compliance Resources",
          description: "Asian Granito India Limited"
        },
        {
          id: 2,
          title: "Other Compliance",
          description: "Asian Granito India Limited"
        }
      ]
    }
  }
};


export default function OfferDocuments() {
  const [section, setSection] = useState("Offer Documents");
  const [tab1, setTab1] = useState(null);
  const [tab2, setTab2] = useState(null);
  const [tab3, setTab3] = useState(null);

  const level1 = UI_CONFIG[section]?.tabs;
  const level2 = level1?.[tab1]?.children;
  const level3 = level2?.[tab2]?.children;

  // const rows =
  //   UI_CONFIG?.[section]?.tabs?.[tab1]?.children?.[tab2]?.children?.[tab3] || 
  //   UI_CONFIG?.[section]?.tabs?.[tab1]?.children?.[tab2] ||                  
  //   [];

  const resolveRows = () => {
    const sectionData = UI_CONFIG?.[section];
    if (!sectionData) return [];

    const level1 = sectionData.tabs?.[tab1];
    if (!level1) return [];

    // ✅ CASE 1: Track Record / Knowledge Hub (array directly)
    if (Array.isArray(level1)) {
      return level1;
    }

    const level2 = level1.children?.[tab2];
    if (!level2) return [];

    // ✅ CASE 2: Rights Issue → Abridged LOO (array)
    if (Array.isArray(level2)) {
      return level2;
    }

    const level3 = level2.children?.[tab3];

    // ✅ CASE 3: Public Issue → DRHP → SME (array)
    if (Array.isArray(level3)) {
      return level3;
    }

    return [];
  };

  const rows = resolveRows();


  const resetTabs = () => {
    setTab1(null);
    setTab2(null);
    setTab3(null);
  };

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
            <h2 className="common-sec-title brandcolor">{section}</h2>

            {/* <select
            value={section}
            onChange={(e) => {
              setSection(e.target.value);
              resetTabs();
            }}
          > */}
            {/* Except first tab all 3 tabs first tab is active */}
            <select
              value={section}
              onChange={(e) => {
                const newSection = e.target.value;
                setSection(newSection);

                // Reset tabs first
                setTab1(null);
                setTab2(null);
                setTab3(null);

                // Auto-select first tab for sections other than "Offer Documents"
                if (newSection !== "Offer Documents") {
                  const firstTab = Object.keys(UI_CONFIG[newSection].tabs)[0];
                  setTab1(firstTab);

                  // If that tab has children, auto-select first child
                  const level1 = UI_CONFIG[newSection].tabs[firstTab];
                  if (level1?.children) {
                    const firstChild = Object.keys(level1.children)[0];
                    setTab2(firstChild);

                    const level2 = level1.children[firstChild];
                    if (level2?.children) {
                      const firstGrandChild = Object.keys(level2.children)[0];
                      setTab3(firstGrandChild);
                    }
                  }
                }
              }}
            >

              {Object.keys(UI_CONFIG).map((item) => (
                <option key={item}>{item}</option>
              ))}
            </select>
          </div>

          {/* Tabs */}
          {/* <Tabs items={level1} active={tab1} onClick={(v) => {
          setTab1(v); setTab2(null); setTab3(null);
        }} />

        <Tabs items={level2} active={tab2} onClick={(v) => {
          setTab2(v); setTab3(null);
        }} />

        <Tabs items={level3} active={tab3} onClick={setTab3} /> */}
          {/* LEVEL 1 TABS (always visible after dropdown) */}
          <Tabs
            items={level1}
            active={tab1}
            section={section}
            onClick={(v) => {
              setTab1(v);
              setTab2(null);
              setTab3(null);
            }}
          />

          {/* LEVEL 2 TABS (VISIBLE ONLY AFTER LEVEL 1 CLICK) */}
          {tab1 && (
            <Tabs
              items={level2}
              active={tab2}
              section={section}
              onClick={(v) => {
                setTab2(v);
                setTab3(null);
              }}
            />
          )}

          {/* LEVEL 3 TABS (VISIBLE ONLY AFTER LEVEL 2 CLICK) */}
          {tab2 && (
            <Tabs
              items={level3}
              active={tab3}
              section={section}
              onClick={setTab3}
            />
          )}


          {/* Content */}
          {/* <div className="od-content">
          {!tab1 ? (
            <p className="od-empty">Please select a tab</p>
          ) : rows.length === 0 ? (
            <p className="od-empty">No data available</p>
          ) : (
            rows.map((item) => (
              <ContentCard
                key={item.id}
                title={item.title}
                description={item.description}
                viewUrl={item.viewUrl}
                downloadUrl={item.downloadUrl}
              />
            ))
          )}
        </div> */}
          <div className="od-content">
            {/* No tab selected at all */}
            {!tab1 ? (
              <p className="od-empty">Please select a tab</p>
            ) : (
              // Check if there are children tabs
              (() => {
                const level1 = UI_CONFIG[section].tabs[tab1];
                const level2 = level1?.children?.[tab2];
                const level3 = level2?.children?.[tab3];

                // Determine if user has reached the deepest tab
                const isDeepestSelected =
                  (!level1?.children && Array.isArray(level1)) ||      // No children → data at level1
                  (level2 && !level2?.children && Array.isArray(level2)) || // No further children → data at level2
                  (level3 && Array.isArray(level3));                   // Level3 data

                if (!isDeepestSelected) {
                  return <p className="od-empty">Please select a tab</p>;
                }

                // Get the rows at the deepest level
                const rows =
                  (level3 && Array.isArray(level3) ? level3 :
                    level2 && Array.isArray(level2) ? level2 :
                      level1 && Array.isArray(level1) ? level1 :
                        []);

                // Render rows or "No data available"
                return rows.length === 0 ? (
                  <p className="od-empty">No data available</p>
                ) : (
                  rows.map((item) => (
                    <ContentCard
                      key={item.id}
                      title={item.title}
                      description={item.description}
                      content={item.content}   // if content exist than it will print
                      viewUrl={item.viewUrl}
                      downloadUrl={item.downloadUrl}
                    />
                  ))
                );
              })()
            )}
          </div>

        </div>
      </section>
    </>
  );
}

function Tabs({ items, active, onClick, section }) {
  if (!items) return null;

  //  Map dropdown sections to specific classes
  const sectionClasses = {
    "Offer Documents": "tabs-offer",
    "Track Record": "tabs-track",
    "Investor Charter & Grievance Redressal": "tabs-investor",
    "Knowledge Hub": "tabs-knowledge"
  };

  const additionalClass = sectionClasses[section] || "";

  return (
    <div className={`od-tabs ${additionalClass}`}>
      {Object.keys(items).map((tab) => (
        <button
          key={tab}
          className={`od-tab ${tab === active ? "active" : ""}`}
          onClick={() => onClick(tab)}
        >
          {tab}
        </button>
      ))}
    </div>
  );
}

function ContentCard({ title, description, content, viewUrl, downloadUrl }) {
  const [isOpen, setIsOpen] = React.useState(false);

  // Render content directly (no accordion)
  if (content) {
    return (
      <div className="od-card">
        {title && <h4>{title}</h4>}
        <div className="custom-content">{content}</div>
      </div>
    );
  }

  // Render description as accordion
  if (description) {
    console.log(description, 'descipto');

    return (
      <div className="od-card">
        <div
          className="od-card-header"
          onClick={() => setIsOpen(!isOpen)}
          style={{
            cursor: "pointer",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
          aria-expanded={isOpen}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              setIsOpen(!isOpen);
            }
          }}
        >
          <h4 className="odcard-title">{title}</h4>
          <span
            style={{
              transform: isOpen ? "rotate(180deg)" : "rotate(0deg)",
              transition: "transform 0.3s",
            }}
            aria-hidden="true"
          >
           <img src={drpdwnangle}/>
          </span>
        </div>

        {isOpen && (
          <div className="od-card-body">
            {typeof description === "string" ? <p>{description}</p> : description}

            {(viewUrl || downloadUrl) && (
              <div className="od-actions">
                {viewUrl && (
                  <button onClick={() => window.open(viewUrl, "_blank")}>
                    <img src={viewicn} alt="" /> View
                  </button>
                )}
                {downloadUrl && (
                  <button onClick={() => window.open(downloadUrl, "_blank")}>
                    <img src={dwnldicn} alt="" /> Download
                  </button>
                )}
              </div>
            )}
          </div>
        )}
      </div>
    );
  }

  // Neither content nor description
  return null;
}

