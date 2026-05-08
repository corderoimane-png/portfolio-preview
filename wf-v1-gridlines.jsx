/* global React */

// Shared SVG defs for sketchy filter — mounted once at root
const SketchDefs = () =>
<svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
    <defs>
      <filter id="wobble">
        <feTurbulence type="fractalNoise" baseFrequency="0.018" numOctaves="2" seed="3" />
        <feDisplacementMap in="SourceGraphic" scale="1.6" />
      </filter>
    </defs>
  </svg>;


// Section header used by several variants
const SecRule = ({ num, title }) =>
<div className="secrule">
    <span className="num">{num}</span>
    <span className="ttl">{title}</span>
    <span className="line" />
  </div>;


// Annotation arrow doodle
const ArrowDoodle = ({ d = "M2,2 C 18,8 28,18 44,28", flip }) =>
<svg width="60" height="36" viewBox="0 0 60 36" style={{ transform: flip ? "scaleX(-1)" : "none", width: "66px" }}>
    <path d={d} stroke="currentColor" strokeWidth="1.4" fill="none" strokeLinecap="round" />
    <path d="M40,24 L46,30 L38,32" stroke="currentColor" strokeWidth="1.4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
  </svg>;


// Tiny circle bullet
const Dot = ({ filled = true, size = 10, color = "var(--ink)" }) =>
<span style={{
  width: size, height: size, borderRadius: "50%",
  border: `1.5px solid ${color}`,
  background: filled ? color : "transparent",
  display: "inline-block", flexShrink: 0
}} />;


