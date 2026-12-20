import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer
} from "recharts";
import { useEffect, useState } from "react";
import {
  LayoutDashboard,
  FolderKanban,
  Rocket,
  AlertTriangle,
  Plus,
  Trash2,
  RefreshCw
} from "lucide-react";

import api from "./services/api";
import "./App.css";

function App() {
  const [page, setPage] = useState("Dashboard");
  const [showDashboard, setShowDashboard] = useState(false);
  const [projects, setProjects] = useState([]);
  const [deployments, setDeployments] = useState([]);
  const [incidents, setIncidents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [projectForm, setProjectForm] = useState({
    name: "",
    description: "",
    environment: "Development",
    repositoryUrl: ""
  });

  const [deploymentForm, setDeploymentForm] = useState({
    projectId: "",
    version: "",
    environment: "Development",
    status: "Pending",
    commitHash: "",
    deploymentNotes: ""
  });

  const [incidentForm, setIncidentForm] = useState({
    projectId: "",
    title: "",
    description: "",
    severity: "Medium"
  });

  const notify = (message) => {
    setSuccess(message);
    setError("");
    setTimeout(() => setSuccess(""), 3000);
  };

  const loadData = async () => {
    try {
      setLoading(true);
      setError("");

      const [projectRes, deploymentRes, incidentRes] =
        await Promise.all([
          api.get("/projects"),
          api.get("/deployments"),
          api.get("/incidents")
        ]);

      setProjects(projectRes.data.data || []);
      setDeployments(deploymentRes.data.data || []);
      setIncidents(incidentRes.data.data || []);
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to load data. Check whether the backend is running."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const createProject = async (e) => {
    e.preventDefault();
    try {
      await api.post("/projects", projectForm);
      setProjectForm({
        name: "",
        description: "",
        environment: "Development",
        repositoryUrl: ""
      });
      await loadData();
      notify("Project created successfully!");
    } catch (err) {
      setError(err.response?.data?.message || "Could not create project.");
    }
  };

  const deleteProject = async (id) => {
    if (!window.confirm("Are you sure you want to delete this project?")) return;

    try {
      await api.delete(`/projects/${id}`);
      await loadData();
      notify("Project deleted successfully.");
    } catch (err) {
      setError(err.response?.data?.message || "Could not delete project.");
    }
  };

  const createDeployment = async (e) => {
    e.preventDefault();
    try {
      await api.post("/deployments", deploymentForm);
      setDeploymentForm({
        projectId: "",
        version: "",
        environment: "Development",
        status: "Pending",
        commitHash: "",
        deploymentNotes: ""
      });
      await loadData();
      notify("Deployment recorded successfully!");
    } catch (err) {
      setError(err.response?.data?.message || "Could not record deployment.");
    }
  };

  const createIncident = async (e) => {
    e.preventDefault();
    try {
      await api.post("/incidents", incidentForm);
      setIncidentForm({
        projectId: "",
        title: "",
        description: "",
        severity: "Medium"
      });
      await loadData();
      notify("Incident created successfully!");
    } catch (err) {
      setError(err.response?.data?.message || "Could not create incident.");
    }
  };

  const updateIncident = async (id, status) => {
    try {
      await api.patch(`/incidents/${id}`, { status });
      await loadData();
      notify("Incident status updated.");
    } catch (err) {
      setError(err.response?.data?.message || "Could not update incident.");
    }
  };

  const navigation = [
    { name: "Dashboard", icon: LayoutDashboard },
    { name: "Projects", icon: FolderKanban },
    { name: "Deployments", icon: Rocket },
    { name: "Incidents", icon: AlertTriangle }
  ];

  const openIncidents = incidents.filter(
    (incident) => incident.status !== "Resolved"
  ).length;

  const successfulDeployments = deployments.filter(
    (deployment) => deployment.status === "Successful"
  ).length;

  const failedDeployments = deployments.filter(
    (deployment) => deployment.status === "Failed"
  ).length;

// Deployment analytics
const deploymentChartData = [
  {
    name: "Successful",
    value: deployments.filter(d =>
      String(d.status).toLowerCase().includes("success")
    ).length
  },
  {
    name: "Failed",
    value: deployments.filter(d =>
      String(d.status).toLowerCase().includes("fail")
    ).length
  },
  {
    name: "Other",
    value: deployments.filter(d => {
      const status = String(d.status).toLowerCase();
      return !status.includes("success") && !status.includes("fail");
    }).length
  }
].filter(item => item.value > 0);

// Incident severity analytics
const incidentSeverityData = ["Critical", "High", "Medium", "Low"].map(
  severity => ({
    name: severity,
    value: incidents.filter(
      incident =>
        String(incident.severity).toLowerCase() === severity.toLowerCase()
    ).length
  })
).filter(item => item.value > 0);

const totalSuccessful = deployments.filter(
  d => String(d.status).toLowerCase() === "successful"
).length;

const successRate = deployments.length
  ? Math.round((totalSuccessful / deployments.length) * 100)
  : 0;

if (!showDashboard) {
  return (
    <LandingPage
      onGetStarted={() => {
        setPage("Dashboard");
        setShowDashboard(true);
      }}
    />
  );}
  return (
    <div className="app-layout">
      <aside className="sidebar">
      <div
       className="brand clickable-brand"
       onClick={() => setShowDashboard(false)}
       role="button"
       tabIndex={0}
       onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          setShowDashboard(false);
        }
      }}
      >
    <div className="brand-icon">C</div>
    <div>
      <h2>CloudOps</h2>
      <span>Operations Platform</span>
    </div>
  </div>

        <p className="nav-heading">WORKSPACE</p>

        <nav>
          {navigation.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.name}
                className={`nav-item ${page === item.name ? "active" : ""}`}
                onClick={() => setPage(item.name)}
              >
                <Icon size={18} />
                {item.name}
              </button>
            );
          })}
        </nav>

        <div className="sidebar-bottom">
          <span className="online-dot"></span>
          API workspace
          <span className="connected">Connected</span>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div>
            <h1>{page}</h1>
            <p>Manage your projects and operations</p>
          </div>

          <button className="refresh-btn" onClick={loadData}>
            <RefreshCw size={16} />
            Refresh
          </button>
        </header>

        {error && <div className="alert error">{error}</div>}
        {success && <div className="alert success">{success}</div>}

        {loading ? (
          <div className="loading">Loading CloudOps data...</div>
        ) : (
          <>
            {page === "Dashboard" && (
              <>
                <div className="welcome-panel">
                  <div>
                    <span className="eyebrow">OPERATIONS OVERVIEW</span>
                    <h2>Welcome to CloudOps</h2>
                    <p>
                      Your centralized workspace for projects, deployments
                      and incident management.
                    </p>
                  </div>
                  <div className="welcome-symbol">⌘</div>
                </div>

                <div className="stats-grid">
                  <StatCard title="Total Projects" value={projects.length} icon={<FolderKanban />} />
                  <StatCard title="Total Deployments" value={deployments.length} icon={<Rocket />} />
                  <StatCard title="Successful Deployments" value={successfulDeployments} icon={<Rocket />} />
                  <StatCard title="Failed Deployments" value={failedDeployments} icon={<AlertTriangle />} />
                  <StatCard title="Open Incidents" value={openIncidents} icon={<AlertTriangle />} />
                </div>
                <div className="analytics-grid">

                  {/* Deployment Success Rate */}
                  <section className="panel analytics-panel">
                    <h3>Deployment Success Rate</h3>

                    {deployments.length === 0 ? (
                      <p className="empty">No deployment data available.</p>
                    ) : (
                      <>
                        <div className="donut-wrapper">
                          <ResponsiveContainer width="100%" height={210}>
                            <PieChart>
                              <Pie
                                data={deploymentChartData}
                                dataKey="value"
                                nameKey="name"
                                innerRadius={65}
                                outerRadius={90}
                                paddingAngle={deploymentChartData.length > 1 ? 3 : 0}
                                stroke="none"
                              >
                                {deploymentChartData.map((entry) => (
                                  <Cell
                                    key={entry.name}
                                    fill={
                                      entry.name === "Successful"
                                        ? "#22c55e"
                                        : entry.name === "Failed"
                                        ? "#ef4444"
                                        : "#94a3b8"
                                    }
                                  />
                                ))}
                              </Pie>
                              <Tooltip />
                            </PieChart>
                          </ResponsiveContainer>

                          <div className="donut-center">
                            <strong>{successRate}%</strong>
                            <span>Success rate</span>
                          </div>
                        </div>

                        <div className="custom-legend">
                          {deploymentChartData.map((entry) => (
                            <div className="legend-row" key={entry.name}>
                              <span className="legend-label">
                                <i
                                  className="legend-dot"
                                  style={{
                                    background:
                                      entry.name === "Successful"
                                        ? "#22c55e"
                                        : entry.name === "Failed"
                                        ? "#ef4444"
                                        : "#94a3b8"
                                  }}
                                />
                                {entry.name}
                              </span>

                              <strong>{entry.value}</strong>
                            </div>
                          ))}
                        </div>
                      </>
                    )}
                  </section>

                  {/* Incident Severity */}
                  <section className="panel analytics-panel">
                    <h3>Incident Severity Breakdown</h3>

                    {incidents.length === 0 ? (
                      <p className="empty">No incident data available.</p>
                    ) : (
                      <>
                        <div className="donut-wrapper">
                          <ResponsiveContainer width="100%" height={210}>
                            <PieChart>
                              <Pie
                                data={incidentSeverityData}
                                dataKey="value"
                                nameKey="name"
                                innerRadius={65}
                                outerRadius={90}
                                paddingAngle={incidentSeverityData.length > 1 ? 3 : 0}
                                stroke="none"
                              >
                                {incidentSeverityData.map((entry) => (
                                  <Cell
                                    key={entry.name}
                                    fill={
                                      entry.name === "Critical"
                                        ? "#ef4444"
                                        : entry.name === "High"
                                        ? "#f97316"
                                        : entry.name === "Medium"
                                        ? "#eab308"
                                        : "#22c55e"
                                    }
                                  />
                                ))}
                              </Pie>
                              <Tooltip />
                            </PieChart>
                          </ResponsiveContainer>

                          <div className="donut-center">
                            <strong>{incidents.length}</strong>
                            <span>Total incidents</span>
                          </div>
                        </div>

                        <div className="custom-legend">
                          {incidentSeverityData.map((entry) => (
                            <div className="legend-row" key={entry.name}>
                              <span className="legend-label">
                                <i
                                  className="legend-dot"
                                  style={{
                                    background:
                                      entry.name === "Critical"
                                        ? "#ef4444"
                                        : entry.name === "High"
                                        ? "#f97316"
                                        : entry.name === "Medium"
                                        ? "#eab308"
                                        : "#22c55e"
                                  }}
                                />
                                {entry.name}
                              </span>

                              <strong>{entry.value}</strong>
                            </div>
                          ))}
                        </div>
                      </>
                    )}
                  </section>

                  {/* Recent Deployments */}
                  <section className="panel analytics-panel">
                    <h3>Recent Deployments</h3>

                    {deployments.length === 0 ? (
                      <p className="empty">No deployments recorded yet.</p>
                    ) : (
                      deployments.slice(0, 5).map((deployment) => (
                        <div className="recent-row" key={deployment._id}>
                          <div className="row-icon">
                            <Rocket size={18} />
                          </div>

                          <div className="row-info">
                            <strong>
                              {deployment.projectId?.name || "Unknown Project"}
                            </strong>

                            <span>
                              {deployment.version} · {deployment.environment}
                            </span>

                            <span>
                              {deployment.status} ·{" "}
                              {deployment.createdAt
                                ? new Date(deployment.createdAt).toLocaleDateString()
                                : "Date unavailable"}
                            </span>
                          </div>
                        </div>
                      ))
                    )}
                  </section>

                </div>

                <div className="content-grid">
                  <section className="panel">
                    <h3>Recent Projects</h3>
                    {projects.length === 0 ? (
                      <p className="empty">No projects yet. Create your first project.</p>
                    ) : (
                      projects.slice(0, 5).map((project) => (
                        <div className="recent-row" key={project._id}>
                          <div className="row-icon"><FolderKanban size={18} /></div>
                          <div className="row-info">
                            <strong>{project.name}</strong>
                            <span>{project.environment}</span>
                          </div>
                        </div>
                      ))
                    )}
                  </section>

                  <section className="panel">
                    <h3>Recent Incidents</h3>
                    {incidents.length === 0 ? (
                      <p className="empty">No incidents reported.</p>
                    ) : (
                      incidents.slice(0, 5).map((incident) => (
                        <div className="recent-row" key={incident._id}>
                          <div className="row-icon warning"><AlertTriangle size={18} /></div>
                          <div className="row-info">
                            <strong>{incident.title}</strong>
                            <span>{incident.severity} · {incident.status}</span>
                          </div>
                        </div>
                      ))
                    )}
                  </section>
                </div>
              </>
            )}

            {page === "Projects" && (
              <>
                <section className="panel">
                  <h3><Plus size={18} /> Create New Project</h3>
                  <form className="form-grid" onSubmit={createProject}>
                    <Field label="Project Name">
                      <input required maxLength="100" value={projectForm.name}
                        onChange={(e) => setProjectForm({ ...projectForm, name: e.target.value })}
                        placeholder="e.g. Payment Gateway" />
                    </Field>
                    <Field label="Environment">
                      <select value={projectForm.environment}
                        onChange={(e) => setProjectForm({ ...projectForm, environment: e.target.value })}>
                        <option>Development</option><option>Staging</option><option>Production</option>
                      </select>
                    </Field>
                    <Field label="Repository URL">
                      <input type="url" value={projectForm.repositoryUrl}
                        onChange={(e) => setProjectForm({ ...projectForm, repositoryUrl: e.target.value })}
                        placeholder="https://github.com/..." />
                    </Field>
                    <Field label="Description">
                      <input value={projectForm.description}
                        onChange={(e) => setProjectForm({ ...projectForm, description: e.target.value })}
                        placeholder="Brief project description" />
                    </Field>
                    <button className="primary-btn" type="submit"><Plus size={16} /> Create Project</button>
                  </form>
                </section>

                <section className="panel">
                  <h3>All Projects ({projects.length})</h3>
                  {projects.length === 0 ? <p className="empty">No projects found.</p> :
                    <div className="table-wrap">
                      <table>
                        <thead><tr><th>Name</th><th>Environment</th><th>Repository</th><th>Action</th></tr></thead>
                        <tbody>
                          {projects.map((p) => (
                            <tr key={p._id}>
                              <td><strong>{p.name}</strong><small>{p.description}</small></td>
                              <td><span className="tag">{p.environment}</span></td>
                              <td>{p.repositoryUrl ? <a href={p.repositoryUrl} target="_blank" rel="noreferrer">View repo</a> : "—"}</td>
                              <td><button className="icon-btn danger" onClick={() => deleteProject(p._id)}><Trash2 size={16} /></button></td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  }
                </section>
              </>
            )}

            {page === "Deployments" && (
              <>
                <section className="panel">
                  <h3><Plus size={18} /> Record Deployment</h3>
                  <form className="form-grid" onSubmit={createDeployment}>
                    <Field label="Project">
                      <select required value={deploymentForm.projectId}
                        onChange={(e) => setDeploymentForm({ ...deploymentForm, projectId: e.target.value })}>
                        <option value="">Select project</option>
                        {projects.map((p) => <option key={p._id} value={p._id}>{p.name}</option>)}
                      </select>
                    </Field>
                    <Field label="Version">
                      <input required value={deploymentForm.version}
                        onChange={(e) => setDeploymentForm({ ...deploymentForm, version: e.target.value })}
                        placeholder="v1.0.0" />
                    </Field>
                    <Field label="Environment">
                      <select value={deploymentForm.environment}
                        onChange={(e) => setDeploymentForm({ ...deploymentForm, environment: e.target.value })}>
                        <option>Development</option><option>Staging</option><option>Production</option>
                      </select>
                    </Field>
                    <Field label="Status">
                      <select value={deploymentForm.status}
                        onChange={(e) => setDeploymentForm({ ...deploymentForm, status: e.target.value })}>
                        <option>Pending</option><option>Successful</option><option>Failed</option>
                      </select>
                    </Field>
                    <Field label="Commit Hash">
                      <input value={deploymentForm.commitHash}
                        onChange={(e) => setDeploymentForm({ ...deploymentForm, commitHash: e.target.value })}
                        placeholder="Optional commit hash" />
                    </Field>
                    <Field label="Notes">
                      <input value={deploymentForm.deploymentNotes}
                        onChange={(e) => setDeploymentForm({ ...deploymentForm, deploymentNotes: e.target.value })}
                        placeholder="Deployment notes" />
                    </Field>
                    <button className="primary-btn" type="submit" disabled={projects.length === 0}>
                      <Plus size={16} /> Record Deployment
                    </button>
                    {projects.length === 0 && <p className="empty">Create a project first.</p>}
                  </form>
                </section>

                <section className="panel">
                  <h3>Deployment History ({deployments.length})</h3>
                  {deployments.length === 0 ? <p className="empty">No deployments recorded.</p> :
                    <div className="table-wrap">
                      <table>
                        <thead><tr><th>Project</th><th>Version</th><th>Environment</th><th>Status</th><th>Date</th></tr></thead>
                        <tbody>
                          {deployments.map((d) => (
                            <tr key={d._id}>
                              <td>{d.projectId?.name || "Unknown project"}</td>
                              <td>{d.version}</td>
                              <td>{d.environment}</td>
                              <td><span className={`status ${d.status.toLowerCase()}`}>{d.status}</span></td>
                              <td>{new Date(d.createdAt).toLocaleDateString()}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  }
                </section>
              </>
            )}

            {page === "Incidents" && (
              <>
                <section className="panel">
                  <h3><Plus size={18} /> Report New Incident</h3>
                  <form className="form-grid" onSubmit={createIncident}>
                    <Field label="Project">
                      <select required value={incidentForm.projectId}
                        onChange={(e) => setIncidentForm({ ...incidentForm, projectId: e.target.value })}>
                        <option value="">Select project</option>
                        {projects.map((p) => <option key={p._id} value={p._id}>{p.name}</option>)}
                      </select>
                    </Field>
                    <Field label="Incident Title">
                      <input required maxLength="150" value={incidentForm.title}
                        onChange={(e) => setIncidentForm({ ...incidentForm, title: e.target.value })}
                        placeholder="e.g. Payment API unavailable" />
                    </Field>
                    <Field label="Severity">
                      <select value={incidentForm.severity}
                        onChange={(e) => setIncidentForm({ ...incidentForm, severity: e.target.value })}>
                        <option>Low</option><option>Medium</option><option>High</option><option>Critical</option>
                      </select>
                    </Field>
                    <Field label="Description">
                      <input value={incidentForm.description}
                        onChange={(e) => setIncidentForm({ ...incidentForm, description: e.target.value })}
                        placeholder="Describe the issue" />
                    </Field>
                    <button className="primary-btn" type="submit" disabled={projects.length === 0}>
                      <Plus size={16} /> Create Incident
                    </button>
                    {projects.length === 0 && <p className="empty">Create a project first.</p>}
                  </form>
                </section>

                <section className="panel">
                  <h3>Incident Management ({incidents.length})</h3>
                  {incidents.length === 0 ? <p className="empty">No incidents reported.</p> :
                    <div className="table-wrap">
                      <table>
                        <thead><tr><th>Incident</th><th>Project</th><th>Severity</th><th>Status</th><th>Reported</th></tr></thead>
                        <tbody>
                          {incidents.map((i) => (
                            <tr key={i._id}>
                              <td><strong>{i.title}</strong><small>{i.description}</small></td>
                              <td>{i.projectId?.name || "Unknown project"}</td>
                              <td><span className={`severity ${i.severity.toLowerCase()}`}>{i.severity}</span></td>
                              <td>
                                <select className="status-select" value={i.status}
                                  onChange={(e) => updateIncident(i._id, e.target.value)}>
                                  <option>Open</option><option>Investigating</option><option>Resolved</option>
                                </select>
                              </td>
                              <td>{new Date(i.createdAt).toLocaleDateString()}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  }
                </section>
              </>
            )}
          </>
        )}
      </main>
    </div>
  );
}


function LandingPage({ onGetStarted }) {
  useEffect(() => {
    const elements = document.querySelectorAll(".reveal");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );

    elements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, []);

  return (
    <div className="landing-page">
      <nav className="landing-nav">
        <div className="landing-brand">
          <div className="landing-logo">C</div>
          <span>CloudOps</span>
        </div>

        <button className="nav-cta" onClick={onGetStarted}>
          Open Dashboard ↗
        </button>
      </nav>

      <section className="hero-section">
        <div className="hero-glow"></div>

        <div className="hero-content">
          <span className="hero-label">
            YOUR INFRASTRUCTURE COMMAND CENTER
          </span>

          <h1>
            Deploy.
            <br />
            Monitor.
            <br />
            <span>Manage.</span>
          </h1>

          <p>
            One unified workspace to manage projects,
            track deployments and stay ahead of incidents.
          </p>

          <button className="hero-button" onClick={onGetStarted}>
            Get Started <span>→</span>
          </button>

          <div className="hero-caption">
            <span className="live-dot"></span>
            Your operations, organized in one place.
          </div>
        </div>

        <div className="hero-visual">
          <div className="orbit orbit-one"></div>
          <div className="orbit orbit-two"></div>

          <div className="cloud-core">
            <span>☁</span>
            <strong>CLOUD</strong>
            <small>OPERATIONS</small>
          </div>

          <div className="orbit-node node-one">↗</div>
          <div className="orbit-node node-two">⌘</div>
          <div className="orbit-node node-three">✓</div>
          <div className="orbit-node node-four">⚡</div>
        </div>

        <div className="scroll-indicator">
          <span>SCROLL TO EXPLORE</span>
          <div className="scroll-line"></div>
        </div>
      </section>

      <section className="intro-section reveal">
        <span className="section-label">ONE PLATFORM. THREE CAPABILITIES.</span>
        <h2>
          Everything your operations
          <br />
          need. <span>Nothing they don't.</span>
        </h2>
        <p>
          CloudOps brings your essential operational workflows
          together in a simple, centralized workspace.
        </p>
      </section>

      <section className="feature-section">
        <div className="feature-card reveal">
          <div className="feature-number">01 / PROJECTS</div>
          <div className="feature-symbol">▦</div>
          <h3>Know what you're building.</h3>
          <p>
            Organize your projects, environments and repository
            information from one central workspace.
          </p>
          <span className="feature-arrow">↗</span>
        </div>

        <div className="feature-card reveal">
          <div className="feature-number">02 / DEPLOYMENTS</div>
          <div className="feature-symbol">↗</div>
          <h3>Track every release.</h3>
          <p>
            Record deployment versions, environments, commit
            references and deployment outcomes.
          </p>
          <span className="feature-arrow">↗</span>
        </div>

        <div className="feature-card reveal">
          <div className="feature-number">03 / INCIDENTS</div>
          <div className="feature-symbol">⌁</div>
          <h3>Stay on top of incidents.</h3>
          <p>
            Report operational issues, assign severity and
            track incident resolution status.
          </p>
          <span className="feature-arrow">↗</span>
        </div>
      </section>

      <section className="final-cta reveal">
        <span className="section-label">READY TO TAKE CONTROL?</span>
        <h2>Your operations.<br />One command center.</h2>
        <p>Bring your CloudOps workflow together.</p>
        <button className="hero-button" onClick={onGetStarted}>
          Get Started <span>→</span>
        </button>
      </section>

      <footer className="landing-footer">
        <div className="landing-brand">
          <div className="landing-logo">C</div>
          <span>CloudOps</span>
        </div>
        <span>Cloud Deployment & Incident Management Platform</span>
        <span>© 2026 CloudOps</span>
      </footer>
    </div>
  );
}


function StatCard({ title, value, icon }) {
  return (
    <div className="stat-card">
      <div className="stat-top"><span>{title}</span><div className="stat-icon">{icon}</div></div>
      <h2>{value}</h2>
    </div>
  );
}

function Field({ label, children }) {
  return <label className="field"><span>{label}</span>{children}</label>;
}

export default App;
