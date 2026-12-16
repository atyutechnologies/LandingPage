import {
  ArrowDownRight, ArrowRight, ArrowUpRight, Atom, Blocks, Bot, Check,
  ChevronDown, CircuitBoard, Code2, Cpu, ExternalLink, Globe2, Layers3,
  Menu, MoveUpRight, RadioTower, Send, Sparkles, Workflow, Zap
} from "lucide-react";

const services = [
  { n: "01", icon: Code2, title: "Software engineering", desc: "Purpose-built web platforms, mobile applications and enterprise systems designed around the way your business actually works.", tags: ["Web & mobile", "Custom platforms", "Cloud systems"] },
  { n: "02", icon: Bot, title: "AI & intelligent automation", desc: "Turn repetitive work into intelligent workflows. We bring practical AI, integrations and automation into everyday operations.", tags: ["Applied AI", "Workflow automation", "Integrations"] },
  { n: "03", icon: RadioTower, title: "IoT & connected systems", desc: "Connect devices, people and places with reliable sensing, communication and real-time data experiences.", tags: ["Connected devices", "Telemetry", "Monitoring"] },
  { n: "04", icon: CircuitBoard, title: "Hardware & embedded", desc: "From embedded firmware to custom electronics, we build the physical layer that makes complete solutions possible.", tags: ["Embedded systems", "Prototyping", "Device integration"] }
];

const steps = [
  { num: "01", title: "Understand the challenge", text: "We start with the people, process and problem—not a pre-selected technology." },
  { num: "02", title: "Architect the solution", text: "We map the right combination of software, hardware, connectivity and intelligence." },
  { num: "03", title: "Build & validate", text: "We prototype, test in real conditions and refine the details that matter." },
  { num: "04", title: "Launch & evolve", text: "We deploy with care, support what we build and keep improving it with you." }
];

function Logo({ light = false }: { light?: boolean }) {
  return <a href="#top" className={`brand ${light ? "brand-light" : ""}`} aria-label="ATYU Technologies home">
    <img className="brand-logo-image" src="/atyu-logo.png" alt="" aria-hidden="true" />
    <span className="brand-word">ATYU<span className="brand-dot">.</span><small>TECHNOLOGIES</small></span>
  </a>;
}

function SectionLabel({ children, number }: { children: React.ReactNode; number: string }) {
  return <div className="section-label"><span>{number}</span><i></i>{children}</div>;
}

