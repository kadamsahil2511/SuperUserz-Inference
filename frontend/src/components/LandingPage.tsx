import { Link } from 'react-router-dom';
import {
  Activity,
  ArrowRight,
  AudioLines,
  BadgeIndianRupee,
  Check,
  Copy,
  Cpu,
  Gauge,
  GitBranch,
  Mic,
  Server,
  ShieldCheck,
  Terminal,
} from 'lucide-react';
import logoInk from '../assets/brand/superuserz-lockup-ink-transparent.png';
import logoCream from '../assets/brand/superuserz-horizontal-cream-transparent.png';
import appTile from '../assets/brand/superuserz-app-tile-orange.png';
import './LandingPage.css';

const flowSteps = [
  { icon: Server, label: 'Edge', detail: 'Auth, routing, sessions' },
  { icon: Mic, label: 'STT', detail: 'Speech to text worker' },
  { icon: Cpu, label: 'LLM', detail: 'Reasoning worker' },
  { icon: AudioLines, label: 'TTS', detail: 'Voice response worker' },
];

const economics = [
  { value: '₹3', label: 'target customer price / min' },
  { value: '₹0.20', label: 'estimated GPU cost / output min' },
  { value: '₹2.80', label: 'target contribution / min' },
  { value: '1.79L', label: 'mins/year for ₹5L target' },
];

const cases = [
  'Voice agents that need predictable per-minute cost',
  'Developer teams that want API ownership under their domain',
  'AI products that cannot afford idle GPU burn',
];

