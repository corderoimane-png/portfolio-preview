/* global React */
const { SecRule, ArrowDoodle, Dot } = window;

// V5 — "REMIX" — your edit
//   • hero + nav: V2 Floating (scattered cards)
//   • about: V1 (stats grid w/ asymmetric 12-col)
//   • experience: REMOVED
//   • selected work: V1 alternating L/R, no live button,
//     each card unfolds in-place into a full case study
//   • process: V2
//   • contact: V2
// =============================================================
function WireframeV5() {
  const Card = ({ children, rot = 0, style = {}, dashed = false }) =>
  <div
    className={dashed ? "sketch-dash" : "sketch"}
    style={{
      background: "var(--paper)",
      padding: 18,
      boxShadow: "6px 6px 0 rgba(0,0,0,0.08)",
      transform: `rotate(${rot}deg)`,
      ...style
    }}>
    
      {children}
    </div>;


  // ─────────────────────────────────────────────────────────────
  // HOW TO FILL IN A PROJECT
  //   1. Replace every [TODO: …] string in the project's entry below.
  //   2. Drop images into assets/ and replace the in-JSX `.ph`
  //      placeholders inside the case-study render with
  //      <img src="assets/your-file.png" alt="…" />. The slots are
  //      labelled with TODO comments where they appear.
  //   3. Update the per-project outcome-stat cards (also TODO-marked
  //      inline in the case-study render) with real metric numbers.
  // ─────────────────────────────────────────────────────────────
  const PROJECTS = [
  {
    idx: "01",
    title: "Member Portal",
    type: "[TODO: project context — e.g. CCPA · Internal]",
    role: "Lead Designer",
    impact: "[TODO: one-line impact summary with a key metric]",
    tags: ["[TODO: tag 1]", "[TODO: tag 2]", "[TODO: tag 3]"],
    flip: false, open: true,
    year: "2026", duration: "Currently working on it",
    heroImage: "assets/CCPA Portal.jpg",
    problem: "The portal is outdated and members have a hard time finding pages and documents.",
    process: "Looked at usage data and the most common member questions and inquiries to surface the journeys that mattered.",
    solution: "[TODO: what shipped — key features separated by · ]",
    outcomes: "[TODO: measurable outcomes — metrics, adoption]",
    reflection: "[TODO: what you took away from this project]",
    quote: "[TODO: stakeholder / user quote]",
    quoteBy: "[TODO: quote attribution — name · role]",
    artefactImage: "assets/image 1.png",
    wireframeImage: "assets/CCPA Portal Wireframes.jpg"
  },
  {
    idx: "02", title: "Vega Onboarding", type: "Consumer · Mobile", role: "UX + PO",
    impact: "Onboarding flow that respects messy realities. +38% activation, halved drop-off.",
    tags: ["Mobile", "Onboarding", "2023"],
    flip: true, open: false,
    year: "2023", duration: "4 months",
    problem: "First-time users dropped 62% before the first transaction.",
    process: "5-day design sprint, 3 prototypes A/B'd, weekly usability.",
    research: "8 first-timers, 4 power users, drop-off funnel analysis.",
    solution: "Stepped onboarding with 'do it later' as a first-class option, single primary action per screen.",
    outcomes: "+38% activation · -28% support tickets · -50% drop-off at step 2.",
    reflection: "Make 'skip' beautiful. People will come back.",
    quote: "“The funnel finally felt like it was designed for humans, not for KPIs.”",
    quoteBy: "PM · Vega"
  },
  {
    idx: "03", title: "Atlas Design System", type: "Platform · DS", role: "DS Lead",
    impact: "A token-driven system that 11 squads ship from. 80+ components, 4 themes.",
    tags: ["Systems", "Tokens", "Platform"],
    flip: false, open: false,
    year: "2022→", duration: "ongoing",
    problem: "Four product surfaces, four divergent visual languages, one increasingly angry brand team.",
    process: "Audit → token spec → governance model → contribution flow.",
    research: "Cross-team interviews, component drift audit, weekly office hours.",
    solution: "Tokens-first system, governed contribution, semantic naming, dark/light/print themes.",
    outcomes: "11 squads adopted · 80+ components · -60% time to ship a screen.",
    reflection: "Governance is the product. The components are just the receipts.",
    quote: "“Atlas is the spine of how we ship now.”",
    quoteBy: "Head of Engineering"
  },
  {
    idx: "04", title: "Pulse Analytics", type: "B2B · Analytics", role: "Product Designer",
    impact: "Real-time dashboard rebuilt around the question 'what changed?'. +52% weekly active.",
    tags: ["Analytics", "Dashboards", "2023"],
    flip: true, open: false,
    year: "2023", duration: "5 months",
    problem: "Stakeholders had data fatigue — 40 charts, no story.",
    process: "Card sort, top-tasks survey, 4 prototype rounds.",
    research: "15 stakeholders across 3 BUs · weekly check-ins.",
    solution: "One headline metric · contextual delta · drill-down on demand.",
    outcomes: "+52% weekly active · -40% time-to-insight.",
    reflection: "", quote: "", quoteBy: ""
  },
  {
    idx: "05", title: "Field Companion", type: "Mobile · Logistics", role: "UX Designer",
    impact: "Offline-first companion app for field technicians. Adopted across 600+ techs.",
    tags: ["Mobile", "Offline", "2022"],
    flip: false, open: false,
    year: "2022", duration: "7 months",
    problem: "Techs in basements, no signal, paper forms re-keyed at HQ.",
    process: "Ride-alongs, contextual inquiry, 3 pilot waves.",
    research: "22 ride-alongs across 4 regions.",
    solution: "Offline-first capture · queued sync · large hit-targets · gloves-friendly.",
    outcomes: "600+ techs · -75% paper · +28 NPS from the field.",
    reflection: "", quote: "", quoteBy: ""
  }];


  return (
    <div className="wf">
      {/* === NAV (from V2) ===================================== */}
      <div className="row" style={{ justifyContent: "center", marginBottom: 28 }}>
        <div className="topnav" style={{ width: 600 }}>
          <span className="hand" style={{ fontSize: 18 }}>imane.</span>
          <span><span className="dot" /> intro</span>
          <span className="muted">about</span>
          <span className="muted">work</span>
          <span className="muted">process</span>
          <span className="muted">contact</span>
          <span className="btn accent" style={{ padding: "4px 12px", fontSize: 12 }}>say hi</span>
        </div>
      </div>

      {/* === HERO (from V2 Floating) =========================== */}
      <div className="hero-stack" style={{ position: "relative", height: 460 }}>
        <Card rot={-1.5} style={{ position: "absolute", top: 20, left: 0, width: 540 }}>
          <div className="label">001 · who</div>
          <div className="display" style={{ fontSize: 64, marginTop: 10 }}>
            Imane <span className="display-italic accent-ink">Cordero</span>
          </div>
          <div className="sans" style={{ fontSize: 16, marginTop: 8, color: "var(--ink-soft)" }}>UX/UI Designer & Product Owner · based in Toronto

          </div>
        </Card>

        <Card rot={1.6} style={{ position: "absolute", top: 80, left: 555, width: 320 }}>
          <div className="hand" style={{ fontSize: 22, lineHeight: 1.3 }}>
            "Designing intuitive digital experiences through strategy, systems thinking, and human-centered design."
          </div>
        </Card>

        <div style={{ position: "absolute", top: 0, right: 24, transform: "rotate(3deg)" }}>
          <img
            src="assets/portrait.png"
            alt="Imane"
            style={{ width: 240, height: 260, objectFit: "contain", display: "block", filter: "url(#wobble)" }}
          />
          <div className="hand small muted" style={{ textAlign: "center", marginTop: 6 }}>— mid-laugh, 2025</div>
        </div>

        <Card rot={-2.2} style={{ position: "absolute", top: 280, left: 70, width: 200, padding: "12px 16px" }}>
          <div className="row gap-8" style={{ alignItems: "center" }}>
            <Dot color="var(--accent)" />
            <span className="sans small">currently available</span>
          </div>
        </Card>

        <Card rot={2} style={{ position: "absolute", top: 290, left: 320, width: 220, padding: "12px 16px" }}>
          <div className="sans small">↓ scroll, or</div>
          <div className="row gap-8" style={{ marginTop: 6 }}>
            <span className="btn primary" style={{ padding: "6px 12px", fontSize: 12 }}>see work</span>
            <span className="btn" style={{ padding: "6px 12px", fontSize: 12 }}>email</span>
          </div>
        </Card>

        <div className="anno" style={{ top: 200, left: 250, color: "var(--accent)" }}>
          <ArrowDoodle d="M2,32 C 18,22 30,10 50,2" />
          cards drift on cursor-parallax
        </div>
      </div>

      {/* === ABOUT (from V1) =================================== */}
      <SecRule num="02" title="about" />
      <div className="grid12">
        <div style={{ gridColumn: "2 / span 6" }}>
          <p className="sans" style={{ fontSize: 19, lineHeight: 1.5, fontWeight: 300, margin: 0 }}>
            I'm a product-minded designer who lives at the intersection of <span className="accent-ink">research, systems &amp; delivery</span>. I work closely with engineering and PM to ship interfaces that are clear, calm and commercially honest — balancing what users need with what the business has to prove.
          </p>
          <p className="sans" style={{ fontSize: 19, lineHeight: 1.5, fontWeight: 300, marginTop: 16 }}>
            Lately: design systems at scale, AI-assisted workflows, and pulling product squads through messy 0→1 work.
          </p>
        </div>
        <div style={{ gridColumn: "9 / span 4" }} className="grid12">
          {[
          ["05+", "years designing"],
          ["5", "industries"],
          ["10+", "products shipped"],
          ["12", "squads led"]].
          map(([n, l]) =>
          <div key={l} style={{ gridColumn: "span 6" }} className="sketch">
              <div style={{ padding: "16px 14px" }}>
                <div className="display" style={{ fontSize: 44 }}>{n}</div>
                <div className="label">{l}</div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* === SELECTED WORK (from V1, alternating L/R) ========== */}
      {/*    no "live" button · in-place expand to full case study */}
      <SecRule num="03" title="selected work / 03 of 12" />
      <div className="col gap-32" style={{ marginTop: 8 }}>
        {PROJECTS.map((p) =>
        <div key={p.idx} className="grid12" style={{ alignItems: "start" }}>
            {!p.flip &&
          <>
                {p.heroImage ?
              <img
                src={p.heroImage}
                alt={`${p.title} — hero`}
                style={{ gridColumn: "1 / span 6", width: "100%", aspectRatio: "16 / 10", objectFit: "cover", border: "1.5px solid var(--ink)", filter: "url(#wobble)" }} /> :


              <div style={{ gridColumn: "1 / span 6" }} className="ph">
                    <span>{p.title} · 16:10 hero</span>
                  </div>
              }
                <div style={{ gridColumn: "8 / span 5" }}>
                  <div className="mono small muted">project · {p.idx}</div>
                  <div className="display" style={{ fontSize: 38, marginTop: 6 }}>{p.title}</div>
                  <div className="label" style={{ marginTop: 6 }}>{p.type} — {p.role}</div>
                  <p className="sans" style={{ fontSize: 16, lineHeight: 1.5, marginTop: 12, color: "var(--ink-soft)" }}>{p.impact}</p>
                  <div className="row gap-8" style={{ marginTop: 14, flexWrap: "wrap" }}>
                    {p.tags.map((t) => <span key={t} className="pill" style={{ padding: "3px 10px", fontSize: 11 }}>{t}</span>)}
                  </div>
                  <div className="row gap-12" style={{ marginTop: 18 }}>
                    <span className="btn">{p.open ? "− collapse" : "read case study →"}</span>
                  </div>
                </div>
              </>
          }
            {p.flip &&
          <>
                <div style={{ gridColumn: "1 / span 5" }}>
                  <div className="mono small muted">project · {p.idx}</div>
                  <div className="display" style={{ fontSize: 38, marginTop: 6 }}>{p.title}</div>
                  <div className="label" style={{ marginTop: 6 }}>{p.type} — {p.role}</div>
                  <p className="sans" style={{ fontSize: 16, lineHeight: 1.5, marginTop: 12, color: "var(--ink-soft)" }}>{p.impact}</p>
                  <div className="row gap-8" style={{ marginTop: 14, flexWrap: "wrap" }}>
                    {p.tags.map((t) => <span key={t} className="pill" style={{ padding: "3px 10px", fontSize: 11 }}>{t}</span>)}
                  </div>
                  <div className="row gap-12" style={{ marginTop: 18 }}>
                    <span className="btn">{p.open ? "− collapse" : "read case study →"}</span>
                  </div>
                </div>
                {p.heroImage ?
              <img
                src={p.heroImage}
                alt={`${p.title} — hero`}
                style={{ gridColumn: "7 / span 6", width: "100%", aspectRatio: "16 / 10", objectFit: "cover", border: "1.5px solid var(--ink)", filter: "url(#wobble)" }} /> :


              <div style={{ gridColumn: "7 / span 6" }} className="ph">
                    <span>{p.title} · 16:10 hero</span>
                  </div>
              }
              </>
          }

            {/* === FULL CASE STUDY (in-place unfold) === */}
            {p.open &&
          <div style={{ gridColumn: "1 / span 12", marginTop: 22 }} className="sketch-dash">
                <div style={{ padding: "26px 28px" }}>
                  {/* meta strip */}
                  <div className="spread" style={{ alignItems: "baseline", marginBottom: 18 }}>
                    <div className="row gap-16" style={{ alignItems: "baseline" }}>
                      <span className="label">case study · expanded</span>
                      <span className="muted small">{p.year} · {p.duration} · {p.role}</span>
                    </div>
                    <span className="muted small">⌃ collapse</span>
                  </div>

                  {/* hero image */}
                  <div className="ph" style={{ height: 320, marginBottom: 24 }}>
                    <span>{p.title} — full-bleed key visual · 21:9</span>
                  </div>

                  {/* problem / process */}
                  <div className="grid12" style={{ gap: 24, marginBottom: 24 }}>
                    <div style={{ gridColumn: "span 6" }}>
                      <div className="label" style={{ marginBottom: 6 }}>Problem</div>
                      <div className="sans" style={{ fontSize: 14, lineHeight: 1.55, color: "var(--ink-soft)" }}>{p.problem}</div>
                    </div>
                    <div style={{ gridColumn: "span 6" }}>
                      <div className="label" style={{ marginBottom: 6 }}>Process</div>
                      <div className="sans" style={{ fontSize: 14, lineHeight: 1.55, color: "var(--ink-soft)" }}>{p.process}</div>
                    </div>
                  </div>

                  {/* artefacts row — service blueprint + supporting image */}
                  <div className="row gap-16" style={{ marginBottom: 24 }}>
                    <div className="ph" style={{ flex: 1, height: 220 }}><span>service blueprint</span></div>
                    {p.artefactImage ?
                <img
                  src={p.artefactImage}
                  alt="supporting artefact"
                  style={{ flex: 1, minWidth: 0, height: 220, objectFit: "cover", border: "1.5px solid var(--ink)", filter: "url(#wobble)" }} /> :


                <div className="ph" style={{ flex: 1, height: 220 }}><span>[TODO: supporting artefact]</span></div>
                }
                  </div>

                  {/* wireframes */}
                  <div className="label" style={{ marginBottom: 10 }}>Wireframes &amp; flows</div>
                  <div className="row gap-16" style={{ marginBottom: 28 }}>
                    {p.wireframeImage ?
                <img
                  src={p.wireframeImage}
                  alt={`${p.title} wireframes`}
                  style={{ flex: 1, minWidth: 0, height: 360, objectFit: "contain", background: "var(--paper-2)", border: "1.5px solid var(--ink)", filter: "url(#wobble)" }} /> :


                <div className="ph" style={{ flex: 1, height: 360 }}><span>[TODO: wireframes]</span></div>
                }
                  </div>

                  {/* solution narrative */}
                  <div className="grid12" style={{ gap: 24, marginBottom: 24 }}>
                    <div style={{ gridColumn: "span 5" }}>
                      <div className="label" style={{ marginBottom: 6 }}>Final solution</div>
                      <div className="display" style={{ fontSize: 24, lineHeight: 1.2, marginBottom: 10 }}>
                        {p.solution.split("·")[0]}
                      </div>
                      <div className="sans" style={{ fontSize: 14, lineHeight: 1.55, color: "var(--ink-soft)" }}>
                        {p.solution}
                      </div>
                    </div>
                    <div style={{ gridColumn: "span 7" }}>
                      <div className="ph" style={{ height: 280 }}><span>final UI · key screen</span></div>
                    </div>
                  </div>

                  {/* secondary screens */}
                  <div className="row gap-16" style={{ marginBottom: 28 }}>
                    <div className="ph" style={{ flex: 1, height: 200 }}><span>screen · empty state</span></div>
                    <div className="ph" style={{ flex: 1, height: 200 }}><span>screen · primary task</span></div>
                    <div className="ph" style={{ flex: 1, height: 200 }}><span>screen · edge case</span></div>
                  </div>

                  {/* outcomes — big numbers */}
                  <div className="label" style={{ marginBottom: 10 }}>Outcomes &amp; results</div>
                  <div className="grid12" style={{ gap: 16, marginBottom: 24 }}>
                    {[
                ["-34%", "time to resolve"],
                ["+22", "NPS lift"],
                ["100%", "ops team adoption"],
                ["6→1", "tools consolidated"]].
                map(([n, l]) =>
                <div key={l} style={{ gridColumn: "span 3" }} className="sketch">
                        <div style={{ padding: "18px 16px" }}>
                          <div className="display accent-ink" style={{ fontSize: 48, lineHeight: 1 }}>{n}</div>
                          <div className="label" style={{ marginTop: 8 }}>{l}</div>
                        </div>
                      </div>
                )}
                  </div>

                  {/* quote */}
                  <div className="grid12" style={{ gap: 24, alignItems: "stretch" }}>
                    <div style={{ gridColumn: "span 7" }} className="sketch">
                      <div style={{ padding: "20px 22px", background: "var(--paper-2)" }}>
                        <div className="label" style={{ marginBottom: 8 }}>insight</div>
                        <div className="hand" style={{ fontSize: 22, lineHeight: 1.3, marginBottom: 8 }}>
                          {p.quote}
                        </div>
                        <div className="sans small muted">— {p.quoteBy}</div>
                      </div>
                    </div>
                    <div style={{ gridColumn: "span 5" }}>
                      <div className="label" style={{ marginBottom: 6 }}>Reflection</div>
                      <div className="sans" style={{ fontSize: 14, lineHeight: 1.55, color: "var(--ink-soft)" }}>{p.reflection}</div>
                      <div className="row gap-12" style={{ marginTop: 18 }}>
                        <span className="btn">↑ collapse</span>
                        <span className="btn" style={{ borderStyle: "dashed" }}>next case →</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
          }
          </div>
        )}
      </div>

      {/* === PROCESS (from V2 — connected drifting cards) ===== */}
      <SecRule num="04" title="process" />
      <div className="row process-row" style={{ alignItems: "center" }}>
        {[
        ["Discover", "listen, frame", -1.2],
        ["Define", "name the problem", 0.8],
        ["Prototype", "make to think", -0.8],
        ["Validate", "test cheap", 1.4],
        ["Deliver", "ship + measure", -0.6]].
        map(([t, sub, rot], i, arr) =>
        <React.Fragment key={t}>
            <Card rot={rot} style={{ flex: 1, padding: "14px 14px" }}>
              <div className="mono tiny muted">step {i + 1}</div>
              <div className="display" style={{ fontSize: 22, marginTop: 6 }}>{t}</div>
              <div className="hand small muted" style={{ marginTop: 4 }}>{sub}</div>
            </Card>
            {i < arr.length - 1 &&
          <span className="hand" style={{ padding: "0 4px", fontSize: 22, color: "var(--accent)" }}>→</span>
          }
          </React.Fragment>
        )}
      </div>

      {/* === CONTACT (from V2 — single big card) ============== */}
      <SecRule num="05" title="contact" />
      <Card rot={-0.4} style={{ padding: 30 }}>
        <div className="row" style={{ alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 24 }}>
          <div style={{ flex: 1 }}>
            <div className="display" style={{ fontSize: 60, lineHeight: 1 }}>
              Let's build <span className="display-italic accent-ink">thoughtful</span>
              <br />things together.
            </div>
            <div className="sans muted" style={{ marginTop: 12, fontSize: 14 }}>
              Replies within 48h · open to product, advisory, &amp; long collabs
            </div>
          </div>
          <div className="col gap-12" style={{ minWidth: 280 }}>
            <span className="btn accent">imane@cordero.studio</span>
            <span className="btn">linkedin / imanecordero</span>
            <span className="btn" style={{ borderStyle: "dashed" }}>↓ résumé.pdf</span>
          </div>
        </div>
      </Card>

      <div className="spread" style={{ marginTop: 40 }}>
        <span className="hand muted" style={{ fontSize: 18 }}>made with care · 2026</span>
        <span className="label">↑ top</span>
      </div>
    </div>);

}

window.WireframeV5 = WireframeV5;