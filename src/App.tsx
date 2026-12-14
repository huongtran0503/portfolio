import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowDownRight,
  ArrowUpRight,
  BrainCircuit,
  Check,
  Code2,
  Copy,
  Database,
  FileText,
  Layers3,
  Mail,
  Menu,
  Network,
  Orbit,
  Phone,
  Workflow,
  X,
} from 'lucide-react'

const capabilities = [
  {
    n: '01',
    icon: Layers3,
    title: 'Product & technology leadership',
    desc: 'Turn business direction into product strategy, roadmaps and a clear delivery system.',
    tags: ['Product strategy', 'Roadmap', 'Prioritization', 'Stakeholder alignment'],
  },
  {
    n: '02',
    icon: Workflow,
    title: 'Business analysis & process architecture',
    desc: 'Make complex operations visible, structured and ready to improve.',
    tags: ['Discovery', 'BPMN 2.0', 'SOP', 'Operating model'],
  },
  {
    n: '03',
    icon: Database,
    title: 'Data engineering & BI',
    desc: 'Connect operational data to trusted models, metrics and decisions.',
    tags: ['BigQuery DWH', 'Apache Airflow', 'Power BI', 'Data governance'],
  },
  {
    n: '04',
    icon: BrainCircuit,
    title: 'AI engineering & agentic systems',
    desc: 'Architect practical, governed AI workflows that augment teams and enterprise knowledge.',
    tags: ['AIOS', 'Multi-model routing', 'Human-in-the-loop', 'MCP gateways'],
  },
  {
    n: '05',
    icon: Network,
    title: 'Enterprise applications & integration',
    desc: 'Design connected multi-platform tools across Web, Desktop and Mobile with reliable workflows.',
    tags: ['RBAC / RLS', 'Web · PC · Mobile', 'API integration', 'Supabase'],
  },
]

