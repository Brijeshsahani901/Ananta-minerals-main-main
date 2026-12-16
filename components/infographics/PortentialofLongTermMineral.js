
"use client";

import React from "react";
import { Montserrat, Playfair_Display } from "@/lib/fonts";

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
});

export default function PortentialofLongTermMineral() {
  const tableData = [
    {
      country: "Japan",
      supplier: "Nouveau Monde Graphite × Panasonic Energy",
      terms:
        "2025 revised binding: 13,000 t/year active anode material for initial 7 years",
    },
    {
      country: "South Korea",
      supplier: "Elevra Lithium × LG Energy Solution",
      terms:
        "Oct 2026 binding: 240,000 dry metric tonnes of Québec spodumene concentrate over 3 years",
    },
    {
      country: "Switzerland",
      supplier:
        "Rock Tech Lithium × Transamine (Georgia Lake, Ontario)",
      terms:
        "2026 binding: up to 100,000 dry metric tonnes/year spodumene concentrate for initial 7 years; planned start 2028",
    },
    {
      country: "United Kingdom",
      supplier: "Canadian Copper × Ocean Partners UK",
      terms:
        "2026: 100% Bathurst Complex offtake rights in exchange for up to C$48m project debt",
    },
  ];

  return (
    <div
      className={`mineral-container ${montserrat.className}`}
      style={montserrat.style}
    >
      <div className="mineral-card">

        {/* Top Accent */}
        <div className="top-accent">
          <div className="red-accent"></div>
        </div>

        {/* Header */}
        <div className="mineral-content">

          <div className="mineral-header">
            <h2
              className={`mineral-title ${playfair.className}`}
              style={playfair.style}
            >
              Potential of Long-term Mineral Offtake Agreements
              with Canada: A Model for India
            </h2>
          </div>

          {/* Existing Pathway */}
          <div className="mou-section">

            <div className="mou-heading">
              INDIA'S EXISTING PATHWAY — NON-BINDING MoU
            </div>

            <p className="mou-description">
              <strong>
                E3 Lithium × Epsilon CAM (Sep 2026):
              </strong>{" "}
              Non-binding MoU for up to 5,000 t/year battery-grade
              lithium carbonate over 5 years from Clearwater,
              Alberta; final terms pending.
            </p>

          </div>

          {/* Comparison Table */}
          <div className="table-container">

            <table className="mineral-table">

              <thead>
                <tr>
                  <th>Buyer country</th>
                  <th>Canadian supplier / project</th>
                  <th>Signed terms</th>
                </tr>
              </thead>

              <tbody>
                {tableData.map((row, idx) => (
                  <tr key={idx}>
                    <td className="country-cell">
                      {row.country}
                    </td>

                    <td className="supplier-cell">
                      {row.supplier}
                    </td>

                    <td className="terms-cell">
                      {row.terms}
                    </td>
                  </tr>
                ))}
              </tbody>

            </table>

          </div>

          {/* Proposed Supply Chain */}
          <div className="supply-section">

            <div className="supply-heading">
              PROPOSED SUPPLY CHAIN
            </div>

            <div className="supply-flow">

              <div className="supply-box canada">
                Canada: separation &amp; metals (planned)
              </div>

              <div className="flow-arrow">
                <span></span>
              </div>

              <div className="supply-box india">
                India: alloy &amp; magnet production
              </div>

              <div className="flow-arrow">
                <span></span>
              </div>

              <div className="supply-box destination">
                EVs, wind turbines
              </div>

            </div>

          </div>

        </div>
      </div>

      {/* Component CSS */}
      <style jsx>{`

        .mineral-container {
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
          box-sizing: border-box;
          background: transparent;
          padding: 0;
        }

        .mineral-card {
          width: 100%;
          height: 535px;
          min-height: 535px;
          background: #f3efe5;
          color: #172238;
          overflow: hidden;
          box-sizing: border-box;
          display: flex;
          flex-direction: column;
          position: relative;
        }

        /* Top Accent */

        .top-accent {
          width: 100%;
          height: 12px;
          flex-shrink: 0;
          background: #101d34;
          position: relative;
        }

        .red-accent {
          width: 110px;
          height: 6px;
          background: #b83232;
          position: absolute;
          left: 0;
          bottom: 0;
        }

        .mineral-content {
          width: 100%;
          flex: 1;
          margin: 0 auto;
          padding: clamp(16px, 2.2vw, 34px) clamp(18px, 4vw, 64px);
          box-sizing: border-box;
          display: flex;
          flex-direction: column;
          justify-content: center;
          gap: 8px;
        }

        /* Header */

        .mineral-header {
          width: 100%;
          flex-shrink: 0;
        }

        .mineral-title {
          font-family: "Playfair Display", Georgia, serif;
          font-size: clamp(24px, 2.2vw, 40px);
          font-weight: 700;
          line-height: 1.02;
          letter-spacing: -0.5px;
          color: #172238;
          margin: 0;
        }

        /* MOU Section */

        .mou-section {
          width: 100%;
          min-height: 66px;
          background: #101d34;
          color: #ffffff;
          border-left: 6px solid #b33434;
          padding: 9px 12px;
          box-sizing: border-box;
          display: flex;
          flex-direction: column;
          justify-content: center;
          flex-shrink: 0;
        }

        .mou-heading {
          color: #e1b4b4;
          font-size: clamp(10px, 0.9vw, 14px);
          font-weight: 700;
          letter-spacing: 0.7px;
          margin-bottom: 9px;
        }

        .mou-description {
          color: #ffffff;
          font-size: clamp(10px, 0.95vw, 15px);
          line-height: 1.45;
          font-weight: 400;
          margin: 0;
        }

        /* Table */

        .table-container {
          width: 100%;
          flex-shrink: 0;
          overflow: hidden;
        }

        .mineral-table {
          width: 100%;
          border-collapse: collapse;
          table-layout: fixed;
          background: #fffefa;
          font-size: clamp(10px, 0.95vw, 15px);
          color: #343943;
        }

        .mineral-table th {
          background: #101d34;
          color: #ffffff;
          text-align: left;
          font-size: clamp(9px, 0.85vw, 13px);
          font-weight: 700;
          padding: clamp(8px, 0.8vw, 12px) clamp(5px, 0.7vw, 10px);
          line-height: 1.2;
        }

        .mineral-table th:nth-child(1),
        .mineral-table td:nth-child(1) {
          width: 17%;
        }

        .mineral-table th:nth-child(2),
        .mineral-table td:nth-child(2) {
          width: 33%;
        }

        .mineral-table th:nth-child(3),
        .mineral-table td:nth-child(3) {
          width: 50%;
        }

        .mineral-table td {
          padding: clamp(9px, 0.85vw, 13px) clamp(5px, 0.7vw, 10px);
          line-height: 1.35;
          vertical-align: middle;
          border-bottom: 1px solid #dedbd3;
          text-align: left;
          background: #fffefa;
        }

        .country-cell {
          font-weight: 700;
          color: #172238;
        }

        .supplier-cell {
          color: #45474d;
          font-weight: 400;
        }

        .terms-cell {
          color: #45474d;
          font-weight: 400;
        }

        /* Supply Chain */

        .supply-section {
          width: 100%;
          flex-shrink: 0;
          margin-top: 3px;
        }

        .supply-heading {
          color: #a23b3b;
          font-size: clamp(9px, 0.85vw, 13px);
          font-weight: 700;
          letter-spacing: 0.6px;
          margin-bottom: 4px;
        }

        .supply-flow {
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 5px;
        }

        .supply-box {
          width: 29%;
          min-height: clamp(31px, 3vw, 48px);
          height: auto;
          display: flex;
          align-items: center;
          justify-content: center;
          text-align: center;
          padding: 4px;
          box-sizing: border-box;
          font-size: clamp(10px, 0.9vw, 14px);
          font-weight: 700;
          white-space: normal;
        }

        .canada {
          background: #101d34;
          color: #ffffff;
        }

        .india {
          background: #ad3333;
          color: #ffffff;
          border: 1px solid #782323;
        }

        .destination {
          background: #fffefa;
          color: #263044;
          border: 1px solid #333d4d;
        }

        /* Arrows */

        .flow-arrow {
          flex: 1;
          height: 2px;
          min-width: 15px;
          background: #172238;
          position: relative;
        }

        .flow-arrow span {
          position: absolute;
          right: 0;
          top: -4px;
          width: 0;
          height: 0;
          border-top: 5px solid transparent;
          border-bottom: 5px solid transparent;
          border-left: 7px solid #172238;
        }

        /* Responsive */

        @media (max-width: 992px) {

          .mineral-card {
            height: auto;
            min-height: 482px;
          }

          .mineral-content {
            width: calc(100% - 40px);
            padding: 18px 0;
          }

          .mineral-title {
            font-size: clamp(22px, 3vw, 30px);
          }

        }

        @media (max-width: 650px) {

          .mineral-card {
            width: 100%;
            height: auto;
            min-height: 0;
          }

          .mineral-content {
            width: calc(100% - 24px);
            padding: 16px 0 20px;
          }

          .mineral-title {
            font-size: clamp(20px, 6vw, 25px);
          }

          .mou-description {
            font-size: 10px;
          }

          .table-container {
            overflow-x: auto;
          }

          .mineral-table {
            min-width: 600px;
          }

          .supply-flow {
            flex-wrap: wrap;
            gap: 8px;
          }

          .supply-box {
            width: 100%;
            white-space: normal;
          }

          .flow-arrow {
            flex: none;
            width: 2px;
            min-width: 0;
            height: 18px;
            margin: 0 auto;
          }

          .flow-arrow span {
            right: -4px;
            top: auto;
            bottom: 0;
            border-top: 7px solid #172238;
            border-right: 5px solid transparent;
            border-bottom: 0;
            border-left: 5px solid transparent;
          }

        }

        @media (min-width: 993px) {

          .mineral-content {
            padding: clamp(16px, 1.25vw, 24px) clamp(18px, 3vw, 48px);
            gap: 8px;
            justify-content: space-between;
          }

          .mineral-title {
            font-size: clamp(24px, 2.2vw, 30px);
          }

          .mou-section {
            min-height: 66px;
            padding: 8px 10px;
          }

          .mou-heading {
            font-size: clamp(10px, 0.75vw, 12px);
            margin-bottom: 7px;
          }

          .mou-description,
          .mineral-table {
            font-size: clamp(10px, 0.85vw, 13px);
          }

          .mineral-table th {
            font-size: clamp(9px, 0.75vw, 11px);
            padding: clamp(7px, 0.6vw, 10px) 5px;
          }

          .mineral-table td {
            padding: clamp(8px, 0.75vw, 11px) 5px;
          }

          .supply-heading {
            font-size: clamp(9px, 0.75vw, 11px);
          }

          .supply-box {
            min-height: clamp(31px, 1.8vw, 36px);
            font-size: clamp(10px, 0.85vw, 13px);
          }

        }

      `}</style>

    </div>
  );
}
