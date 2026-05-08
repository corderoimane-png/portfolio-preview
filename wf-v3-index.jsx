/* global React */
const { Dot: WfDot } = window;
// V3 — "INDEX"  Sticky left-rail navigator + content stream
// =============================================================
function WireframeV3() {
  const Section = ({ idx, id, title, kicker, current, children }) => (
    <section style={{ paddingTop: 8, paddingBottom: 56 }}>
      <div className="spread" style={{ alignItems: "baseline", marginBottom: 18 }}>
        <div className="row gap-16" style={{ alignItems: "baseline" }}>
          <span className="mono small muted">{idx}</span>
          <span className="display" style={{ fontSize: 32 }}>{title}</span>
          {kicker && <span className="muted small">{kicker}</span>}
        </div>
        <span className="label muted">#{id}</span>
      </div>
      <hr className="rule-thin" style={{ marginBottom: 22 }} />
      {children}
    </section>
  );

  const navItems = [
    ["00", "intro", true],
    ["01", "about"],
    ["02", "experience"],
    ["03", "skills"],
    ["04", "work"],
    ["05", "process"],
    ["06", "contact"],
  ];

  return (
    <div className="wf" style={{ display: "grid", gridTemplateColumns: "240px 1fr", gap: 48, paddingTop: 36 }}>
      {/* LEFT RAIL */}
      <aside style={{ position: "relative" }}>
        <div style={{ position: "sticky", top: 36 }}>
          <div className="row gap-12" style={{ alignItems: "center", marginBottom: 28 }}>
            <div className="sketch-thick" style={{ width: 38, height: 38, display: "grid", placeItems: "center", fontFamily: "Fraunces, serif", fontWeight: 600 }}>
              IC
            </div>
            <div className="col" style={{ lineHeight: 1.1 }}>
              <span className="sans" style={{ fontSize: 13, fontWeight: 600 }}>Imane Cordero</span>
              <span className="label tiny">UX · PO · Madrid</span>
            </div>
          </div>

          <div className="label" style={{ marginBottom: 12 }}>index</div>
          <div className="col gap-4" style={{ borderLeft: "1.5px solid var(--ink-faint)" }}>
            {navItems.map(([n, t, cur]) => (
              <div
                key={n}
                className="row gap-12"
                style={{
                  padding: "6px 0 6px 14px",
                  marginLeft: -1,
                  borderLeft: cur ? "3px solid var(--accent)" : "3px solid transparent",
                  color: cur ? "var(--ink)" : "var(--ink-soft)",
                  fontFamily: "Inter, sans-serif",
                  fontSize: 14,
                  fontWeight: cur ? 600 : 400,
                }}
              >
                <span className="mono tiny" style={{ width: 22, color: "var(--ink-faint)" }}>{n}</span>
                <span>{t}</span>
              </div>
            ))}
          </div>

          <div className="rule-thin" style={{ margin: "24px 0", borderTopColor: "var(--ink-faint)" }} />
          <div className="label" style={{ marginBottom: 8 }}>availability</div>
          <div className="row gap-8" style={{ alignItems: "center" }}>
            <WfDot color="var(--accent)" />
            <span className="sans small">Q3 2026 onward</span>
          </div>

          <div className="rule-thin" style={{ margin: "24px 0", borderTopColor: "var(--ink-faint)" }} />
          <div className="col gap-8">
            <span className="label">elsewhere</span>
            <span className="sans small">↗ linkedin</span>
            <span className="sans small">↗ read.cv</span>
            <span className="sans small">↗ figma community</span>
          </div>

          <div className="rule-thin" style={{ margin: "24px 0", borderTopColor: "var(--ink-faint)" }} />
          <div className="hand" style={{ fontSize: 18, color: "var(--ink-soft)", lineHeight: 1.3 }}>
            "small index, big breath of air"
          </div>
        </div>
      </aside>

      {/* RIGHT CONTENT STREAM */}
      <main style={{ maxWidth: 880 }}>
        {/* 00 INTRO */}
        <Section idx="00 →" id="intro" title="hello." current>
          <div className="grid12" style={{ gap: 24 }}>
            <div style={{ gridColumn: "span 8" }}>
              <h1 className="display" style={{ fontSize: 84, margin: 0 }}>
                Imane <span className="display-italic accent-ink">Cordero</span>
              </h1>
              <div className="sans" style={{ fontSize: 18, marginTop: 14, fontWeight: 400 }}>
                UX/UI Designer &amp; Product Owner
              </div>
              <p className="sans" style={{ fontSize: 17, lineHeight: 1.5, marginTop: 18, color: "var(--ink-soft)", maxWidth: 600, fontWeight: 300 }}>
                Designing intuitive digital experiences through <span className="accent-ink">strategy</span>, systems thinking, and human-centered design.
              </p>
              <div className="row gap-12" style={{ marginTop: 22 }}>
                <span className="btn primary">selected work ↓</span>
                <span className="btn">imane@cordero.studio</span>
              </div>
            </div>
            <div style={{ gridColumn: "span 4" }}>
              <div className="ph blob" style={{ width: 180, height: 220, marginLeft: "auto" }}>
                <span>portrait</span>
              </div>
            </div>
          </div>
        </Section>

        {/* 01 ABOUT */}
        <Section idx="01" id="about" title="about" kicker="—the short version">
          <div className="grid12" style={{ gap: 24 }}>
            <p style={{ gridColumn: "span 8", fontFamily: "Inter, sans-serif", fontSize: 16, lineHeight: 1.6, fontWeight: 300, margin: 0 }}>
              I'm a product-minded designer who lives between research, systems, and delivery. I work next to engineering and PM to ship interfaces that are <span className="accent-ink">clear, calm, and commercially honest</span>. Lately: design systems at scale, AI-assisted workflows, and steering 0→1 squads through ambiguity.
            </p>
            <div style={{ gridColumn: "span 4" }} className="col gap-8">
              {[
                ["08+ yrs", "designing"],
                ["5", "industries"],
                ["20+", "products"],
                ["12", "squads led"],
              ].map(([n, l]) => (
                <div key={l} className="spread" style={{ borderBottom: "1px dashed var(--ink-faint)", padding: "8px 0" }}>
                  <span className="display" style={{ fontSize: 22 }}>{n}</span>
                  <span className="label">{l}</span>
                </div>
              ))}
            </div>
          </div>
        </Section>

        {/* 02 EXPERIENCE — tabular */}
        <Section idx="02" id="experience" title="experience">
          <div style={{ display: "grid", gridTemplateColumns: "90px 1fr 1fr 30px", gap: 16, paddingBottom: 6, borderBottom: "1.5px solid var(--ink)", color: "var(--ink-soft)" }} className="label">
            <span>year</span><span>role</span><span>company</span><span></span>
          </div>
          {[
            { yr: "2023→",  role: "Senior Product Designer", co: "Telefónica · Innovation Lab", open: true },
            { yr: "2021–23", role: "UX Lead", co: "Fintonic" },
            { yr: "2019–21", role: "Product Designer", co: "Glovo" },
            { yr: "2017–19", role: "Junior UX Designer", co: "BBVA Next" },
          ].map((r, i) => (
            <div key={i}>
              <div style={{ display: "grid", gridTemplateColumns: "90px 1fr 1fr 30px", gap: 16, padding: "14px 0", borderBottom: "1px solid var(--ink-faint)", alignItems: "center" }}>
                <span className="mono small">{r.yr}</span>
                <span className="sans" style={{ fontSize: 15, fontWeight: 500 }}>{r.role}</span>
                <span className="sans muted small">{r.co}</span>
                <span className="mono">{r.open ? "−" : "+"}</span>
              </div>
              {r.open && (
                <div style={{ display: "grid", gridTemplateColumns: "90px 1fr 1fr 30px", gap: 16, padding: "10px 0 18px" }}>
                  <span></span>
                  <div>
                    <div className="label" style={{ marginBottom: 6 }}>responsibilities</div>
                    <ul className="sans small muted" style={{ margin: 0, paddingLeft: 16 }}>
                      <li>Lead 4 squads · AI ops console</li>
                      <li>Own design system &amp; tokens</li>
                      <li>Mentor 3 designers</li>
                    </ul>
                  </div>
                  <div>
                    <div className="label" style={{ marginBottom: 6 }}>outcomes &amp; tools</div>
                    <ul className="sans small muted" style={{ margin: 0, paddingLeft: 16 }}>
                      <li>+41% task completion</li>
                      <li>NPS +18 in 2 quarters</li>
                      <li>Adoption 4 → 11 squads</li>
                    </ul>
                    <div className="row gap-6" style={{ marginTop: 8, flexWrap: "wrap" }}>
                      {["Figma","Tokens","Storybook","Jira"].map(t => (
                        <span key={t} className="pill" style={{ padding: "2px 8px", fontSize: 11 }}>{t}</span>
                      ))}
                    </div>
                  </div>
                  <span></span>
                </div>
              )}
            </div>
          ))}
        </Section>

        {/* 03 SKILLS */}
        <Section idx="03" id="skills" title="skills · tools">
          <div className="grid12" style={{ gap: 24 }}>
            {[
              ["Strategy", ["UX Research","Product Strategy","Service Design","Workshops"]],
              ["Craft", ["UI Design","Prototyping","Design Systems","Information Arch."]],
              ["Delivery", ["Agile / PO","Facilitation","User Testing","Storytelling"]],
            ].map(([cat, items]) => (
              <div key={cat} style={{ gridColumn: "span 4" }}>
                <div className="label" style={{ marginBottom: 10 }}>{cat}</div>
                <div className="col gap-6">
                  {items.map(t => (
                    <div key={t} className="row gap-8" style={{ alignItems: "center" }}>
                      <WfDot size={6} color="var(--accent)" />
                      <span className="sans small">{t}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
            <div style={{ gridColumn: "span 12", marginTop: 6 }}>
              <div className="label" style={{ marginBottom: 10 }}>tools — daily kit</div>
              <div className="row gap-8" style={{ flexWrap: "wrap" }}>
                {["Figma","Jira","Notion","FigJam","Miro","Adobe CC","Linear","Dovetail"].map(t => (
                  <span key={t} className="pill">{t}</span>
                ))}
              </div>
            </div>
          </div>
        </Section>

        {/* 04 WORK */}
        <Section idx="04" id="work" title="selected work" kicker="3 of 12">
          <div className="col gap-16">
            {[
              { idx: "01", title: "Lumen Console", type: "B2B SaaS · Internal", role: "Lead Designer", impact: "-34% TTR · +22 NPS · adopted org-wide.", open: true },
              { idx: "02", title: "Vega Onboarding", type: "Consumer · Mobile", role: "UX + PO", impact: "+38% activation. Halved drop-off." },
              { idx: "03", title: "Atlas Design System", type: "Platform · DS", role: "DS Lead", impact: "11 squads · 80+ components · 4 themes." },
            ].map((p) => (
              <div key={p.idx} className="sketch" style={{ padding: 18 }}>
                <div className="row gap-24" style={{ alignItems: "flex-start" }}>
                  <div className="ph" style={{ width: 200, height: 130, flexShrink: 0 }}><span>{p.title}</span></div>
                  <div style={{ flex: 1 }}>
                    <div className="row gap-12" style={{ alignItems: "baseline" }}>
                      <span className="mono small muted">project · {p.idx}</span>
                      <span className="display" style={{ fontSize: 26 }}>{p.title}</span>
                    </div>
                    <div className="label" style={{ marginTop: 4 }}>{p.type} — {p.role}</div>
                    <p className="sans small muted" style={{ marginTop: 8 }}>{p.impact}</p>
                    <div className="row gap-6" style={{ marginTop: 10, flexWrap: "wrap" }}>
                      {["Research","Systems","B2B","2024"].map(t => (
                        <span key={t} className="pill" style={{ padding: "2px 8px", fontSize: 11 }}>{t}</span>
                      ))}
                    </div>
                  </div>
                  <span className="mono">{p.open ? "−" : "+"}</span>
                </div>
                {p.open && (
                  <div className="rule-thin" style={{ margin: "16px 0" }}>
                    <hr style={{ margin: 0, border: 0, borderTop: "1px dashed var(--ink-faint)" }}/>
                  </div>
                )}
                {p.open && (
                  <div className="grid12" style={{ gap: 16 }}>
                    {[
                      ["Problem","6 disconnected tools."],
                      ["Process","Diary, shadowing, journey map."],
                      ["Research","12 ops, 4 leads, 2 wks."],
                      ["Solution","Single console · keyboard-first."],
                      ["Outcomes","-34% TTR · +22 NPS"],
                      ["Insight","System work compounds."],
                    ].map(([h, b]) => (
                      <div key={h} style={{ gridColumn: "span 4" }}>
                        <div className="label" style={{ marginBottom: 4 }}>{h}</div>
                        <div className="sans small muted">{b}</div>
                      </div>
                    ))}
                    <div style={{ gridColumn: "span 12" }} className="row gap-12">
                      <div className="ph" style={{ flex: 1, height: 110 }}><span>wireframes</span></div>
                      <div className="ph" style={{ flex: 1, height: 110 }}><span>prototype</span></div>
                      <div className="ph" style={{ flex: 1, height: 110 }}><span>final UI</span></div>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </Section>

        {/* 05 PROCESS */}
        <Section idx="05" id="process" title="process">
          <div className="row gap-12" style={{ alignItems: "stretch" }}>
            {[
              ["01","Discover","listen, frame"],
              ["02","Define","name the real problem"],
              ["03","Prototype","make to think"],
              ["04","Validate","test on the cheap"],
              ["05","Deliver","ship + measure"],
            ].map(([n, t, sub]) => (
              <div key={n} className="sketch" style={{ flex: 1, padding: 14 }}>
                <div className="mono small muted">{n}</div>
                <div className="display" style={{ fontSize: 20, marginTop: 6 }}>{t}</div>
                <div className="sans tiny muted" style={{ marginTop: 4 }}>{sub}</div>
              </div>
            ))}
          </div>
        </Section>

        {/* 06 CONTACT */}
        <Section idx="06" id="contact" title="contact">
          <div className="grid12" style={{ gap: 24, alignItems: "center" }}>
            <div style={{ gridColumn: "span 7" }}>
              <div className="display" style={{ fontSize: 56, lineHeight: 1 }}>
                Let's build <span className="display-italic accent-ink">thoughtful</span> things.
              </div>
              <div className="sans muted" style={{ marginTop: 12, fontSize: 14 }}>
                Replies within 48h · open to product, advisory, &amp; long collabs
              </div>
            </div>
            <div style={{ gridColumn: "span 5" }} className="col gap-10">
              <span className="btn accent">imane@cordero.studio</span>
              <span className="btn">linkedin / imanecordero</span>
              <span className="btn" style={{ borderStyle: "dashed" }}>↓ résumé.pdf</span>
            </div>
          </div>
        </Section>

        <div className="spread" style={{ paddingTop: 24, borderTop: "1.5px solid var(--ink)", marginTop: 24 }}>
          <span className="label">© 2026 · IC</span>
          <span className="label">site v3 · last updated may '26</span>
          <span className="label">↑ top</span>
        </div>
      </main>
    </div>
  );
}

window.WireframeV3 = WireframeV3;