const LandingPage = () => {
  return (
    <div className="landing-page">
      <header className="landing-nav">
        <a href="#top" className="landing-logo" aria-label="SuperUserz home">
          <img src={logoInk} alt="SuperUserz" />
        </a>
        <nav className="landing-links" aria-label="Primary navigation">
          <a href="#platform">Platform</a>
          <a href="#economics">Economics</a>
          <a href="#api">API</a>
        </nav>
        <Link className="nav-cta" to="/signup">
          Join waitlist
          <ArrowRight size={16} aria-hidden="true" />
        </Link>
      </header>

      <main id="top">
        <section className="hero-band">
          <div className="hero-copy">
            <span className="eyebrow">
              <span aria-hidden="true">|</span>
              Voice inference engine
            </span>
            <h1>Budget-first voice AI infrastructure.</h1>
            <p className="hero-lede">
              SuperUserz routes voice turns through a lightweight edge gateway and
              serverless GPU workers, so teams can run STT, LLM, and TTS without
              paying for idle compute.
            </p>
            <div className="hero-actions">
              <Link className="button button-primary" to="/signup">
                Start inferencing
                <ArrowRight size={18} aria-hidden="true" />
              </Link>
              <a className="button button-secondary" href="#api">
                View API
              </a>
            </div>
          </div>

          <div className="terminal-shell" aria-label="SuperUserz terminal preview">
            <div className="terminal-top">
              <img src={appTile} alt="" aria-hidden="true" />
              <div>
                <span>superuserz</span>
                <strong>200 OK</strong>
              </div>
            </div>
            <pre>
              <code>{`curl https://api.superuserz.com/v1/voice/process \\
  -H "Authorization: Bearer YOUR_KEY" \\
  -d '{"session_id":"demo","audio_format":"wav"}'`}</code>
            </pre>
            <div className="terminal-status">
              <span><Activity size={15} /> loop tracked</span>
              <span><ShieldCheck size={15} /> no raw audio logs</span>
              <span><Gauge size={15} /> scale-to-zero GPU</span>
            </div>
          </div>
        </section>

        <section className="trust-strip" aria-label="Platform highlights">
          <span>VPS control plane</span>
          <span>RunPod serverless workers</span>
          <span>Typed errors</span>
          <span>Usage metrics ready</span>
        </section>

        <section className="section-grid" id="platform">
          <div className="section-heading">
            <span className="eyebrow">Platform</span>
            <h2>Own the route. Rent the GPU only when it earns.</h2>
          </div>
          <div className="feature-grid">
            <article className="feature-card">
              <Server size={24} aria-hidden="true" />
              <h3>Stable edge gateway</h3>
              <p>Fastify on VPS handles auth, sessions, validation, rate limits, and domain control.</p>
            </article>
            <article className="feature-card">
              <GitBranch size={24} aria-hidden="true" />
              <h3>Stateless worker chain</h3>
              <p>STT, LLM, and TTS workers deploy separately as isolated Docker images.</p>
            </article>
            <article className="feature-card">
              <ShieldCheck size={24} aria-hidden="true" />
              <h3>Safer by default</h3>
              <p>Structured logs, typed downstream failures, and no raw audio storage by default.</p>
            </article>
          </div>
        </section>

        <section className="dark-band">
          <div className="dark-copy">
            <img src={logoCream} alt="SuperUserz" />
            <h2>One voice turn, four clean boundaries.</h2>
            <p>
              Client audio enters the gateway, flows through specialized GPU workers,
              then returns as a structured voice response with observable latency.
            </p>
          </div>
          <div className="flow-row">
            {flowSteps.map((step, index) => {
              const Icon = step.icon;
              return (
                <div className="flow-item" key={step.label}>
                  <Icon size={24} aria-hidden="true" />
                  <strong>{step.label}</strong>
                  <span>{step.detail}</span>
                  {index < flowSteps.length - 1 && <ArrowRight className="flow-arrow" size={18} aria-hidden="true" />}
                </div>
              );
            })}
          </div>
        </section>

        <section className="economics-section" id="economics">
          <div className="section-heading">
            <span className="eyebrow">Unit Economics</span>
            <h2>Built around minute-level margin discipline.</h2>
            <p>
              The MVP model starts with a ₹3/min target price, serverless GPU work,
              and explicit worst-case planning so the business can close the loop early.
            </p>
          </div>
          <div className="metric-grid">
            {economics.map((metric) => (
              <article className="metric-card" key={metric.label}>
                <strong>{metric.value}</strong>
                <span>{metric.label}</span>
              </article>
            ))}
          </div>
          <div className="scenario-row">
            <div>
              <BadgeIndianRupee size={22} aria-hidden="true" />
              <strong>Base case</strong>
              <span>₹5L annual profit target needs about 1,78,572 processed minutes.</span>
            </div>
            <div>
              <Gauge size={22} aria-hidden="true" />
              <strong>Worst case</strong>
              <span>At ₹2/min production cost, the same target needs about 5,00,000 minutes.</span>
            </div>
          </div>
        </section>

        <section className="api-section" id="api">
          <div className="api-copy">
            <span className="eyebrow">Developer API</span>
            <h2>Simple contract in, structured voice response out.</h2>
            <ul>
              {cases.map((item) => (
                <li key={item}>
                  <Check size={17} aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="code-window">
            <div className="code-header">
              <span><Terminal size={16} /> POST /v1/voice/process</span>
              <button aria-label="Copy sample request">
                <Copy size={16} aria-hidden="true" />
              </button>
            </div>
            <pre>
              <code>{`{
  "success": true,
  "data": {
    "transcription": "Hello",
    "response_text": "Hi, how can I help?",
    "audio_output_b64": "base64-audio"
  },
  "error": null
}`}</code>
            </pre>
          </div>
        </section>

        <section className="final-cta">
          <span className="eyebrow">Close the loop</span>
          <h2>Launch the first low-cost voice loop, then meter every minute.</h2>
          <Link className="button button-primary" to="/signup">
            Join waitlist
            <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </section>
      </main>

      <footer className="landing-footer">
        <span>Simple AI inference. Built for developers. Priced for everyone.</span>
        <a href="https://superuserz.com">superuserz.com</a>
      </footer>
    </div>
  );
};

export default LandingPage;
