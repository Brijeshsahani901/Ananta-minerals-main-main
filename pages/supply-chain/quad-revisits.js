import Layout from "@/components/layout/Layout";
import { motion } from "framer-motion";
import { Card, Badge } from "react-bootstrap";
import { FaUserCircle } from "react-icons/fa";

export default function IndiaCanadaCEPA() {
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

  return (
    <Layout>
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="blog-details-area fit-content-height"
      >
        {/* Full-width image */}
        <div style={{ width: "100%", background: "#f5f5f5", margin: "0px 0" }}>
          <img
            src={`${basePath}/assets/minerals_images/quad-revisits.jpg`}
            alt="About"
            style={{
              width: "100%",
              height: "60vh",
              display: "block",
              objectFit: "cover",
            }}
          />
        </div>

        {/* Main content */}
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-xl-12 col-lg-10">
              <div style={{ marginTop: "30px" }}>
                <div
                  className="p-4"
                  style={{
                    borderRadius: "5px",
                    backgroundColor: "#fff",
                  }}
                >
                  <h3 className="my-3">
                    The Quad revisits critical minerals and high tech
                    cooperation at G20
                  </h3>

                  <p className="my-3">
                    On October 31, 2026, at the sidelines of a G20 foreign
                    ministers meeting in the US’s Atlanta, the foreign ministers
                    of Quad countries, India, Japan, Australia and the US met
                    for an impromptu interaction. According to a{" "}
                    <a
                      href="https://www.state.gov/releases/office-of-the-spokesman/2026/10/quad-joint-press-release-on-economic-prosperity-and-security/"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      media note
                    </a>{" "}
                    by the US State Department containing a readout of the
                    meeting during the interaction, the area of cooperation on
                    which a consensus emerged for furthering mutual technical
                    aid for expanding “access to trusted” Artificial
                    Intelligence (AI) “across the Indo-Pacific”. The US,
                    particularly singled out its provision of a $10 million
                    grant for promotion of infrastructure to be setup in India
                    and ASEAN countries as a major step towards achieving the
                    mutual goal of expanded access to trusted AI.
                  </p>

                  <p className="my-3">
                    The source of the critical minerals in these geographies
                    apart from the conventional ore processing route is supposed
                    to be from “recycling value chains”, also sometimes called
                    urban mining, through which scrap material from landfills
                    can be repurposed into critical mineral inputs for
                    industries.
                  </p>

                  <p className="my-3">
                    The US under the Trump administration has championed several
                    high tech sectors, which are all interdependent because of
                    the logic of supply and demand of inputs under initiatives
                    such as the Quad AI accelerator and Pax Silica, the
                    Republican party’s loss of mid-term elections and the
                    control of US Congress is likely to curtail some of
                    President Trump and his administration’s ability to pursue
                    similar initiatives.
                  </p>

                  <p className="my-3">
                    While there is bipartisan consensus in the US to protect
                    Washington’s advantages in bleeding edge technologies, the
                    Democratic party which is now in control of the house is
                    much more likely to prioritise domestic concerns around
                    proliferation of data centers and the financial speculation
                    in the circular AI economy whereby frontier AI labs,
                    chipmakers and IT giants all prop-up demand for each other
                    through interconnected supply and demand contracts limited
                    between a handful of firms.
                  </p>

                  <p className="my-3">
                    Despite the electoral setback, US President Donald Trump is
                    also expected to host a heads of state Quad summit as well
                    as the ASEAN and East Asian Summits in the near future,
                    where his agenda is likely to center around the same three
                    main pillars of semiconductors, AI and critical minerals
                    cooperation.
                  </p>

                  <p className="my-3">
                    Japan, for its part, also intends to host a Quad meeting
                    focused on international financial aid between the member
                    countries on November 18, while the meeting will be
                    generally focused on trade ties, it will inevitably also
                    focus on high tech cooperation including semiconductors, AI
                    and critical minerals.
                  </p>

                  <p className="my-3">
                    Furthermore, downstream commercial cooperation involving
                    both government and corporate players will likely proceed on
                    its own initiative, with companies and capital finding their
                    way to lucrative markets in the developing parts of what the
                    US terms the “like minded” partners in the Indo-Pacific. The
                    newly formed Quad Business Leaders's Forum is likely to
                    become the unifying stage for critical minerals processing
                    and refining investment.
                  </p>

                  <p className="my-3">
                    Resilience of existing supply chains for critical mineral
                    inputs as well as streamlining their transport and supply
                    over the vast and complex geographies of the Indo-Pacific is
                    also likely to become a key area of cooperation among the
                    Quad partners and their government and corporate entities
                    downstream from policy making circles.
                  </p>

                  <p style={{ color: "#686868" }}>
                    Copyright ©️ 2025 by Ananta Aspen Centre
                    <br />
                    This text is protected by copyright and may not be
                    reproduced, distributed, or modified without permission
                  </p>

                  <Card
                    className="d-flex flex-column flex-md-row gap-4 p-4 mt-5 shadow-sm"
                    style={{
                      backgroundColor: "#fff6f6",
                      borderRadius: "10px",
                    }}
                  >
                    {/* Author Icon */}
                    <img
                      src={`${basePath}/assets/img/aditya-pareek.jpeg`}
                      alt="Aditya Pareek"
                      width={100}
                      height={100}
                      style={{
                        borderRadius: "50%",
                        objectFit: "cover",
                        boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
                        flexShrink: 0,
                      }}
                    />
                    {/* Text Content */}
                    <div style={{ flex: 1 }}>
                      <div className="d-flex align-items-center mb-3 gap-2">
                        <h5 className="mb-0 fw-semibold text-dark">
                          Aditya Pareek
                        </h5>
                        <Badge bg="success" pill>
                          Author
                        </Badge>
                      </div>

                      <p className="text-muted" style={{ lineHeight: 1.6 }}>
                        Aditya Pareek is a consultant with the Ananta Aspen
                        Centre, he studies the intersection of technology and
                        geopolitics and specialises on the affairs of the former
                        Soviet space.
                      </p>
                    </div>
                  </Card>
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.section>
    </Layout>
  );
}