// =============================================================
// V1 — "GRIDLINES"  Editorial magazine grid, 12-col asymmetric
// =============================================================
function WireframeV1() {
  return (
    <div className="wf" style={{ paddingTop: 32 }}>
      <SketchDefs />

      {/* Sticky-style top nav */}
      <div className="spread" style={{ marginBottom: 36 }}>
        <div className="row gap-8" style={{ alignItems: "center" }}>
          <div className="sketch-thick" style={{ width: 36, height: 36, display: "grid", placeItems: "center", fontFamily: "Fraunces, serif", fontWeight: 600 }}>IC</div>
          <div className="col" style={{ lineHeight: 1.1 }}>
            <span className="sans" style={{ fontSize: 13, fontWeight: 600 }}>Imane Cordero</span>
            <span className="label" style={{ fontSize: 10 }}>portfolio · 2026</span>
          </div>
        </div>
        <div className="topnav" style={{ width: 540 }}>
          <span><span className="dot" />intro</span>
          <span className="muted">about</span>
          <span className="muted">work</span>
          <span className="muted">process</span>
          <span className="muted">contact</span>
          <span className="btn" style={{ padding: "4px 12px", fontSize: 12 }}>résumé ↗</span>
        </div>
      </div>

      {/* 01 IDENTITY ============================================== */}
      <div className="grid12" style={{ marginTop: 12, position: "relative" }}>
        <div style={{ gridColumn: "1 / span 1" }} className="secnum">01 / id</div>

        <div style={{ gridColumn: "2 / span 7" }}>
          <div className="label" style={{ marginBottom: 18 }}>UX/UI Designer &amp; Product Owner — Madrid · remote</div>
          <h1 className="display" style={{ fontSize: 132, margin: 0 }}>
            Imane<br />
            <span className="display-italic accent-ink">Cordero</span><span className="hand" style={{ fontSize: 60, color: "var(--ink)" }}>.</span>
          </h1>
          <p className="sans" style={{ fontSize: 22, lineHeight: 1.35, maxWidth: 560, marginTop: 28, fontWeight: 300 }}>
            Designing intuitive digital experiences through{" "}
            <em className="accent-ink" style={{ fontStyle: "normal", fontFamily: "Fraunces, serif", fontWeight: 400 }}>strategy</em>,{" "}
            systems thinking, and human-centered design.
          </p>
          <div className="row gap-12" style={{ marginTop: 28 }}>
            <span className="btn primary">↓ See selected work</span>
            <span className="btn">imane@cordero.studio</span>
          </div>
        </div>

        <div style={{ gridColumn: "10 / span 3", position: "relative" }}>
          <div className="ph blob" style={{ width: 220, height: 260, marginLeft: "auto" }}>
            <span>portrait · 4:5</span>
          </div>
          <div className="anno" style={{ top: 270, right: 0, color: "var(--accent)" }}>
            <ArrowDoodle d="M50,2 C 36,12 24,18 6,30" />
            soft animated blob; subtle rotate on scroll
          </div>
          <div className="row gap-8" style={{ marginTop: 80, justifyContent: "flex-end", flexWrap: "wrap" }}>
            <span className="pill">8 yrs · product</span>
            <span className="pill">currently @ Telefónica</span>
          </div>
        </div>
      </div>

      {/* 02 ABOUT ================================================== */}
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
          ["08+", "years designing"],
          ["5", "industries"],
          ["20+", "products shipped"],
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

      {/* 03 EXPERIENCE — timeline ================================= */}
      <SecRule num="03" title="experience / timeline" />
      <div className="grid12" style={{ position: "relative" }}>
        <div style={{ gridColumn: "1 / span 12" }}>
          {[
          { yr: "2023 — now", role: "Senior Product Designer", co: "Telefónica · Innovation Lab", sum: "Leading design for B2B AI tooling. Owning the design system and 4 squads.", open: true },
          { yr: "2021 — 2023", role: "UX Lead", co: "Fintonic", sum: "End-to-end onboarding redesign. +38% activation, -22% support load." },
          { yr: "2019 — 2021", role: "Product Designer", co: "Glovo", sum: "Courier-side experience; mapped the operator console from 0→1." },
          { yr: "2017 — 2019", role: "Junior UX Designer", co: "BBVA Next", sum: "Design ops + research support across retail banking." }].
          map((r, i) =>
          <div key={i} style={{ display: "grid", gridTemplateColumns: "120px 1fr 24px", gap: 24, alignItems: "start", padding: "20px 0", borderTop: i === 0 ? "none" : "1.5px solid var(--ink)" }}>
              <div className="mono" style={{ fontSize: 12, paddingTop: 6 }}>{r.yr}</div>
              <div>
                <div className="row gap-12" style={{ alignItems: "baseline" }}>
                  <div className="display" style={{ fontSize: 30 }}>{r.role}</div>
                  <div className="muted small">— {r.co}</div>
                </div>
                <div className="sans muted" style={{ fontSize: 14, marginTop: 4 }}>{r.sum}</div>
                {r.open &&
              <div className="sketch" style={{ marginTop: 14, padding: "14px 16px", background: "var(--paper-2)" }}>
                    <div className="grid12" style={{ gap: 24 }}>
                      <div style={{ gridColumn: "span 5" }}>
                        <div className="label" style={{ marginBottom: 6 }}>Responsibilities</div>
                        <ul className="sans small muted" style={{ margin: 0, paddingLeft: 16 }}>
                          <li>Design system governance, 80+ components</li>
                          <li>0→1 AI ops console for internal teams</li>
                          <li>Hiring &amp; mentoring 3 designers</li>
                        </ul>
                      </div>
                      <div style={{ gridColumn: "span 4" }}>
                        <div className="label" style={{ marginBottom: 6 }}>Outcomes</div>
                        <ul className="sans small muted" style={{ margin: 0, paddingLeft: 16 }}>
                          <li>+41% task completion in console v2</li>
                          <li>NPS +18 over 2 quarters</li>
                          <li>System adoption: 4 → 11 squads</li>
                        </ul>
                      </div>
                      <div style={{ gridColumn: "span 3" }}>
                        <div className="label" style={{ marginBottom: 6 }}>Stack</div>
                        <div className="row gap-8" style={{ flexWrap: "wrap" }}>
                          {["Figma", "Tokens", "Storybook", "Jira", "Dovetail"].map((t) => <span key={t} className="pill" style={{ padding: "3px 9px", fontSize: 11 }}>{t}</span>)}
                        </div>
                      </div>
                    </div>
                  </div>
              }
              </div>
              <div className="muted center" style={{ fontFamily: "JetBrains Mono", fontSize: 18, paddingTop: 4 }}>
                {r.open ? "−" : "+"}
              </div>
            </div>
          )}
        </div>
        <div className="anno" style={{ top: 230, left: -40, transform: "rotate(-90deg)", transformOrigin: "left top", color: "var(--accent)" }}>
          ← year-rail aligned to baseline grid
        </div>
      </div>

      {/* 04 SKILLS ================================================ */}
      <SecRule num="04" title="capabilities &amp; tools" />
      <div className="grid12">
        <div style={{ gridColumn: "1 / span 7" }}>
          <div className="display" style={{ fontSize: 30, marginBottom: 18 }}>How I work</div>
          <div className="row gap-8" style={{ flexWrap: "wrap", maxWidth: 560 }}>
            {[
            ["UX Research", true], ["Product Strategy", true], ["UI Design", false], ["Design Systems", true],
            ["Prototyping", false], ["Agile / PO", false], ["Facilitation", false], ["User Testing", false],
            ["Service Blueprints", false], ["Workshops", false], ["Information Architecture", false]].
            map(([t, on]) =>
            <span key={t} className="pill" style={on ? { background: "var(--accent)", color: "var(--paper)", borderColor: "var(--accent)" } : {}}>{t}</span>
            )}
          </div>
        </div>
        <div style={{ gridColumn: "9 / span 4" }}>
          <div className="display" style={{ fontSize: 30, marginBottom: 18 }}>Tools</div>
          <div className="col gap-8">
            {[["Figma", "daily"], ["Jira", "daily"], ["Notion", "daily"], ["FigJam", "weekly"], ["Miro", "weekly"], ["Adobe CC", "monthly"]].map(([t, freq]) =>
            <div key={t} className="spread" style={{ borderBottom: "1px dashed var(--ink-faint)", paddingBottom: 6 }}>
                <span className="sans" style={{ fontSize: 15 }}>{t}</span>
                <span className="label">{freq}</span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* 05 PROJECTS — alternating L/R ============================ */}
      <SecRule num="05" title="selected work / 03 of 12" />
      <div className="col gap-32" style={{ marginTop: 8 }}>
        {[
        { idx: "01", title: "Lumen Console", type: "B2B SaaS · Internal", role: "Lead Designer", impact: "Re-imagined the operator console for a fintech ops team. -34% time-to-resolve.", flip: false, open: true },
        { idx: "02", title: "Vega Onboarding", type: "Consumer · Mobile", role: "UX + PO", impact: "Onboarding flow that respects messy realities. +38% activation, halved drop-off.", flip: true },
        { idx: "03", title: "Atlas Design System", type: "Platform / DS", role: "DS Lead", impact: "A token-driven system that 11 squads ship from. 80+ components, 4 themes.", flip: false }].
        map((p, i) =>
        <div key={i} className="grid12" style={{ alignItems: "start" }}>
            {!p.flip &&
          <>
                <div style={{ gridColumn: "1 / span 6" }} className="ph">
                  <span>{p.title} · 16:10 hero</span>
                </div>
                <div style={{ gridColumn: "8 / span 5" }}>
                  <div className="mono small muted">project · {p.idx}</div>
                  <div className="display" style={{ fontSize: 38, marginTop: 6 }}>{p.title}</div>
                  <div className="label" style={{ marginTop: 6 }}>{p.type} — {p.role}</div>
                  <p className="sans" style={{ fontSize: 16, lineHeight: 1.5, marginTop: 12, color: "var(--ink-soft)" }}>{p.impact}</p>
                  <div className="row gap-8" style={{ marginTop: 14, flexWrap: "wrap" }}>
                    {["Research", "Systems", "B2B", "2024"].map((t) => <span key={t} className="pill" style={{ padding: "3px 10px", fontSize: 11 }}>{t}</span>)}
                  </div>
                  <div className="row gap-12" style={{ marginTop: 18 }}>
                    <span className="btn">read case study →</span>
                    <span className="btn" style={{ borderStyle: "dashed" }}>↗ live</span>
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
                    {["Mobile", "Onboarding", "2023"].map((t) => <span key={t} className="pill" style={{ padding: "3px 10px", fontSize: 11 }}>{t}</span>)}
                  </div>
                  <div className="row gap-12" style={{ marginTop: 18 }}>
                    <span className="btn">read case study →</span>
                  </div>
                </div>
                <div style={{ gridColumn: "7 / span 6" }} className="ph">
                  <span>{p.title} · 16:10 hero</span>
                </div>
              </>
          }

            {/* Expanded case-study scaffold for p.open */}
            {p.open &&
          <div style={{ gridColumn: "1 / span 12", marginTop: 18 }} className="sketch-dash">
                <div style={{ padding: "20px 22px" }}>
                  <div className="row gap-32" style={{ alignItems: "baseline", marginBottom: 14 }}>
                    <div className="label">expanded case study</div>
                    <div className="muted small">⌃ collapse</div>
                  </div>
                  <div className="grid12" style={{ gap: 20 }}>
                    {[
                ["Problem", "Ops team juggling 6 disconnected tools."],
                ["Process", "Diary studies, shadowing, journey map, 18 prototypes."],
                ["Research", "12 ops, 4 leads, 2 weeks of fly-on-the-wall."],
                ["Solution", "Single console · context-aware · keyboard-first."],
                ["Outcomes", "-34% TTR · +22 NPS · adopted org-wide."],
                ["Reflection", "System work pays compounding interest."]].
                map(([h, b]) =>
                <div key={h} style={{ gridColumn: "span 4" }}>
                        <div className="label" style={{ marginBottom: 4 }}>{h}</div>
                        <div className="sans small muted">{b}</div>
                      </div>
                )}
                  </div>
                  <div className="row gap-16" style={{ marginTop: 18 }}>
                    <div className="ph" style={{ width: 220, height: 130 }}><span>wireframe</span></div>
                    <div className="ph" style={{ width: 220, height: 130 }}><span>prototype</span></div>
                    <div className="ph" style={{ width: 220, height: 130 }}><span>final UI</span></div>
                    <div className="sketch" style={{ flex: 1, padding: 14, background: "var(--paper-2)" }}>
                      <div className="label" style={{ marginBottom: 6 }}>Quote</div>
                      <div className="hand" style={{ fontSize: 18, lineHeight: 1.3 }}>
                        “Imane brought the team a calm we hadn't had in a year.” — VP Ops
                      </div>
                    </div>
                  </div>
                </div>
              </div>
          }
          </div>
        )}
      </div>

      {/* 06 PROCESS =============================================== */}
      <SecRule num="06" title="process" />
      <div className="row" style={{ gap: 0, alignItems: "stretch" }}>
        {[
        ["Discover", "listen, observe, frame"],
        ["Define", "pick the real problem"],
        ["Prototype", "make to think"],
        ["Validate", "test on the cheap"],
        ["Deliver", "ship + measure"]].
        map(([t, sub], i, arr) =>
        <React.Fragment key={t}>
            <div className="col" style={{ flex: 1, padding: "18px 14px", borderTop: "1.5px solid var(--ink)", borderBottom: "1.5px solid var(--ink)" }}>
              <div className="mono small muted">0{i + 1}</div>
              <div className="display" style={{ fontSize: 26, marginTop: 8 }}>{t}</div>
              <div className="sans small muted" style={{ marginTop: 6 }}>{sub}</div>
            </div>
            {i < arr.length - 1 &&
          <div className="center" style={{ width: 26, fontFamily: "JetBrains Mono", fontSize: 18 }}>→</div>
          }
          </React.Fragment>
        )}
      </div>

      {/* 07 CONTACT =============================================== */}
      <SecRule num="07" title="contact" />
      <div className="grid12" style={{ paddingTop: 8 }}>
        <div style={{ gridColumn: "1 / span 8" }}>
          <div className="display" style={{ fontSize: 88, lineHeight: 1, marginBottom: 16 }}>
            Let's build<br />
            <span className="display-italic accent-ink">thoughtful</span> things.
          </div>
          <div className="row gap-12" style={{ marginTop: 16, alignItems: "center" }}>
            <span className="btn accent">imane@cordero.studio</span>
            <span className="btn">linkedin / imanecordero</span>
            <span className="btn" style={{ borderStyle: "dashed" }}>↓ résumé.pdf</span>
          </div>
        </div>
        <div style={{ gridColumn: "10 / span 3" }}>
          <div className="label" style={{ marginBottom: 8 }}>Currently</div>
          <div className="sans small">Selectively booking projects — Q3 2026 onwards.</div>
          <div className="row gap-8" style={{ marginTop: 14 }}>
            <Dot color="var(--accent)" /> <span className="small">Available for advisory</span>
          </div>
        </div>
      </div>

      {/* footer */}
      <div className="spread" style={{ marginTop: 56, paddingTop: 16, borderTop: "1.5px solid var(--ink)" }}>
        <span className="label">© Imane Cordero · 2026</span>
        <span className="label">designed in figma · built in framer</span>
        <span className="label">↑ back to top</span>
      </div>
    </div>);

}

Object.assign(window, { WireframeV1, SketchDefs, SecRule, ArrowDoodle, Dot });