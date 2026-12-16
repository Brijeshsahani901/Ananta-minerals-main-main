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
            src={`${basePath}/assets/minerals_images/critical-minerals-environmental.jpg`}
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
                    Critical Minerals Environmental Protection and the West’s
                    Geopolitical Imperative
                  </h3>

                  <p className="my-3">
                    In a November{" "}
                    <a
                      href="https://maritime-executive.com/article/us-court-rules-deep-sea-mining-approvals-violated-endangered-species-act"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      ruling
                    </a>{" "}
                    a US federal court asserted that the National Marine
                    Fisheries Service (NMFS), an agency of the US Government
                    violated the country’s Endangered Species Act (ESA) when
                    approving deep sea mining leases around Guam and Northern
                    Mariana Islands. The ruling, while a shot in the arm for
                    environmental protection causes, is likely to be a setback
                    for Washington’s policy agenda.
                  </p>

                  <p className="my-3">
                    The US has prioritised finding alternative sources of
                    critical mineral inputs away from what has been a globally
                    consolidated value chain where China dominates the supply of
                    most of these inputs. While regulation is a national
                    government’s prerogative based on its national interest vis
                    a vis geopolitical environment, rivalries and proclivities
                    however, these have to be balanced against other equally
                    important prerogatives such as environmental protection.
                  </p>

                  <p className="my-3">
                    While there is a view in Washington that China managed to
                    pull ahead in most important high- tech or precursor input
                    domains by simply absorbing the environmental and social
                    costs for onshoring these capabilities. However, civil
                    society groups have an equally firm resolve to challenge
                    policy initiatives that as a consequence of sweeping
                    geopolitical priorities infringe on the natural resource
                    base or environmental protections in a given geographical
                    area, this is especially true for cultures and populations
                    which have an indigenous tradition not derived from
                    mainstream anglosphere culture and industrial sensitivities.
                  </p>

                  <p className="my-3">
                    The pacific islanders, native americans and inhabitants of
                    many islands under the sovereignty of anglosphere countries
                    fall in this category. The UK too which is lock-in step with
                    the US’s critical minerals push to diversify away from
                    China, also has overseas territories, and so does another US
                    North Atlantic Treaty Organisation(NATO) ally France, which
                    has a nearly vertically integrated high-tech industrial base
                    especially centered around military material production.
                  </p>

                  <p className="my-3">
                    The main pitch that most environmental protection advocacy
                    and litigant groups have against deep sea mining is its
                    potential to be highly disruptive to the flora and fauna of
                    the seabead, which would be physically rooted out as
                    automated or semi-automated implements are used to scoop up
                    polymetallic nodules containing these unrefined critical
                    mineral inputs. Furthermore, the US’s insistence on
                    conducting what its Department of War calls Freedom of
                    Navigation Patrol Operations (FONOP)s makes transits through
                    Exclusive Economic Zones (EEZ)s in contagious maritime zones
                    a flashpoint for nation states it considers revisionist to
                    the prevailing order, where its maritime force projection
                    via its navy and commerce bearing merchant marine a
                    fundamental pillar of the system.
                  </p>

                  <p className="my-3">
                    However, not all countries react favourably or consider
                    these FONOPs to be benign and often engage in either
                    diplomatic, legal or constabulary controversies with
                    Washington, none have resulted in a real conflict. While
                    skirmishes and collisions are a hazard at offshore
                    infrastructure sites, incidents related to their physical
                    security especially in EEZs has not led to what can be
                    characterised as a state against state conflict in the 21st
                    century. However, as resource scarcity has long been
                    projected as a lever of state policy as evident from the
                    wars in the previous centuries including the Imperial
                    Japanese dependence on fossil fuels during the second world
                    war putting it on a direct confrontational path with the US,
                    the same pattern can repeat with just one embargo and just
                    one aggressive or overzealous action by a constrained state
                    against an established source of a globally scarce critical
                    mineral commodity input.
                  </p>

                  <p className="my-3">
                    It is almost certain that under conditions involving a full
                    scale conflict such as the one in Ukraine, environmental
                    protection laws and civil society oversight and litigations
                    would take a back seat to much more immediate national
                    security needs, as track record of history and statecraft
                    shows us, and the US and its Group of Seven (G7) allies will
                    not be an exception to it.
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