export default function Home() {
  return (
    <main id="top">
      <div className="announcement"><span className="pulse"></span> INDEPENDENT THINKING. INTEGRATED TECHNOLOGY. <span className="announce-right">BUILT FOR WHAT'S NEXT <ArrowUpRight size={13}/></span></div>
      <header className="nav-wrap">
        <nav className="nav container">
          <Logo />
          <div className="nav-links">
            <a href="#services">Capabilities</a><a href="#approach">Our approach</a><a href="#work">What we're building</a><a href="#about">About ATYU</a>
          </div>
          <a className="nav-cta" href="#contact">Start a conversation <ArrowUpRight size={15}/></a>
          <a className="mobile-menu" href="#contact" aria-label="Contact"><Menu size={22}/></a>
        </nav>
      </header>

      <section className="hero container">
        <div className="hero-copy">
          <div className="eyebrow"><span className="eyebrow-line"></span> TECHNOLOGY, BUILT AROUND YOU</div>
          <h1>Real-world ideas.<br/><em>Intelligently</em> built.</h1>
          <p className="hero-lede">We bring software, AI, IoT and hardware together to turn complex challenges into solutions people can actually use.</p>
          <div className="hero-actions">
            <a href="#contact" className="button button-primary">Let's build something <ArrowUpRight size={17}/></a>
            <a href="#services" className="text-link">Explore what we do <ArrowDownRight size={16}/></a>
          </div>
          <div className="hero-footnote"><span className="tiny-cross">✳</span> YOUR VISION. OUR INNOVATION. <b>@ YOUR SERVICE.</b></div>
        </div>
        <div className="hero-art" aria-label="Abstract interconnected technology illustration">
          <div className="art-orbit orbit-one"></div><div className="art-orbit orbit-two"></div><div className="art-orbit orbit-three"></div>
          <div className="art-grid"></div>
          <div className="art-core"><div className="core-inner"><span>ATYU</span><small>CONNECTED BY DESIGN</small></div></div>
          <div className="node node-a"><Code2 size={18}/><span>SOFTWARE</span></div>
          <div className="node node-b"><Cpu size={18}/><span>HARDWARE</span></div>
          <div className="node node-c"><Bot size={18}/><span>INTELLIGENCE</span></div>
          <div className="node node-d"><RadioTower size={18}/><span>IoT</span></div>
          <div className="art-caption"><span className="caption-dot"></span> ONE CONNECTED ECOSYSTEM <span>01 / 04</span></div>
          <div className="art-cross cross-one">+</div><div className="art-cross cross-two">+</div>
        </div>
        <div className="hero-bottom"><span>SCROLL TO EXPLORE <ChevronDown size={14}/></span><span>ENGINEERED WITH INTENT <i>—</i> DESIGNED FOR IMPACT</span></div>
      </section>

      <section className="intro-band">
        <div className="container intro-inner">
          <p>THE SPACE BETWEEN<br/>AN IDEA AND <span>REALITY.</span></p>
          <div><span className="intro-index">01 — OUR POINT OF VIEW</span><p className="intro-text">Technology is most powerful when every part works together. We think beyond individual tools to create complete, connected experiences—from the first line of code to the device in your hand.</p></div>
        </div>
      </section>

      <section className="section services-section container" id="services">
        <div className="section-heading">
          <div><SectionLabel number="01">WHAT WE DO</SectionLabel><h2>One partner.<br/><span>Connected capabilities.</span></h2></div>
          <p className="heading-aside">The right solution rarely lives in one discipline. Our work brings the digital and physical worlds into sync.</p>
        </div>
        <div className="service-grid">
          {services.map((s) => {
            const Icon = s.icon;
            return <article className="service-card" key={s.n}>
              <div className="service-top"><span>{s.n} / CAPABILITY</span><Icon size={22}/></div>
              <h3>{s.title}</h3><p>{s.desc}</p>
              <div className="tag-list">{s.tags.map(t => <span key={t}>{t}</span>)}</div>
              <div className="service-arrow"><ArrowUpRight size={18}/></div>
            </article>;
          })}
        </div>
      </section>

      <section className="approach-section" id="approach">
        <div className="container approach-inner">
          <div className="approach-intro">
            <SectionLabel number="02">HOW WE WORK</SectionLabel>
            <h2>From first thought<br/>to <span>field-ready.</span></h2>
            <p>Good engineering starts with asking better questions. We stay close to the problem, make thoughtful technology choices and build for the world beyond the screen.</p>
            <a className="text-link" href="#contact">Bring us a challenge <ArrowUpRight size={16}/></a>
          </div>
          <div className="steps-list">
            {steps.map((s) => <div className="step" key={s.num}>
              <span className="step-num">{s.num}</span><div><h3>{s.title}</h3><p>{s.text}</p></div><ArrowUpRight className="step-arrow" size={18}/>
            </div>)}
          </div>
        </div>
      </section>

      <section className="section work-section container" id="work">
        <div className="section-heading">
          <div><SectionLabel number="03">WHAT WE'RE BUILDING</SectionLabel><h2>Ideas in motion.<br/><span>Impact in progress.</span></h2></div>
          <p className="heading-aside">We work on practical solutions for real needs—and we're developing products of our own, too.</p>
        </div>
        <div className="work-feature">
          <div className="work-visual">
            <div className="work-visual-top"><span>ATYU / PRODUCT LAB</span><span>EXPLORING THE POSSIBLE</span></div>
            <div className="product-orbit"><div className="product-ring ring-a"></div><div className="product-ring ring-b"></div><div className="product-ring ring-c"></div><div className="product-cube"><Blocks size={54} strokeWidth={1}/></div><span className="orbit-label label-a">IDEA</span><span className="orbit-label label-b">PROTOTYPE</span><span className="orbit-label label-c">POSSIBILITY</span></div>
            <div className="work-visual-bottom"><span>RESEARCH → DESIGN → BUILD</span><span className="live-dot"></span></div>
          </div>
          <div className="work-content"><span className="project-kicker"><Sparkles size={14}/> IN-HOUSE PRODUCT DEVELOPMENT</span><h3>We don't just solve today's problems. We explore tomorrow's possibilities.</h3><p>Alongside client work, we're investing in an original product vision—bringing together connected hardware and software to solve a meaningful real-world challenge.</p><div className="work-note"><span className="note-icon"><Zap size={17}/></span><span><b>Currently in development</b><small>More details coming as the product takes shape.</small></span></div><a href="#contact" className="text-link">Talk to us about collaboration <ArrowUpRight size={16}/></a></div>
        </div>
        <div className="work-foot"><span>SELECTED WORK & PARTNERSHIPS</span><span>Our project portfolio is growing. <a href="#contact">Ask us what we're working on <ArrowUpRight size={13}/></a></span></div>
      </section>

      <section className="about-section" id="about">
        <div className="container about-inner">
          <div className="about-mark"><img className="about-logo-image" src="/atyu-logo.png" alt="ATYU logo" /><span>ATYU / EST. TO BUILD WHAT MATTERS</span></div>
          <div className="about-copy"><SectionLabel number="04">WHY ATYU</SectionLabel><h2>More than a service.<br/><span>A technology partner.</span></h2><p>ATYU is built on a simple belief: useful innovation happens when people, engineering and execution come together. We take ownership of the details, stay curious about emerging technology and keep the real-world outcome in focus.</p>
            <div className="principles"><div><Check size={15}/> <span>Think from the problem</span></div><div><Check size={15}/> <span>Build across disciplines</span></div><div><Check size={15}/> <span>Make technology useful</span></div><div><Check size={15}/> <span>Stay for the next iteration</span></div></div>
          </div>
        </div>
      </section>

      <section className="contact-section container" id="contact">
        <div className="contact-panel">
          <div className="contact-orb"></div>
          <div className="contact-content"><SectionLabel number="05">LET'S MAKE IT REAL</SectionLabel><h2>Have a challenge?<br/><em>We're @ your service.</em></h2><p>Tell us what you're imagining, what isn't working, or what you'd like to make possible. We'll start with a conversation.</p>
            <a className="button button-primary" href="mailto:?subject=Let%27s%20build%20something%20with%20ATYU">Start a conversation <ArrowUpRight size={17}/></a>
          </div>
          <div className="contact-side"><span>GOOD THINGS START<br/>WITH A HELLO.</span><a href="mailto:?subject=Hello%20ATYU%20Technologies" aria-label="Compose an email to ATYU Technologies with a blank recipient">Send us an email <ArrowUpRight size={15}/></a><small>ATYU TECHNOLOGIES<br/>YOUR TECHNOLOGY PARTNER</small></div>
        </div>
      </section>

      <footer className="footer">
        <div className="container footer-main"><Logo light/><p>Technology, built around you.<br/>Your vision. Our innovation. @ your service.</p><div className="footer-links"><a href="#services">Capabilities</a><a href="#approach">Our approach</a><a href="#work">Product lab</a><a href="#contact">Contact</a></div><a className="back-top" href="#top">BACK TO TOP <ArrowUpRight size={14}/></a></div>
        <div className="container footer-bottom"><span>© {new Date().getFullYear()} ATYU TECHNOLOGIES. ALL RIGHTS RESERVED.</span><span>BUILT WITH INTENT <i>✳</i></span></div>
      </footer>
    </main>
  );
}
