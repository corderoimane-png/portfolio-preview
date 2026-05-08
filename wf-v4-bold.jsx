/* global React */
// V4 — "BOLD RULE"  Brutalist softness · thick rules · giant numbers
// =============================================================
function WireframeV4() {
  const HR = ({ thick }) => (
    <hr style={{
      border: 0,
      borderTop: thick ? "4px solid var(--ink)" : "2px solid var(--ink)",
      margin: "0",
      filter: "url(#wobble)",
    }} />
  );

  const BigNum = ({ n }) => (
    <div className="display" style={{ fontSize: 220, lineHeight: 0.85, color: "var(--ink)", fontFamily: "Inter, sans-serif", fontWeight: 800, letterSpacing: "-0.06em" }}>
      {n}
    </div>
  );

  return (
    <div className="wf" style={{ paddingTop: 40 }}>
      {/* TOP BAR */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr auto 1fr", alignItems: "center", marginBottom: 28 }}>
        <div className="row gap-12" style={{ alignItems: "center" }}>
          <div style={{ width: 14, height: 14, background: "var(--accent)" }} />
          <span className="sans" style={{ fontSize: 14, fontWeight: 700, letterSpacing: "-0.01em" }}>IMANE CORDERO</span>
          <span className="label">/ portfolio</span>
        </div>
        <div className="row gap-24">
          {["intro","about","work","process","contact"].map((t, i) => (
            <span key={t} className="sans" style={{ fontSize: 13, fontWeight: i === 0 ? 700 : 400, color: i === 0 ? "var(--ink)" : "var(--ink-soft)" }}>{t}</span>
          ))}
        </div>
        <div className="row gap-12" style={{ justifyContent: "flex-end" }}>
          <span className="label">EST. 2017</span>
          <span className="btn" style={{ padding: "4px 10px", fontSize: 12 }}>résumé.pdf ↓</span>
        </div>
      </div>

      <HR thick />

      {/* 01 IDENTITY ============================================== */}
      <div style={{ display: "grid", gridTemplateColumns: "120px 1fr", gap: 32, padding: "36px 0", alignItems: "stretch" }}>
        <div>
          <BigNum n="01" />
          <div className="label" style={{ marginTop: 8 }}>id</div>
        </div>
        <div>
          <div className="label" style={{ marginBottom: 12 }}>UX/UI DESIGNER &amp; PRODUCT OWNER · MADRID</div>
          <h1 className="display" style={{
            fontSize: 168, lineHeight: 0.88, margin: 0,
            fontFamily: "Inter, sans-serif", fontWeight: 800, letterSpacing: "-0.05em",
          }}>
            IMANE<br/>
            CORDERO<span className="accent-ink">.</span>
          </h1>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 32, marginTop: 28, alignItems: "start" }}>
            <p className="sans" style={{ fontSize: 18, lineHeight: 1.45, fontWeight: 400, margin: 0 }}>
              Designing intuitive digital experiences through{" "}
              <span style={{ background: "var(--accent)", color: "var(--paper)", padding: "0 6px" }}>strategy</span>,
              systems thinking, and human-centered design.
            </p>
            <div className="col gap-6" style={{ alignSelf: "end" }}>
              <span className="label">currently</span>
              <span className="sans small">Senior Product Designer @ Telefónica</span>
              <span className="label" style={{ marginTop: 8 }}>contact</span>
              <span className="sans small">imane@cordero.studio</span>
            </div>
          </div>
        </div>
      </div>

      <HR thick />

      {/* 02 ABOUT ================================================= */}
      <div style={{ display: "grid", gridTemplateColumns: "120px 1fr", gap: 32, padding: "36px 0" }}>
        <div>
          <BigNum n="02" />
          <div className="label" style={{ marginTop: 8 }}>about</div>
        </div>
        <div>
          <div style={{ display: "grid", gridTemplateColumns: "1.2fr 1fr", gap: 48 }}>
            <div>
              <div className="display" style={{ fontSize: 44, lineHeight: 1.05, margin: 0, fontFamily: "Inter, sans-serif", fontWeight: 600, letterSpacing: "-0.025em" }}>
                Product-minded designer working between research, systems, &amp; delivery.
              </div>
              <p className="sans muted" style={{ fontSize: 15, lineHeight: 1.55, marginTop: 18, fontWeight: 300 }}>
                I work next to engineering and PM to ship interfaces that are clear, calm, and commercially honest — balancing what users need with what the business has to prove. Lately: design systems at scale, AI-assisted workflows, and steering 0→1 squads through ambiguity.
              </p>
            </div>
            <div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", borderTop: "2px solid var(--ink)", borderLeft: "2px solid var(--ink)" }}>
                {[
                  ["08+","yrs designing"],
                  ["05","industries"],
                  ["20+","products shipped"],
                  ["12","squads led"],
                ].map(([n, l], i) => (
                  <div key={l} style={{ borderRight: "2px solid var(--ink)", borderBottom: "2px solid var(--ink)", padding: "16px 14px", background: i === 1 ? "var(--accent)" : "var(--paper)", color: i === 1 ? "var(--paper)" : "var(--ink)" }}>
                    <div style={{ fontFamily: "Inter, sans-serif", fontWeight: 800, fontSize: 56, lineHeight: 0.9, letterSpacing: "-0.04em" }}>{n}</div>
                    <div className="label" style={{ marginTop: 10, color: i === 1 ? "var(--paper)" : "var(--ink-soft)" }}>{l}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <HR thick />

      {/* 03 EXPERIENCE — tabular thick rules ======================= */}
      <div style={{ display: "grid", gridTemplateColumns: "120px 1fr", gap: 32, padding: "36px 0" }}>
        <div>
          <BigNum n="03" />
          <div className="label" style={{ marginTop: 8 }}>experience</div>
        </div>
        <div>
          <div style={{ display: "grid", gridTemplateColumns: "120px 2fr 2fr 1fr 24px", gap: 16, padding: "8px 0", borderBottom: "2px solid var(--ink)" }} className="label">
            <span>year</span><span>role</span><span>company</span><span>region</span><span></span>
          </div>
          {[
            { yr: "2023→",  role: "Senior Product Designer", co: "Telefónica · Innovation Lab", reg: "Madrid", open: true },
            { yr: "2021–23", role: "UX Lead", co: "Fintonic", reg: "Madrid" },
            { yr: "2019–21", role: "Product Designer", co: "Glovo", reg: "Barcelona" },
            { yr: "2017–19", role: "Junior UX Designer", co: "BBVA Next", reg: "Madrid" },
          ].map((r, i) => (
            <div key={i}>
              <div style={{ display: "grid", gridTemplateColumns: "120px 2fr 2fr 1fr 24px", gap: 16, alignItems: "center", padding: "20px 0", borderBottom: "2px solid var(--ink)" }}>
                <span className="mono small">{r.yr}</span>
                <span className="display" style={{ fontSize: 24, fontFamily: "Inter, sans-serif", fontWeight: 600, letterSpacing: "-0.02em" }}>{r.role}</span>
                <span className="sans muted">{r.co}</span>
                <span className="label">{r.reg}</span>
                <span className="mono" style={{ fontSize: 18 }}>{r.open ? "–" : "+"}</span>
              </div>
              {r.open && (
                <div style={{ display: "grid", gridTemplateColumns: "120px 1fr 1fr 1fr 24px", gap: 16, padding: "20px 0", borderBottom: "2px solid var(--ink)", background: "var(--paper-2)" }}>
                  <span></span>
                  <div>
                    <div className="label" style={{ marginBottom: 6 }}>responsibilities</div>
                    <ul className="sans small muted" style={{ margin: 0, paddingLeft: 16 }}>
                      <li>Lead design across 4 squads</li>
                      <li>Own design system &amp; tokens</li>
                      <li>Mentor 3 designers</li>
                    </ul>
                  </div>
                  <div>
                    <div className="label" style={{ marginBottom: 6 }}>outcomes</div>
                    <ul className="sans small muted" style={{ margin: 0, paddingLeft: 16 }}>
                      <li>+41% task completion</li>
                      <li>NPS +18 in 2 quarters</li>
                      <li>Adoption 4 → 11 squads</li>
                    </ul>
                  </div>
                  <div>
                    <div className="label" style={{ marginBottom: 6 }}>stack</div>
                    <div className="row gap-6" style={{ flexWrap: "wrap" }}>
                      {["Figma","Tokens","Storybook","Jira","Dovetail"].map(t => (
                        <span key={t} className="pill" style={{ padding: "2px 8px", fontSize: 11 }}>{t}</span>
                      ))}
                    </div>
                  </div>
                  <span></span>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      <HR thick />

      {/* 04 SKILLS — block grid ================================== */}
      <div style={{ display: "grid", gridTemplateColumns: "120px 1fr", gap: 32, padding: "36px 0" }}>
        <div>
          <BigNum n="04" />
          <div className="label" style={{ marginTop: 8 }}>capabilities</div>
        </div>
        <div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", borderTop: "2px solid var(--ink)", borderLeft: "2px solid var(--ink)" }}>
            {[
              ["UX Research", "discovery, interviews, diary studies"],
              ["Product Strategy", "OKRs, roadmap shaping, bets"],
              ["UI Design", "type, layout, motion, visual rhythm"],
              ["Design Systems", "tokens, governance, contribution"],
              ["Prototyping", "lo-fi → coded prototypes"],
              ["Agile / PO", "backlog, refinement, ceremonies"],
              ["Facilitation", "workshops, alignment sessions"],
              ["User Testing", "moderated, unmoderated, fly-on-wall"],
            ].map(([h, sub], i) => (
              <div key={h} style={{ borderRight: "2px solid var(--ink)", borderBottom: "2px solid var(--ink)", padding: "18px 14px", minHeight: 120, background: i === 3 ? "var(--accent)" : "var(--paper)", color: i === 3 ? "var(--paper)" : "var(--ink)" }}>
                <div className="label" style={{ color: i === 3 ? "var(--paper)" : "var(--ink-soft)" }}>{String(i + 1).padStart(2, "0")}</div>
                <div className="display" style={{ fontSize: 22, marginTop: 8, fontFamily: "Inter, sans-serif", fontWeight: 600, letterSpacing: "-0.02em" }}>{h}</div>
                <div className="sans tiny" style={{ marginTop: 8, opacity: 0.85 }}>{sub}</div>
              </div>
            ))}
          </div>
          <div className="row gap-8" style={{ marginTop: 22, flexWrap: "wrap", alignItems: "center" }}>
            <span className="label" style={{ marginRight: 10 }}>tools</span>
            {["Figma","Jira","Notion","FigJam","Miro","Adobe CC","Linear","Dovetail"].map(t => (
              <span key={t} className="pill">{t}</span>
            ))}
          </div>
        </div>
      </div>

      <HR thick />

      {/* 05 WORK ================================================ */}
      <div style={{ display: "grid", gridTemplateColumns: "120px 1fr", gap: 32, padding: "36px 0" }}>
        <div>
          <BigNum n="05" />
          <div className="label" style={{ marginTop: 8 }}>selected work</div>
        </div>
        <div>
          {[
            { idx: "P-01", title: "Lumen Console", type: "B2B SaaS · Internal", role: "Lead Designer", impact: "-34% TTR · +22 NPS", open: true },
            { idx: "P-02", title: "Vega Onboarding", type: "Consumer · Mobile", role: "UX + PO", impact: "+38% activation" },
            { idx: "P-03", title: "Atlas Design System", type: "Platform · DS", role: "DS Lead", impact: "11 squads · 80+ comps" },
          ].map((p, i) => (
            <div key={p.idx} style={{ borderTop: i === 0 ? "2px solid var(--ink)" : "none", borderBottom: "2px solid var(--ink)", padding: "24px 0" }}>
              <div style={{ display: "grid", gridTemplateColumns: "60px 200px 1fr auto", gap: 24, alignItems: "center" }}>
                <span className="mono small muted">{p.idx}</span>
                <div className="ph" style={{ height: 110 }}><span>{p.title}</span></div>
                <div>
                  <div className="display" style={{ fontSize: 32, fontFamily: "Inter, sans-serif", fontWeight: 700, letterSpacing: "-0.025em" }}>{p.title}</div>
                  <div className="row gap-12" style={{ marginTop: 4 }}>
                    <span className="label">{p.type}</span>
                    <span className="label">·</span>
                    <span className="label">{p.role}</span>
                  </div>
                  <div className="sans" style={{ marginTop: 8, fontSize: 14, color: "var(--ink-soft)" }}>{p.impact}</div>
                </div>
                <span className="mono" style={{ fontSize: 22 }}>{p.open ? "–" : "+"}</span>
              </div>
              {p.open && (
                <div style={{ marginTop: 24, padding: 24, background: "var(--paper-2)", border: "2px solid var(--ink)" }}>
                  <div className="row gap-24" style={{ marginBottom: 18, alignItems: "baseline" }}>
                    <span className="label">case study · expanded</span>
                    <span className="muted small">6-month engagement · 2024</span>
                  </div>
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 24 }}>
                    {[
                      ["Problem","Ops team juggling 6 tools, drowning in tab-switching."],
                      ["Process","Diary studies, shadowing, journey mapping, 18 prototypes."],
                      ["Research","12 ops, 4 leads, 2 weeks of fly-on-the-wall observation."],
                      ["Solution","Single context-aware console, keyboard-first interactions."],
                      ["Outcomes","-34% TTR · +22 NPS · adopted across the org."],
                      ["Insight","System work pays compounding interest. Always."],
                    ].map(([h, b]) => (
                      <div key={h}>
                        <div className="label" style={{ marginBottom: 6 }}>{h}</div>
                        <div className="sans small">{b}</div>
                      </div>
                    ))}
                  </div>
                  <div className="row gap-12" style={{ marginTop: 22 }}>
                    {["wireframes","prototype","UI v2","outcomes board"].map(t => (
                      <div key={t} className="ph" style={{ flex: 1, height: 130 }}><span>{t}</span></div>
                    ))}
                  </div>
                  <div style={{ marginTop: 22, padding: "16px 18px", borderLeft: "4px solid var(--accent)", background: "var(--paper)" }}>
                    <div className="label" style={{ marginBottom: 6 }}>quote</div>
                    <div className="display" style={{ fontSize: 22, fontFamily: "Inter, sans-serif", fontWeight: 500, letterSpacing: "-0.02em", lineHeight: 1.25 }}>
                      "Imane brought the team a calm we hadn't had in a year."
                    </div>
                    <div className="sans small muted" style={{ marginTop: 6 }}>VP Operations · Lumen</div>
                  </div>
                </div>
              )}
            </div>
          ))}
          <div className="row" style={{ justifyContent: "center", marginTop: 24 }}>
            <span className="btn">view all 12 projects →</span>
          </div>
        </div>
      </div>

      <HR thick />

      {/* 06 PROCESS — giant numbers ============================ */}
      <div style={{ display: "grid", gridTemplateColumns: "120px 1fr", gap: 32, padding: "36px 0" }}>
        <div>
          <BigNum n="06" />
          <div className="label" style={{ marginTop: 8 }}>process</div>
        </div>
        <div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", borderTop: "2px solid var(--ink)" }}>
            {[
              ["Discover","listen, observe, frame the right question"],
              ["Define","name the actual problem · agree the bet"],
              ["Prototype","make to think · break things on purpose"],
              ["Validate","test cheap · with 5 humans · be wrong fast"],
              ["Deliver","ship · measure · keep an outcomes log"],
            ].map(([t, sub], i, arr) => (
              <div key={t} style={{
                padding: "24px 16px",
                borderRight: i < arr.length - 1 ? "2px solid var(--ink)" : "none",
                borderBottom: "2px solid var(--ink)",
                background: i === 2 ? "var(--accent)" : "var(--paper)",
                color: i === 2 ? "var(--paper)" : "var(--ink)",
              }}>
                <div style={{ fontFamily: "Inter, sans-serif", fontWeight: 800, fontSize: 64, letterSpacing: "-0.04em", lineHeight: 0.9 }}>0{i+1}</div>
                <div className="display" style={{ fontSize: 22, marginTop: 14, fontFamily: "Inter, sans-serif", fontWeight: 600, letterSpacing: "-0.02em" }}>{t}</div>
                <div className="sans tiny" style={{ marginTop: 8, opacity: 0.85 }}>{sub}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <HR thick />

      {/* 07 CONTACT ============================================ */}
      <div style={{ display: "grid", gridTemplateColumns: "120px 1fr", gap: 32, padding: "48px 0 24px" }}>
        <div>
          <BigNum n="07" />
          <div className="label" style={{ marginTop: 8 }}>contact</div>
        </div>
        <div>
          <div className="display" style={{
            fontSize: 132, lineHeight: 0.9,
            fontFamily: "Inter, sans-serif", fontWeight: 800, letterSpacing: "-0.05em",
          }}>
            LET'S BUILD<br/>
            <span style={{ fontStyle: "italic", fontWeight: 400, fontFamily: "Fraunces, serif" }} className="accent-ink">thoughtful</span> THINGS.
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 24, marginTop: 36, paddingTop: 24, borderTop: "2px solid var(--ink)" }}>
            <div>
              <div className="label" style={{ marginBottom: 8 }}>email</div>
              <div className="sans" style={{ fontSize: 18, fontWeight: 500 }}>imane@cordero.studio</div>
            </div>
            <div>
              <div className="label" style={{ marginBottom: 8 }}>elsewhere</div>
              <div className="sans small">linkedin / imanecordero</div>
              <div className="sans small">read.cv / imane</div>
            </div>
            <div className="row gap-12" style={{ alignItems: "flex-end", justifyContent: "flex-end" }}>
              <span className="btn">↓ résumé.pdf</span>
              <span className="btn accent">say hi →</span>
            </div>
          </div>
        </div>
      </div>

      <HR thick />
      <div className="spread" style={{ paddingTop: 16 }}>
        <span className="label">© imane cordero · 2026 · made in madrid</span>
        <span className="label">↑ back to top</span>
      </div>
    </div>
  );
}

window.WireframeV4 = WireframeV4;