const cases = [
  {
    n: '01',
    category: 'ENTERPRISE APPLICATIONS',
    title: 'Central Operations Hub & Internal Mini-ERP',
    summary:
      'A unified multi-platform workspace (Web, Desktop, Mobile) connecting internal operations, role-based access and business workflows.',
    challenge:
      'Operational workflows across store operations, seasonal HR, recruitment, facilities and finance were scattered across spreadsheets and chat groups. The goal was to unify execution without disrupting daily retail operations.',
    approach: [
      'Architected a modular Mini-ERP structure rolled out in risk-ordered phases across Web, Desktop PC and Mobile.',
      'Enforced 4-tier RBAC and row-level security (RLS) across shared PostgreSQL / Supabase services.',
      'Integrated store operations, workforce management, recruitment and financial reconciliation with full auditability.',
    ],
    stack: ['Next.js', 'React', 'TypeScript', 'Supabase', 'PostgreSQL (RLS)', 'Web · PC · Mobile'],
    outcome:
      'Replaced fragmented manual spreadsheets across core operational domains with 100% team adoption and zero-downtime migration.',
  },
  {
    n: '02',
    category: 'DATA & DECISION INTELLIGENCE',
    title: 'Retail Data Warehouse, Airflow Pipelines & 3-Way Reconciliation',
    summary:
      'A central data foundation connecting POS, marketplaces, tax e-invoices and executive BI reporting.',
    challenge:
      'Departments calculated retail KPIs differently while source systems suffered from duplicate SKUs, inventory drift and multi-day manual reconciliation across POS, Shopee/TikTok and tax invoices.',
    approach: [
      'Designed a central BigQuery Fact–Dimension Data Warehouse with Master Data deduplication and data governance.',
      'Orchestrated automated Python & Apache Airflow pipelines with proactive data-freshness SLA monitoring.',
      'Standardized executive Power BI dashboards (LFL, Sell-through, Aging, WOC) and engineered a sub-6s 3-way invoice reconciliation engine.',
    ],
    stack: ['BigQuery', 'Apache Airflow', 'Python', 'Power BI (DAX)', 'Looker Studio', 'Supabase RPC'],
    outcome:
      '~40% reduction in data preparation time · 100% standardized Retail KPI definitions · < 6s 31-day multi-channel reconciliation.',
  },
  {
    n: '03',
    category: 'AI SYSTEMS & GOVERNANCE',
    title: 'Enterprise AI Workspace & Per-User MCP Gateways',
    summary:
      'A governed 24/7 multi-model AI environment and standardized MCP gateways connecting teams safely to enterprise data.',
    challenge:
      'Teams needed more than isolated chat tools: connecting AI to internal databases or collaboration suites via shared keys risked breaking departmental permissions and leaking secrets.',
    approach: [
      'Built a role-specialized AI agent workspace with risk-tiered multi-model routing and automated CI secret-scan gates.',
      'Deployed Cloud Run Model Context Protocol (MCP) gateways for BigQuery and Lark enforcing per-user OAuth 2.0 scopes.',
      'Established human-in-the-loop approval checkpoints for production writes, cost control and external actions.',
    ],
    stack: ['Multi-model orchestration', 'MCP', 'Cloud Run', 'OAuth 2.0', 'Automated CI gates'],
    outcome:
      '24/7 governed AI engineering & operational assistance with strict per-user data boundaries and zero static client keys.',
  },
  {
    n: '04',
    category: 'PRODUCT ARCHITECTURE',
    title: 'HRM, C&B Master Data & Workforce Operations',
    summary:
      'End-to-end workforce data structures and automated workflows spanning attendance, contracts, payroll and recruitment.',
    challenge:
      'HR policies span employee groups, shift schedules, mid-period salary adjustments and labor contracts—where manual processing easily introduces payroll errors and administrative bottlenecks.',
    approach: [
      'Standardized HR Master Data and multi-tier payroll calculation structures grounded in hands-on C&B operations.',
      'Built automated Bulk Email payslip distribution, labor contract tracking and recruitment pipeline synchronization.',
      'Modeled traceable relationships across attendance, overtime, leave requests and audit history.',
    ],
    stack: ['PostgreSQL', 'HR Master Data', 'Workflow design', 'Payroll & C&B logic', 'Automation'],
    outcome:
      '100% payroll & contract data consistency, eliminating repetitive manual HR administration across retail & office teams.',
  },
  {
    n: '05',
    category: 'INTEGRATION & AUTOMATION',
    title: 'Connected Approval & Cross-Platform Workflows',
    summary:
      'Automating multi-tier payment approvals and real-time operational notifications across Lark Suite, n8n and Zalo OA.',
    challenge:
      'Ad-hoc chat approvals and manual handoffs between platforms caused delayed payments, repeated data entry and missing audit trails.',
    approach: [
      'Digitized closed-loop Request → Multi-tier Approval → Payment Tracking workflows inside Lark Suite.',
      'Connected event-driven webhooks and idempotent sync jobs across n8n, Google Apps Script and BigQuery.',
      'Automated instant stakeholder & customer notifications through Zalo OA and internal alert channels.',
    ],
    stack: ['Lark Suite', 'n8n', 'REST API & Webhooks', 'Google Apps Script', 'Zalo OA', 'BigQuery'],
    outcome:
      '100% traceable approval audit trails and real-time status visibility across finance and operational teams.',
  },
]

const journey = [
  {
    n: '01',
    period: '2018 — 08/2022',
    active: false,
    title: 'B2B Recruitment & HR Operations Foundation',
    desc: '4.5 years across FDI B2B recruitment (Foxconn, Mian Group) and full-cycle HR, C&B payroll and compliance for ~100 retail staff—building ground-truth empathy for how organizations actually run.',
  },
  {
    n: '02',
    period: '09/2022 — 09/2024',
    active: false,
    title: 'C&B Systems & Chain Sales Admin · KRIK',
    desc: 'Standardized HR Master Data and built internal HR automation tools, before owning chain-wide sales reporting and store supply quotas as the direct bridge between Business, Data and Store Ops.',
  },
  {
    n: '03',
    period: '10/2024 — 2025',
    active: true,
    title: 'Data Platform & Digital Transformation · KRIK',
    desc: 'Architected central BigQuery DWH, Python/Airflow pipelines, standardized Power BI Retail KPIs (~40% faster data preparation), and digitized cross-company Lark/n8n workflows.',
  },
  {
    n: '04',
    period: '2025 — NOW',
    active: true,
    title: 'Head of Technology · Product, Mini-ERP & AI Systems',
    desc: 'Leading product direction and system architecture across multi-platform internal Mini-ERP (Web, Desktop, Mobile), sub-6s 3-way tax invoice reconciliation, MCP gateways and 24/7 AI agent workflows.',
  },
]

