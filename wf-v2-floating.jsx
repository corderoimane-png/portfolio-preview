/* global React */
const { SecRule, ArrowDoodle, Dot } = window;
// V2 — "FLOATING"  Modular cards, slight rotations, moodboard feel
// =============================================================
function WireframeV2() {
  const Card = ({ children, rot = 0, style = {}, dashed = false }) => (
    <div
      className={dashed ? "sketch-dash" : "sketch"}
      style={{
        background: "var(--paper)",
        padding: 18,
        boxShadow: "6px 6px 0 rgba(0,0,0,0.08)",
        transform: `rotate(${rot}deg)`,
        ...style,
      }}
    >
      {children}
    </div>
  );

  const Tag = ({ children, accent }) => (
    <span className="pill" style={accent ? { background: "var(--accent-soft)", borderColor: "var(--accent)", color: "var(--ink)" } : {}}>
      {children}
    </span>
  );

  return (
    <div className="wf">
      {/* nav pill, floating top */}
      <div className="row" style={{ justifyContent: "center", marginBottom: 28 }}>
        <div className="topnav" style={{ width: 600 }}>
          <span className="hand" style={{ fontSize: 18 }}>imane.</span>
          <span><span className="dot" /> intro</span>
          <span className="muted">about</span>
          <span className="muted">work</span>
          <span className="muted">skills</span>
          <span className="muted">contact</span>
          <span className="btn accent" style={{ padding: "4px 12px", fontSize: 12 }}>say hi</span>
        </div>
      </div>

      {/* 01 — IDENTITY: scattered cards */}
      <div style={{ position: "relative", height: 460 }}>
        <Card rot={-1.5} style={{ position: "absolute", top: 20, left: 0, width: 540 }}>
          <div className="label">001 · who</div>
          <div className="display" style={{ fontSize: 64, marginTop: 10 }}>
            Imane <span className="display-italic accent-ink">Cordero</span>
          </div>
          <div className="sans" style={{ fontSize: 16, marginTop: 8, color: "var(--ink-soft)" }}>
            UX/UI Designer &amp; Product Owner · based in Madrid
          </div>
        </Card>

        <Card rot={1.6} style={{ position: "absolute", top: 80, left: 580, width: 360 }}>
          <div className="hand" style={{ fontSize: 22, lineHeight: 1.3 }}>
            "Designing intuitive digital experiences through strategy, systems thinking, and human-centered design."
          </div>
        </Card>

        <div style={{ position: "absolute", top: 0, right: 24, transform: "rotate(3deg)" }}>
          <div className="ph blob" style={{ width: 220, height: 260 }}>
            <span>portrait</span>
          </div>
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

        <div className="anno" style={{ top: 170, left: 220, color: "var(--accent)" }}>
          <ArrowDoodle d="M2,28 C 14,18 28,8 56,4" flip />
          cards drift on cursor-parallax
        </div>
      </div>

      {/* 02 — ABOUT */}
      <SecRule num="02" title="about" />
      <div className="row gap-24" style={{ alignItems: "stretch" }}>
        <Card rot={-0.5} style={{ flex: 1.4 }}>
          <div className="label" style={{ marginBottom: 10 }}>bio</div>
          <p className="sans" style={{ fontSize: 17, lineHeight: 1.55, fontWeight: 300, margin: 0 }}>
            I'm a <span className="accent-ink">product-minded designer</span> who lives between research, systems, and delivery. I work next to engineering and PM to ship interfaces that are clear, calm, and commercially honest — balancing what users need with what the business has to prove.
          </p>
          <p className="sans muted" style={{ fontSize: 14, lineHeight: 1.5, marginTop: 12 }}>
            Lately: design systems at scale, AI-assisted workflows, and steering 0→1 squads through messy ambiguity.
          </p>
        </Card>
        <div className="col gap-16" style={{ flex: 1 }}>
          <div className="row gap-16">
            <Card rot={1} style={{ flex: 1 }}>
              <div className="display" style={{ fontSize: 46 }}>8+</div>
              <div className="label">years</div>
            </Card>
            <Card rot={-1.4} style={{ flex: 1 }}>
              <div className="display accent-ink" style={{ fontSize: 46 }}>5</div>
              <div className="label">industries</div>
            </Card>
          </div>
          <div className="row gap-16">
            <Card rot={-0.6} style={{ flex: 1 }}>
              <div className="display" style={{ fontSize: 46 }}>20+</div>
              <div className="label">products shipped</div>
            </Card>
            <Card rot={1.8} style={{ flex: 1 }}>
              <div className="display" style={{ fontSize: 46 }}>12</div>
              <div className="label">squads</div>
            </Card>
          </div>
        </div>
      </div>

      {/* 03 — EXPERIENCE: stacked offset cards */}
      <SecRule num="03" title="experience" />
      <div className="col gap-12">
        {[
          { yr: "2023→", role: "Senior Product Designer", co: "Telefónica · Innovation Lab", rot: -0.6, open: true },
          { yr: "2021–23", role: "UX Lead", co: "Fintonic", rot: 0.7 },
          { yr: "2019–21", role: "Product Designer", co: "Glovo", rot: -0.4 },
          { yr: "2017–19", role: "Junior UX Designer", co: "BBVA Next", rot: 0.5 },
        ].map((r, i) => (
          <Card key={i} rot={r.rot} style={{ marginLeft: i * 14 }}>
            <div className="spread" style={{ alignItems: "center" }}>
              <div className="row gap-16" style={{ alignItems: "baseline" }}>
                <span className="mono small muted">{r.yr}</span>
                <span className="display" style={{ fontSize: 26 }}>{r.role}</span>
                <span className="muted small">@ {r.co}</span>
              </div>
              <span className="mono">{r.open ? "▾" : "▸"}</span>
            </div>
            {r.open && (
              <div className="row gap-24" style={{ marginTop: 16 }}>
                <div style={{ flex: 1 }}>
                  <div className="label" style={{ marginBottom: 6 }}>what I did</div>
                  <ul className="sans small muted" style={{ margin: 0, paddingLeft: 16 }}>
                    <li>Led design across 4 squads (AI ops console)</li>
                    <li>Owned the design system &amp; tokens pipeline</li>
                    <li>Hired and mentored 3 designers</li>
                  </ul>
                </div>
                <div style={{ flex: 1 }}>
                  <div className="label" style={{ marginBottom: 6 }}>what changed</div>
                  <ul className="sans small muted" style={{ margin: 0, paddingLeft: 16 }}>
                    <li>+41% task completion · console v2</li>
                    <li>NPS +18 in two quarters</li>
                    <li>System adoption 4 → 11 squads</li>
                  </ul>
                </div>
                <div style={{ flex: 0.8 }}>
                  <div className="label" style={{ marginBottom: 6 }}>tools</div>
                  <div className="row gap-8" style={{ flexWrap: "wrap" }}>
                    {["Figma","Tokens","Storybook","Jira","Dovetail"].map(t => <Tag key={t}>{t}</Tag>)}
                  </div>
                </div>
              </div>
            )}
          </Card>
        ))}
      </div>

      {/* 04 — SKILLS: floating cluster */}
      <SecRule num="04" title="skills · tools" />
      <div style={{ position: "relative", height: 280 }}>
        {[
          ["UX Research", 4, 20, true],   ["Product Strategy", 200, 0],   ["UI Design", 380, 30, true],
          ["Design Systems", 540, 8],     ["Prototyping", 720, 38],       ["Agile / PO", 880, 6, true],
          ["Facilitation", 100, 80],      ["User Testing", 280, 96],      ["IA", 460, 110],
          ["Workshops", 580, 92],         ["Service Design", 720, 110],   ["Storytelling", 880, 84],
          ["Figma", 60, 170],             ["Jira", 200, 188],             ["Notion", 320, 162],
          ["FigJam", 460, 196],           ["Miro", 590, 170],             ["Adobe CC", 720, 192],
          ["Linear", 850, 170],           ["Dovetail", 970, 196],
        ].map(([t, x, y, accent], i) => (
          <span
            key={i}
            className="pill"
            style={{
              position: "absolute",
              left: x, top: y,
              transform: `rotate(${(i % 5 - 2) * 1.2}deg)`,
              ...(accent ? { background: "var(--accent)", color: "var(--paper)", borderColor: "var(--accent)" } : {}),
            }}
          >
            {t}
          </span>
        ))}
        <div className="anno" style={{ top: 230, right: 24 }}>
          <ArrowDoodle d="M2,2 C 12,12 24,22 44,30" />
          cluster reflows on hover; categories filter
        </div>
      </div>

      {/* 05 — PROJECTS: polaroid grid */}
      <SecRule num="05" title="selected work" />
      <div className="row gap-24" style={{ flexWrap: "wrap" }}>
        {[
          { title: "Lumen Console", type: "B2B SaaS", role: "Lead", impact: "-34% TTR", rot: -1.6, accent: true },
          { title: "Vega Onboarding", type: "Consumer · Mobile", role: "UX + PO", impact: "+38% activation", rot: 1.2 },
          { title: "Atlas Design System", type: "Platform · DS", role: "DS Lead", impact: "11 squads · 80+ comp", rot: -0.8 },
          { title: "Orbit Reports", type: "B2B · Analytics", role: "Designer", impact: "1.2k weekly users", rot: 1.7 },
        ].map((p, i) => (
          <Card key={i} rot={p.rot} style={{ width: 260, padding: 12 }}>
            <div className="ph" style={{ height: 180, marginBottom: 10 }}>
              <span>{p.title}</span>
            </div>
            <div className="hand" style={{ fontSize: 22, lineHeight: 1 }}>{p.title}</div>
            <div className="label" style={{ marginTop: 6 }}>{p.type} · {p.role}</div>
            <div className={"sans small " + (p.accent ? "accent-ink" : "muted")} style={{ marginTop: 6 }}>
              {p.impact}
            </div>
            <div className="row gap-8" style={{ marginTop: 10 }}>
              <span className="btn" style={{ padding: "4px 10px", fontSize: 11 }}>open ↗</span>
              <span className="muted tiny">click to expand</span>
            </div>
          </Card>
        ))}
      </div>

      {/* expanded modal preview */}
      <Card rot={0.4} style={{ marginTop: 32, padding: 22 }}>
        <div className="spread">
          <div className="label">expanded · case study modal</div>
          <span className="mono">×</span>
        </div>
        <div className="display" style={{ fontSize: 46, marginTop: 10 }}>Lumen Console</div>
        <div className="muted small">B2B SaaS · 2024 · 6 months</div>
        <div className="row gap-16" style={{ marginTop: 18, flexWrap: "wrap" }}>
          {[
            ["Problem","6 disconnected tools, ops drowning."],
            ["Process","Diary studies, shadowing, journey map."],
            ["Research","12 ops, 4 leads, 2 weeks."],
            ["Solution","Single console · keyboard-first."],
            ["Outcome","-34% TTR · +22 NPS"],
          ].map(([h, b]) => (
            <div key={h} style={{ flex: "1 1 180px" }}>
              <div className="label" style={{ marginBottom: 4 }}>{h}</div>
              <div className="sans small muted">{b}</div>
            </div>
          ))}
        </div>
        <div className="row gap-12" style={{ marginTop: 18 }}>
          {["wireframes","prototype","UI v2","outcomes"].map(t => (
            <div key={t} className="ph" style={{ flex: 1, height: 130 }}><span>{t}</span></div>
          ))}
        </div>
      </Card>

      {/* 06 — PROCESS: connected cards */}
      <SecRule num="06" title="process" />
      <div className="row" style={{ alignItems: "center" }}>
        {[
          ["Discover","listen, frame", -1.2],
          ["Define","name the problem", 0.8],
          ["Prototype","make to think", -0.8],
          ["Validate","test cheap", 1.4],
          ["Deliver","ship + measure", -0.6],
        ].map(([t, sub, rot], i, arr) => (
          <React.Fragment key={t}>
            <Card rot={rot} style={{ flex: 1, padding: "14px 14px" }}>
              <div className="mono tiny muted">step {i + 1}</div>
              <div className="display" style={{ fontSize: 22, marginTop: 6 }}>{t}</div>
              <div className="hand small muted" style={{ marginTop: 4 }}>{sub}</div>
            </Card>
            {i < arr.length - 1 && (
              <span className="hand" style={{ padding: "0 4px", fontSize: 22, color: "var(--accent)" }}>→</span>
            )}
          </React.Fragment>
        ))}
      </div>

      {/* 07 — CONTACT */}
      <SecRule num="07" title="contact" />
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
    </div>
  );
}

window.WireframeV2 = WireframeV2;
