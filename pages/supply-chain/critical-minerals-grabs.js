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
            src={`${basePath}/assets/minerals_images/Critical Minerals Grab Center Stage.jpg`}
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
                    Critical Minerals Grab Center Stage for India at ASEAN, East
                    Asia and Quad summit
                  </h3>

                  <p className="my-3">
                    In what is a modern feat of goal oriented diplomacy, Indian
                    Prime Minister Narendra Modi participated in the twenty
                    third ASEAN-India Summit, the twenty first East Asia Summit
                    (EAS), and the Quad Leaders's Summit in Manila, Philippines,
                    between November 16–17, 2026.
                  </p>

                  <p className="my-3">
                    At the ASEAN Summit PM Modi{" "}
                    <a
                      href="https://www.pib.gov.in/PressReleaseDetail.aspx?PRID=2337360&reg=21&lang=1#:~:text=Prime%20Minister%27s%20Office.%20Prime%20Minister%20participates%20in,President%20of%20the%20Republic%20of%20the%20Philippines."
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      formally proposed
                    </a>{" "}
                    “cooperation on mining and critical minerals”. The strategic
                    importance of critical minerals value chains and adjacent
                    sectors is well understood globally, especially in the ASEAN
                    region, where several countries and their economies are
                    active contributors to the extraction of critical mineral
                    ore and its downstream processing inputs in various forms. A
                    key step before any actionable steps can be laid out the
                    first policy synchornisation step is to find commonalities
                    between national and multilateral frameworks. In the
                    official readout, India’s articulated framing connects the
                    proposed critical minerals cooperation with India’s own
                    Viksit Bharat 2047 goal and framework and the multilateral
                    grouping’s own ASEAN Community Vision 2045. At the
                    subsequent, East Asia Summit, the{" "}
                    <a
                      href="https://www.mea.gov.in/bilateral-documents?dtl/41960/East_Asia_Summit_Declaration_on_Navigating_our_Future_Together_Stability_and_Renewal"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      official readout
                    </a>{" "}
                    of the summit declaration also featured, supply chain
                    resilience especially in the context of inputs meant for
                    minerals.
                  </p>

                  <p className="my-3">
                    Perhaps to top it all off, US President Donald Trump also{" "}
                    <a
                      href="https://asia.nikkei.com/politics/international-relations/indo-pacific/trump-meets-quad-leaders-says-4-nations-agree-on-critical-mineral-deals"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      revealed
                    </a>{" "}
                    that all four Quad countries had also agreed on a Critical
                    Minerals agreement of their own. Announced by Trump at the
                    Quad summit on the sidelines of the ASEAN summit in Manila,
                    Philippines, the cooperation with like minded partners of
                    the Quad, i.e. the US, Japan and Australia is equally if not
                    more important than cooperation with the regional powers of
                    the ASEAN bloc.
                  </p>

                  <p className="my-3">
                    The strategic and economic logic of these overlapping forums
                    and agreements is sound, as most of the countries and
                    industries involved have broad exposure both in terms of
                    investment as well as supply chains across geographies and
                    partners in them.
                  </p>

                  <p className="my-3">
                    The pain point for all involved, is the prevalence of
                    coercion in supply of critical minerals inputs based on the
                    geopolitical environment and the proclivities of the
                    supplier state, which if one talks about fully processed
                    inputs of critical minerals such as Rare Earths, happens to
                    be the People’s Republic of China, which has a near
                    monopolistic hold on these supplies as of November 2026.
                    However, according to a{" "}
                    <a
                      href="https://www.scmp.com/news/china/diplomacy/article/3374808/trump-claims-us-will-have-enough-rare-earths-10-months-experts-call-it-unrealistic"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      claim
                    </a>{" "}
                    by President Donald Trump at the Quad summit, it could take
                    the US less than an year to neutralise this advantage over
                    quantities Washington needs.
                  </p>

                  <p className="my-3">
                    Even if overly optimistic in the timeline, Trump and his
                    administration’s efforts towards derisking from their
                    dependence on China and in the process finding
                    complementarities and alternative sources with fellow
                    Indo-Pacific powers such as India, Japan, Australia via the
                    Quad, and additionally the UK with the AUKUS initiative.
                  </p>

                  <p className="my-3">
                    While the military dimension and the need for Rare Earth
                    Magnets will continue to be the primary strategic
                    application, the economic concerns around emerging high-tech
                    industries that are fundamental to securing commercial
                    industrial advantages, such as semiconductors, Artificial
                    Intelligence (AI), Electric Vehicles (EV)s, all of which
                    Quad and Aukus countries are keen on cooperating on with
                    each other in a layered and compartmentalised approach.
                  </p>

                  <p className="my-3">
                    However, it is also important to note that, countries such
                    as France, which was directly grieved by the{" "}
                    <a
                      href="https://www.war.gov/Topics/AUKUS/"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      AUKUS initiative
                    </a>{" "}
                    which for all intents and purposes robbed it of a potential
                    submarine sale to Australia because of it in 2021, have
                    found their own agreements to chart their own path, such as
                    the one it{" "}
                    <a
                      href="https://www.bloomberg.com/news/articles/2026-11-17/malaysia-deal-france-to-develop-critical-minerals-europe-mining"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      concluded
                    </a>{" "}
                    with Malaysia around the ASEAN summit but as a bilateral
                    Memorandum of Understanding.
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