const toolGroups = [
  ['PRODUCT & ARCHITECTURE', 'Product discovery', 'System design', 'Roadmapping', 'BPMN 2.0', 'SOP / Governance', 'Change management'],
  ['DATA & ANALYTICS', 'BigQuery', 'Apache Airflow', 'Python (ETL)', 'Power BI (DAX)', 'Looker Studio', 'Kimball / Star schema'],
  ['ENGINEERING', 'Next.js', 'React', 'TypeScript', 'PostgreSQL', 'Supabase (RLS / RPC)', 'GitHub CI/CD'],
  ['AUTOMATION & AI', 'Multi-agent orchestration', 'MCP Gateways', 'Cloud Run', 'Lark Suite', 'n8n', 'Apps Script & Zalo OA'],
]

function Label({ children }: { children: string }) {
  return (
    <div className="section-label">
      <span />
      {children}
    </div>
  )
}

export default function App() {
  const [active, setActive] = useState<string | null>('01')
  const [menu, setMenu] = useState(false)
  const [copied, setCopied] = useState<string | null>(null)

  const go = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    setMenu(false)
  }

  const copyText = (key: string, value: string) => {
    navigator.clipboard?.writeText(value).catch(() => {})
    setCopied(key)
    window.setTimeout(() => setCopied((prev) => (prev === key ? null : prev)), 1800)
  }

  const navItems: [string, string][] = [
    ['Capabilities', 'capabilities'],
    ['Selected work', 'work'],
    ['Journey', 'journey'],
    ['Contact', 'contact'],
  ]

  return (
    <div className="site-shell">
      <div className="noise" />

      <header className="topbar">
        <a className="brand" href="#top">
          <b>
            HT<span>↗</span>
          </b>
          <small>
            HUONG TRAN <i>/ PORTFOLIO</i>
          </small>
        </a>

        <nav className="desktop-nav">
          {navItems.map(([t, id]) => (
            <button key={id} onClick={() => go(id)}>
              {t}
            </button>
          ))}
          <a className="nav-cv-link" href="/Tran-Thi-Huong-CV.pdf" target="_blank" rel="noreferrer">
            Resume <ArrowUpRight size={13} />
          </a>
        </nav>

        <button className="menu-toggle" onClick={() => setMenu(!menu)} aria-label="Toggle navigation">
          {menu ? <X /> : <Menu />}
        </button>
      </header>

      <AnimatePresence>
        {menu && (
          <motion.nav
            className="mobile-nav"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
          >
            {navItems.map(([t, id]) => (
              <button key={id} onClick={() => go(id)}>
                {t}
              </button>
            ))}
            <a
              className="mobile-cv-link"
              href="/Tran-Thi-Huong-CV.pdf"
              target="_blank"
              rel="noreferrer"
              onClick={() => setMenu(false)}
            >
              Download CV (PDF) <ArrowUpRight size={14} />
            </a>
          </motion.nav>
        )}
      </AnimatePresence>

      <main id="top">
        <section className="hero section-wrap">
          <div className="hero-copy">
            <motion.div className="eyebrow" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
              <span className="status-dot" /> HEAD OF TECHNOLOGY · PRODUCT &amp; DIGITAL TRANSFORMATION
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
            >
              Turning complex
              <br />
              <em>operations</em> into
              <br />
              connected products<span className="cyan">.</span>
            </motion.h1>

            <motion.p
              className="hero-intro"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              8+ years evolving from HR &amp; Retail Operations into Data Architecture, Multi-Platform Mini-ERP
              (Web, Desktop, Mobile) and Enterprise AI Systems — building practical tools teams adopt 100%.
            </motion.p>

            <div className="hero-actions">
              <button className="button-primary" onClick={() => go('work')}>
                Explore selected work <ArrowUpRight size={16} />
              </button>
              <a className="button-secondary" href="/Tran-Thi-Huong-CV.pdf" target="_blank" rel="noreferrer">
                Download CV <FileText size={15} />
              </a>
              <button className="button-quiet" onClick={() => go('capabilities')}>
                Capabilities <ArrowDownRight size={16} />
              </button>
            </div>
          </div>

          <motion.div
            className="hero-visual"
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
          >
            <div className="visual-top">
              <span>HOW I CONNECT THE DOTS</span>
              <span>01 — 04</span>
            </div>
            <div className="orbit-stage">
              <div className="orbit orbit-one" />
              <div className="orbit orbit-two" />
              <div className="orbit orbit-three" />
              <div className="orbit-core">
                <Orbit size={27} />
                <span>
                  ONE
                  <br />
                  SYSTEM
                </span>
              </div>
              <div className="orbit-node node-product">
                <Layers3 size={16} />
                PRODUCT
              </div>
              <div className="orbit-node node-data">
                <Database size={16} />
                DATA
              </div>
              <div className="orbit-node node-tech">
                <Code2 size={16} />
                TECH
              </div>
              <div className="orbit-node node-ops">
                <Workflow size={16} />
                OPERATIONS
              </div>
            </div>
            <div className="visual-bottom">
              <span>STRATEGY → SYSTEMS → OUTCOMES</span>
              <span>HT</span>
            </div>
          </motion.div>

          <div className="hero-index">
            <span>HANOI, VIETNAM · TRẦN THỊ HƯƠNG</span>
            <span>PRODUCT × DATA × AI SYSTEMS</span>
          </div>
        </section>

        <section className="intro-strip">
          <div className="section-wrap intro-grid">
            <span className="mono-kicker">A LITTLE ABOUT MY WORK</span>
            <p>
              Not just building software. <strong>Understanding the business behind it</strong>, locking a single
              source of truth in data, and bringing operations and engineering together so every system creates
              measurable business impact.
            </p>
          </div>
        </section>

        <section id="capabilities" className="section-wrap section-block">
          <div className="section-heading">
            <div>
              <Label>WHAT I BRING TO THE TABLE</Label>
              <h2>
                Capabilities built
                <br />
                around <em>connection.</em>
              </h2>
            </div>
            <p className="heading-aside">
              A cross-functional toolkit for moving from operational friction to governed, scalable digital platforms.
            </p>
          </div>

          <div className="capability-list">
            {capabilities.map((item) => {
              const Icon = item.icon
              return (
                <article className="capability-row" key={item.n}>
                  <span className="cap-number">{item.n}</span>
                  <div className="cap-icon">
                    <Icon size={21} />
                  </div>
                  <div className="cap-main">
                    <h3>{item.title}</h3>
                    <p>{item.desc}</p>
                  </div>
                  <div className="cap-tags">
                    {item.tags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>
                </article>
              )
            })}
          </div>
        </section>

        <section id="work" className="work-section">
          <div className="section-wrap section-block">
            <div className="section-heading">
              <div>
                <Label>SELECTED WORK / CASE STUDIES</Label>
                <h2>
                  Turning ideas into
                  <br />
                  <em>working systems.</em>
                </h2>
              </div>
              <p className="heading-aside">
                Core product, data and automation platforms delivered in practice — structured around problem,
                architecture and verified business outcomes.
              </p>
            </div>

            <div className="case-list">
              {cases.map((item) => {
                const expanded = active === item.n
                return (
                  <article className={'case-card ' + (expanded ? 'expanded' : '')} key={item.n}>
                    <button
                      className="case-trigger"
                      onClick={() => setActive(expanded ? null : item.n)}
                      aria-expanded={expanded}
                    >
                      <span className="case-number">{item.n}</span>
                      <span className="case-title-wrap">
                        <span className="case-category">{item.category}</span>
                        <strong>{item.title}</strong>
                        <span className="case-summary">{item.summary}</span>
                      </span>
                      <span className="case-toggle">{expanded ? <X size={18} /> : <ArrowUpRight size={19} />}</span>
                    </button>

                    <AnimatePresence>
                      {expanded && (
                        <motion.div
                          className="case-detail"
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3 }}
                        >
                          <div className="case-detail-grid">
                            <div>
                              <span className="detail-label">THE CHALLENGE</span>
                              <p>{item.challenge}</p>
                            </div>
                            <div>
                              <span className="detail-label">ARCHITECTURE &amp; CONTRIBUTION</span>
                              <ul>
                                {item.approach.map((point) => (
                                  <li key={point}>
                                    <Check size={14} />
                                    {point}
                                  </li>
                                ))}
                              </ul>
                            </div>
                          </div>

                          <div className="stack-line">
                            <span className="detail-label">TOOLS &amp; METHODS</span>
                            <div>
                              {item.stack.map((tool) => (
                                <span key={tool}>{tool}</span>
                              ))}
                            </div>
                          </div>

                          <div className="case-outcome">
                            <span className="detail-label">VERIFIED IMPACT</span>
                            <p>{item.outcome}</p>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </article>
                )
              })}
            </div>
          </div>
        </section>

        <section id="journey" className="section-wrap section-block journey-section">
          <div className="section-heading">
            <div>
              <Label>THE JOURNEY · 2018 — PRESENT</Label>
              <h2>
                From operations
                <br />
                to <em>technology.</em>
              </h2>
            </div>
            <p className="heading-aside">
              An 8+ year trajectory shaped by running real HR &amp; retail processes first — then engineering the data
              and software platforms behind them.
            </p>
          </div>

          <div className="journey-timeline">
            <div className="timeline-line" />
            {journey.map((step) => (
              <div className="timeline-item" key={step.n}>
                <span className={'timeline-dot' + (step.active ? ' active' : '')} />
                <span className="timeline-period">{step.period}</span>
                <div>
                  <h3>{step.title}</h3>
                  <p>{step.desc}</p>
                </div>
                <span className="timeline-index">{step.n}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="toolkit-section">
          <div className="section-wrap section-block">
            <div className="section-heading">
              <div>
                <Label>TOOLS &amp; ECOSYSTEM</Label>
                <h2>
                  The <em>working</em>
                  <br />
                  toolkit.
                </h2>
              </div>
              <p className="heading-aside">
                Tools are means, not the point. I choose them around the problem, the team and the operating context.
              </p>
            </div>

            <div className="tool-grid">
              {toolGroups.map((group) => (
                <div className="tool-group" key={group[0]}>
                  <span>{group[0]}</span>
                  <div>
                    {group.slice(1).map((tool) => (
                      <i key={tool}>{tool}</i>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="contact-section section-wrap">
          <div className="contact-orbit">
            <div />
            <div />
            <div />
          </div>

          <div className="contact-content">
            <Label>HAVE A GOOD CHALLENGE?</Label>
            <h2>
              Let&apos;s make
              <br />
              <em>things work.</em>
            </h2>
            <p>
              Open to leadership &amp; architecture conversations across Product, Data Platforms, Enterprise Systems and
              Digital Transformation.
            </p>

            <div className="contact-grid">
              <div className="contact-item">
                <span className="contact-kicker">EMAIL</span>
                <div className="contact-row">
                  <a href="mailto:tr.huong96@gmail.com" className="contact-value">
                    <Mail size={15} /> tr.huong96@gmail.com
                  </a>
                  <button
                    type="button"
                    className="copy-btn"
                    onClick={() => copyText('email', 'tr.huong96@gmail.com')}
                    aria-label="Copy email"
                  >
                    {copied === 'email' ? <Check size={13} /> : <Copy size={13} />}
                    <span>{copied === 'email' ? 'COPIED' : 'COPY'}</span>
                  </button>
                </div>
              </div>

              <div className="contact-item">
                <span className="contact-kicker">PHONE / ZALO</span>
                <div className="contact-row">
                  <a href="tel:+84963836085" className="contact-value">
                    <Phone size={15} /> +84 963 836 085
                  </a>
                  <button
                    type="button"
                    className="copy-btn"
                    onClick={() => copyText('phone', '0963836085')}
                    aria-label="Copy phone number"
                  >
                    {copied === 'phone' ? <Check size={13} /> : <Copy size={13} />}
                    <span>{copied === 'phone' ? 'COPIED' : 'COPY'}</span>
                  </button>
                </div>
              </div>
            </div>

            <div className="contact-links-bar">
              <a className="button-primary" href="/Tran-Thi-Huong-CV.pdf" target="_blank" rel="noreferrer">
                Download CV (PDF) <FileText size={15} />
              </a>
              <a
                className="contact-link"
                href="https://github.com/huongtran0503"
                target="_blank"
                rel="noreferrer"
              >
                GitHub @huongtran0503 <ArrowUpRight size={16} />
              </a>
            </div>
          </div>

          <div className="contact-foot">
            <span>HUONG TRAN © 2026</span>
            <span>TRẦN THỊ HƯƠNG · HANOI, VIETNAM</span>
            <span>B.B.A. · THUONGMAI UNIVERSITY</span>
          </div>
        </section>
      </main>

      <footer className="footer">
        <span>
          HT<span className="cyan">.</span>
        </span>
        <span>PRODUCT × DATA × TECHNOLOGY</span>
        <button onClick={() => go('top')}>
          BACK TO TOP <ArrowUpRight size={13} />
        </button>
      </footer>
    </div>
  )
}
