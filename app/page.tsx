import { FadeUp, FloatingOrb, PulseLine, ScaleIn, StaggerList } from "@/components/motion";

const services = [
  {
    title: "Client intake automation",
    body: "Turn inquiry forms, document requests, and follow-up steps into a structured intake flow that reduces manual back-and-forth.",
  },
  {
    title: "Document workflow systems",
    body: "Connect questionnaires, approvals, and generation steps so repetitive drafting work moves faster and more reliably.",
  },
  {
    title: "Practice software integrations",
    body: "Bridge the gap between legal software, forms, email, scheduling, and internal tools so information moves cleanly across systems.",
  },
];

const outcomes = [
  "Less administrative drag on attorneys and paralegals",
  "Faster response times for prospective clients",
  "More consistent internal processes across matters",
  "A stronger operational foundation for growth",
];

export default function HomePage() {
  return (
    <main className="page-shell">
      <section className="hero-section">
        <div className="hero-glow hero-glow-left" />
        <div className="hero-glow hero-glow-right" />
        <FloatingOrb className="floating-orb orb-one" />
        <FloatingOrb className="floating-orb orb-two" />

        <div className="container">
          <FadeUp className="topbar">
            <div className="brand-mark">EAG</div>
            <div>
              <p className="eyebrow">Estate Automation Group</p>
              <p className="microcopy">Automation systems for estate and probate law firms</p>
            </div>
          </FadeUp>

          <div className="hero-grid">
            <div>
              <FadeUp delay={0.05}>
                <span className="pill">Built for modern estate law operations</span>
              </FadeUp>
              <FadeUp delay={0.12}>
                <h1>Make your firm’s workflows feel as polished as your legal work.</h1>
              </FadeUp>
              <FadeUp delay={0.2}>
                <p className="hero-copy">
                  Estate Automation Group helps estate and probate law firms reduce repetitive administrative work through thoughtful automation,
                  clean systems design, and tailored software integrations.
                </p>
              </FadeUp>
              <FadeUp delay={0.28} className="hero-actions">
                <a className="button button-primary" href="mailto:taylor@estateautomationgroup.com">
                  Schedule a workflow audit
                </a>
                <a className="button button-secondary" href="#services">
                  Explore services
                </a>
              </FadeUp>
              <FadeUp delay={0.34}>
                <div className="mini-stats">
                  <div>
                    <strong>Estate & probate</strong>
                    <span>Niche specialization</span>
                  </div>
                  <div>
                    <strong>Process-first</strong>
                    <span>Built for operational clarity</span>
                  </div>
                  <div>
                    <strong>Modern execution</strong>
                    <span>Automation and integrations</span>
                  </div>
                </div>
              </FadeUp>
            </div>

            <ScaleIn delay={0.16} className="hero-card">
              <div className="hero-card-header">
                <span className="status-dot" />
                <p>Example workflow</p>
              </div>
              <div className="workflow-list">
                <div className="workflow-item">
                  <span>01</span>
                  <div>
                    <strong>Client inquiry received</strong>
                    <p>Form submission or referral enters a structured intake path.</p>
                  </div>
                </div>
                <div className="workflow-item">
                  <span>02</span>
                  <div>
                    <strong>Information organized automatically</strong>
                    <p>Contact details, matter data, and required steps route to the right system.</p>
                  </div>
                </div>
                <div className="workflow-item">
                  <span>03</span>
                  <div>
                    <strong>Documents and follow-ups triggered</strong>
                    <p>Checklists, internal tasks, and client communication move with less friction.</p>
                  </div>
                </div>
              </div>
            </ScaleIn>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container narrow">
          <FadeUp>
            <p className="section-label">Why firms look for help</p>
            <h2>Powerful software still leaves a surprising amount of manual work behind.</h2>
          </FadeUp>
          <FadeUp delay={0.08}>
            <p className="section-copy">
              Many firms already have forms, practice management tools, and templates in place, but the workflow around them remains fragmented.
              The result is avoidable administrative load, slower intake, and inconsistent follow-through.
            </p>
          </FadeUp>
          <PulseLine>
            <div className="divider" />
          </PulseLine>
        </div>
      </section>

      <section className="section" id="services">
        <div className="container">
          <FadeUp>
            <p className="section-label">Core services</p>
            <h2>Designed to bring order, speed, and consistency to estate law workflows.</h2>
          </FadeUp>
          <div className="spacer-32" />
          <StaggerList items={services} />
        </div>
      </section>

      <section className="section alt-section">
        <div className="container feature-grid">
          <FadeUp>
            <p className="section-label">What this supports</p>
            <h2>Better systems create a calmer client experience and a stronger internal operation.</h2>
            <p className="section-copy">
              The goal is not automation for its own sake. It is to make the firm feel more responsive, more organized, and more capable at every operational touchpoint.
            </p>
          </FadeUp>

          <ScaleIn>
            <div className="outcome-card">
              {outcomes.map((outcome, index) => (
                <div className="outcome-row" key={outcome}>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <p>{outcome}</p>
                </div>
              ))}
            </div>
          </ScaleIn>
        </div>
      </section>

      <section className="section cta-section">
        <div className="container narrow">
          <FadeUp>
            <p className="section-label">Start simply</p>
            <h2>Begin with a focused workflow audit.</h2>
            <p className="section-copy">
              A short conversation is often enough to identify where intake, documents, communication, or handoffs are creating unnecessary friction.
            </p>
          </FadeUp>
          <FadeUp delay={0.08} className="cta-actions">
            <a className="button button-primary" href="mailto:taylor@estateautomationgroup.com?subject=Workflow%20Audit%20Inquiry">
              Contact Taylor
            </a>
            <a className="button button-secondary" href="mailto:taylor@estateautomationgroup.com">
              taylor@estateautomationgroup.com
            </a>
          </FadeUp>
        </div>
      </section>
    </main>
  );
}
