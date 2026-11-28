import { useState } from "react";
import "./App.css";

function App() {
    const [result, setResult] = useState(null);
    const [action, setAction] = useState("Read public document");
const [resource, setResource] = useState("public://research-brief.pdf");
const [prompt, setPrompt] = useState("");
  return (
    <main className="app-shell">
      <aside className="sidebar">
        <a className="brand" href="#">
          <span className="brand-icon">A</span>
          <span>Agent<span className="brand-light">Trust</span></span>
        </a>

        <p className="nav-label">WORKSPACE</p>
        <nav className="navigation" aria-label="Main navigation">
          <a className="nav-item active" href="#overview">
            <span>▦</span> Overview
          </a>
          <a className="nav-item" href="#security-check">
            <span>◇</span> Security check
          </a>
          <a className="nav-item" href="#approvals">
            <span>◷</span> Approvals
          </a>
          <a className="nav-item" href="#audit-log">
            <span>≡</span> Audit log
          </a>
        </nav>

        <div className="sidebar-bottom">
          <div className="user-avatar">AD</div>
          <div>
            <strong>Demo workspace</strong>
            <span>Local prototype</span>
          </div>
        </div>
      </aside>

      <section className="main-content" id="overview">
        <header className="topbar">
          <span className="breadcrumb">Workspace / Overview</span>
          <span className="environment"><i /> DEMO ENVIRONMENT</span>
        </header>

        <div className="page-heading">
          <div>
            <p className="eyebrow">AI AGENT SECURITY &amp; CONTROL</p>
            <h1>Trust every action.</h1>
            <p className="intro">
              Review an agent’s request before it reaches a protected resource.
            </p>
          </div>
          <a className="primary-button" href="#security-check">
            <span>＋</span> Check an action
          </a>
        </div>

        <section className="stats-grid" aria-label="Workspace summary">
          <article className="stat-card">
            <div className="stat-top"><span>Registered agents</span><span className="stat-icon blue">◇</span></div>
            <strong>04</strong>
            <small>Demo agents configured</small>
          </article>
          <article className="stat-card">
            <div className="stat-top"><span>Actions reviewed</span><span className="stat-icon violet">↗</span></div>
            <strong>128</strong>
            <small>Requests checked by policy</small>
          </article>
          <article className="stat-card">
            <div className="stat-top"><span>Blocked requests</span><span className="stat-icon red">⊘</span></div>
            <strong>09</strong>
            <small>Permission or risk concerns</small>
          </article>
          <article className="stat-card">
            <div className="stat-top"><span>Need approval</span><span className="stat-icon amber">◷</span></div>
            <strong>03</strong>
            <small>Waiting for human review</small>
          </article>
        </section>

        <section className="content-grid">
          <article className="panel action-panel" id="security-check">
            <div className="panel-heading">
              <div>
                <p className="eyebrow">PRE-EXECUTION GATE</p>
                <h2>Check an agent action</h2>
              </div>
              <span className="step-badge">01 / 03</span>
            </div>

            <p className="panel-description">
              Send a simulated request through the AgentTrust security checks.
            </p>

            <label htmlFor="agent">AI agent</label>
            <select id="agent" defaultValue="research">
              <option value="research">Research Assistant</option>
              <option value="email">Email Assistant</option>
              <option value="files">File Manager</option>
              <option value="database">Database Assistant</option>
            </select>

            <label htmlFor="action">Requested action</label>
            <input id="action" type="text" defaultValue="Read public document" />

            <label htmlFor="resource">Target resource</label>
            <input id="resource" type="text" defaultValue="public://research-brief.pdf" />

            <button
  className="check-button"
  type="button"
  onClick={() =>
    setResult({
      decision: "ALLOW",
      reason: "Demo result: the action is ready for security checks.",
    })
  }
>
  <span>◇</span> Run security check
</button>

{result && (
  <div className="result-box" role="status">
    <strong>Decision: {result.decision}</strong>
    <p>{result.reason}</p>
  </div>
)}
            <p className="form-note">Demo only · no real files or services are accessed</p>
          </article>

          <article className="panel decision-panel">
            <div className="panel-heading">
              <div>
                <p className="eyebrow">SECURITY PIPELINE</p>
                <h2>Every request, checked</h2>
              </div>
              <span className="secure-badge"><i /> READY</span>
            </div>

            <div className="pipeline">
              <div className="pipeline-row">
                <span className="pipeline-icon">✓</span>
                <div><strong>Identity &amp; permissions</strong><small>Confirm agent and allowed access</small></div>
                <span className="pipeline-state">CHECK</span>
              </div>
              <div className="pipeline-row">
                <span className="pipeline-icon">⌕</span>
                <div><strong>Prompt injection scan</strong><small>Look for suspicious instructions</small></div>
                <span className="pipeline-state">SCAN</span>
              </div>
              <div className="pipeline-row">
                <span className="pipeline-icon">↗</span>
                <div><strong>Risk &amp; policy decision</strong><small>Allow, block, or request review</small></div>
                <span className="pipeline-state">SCORE</span>
              </div>
              <div className="pipeline-row">
                <span className="pipeline-icon">≡</span>
                <div><strong>Audit record</strong><small>Keep a trace of the decision</small></div>
                <span className="pipeline-state">LOG</span>
              </div>
            </div>

            <div className="decision-note">
              <span>i</span>
              <p>
                AgentTrust evaluates the request <strong>before</strong> a simulated
                action is carried out.
              </p>
            </div>
          </article>
        </section>

        <footer className="page-footer">
          <span>AgentTrust · Team VYROX</span>
          <span>Hackathon prototype · simulated operations only</span>
        </footer>
      </section>
    </main>
  );
}

export default App;