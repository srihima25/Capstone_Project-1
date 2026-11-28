import { useEffect, useState } from "react";
import {
  Routes,
  Route,
  NavLink,
  useNavigate,
  useLocation,
} from "react-router-dom";
import {
  LayoutDashboard,
  ClipboardPenLine,
  BrainCircuit,
  Scale,
  FileText,
  Settings,
  Menu,
  X,
  Search,
  Bell,
  ArrowRight,
  ShieldCheck,
  Sparkles,
  CircleDollarSign,
  CheckCircle2,
  Download,
  Eye,
  SlidersHorizontal,
  Activity,
  AlertTriangle,
} from "lucide-react";
import {
  Card,
  Badge,
  SectionTitle,
  StatCard,
  RiskGauge,
  Notice,
  Tip,
  ThemeToggle,
} from "./components/UI";
import {
  TrendChart,
  RiskBars,
  Donut,
  MiniBars,
  Lines,
} from "./components/Charts";
import {
  mockRiskResult,
  dashboardStats,
  riskDistribution,
  applicationsOverTime,
  defaultDistribution,
  applicants,
  featureImportance,
  fairnessMetrics,
  fairnessCharts,
  reports,
} from "./data/mockData";
import HomePage from "./pages/Home";
import AuthPage from "./pages/Auth";
import ApplicationsPage from "./pages/Applications";
import { api } from "./api";
const navItems = [
  { to: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  {
    to: "/credit-assessment",
    label: "Credit assessment",
    icon: ClipboardPenLine,
  },
  { to: "/prediction", label: "Predictions", icon: BrainCircuit },
  { to: "/explainability", label: "Explainability", icon: Sparkles },
  { to: "/fairness", label: "Fairness", icon: Scale },
  { to: "/reports", label: "Reports", icon: FileText },
  { to: "/settings", label: "Settings", icon: Settings },
];
function Sidebar({ open, setOpen }) {
  return (
    <aside className={`sidebar ${open ? "open" : ""}`}>
      <div className="brand">
        <div className="brand-mark">
          <ShieldCheck size={21} />
        </div>
        <span>
          credit<span>lens</span>
        </span>
        <button className="icon-btn close-nav" onClick={() => setOpen(false)}>
          <X size={18} />
        </button>
      </div>
      <div className="workspace-label">
        WORKSPACE <span>DEMO</span>
      </div>
      <nav>
        {navItems.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            onClick={() => setOpen(false)}
            className={({ isActive }) => (isActive ? "active" : "")}
          >
            <Icon size={18} />
            <span>{label}</span>
          </NavLink>
        ))}
      </nav>
      <div className="sidebar-bottom">
        <div className="help-box">
          <div className="help-icon">
            <CircleDollarSign size={18} />
          </div>
          <strong>Trust, by design.</strong>
          <p>Every decision should be clear and responsible.</p>
          <button onClick={() => setOpen(false)}>
            Learn about our approach <ArrowRight size={14} />
          </button>
        </div>
        <div className="user-mini">
          <div className="avatar">AK</div>
          <div>
            <strong>Alex Kumar</strong>
            <span>Risk analyst</span>
          </div>
          <Settings size={16} />
        </div>
      </div>
    </aside>
  );
}
function Topbar({ setOpen, notify, theme, setTheme }) {
  const location = useLocation();
  const title =
    navItems.find((item) => location.pathname.startsWith(item.to))?.label ||
    "Overview";
  return (
    <header className="topbar">
      <button className="icon-btn menu-btn" onClick={() => setOpen(true)}>
        <Menu size={21} />
      </button>
      <div>
        <span className="breadcrumb">
          Workspace / <b>{title}</b>
        </span>
        <h1>{title}</h1>
      </div>
      <div className="top-actions">
        <label className="search">
          <Search size={17} />
          <input placeholder="Search anything..." />
        </label>
        <ThemeToggle theme={theme} setTheme={setTheme} />
        <button
          className="icon-btn notify"
          onClick={() => notify("You are all caught up.")}
        >
          <Bell size={18} />
          <i></i>
        </button>
        <div className="top-avatar">PU</div>
      </div>
    </header>
  );
}
function Shell({ children }) {
  const [open, setOpen] = useState(false);
  const [toast, setToast] = useState("");
  const [theme, setTheme] = useState(
    () => localStorage.getItem("creditlens-theme") || "light",
  );
  const notify = (message) => {
    setToast(message);
    setTimeout(() => setToast(""), 3200);
  };
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);
  const changeTheme = (next) => {
    setTheme(next);
    localStorage.setItem("creditlens-theme", next);
  };
  return (
    <div className="app-shell">
      <Sidebar open={open} setOpen={setOpen} />
      <main className="main">
        <Topbar
          setOpen={setOpen}
          notify={notify}
          theme={theme}
          setTheme={changeTheme}
        />
        <div className="page-content">{children}</div>
      </main>
      {toast && (
        <div className="toast">
          <CheckCircle2 size={18} />
          {toast}
        </div>
      )}
    </div>
  );
}
function Home() {
  const navigate = useNavigate();
  return (
    <div className="landing">
      <div className="landing-nav">
        <div className="brand">
          <div className="brand-mark">
            <ShieldCheck size={21} />
          </div>
          <span>
            credit<span>lens</span>
          </span>
        </div>
        <div className="landing-links">
          <a href="#method">Our approach</a>
          <a href="#features">Capabilities</a>
          <button
            className="button button-dark"
            onClick={() => navigate("/dashboard")}
          >
            Open workspace <ArrowRight size={16} />
          </button>
        </div>
      </div>
      <section className="hero">
        <div className="hero-copy">
          <div className="pill">
            <span></span> Responsible lending intelligence
          </div>
          <h1>
            Smarter credit decisions.<em> Explainable. Fair. Transparent.</em>
          </h1>
          <p>
            An AI-powered credit risk assessment platform that predicts loan
            default risk while clearly explaining decisions and monitoring
            fairness.
          </p>
          <div className="hero-buttons">
            <button
              className="button button-primary"
              onClick={() => navigate("/credit-assessment")}
            >
              Assess credit risk <ArrowRight size={16} />
            </button>
            <button
              className="button button-ghost"
              onClick={() => navigate("/dashboard")}
            >
              Explore dashboard
            </button>
          </div>
          <div className="trust-row">
            <span>
              <CheckCircle2 size={15} /> Explainable by default
            </span>
            <span>
              <CheckCircle2 size={15} /> Fairness monitored
            </span>
          </div>
        </div>
        <div className="hero-visual">
          <div className="visual-top">
            <span>LIVE ASSESSMENT</span>
            <span className="live-dot"></span>
          </div>
          <div className="visual-score">
            <RiskGauge score={72} />
            <div>
              <span className="muted">Current applicant</span>
              <h3>Credit risk score</h3>
              <Badge tone="low">Low risk</Badge>
            </div>
          </div>
          <div className="visual-divider"></div>
          <div className="visual-details">
            <div>
              <span>Prediction</span>
              <strong>Likely to repay</strong>
            </div>
            <div>
              <span>Default probability</span>
              <strong>18%</strong>
            </div>
          </div>
          <div className="visual-spark">
            <Activity size={16} />
            <span>Score confidence</span>
            <strong>94.2%</strong>
          </div>
        </div>
      </section>
      <section className="feature-section" id="features">
        <SectionTitle
          eyebrow="One clear view"
          title="Trust is built into every decision."
          subtitle="Designed for teams who need to move quickly without losing sight of the human impact."
        />
        <div className="feature-grid">
          <Feature
            icon={Activity}
            number="01"
            title="Credit risk"
            text="Predict the probability of loan default using a complete view of applicant financial information."
          />
          <Feature
            icon={Sparkles}
            number="02"
            title="Explainability"
            text="Understand which factors shaped a prediction and give every decision a reason people can follow."
          />
          <Feature
            icon={Scale}
            number="03"
            title="Fairness"
            text="Monitor whether outcomes stay consistent and responsible across the groups you serve."
          />
        </div>
      </section>
      <section className="method" id="method">
        <SectionTitle
          eyebrow="The workflow"
          title="From application to accountable action."
        />
        <div className="steps">
          {[
            "Applicant information",
            "Risk assessment",
            "Explainable prediction",
            "Fairness analysis",
            "Transparent decision",
          ].map((step, i) => (
            <div className="step" key={step}>
              <span>0{i + 1}</span>
              <strong>{step}</strong>
              {i < 4 && <ArrowRight size={17} />}
            </div>
          ))}
        </div>
      </section>
      <section className="landing-cta">
        <div>
          <span className="eyebrow">Build better lending systems</span>
          <h2>Make credit decisions more transparent and responsible.</h2>
        </div>
        <button
          className="button button-light"
          onClick={() => navigate("/credit-assessment")}
        >
          Get started <ArrowRight size={16} />
        </button>
      </section>
      <footer className="landing-footer">
        <div className="brand">
          <div className="brand-mark">
            <ShieldCheck size={18} />
          </div>
          <span>
            credit<span>lens</span>
          </span>
        </div>
        <span>Frontend demo • Mock data only</span>
      </footer>
    </div>
  );
}
function Feature({ icon: Icon, number, title, text }) {
  return (
    <Card className="feature-card">
      <div className="feature-icon">
        <Icon size={21} />
      </div>
      <span className="feature-number">{number}</span>
      <h3>{title}</h3>
      <p>{text}</p>
      <ArrowRight size={18} />
    </Card>
  );
}
function Dashboard() {
  const currentDate = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  });

  return (
    <>
      <div className="page-intro">
        <div>
          <span className="eyebrow">{currentDate}</span>
          <h2>Good morning, Prasanna.</h2>
          <p>Here is what is happening across your credit portfolio.</p>
        </div>
        <button className="button button-primary">
          <FileText size={16} /> Generate report
        </button>
      </div>
      <div className="stats-grid">
        {dashboardStats.map((s) => (
          <StatCard
            key={s.label}
            {...s}
            icon={
              {
                layers: LayoutDashboard,
                check: CheckCircle2,
                alert: AlertTriangle,
                activity: Activity,
              }[s.icon]
            }
          />
        ))}
      </div>
      <div className="dashboard-grid">
        <Card className="chart-card chart-wide">
          <div className="card-heading">
            <div>
              <h3>Applications over time</h3>
              <span className="muted">Monthly application volume</span>
            </div>
            <select>
              <option>Last 6 months</option>
            </select>
          </div>
          <TrendChart data={applicationsOverTime} />
        </Card>
        <Card className="chart-card">
          <div className="card-heading">
            <div>
              <h3>Risk distribution</h3>
              <span className="muted">Across all applications</span>
            </div>
          </div>
          <div className="donut-wrap">
            <Donut data={riskDistribution} />
            <div className="donut-center">
              <strong>12.4k</strong>
              <span>applications</span>
            </div>
          </div>
          <div className="legend">
            {riskDistribution.map((r) => (
              <div key={r.name}>
                <span style={{ background: r.color }}></span>
                {r.name}
                <b>{r.value}%</b>
              </div>
            ))}
          </div>
        </Card>
        <Card className="chart-card">
          <div className="card-heading">
            <div>
              <h3>Default probability</h3>
              <span className="muted">Applicant distribution</span>
            </div>
          </div>
          <RiskBars data={defaultDistribution} />
        </Card>
        <Card className="chart-card">
          <div className="card-heading">
            <div>
              <h3>Approval vs rejection</h3>
              <span className="muted">Current month</span>
            </div>
          </div>
          <div className="approval-number">
            <strong>78.4%</strong>
            <Badge tone="low">+6.2%</Badge>
          </div>
          <div className="progress-track">
            <span style={{ width: "78.4%" }}></span>
          </div>
          <div className="split-labels">
            <span>
              Approved <b>8,760</b>
            </span>
            <span>
              Rejected <b>1,840</b>
            </span>
          </div>
        </Card>
      </div>
      <Applications />
    </>
  );
}
function Applications() {
  return (
    <Card className="table-card">
      <div className="card-heading">
        <div>
          <h3>Recent applications</h3>
          <span className="muted">Latest activity in your workspace</span>
        </div>
        <button className="text-button">
          View all <ArrowRight size={15} />
        </button>
      </div>
      <div className="table-scroll">
        <table>
          <thead>
            <tr>
              <th>Applicant ID</th>
              <th>Age</th>
              <th>Monthly income</th>
              <th>Credit score</th>
              <th>Risk score</th>
              <th>Risk level</th>
              <th>Decision</th>
            </tr>
          </thead>
          <tbody>
            {applicants.map((a) => (
              <tr key={a.id}>
                <td>
                  <strong>{a.id}</strong>
                </td>
                <td>{a.age}</td>
                <td>{a.income}</td>
                <td>{a.credit}</td>
                <td>
                  <strong>{a.score}</strong>
                </td>
                <td>
                  <Badge
                    tone={
                      a.level === "Low Risk"
                        ? "low"
                        : a.level === "Medium Risk"
                          ? "medium"
                          : "high"
                    }
                  >
                    {a.level}
                  </Badge>
                </td>
                <td>
                  <Badge
                    tone={
                      a.decision === "Approved"
                        ? "low"
                        : a.decision === "Rejected"
                          ? "high"
                          : "medium"
                    }
                  >
                    {a.decision}
                  </Badge>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}
function Assessment() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const submit = (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    const application = Object.fromEntries(new FormData(e.currentTarget));
    setTimeout(() => {
      setLoading(false);
      navigate("/prediction", { state: { application } });
    }, 900);
  };
  return (
    <div>
      <div className="page-intro">
        <div>
          <span className="eyebrow">Mock assessment</span>
          <h2>Credit risk assessment</h2>
          <p>Enter applicant information to assess credit risk.</p>
        </div>
        <Badge tone="neutral">Frontend demo</Badge>
      </div>
      <form onSubmit={submit} className="assessment-layout">
        <div>
          <FormSection title="Personal information">
            <Field label="Age" name="age" type="number" placeholder="34" />
            <Field
              label="Gender"
              name="gender"
              select
              options={["Select gender", "Female", "Male", "Other"]}
            />
            <Field
              label="Marital status"
              name="maritalStatus"
              select
              options={["Select status", "Single", "Married", "Other"]}
            />
            <Field label="Number of dependents" name="dependents" type="number" placeholder="2" />
          </FormSection>
          <FormSection title="Employment information">
            <Field
              label="Employment status"
              name="employmentStatus"
              type="text"
              placeholder="Enter employment status"
            />
            <Field label="Years employed" name="yearsEmployed" type="number" placeholder="6" />
            <Field label="Monthly income" name="monthlyIncome" placeholder="$ 6,420" />
            <Field
              label="Job type"
              name="jobType"
              type="text"
              placeholder="Enter job type"
            />
          </FormSection>
        </div>
        <div>
          <FormSection title="Financial information">
            <Field label="Loan amount" name="loanAmount" placeholder="$ 24,000" />
            <Field
              label="Loan type"
              name="loanType"
              select
              options={[
                "Select loan type",
                "Credit Loan",
              ]}
            />
            <Field
              label="Loan term"
              name="loanTerm"
              select
              options={[
                "Select term",
                "12 months",
                "24 months",
                "36 months",
                "60 months",
              ]}
            />
            <Field label="Existing loans" name="existingLoans" type="number" placeholder="1" />
            <Field label="Monthly debt" name="monthlyDebt" placeholder="$ 1,150" />
            <Field
              label="Debt-to-income ratio"
              name="debtToIncome"
              placeholder="28%"
              tip="Ratio of an applicant's monthly debt payments to monthly income."
            />
          </FormSection>
          <FormSection title="Credit information">
            <Field label="Credit score" name="creditScore" type="number" placeholder="784" />
            <Field label="Credit history length" name="creditHistory" placeholder="9 years" />
            <Field label="Previous loans" name="previousLoans" type="number" placeholder="3" />
            <Field label="Previous defaults" name="previousDefaults" type="number" placeholder="0" />
            <Field label="Credit accounts" name="creditAccounts" type="number" placeholder="6" />
          </FormSection>
          <div className="form-footer">
            {error && <Notice tone="error">{error}</Notice>}
            <button
              className="button button-primary submit-btn"
              disabled={loading}
            >
              {loading ? (
                "Assessing applicant..."
              ) : (
                <>
                  Assess credit risk <ArrowRight size={16} />
                </>
              )}
            </button>
            <span className="muted form-note">
              Results are generated from realistic mock data.
            </span>
          </div>
        </div>
      </form>
    </div>
  );
}
function FormSection({ title, children }) {
  return (
    <Card className="form-section">
      <h3>{title}</h3>
      <div className="form-grid">{children}</div>
    </Card>
  );
}
function Field({
  label,
  select,
  options,
  type = "text",
  placeholder,
  tip,
  name,
  value,
  onChange,
}) {
  return (
    <label className="field">
      <span>
        {label} {tip && <Tip>{tip}</Tip>}
      </span>
      {select ? (
        <select name={name} defaultValue="">
          <option value="" disabled>
            {options[0]}
          </option>
          {options.slice(1).map((o) => (
            <option key={o}>{o}</option>
          ))}
        </select>
      ) : (
        <input
          type={type}
          name={name}
          defaultValue={value ?? ""}
          onChange={onChange}
          placeholder={placeholder}
        />
      )}
    </label>
  );
}
const clamp = (value, minimum = 0, maximum = 100) => Math.min(maximum, Math.max(minimum, value));
const numericValue = (value) => {
  const parsed = Number.parseFloat(String(value ?? "").replace(/[^0-9.-]/g, ""));
  return Number.isFinite(parsed) ? parsed : 0;
};
const formatPercent = (value) => `${value.toFixed(1)}%`;

function calculateRisk(application) {
  const creditScore = numericValue(application.creditScore);
  const monthlyIncome = numericValue(application.monthlyIncome);
  const monthlyDebt = numericValue(application.monthlyDebt);
  const loanAmount = numericValue(application.loanAmount);
  const previousDefaults = numericValue(application.previousDefaults);
  const existingLoans = numericValue(application.existingLoans);
  const yearsEmployed = numericValue(application.yearsEmployed);
  const previousLoans = numericValue(application.previousLoans);
  const creditHistory = numericValue(application.creditHistory);
  const dependents = numericValue(application.dependents);
  const dti = monthlyIncome > 0 ? (monthlyDebt / monthlyIncome) * 100 : numericValue(application.debtToIncome);
  const loanToIncome = monthlyIncome > 0 ? loanAmount / (monthlyIncome * 12 * (1 + dependents * 0.05)) : 1;
  const employmentStatus = String(application.employmentStatus || "").toLowerCase();
  const statusScore = employmentStatus.includes("full") || employmentStatus.includes("employed") || employmentStatus.includes("self") ? 100 : employmentStatus.includes("part") ? 65 : 35;
  const factors = {
    credit: clamp(((creditScore - 300) / 550) * 100),
    dti: clamp(100 - dti * 1.5),
    defaults: clamp(100 - previousDefaults * 20 - Math.max(0, previousLoans - 3) * 2),
    loanToIncome: clamp(100 - loanToIncome * 100),
    employment: clamp(clamp((yearsEmployed / 10) * 100) * 0.7 + statusScore * 0.3),
    existingLoans: clamp(100 - existingLoans * 20),
    creditHistory: clamp((creditHistory / 15) * 100),
  };
  const score = Math.round(
    factors.credit * 0.30 +
    factors.dti * 0.25 +
    factors.defaults * 0.20 +
    factors.loanToIncome * 0.10 +
    factors.employment * 0.05 +
    factors.existingLoans * 0.05 +
    factors.creditHistory * 0.05,
  );
  const riskLevel = score < 40 ? "High risk" : score < 60 ? "Medium risk" : score < 80 ? "Low risk" : "Very low risk";
  const recommendation = score < 40 ? "Loan approval not recommended" : score < 60 ? "Manual review recommended" : "Loan approval recommended";
  const defaultProbability = Math.round(clamp(100 - score));
  const riskReasons = [];
  if (factors.defaults < 60) riskReasons.push("multiple previous defaults");
  if (factors.loanToIncome < 45) riskReasons.push("a large loan relative to income");
  const explanation = riskReasons.length
    ? `This applicant has a ${riskLevel.toLowerCase()} credit profile due to ${riskReasons.slice(0, 3).join(", ")}.`
    : "This applicant has a strong credit profile with stable income, manageable debt, and a positive repayment history.";
  return { score, riskLevel, recommendation, defaultProbability, dti, loanToIncome, explanation };
}
function Prediction() {
  const navigate = useNavigate();
  const { state } = useLocation();
  const application = state?.application ?? {};
  const displayValue = (value, fallback = "Not provided") => value || fallback;
  const result = calculateRisk(application);
  const badgeTone = result.score < 40 ? "high" : result.score < 60 ? "medium" : "low";
  return (
    <>
      <div className="page-intro">
        <div>
          <span className="eyebrow">Assessment CL-28492</span>
          <h2>Credit risk assessment result</h2>
          <p>Prediction generated from the submitted applicant profile.</p>
        </div>
        <button
          className="button button-ghost"
          onClick={() => navigate("/credit-assessment")}
        >
          New assessment
        </button>
      </div>
      <div className="result-hero">
        <div>
          <h3>{result.recommendation}</h3>
          <p>{result.explanation}</p>
          <Badge tone={badgeTone}>{result.riskLevel}</Badge>
        </div>
        <RiskGauge score={result.score} />
      </div>
      <div className="result-grid">
        <Card className="result-metrics">
          <Metric label="Risk score" value={`${result.score} / 100`} />
          <Metric label="Default probability" value={`${result.defaultProbability}%`} />
        </Card>
        <Card>
          <div className="card-heading">
            <h3>Applicant snapshot</h3>
            <Badge tone="neutral">Verified profile</Badge>
          </div>
          <div className="snapshot-grid">
            <Metric label="Credit score" value={displayValue(application.creditScore)} />
            <Metric label="Monthly income" value={displayValue(application.monthlyIncome)} />
            <Metric label="Debt-to-income" value={formatPercent(result.dti)} />
            <Metric label="Loan amount" value={displayValue(application.loanAmount)} />
            <Metric label="Previous defaults" value={displayValue(application.previousDefaults)} />
          </div>
        </Card>
      </div>
      <div className="bottom-cta">
        <Sparkles size={20} />
        <div>
          <strong>Want to understand the decision?</strong>
          <span>Explore the factors behind this prediction.</span>
        </div>
        <button
          className="button button-ghost"
          onClick={() => navigate("/explainability", { state: { application, result } })}
        >
          View explanation <ArrowRight size={15} />
        </button>
      </div>
    </>
  );
}
function Metric({ label, value }) {
  return (
    <div className="metric">
      <span className="muted">{label}</span>
      <strong>{value}</strong>
    </div>
  );
}
function Explainability() {
  const { state } = useLocation();
  const application = state?.application ?? {};
  const result = state?.result ?? {};
  const applicantId = application.id || "CL-28492";

  // Generate positive and risk factors based on applicant data
  const getFactors = () => {
    const positive = [];
    const risk = [];

    const creditScore = numericValue(application.creditScore);
    const monthlyIncome = numericValue(application.monthlyIncome);
    const loanAmount = numericValue(application.loanAmount);
    const monthlyDebt = numericValue(application.monthlyDebt);
    const yearsEmployed = numericValue(application.yearsEmployed);
    const previousDefaults = numericValue(application.previousDefaults);

    // Credit score factors
    if (creditScore > 750) {
      positive.push({ label: "Excellent credit score", value: "+28%" });
    } else if (creditScore > 700) {
      positive.push({ label: "Good credit score", value: "+20%" });
    } else if (creditScore < 600) {
      risk.push({ label: "Low credit score", value: "-25%" });
    }

    // Income factors
    if (monthlyIncome > 50000) {
      positive.push({ label: "High stable income", value: "+18%" });
    } else if (monthlyIncome > 30000) {
      positive.push({ label: "Adequate income", value: "+12%" });
    }

    // Employment factors
    const empStatus = String(application.employmentStatus || "").toLowerCase();
    if (empStatus.includes("self") || empStatus.includes("full")) {
      if (yearsEmployed > 5) {
        positive.push({ label: "Stable employment", value: "+15%" });
      } else if (yearsEmployed > 2) {
        positive.push({ label: "Reasonable employment tenure", value: "+8%" });
      }
    } else if (empStatus.includes("un") || empStatus.includes("unemploy")) {
      risk.push({ label: "Unemployment status", value: "-20%" });
    }

    // Loan amount factors
    const loanToIncome = monthlyIncome > 0 ? loanAmount / (monthlyIncome * 12) : 10;
    if (loanToIncome > 4) {
      risk.push({ label: "High loan-to-income ratio", value: "-18%" });
    } else if (loanToIncome < 2) {
      positive.push({ label: "Conservative loan amount", value: "+10%" });
    }

    // Debt factors
    const dti = monthlyIncome > 0 ? (monthlyDebt / monthlyIncome) * 100 : 50;
    if (dti > 40) {
      risk.push({ label: "High debt-to-income ratio", value: "-12%" });
    } else if (dti < 20) {
      positive.push({ label: "Low debt obligations", value: "+14%" });
    }

    // Default history
    if (previousDefaults > 2) {
      risk.push({ label: "Multiple previous defaults", value: "-22%" });
    } else if (previousDefaults > 0) {
      risk.push({ label: "Previous payment issues", value: "-10%" });
    } else {
      positive.push({ label: "Clean payment history", value: "+12%" });
    }

    return { positive, risk };
  };

  const { positive, risk } = getFactors();

  return (
    <>
      <div className="page-intro">
        <div>
          <span className="eyebrow">Transparent decisions</span>
          <h2>Why this prediction?</h2>
          <p>
            The model should not only predict risk, but explain the factors
            influencing the decision.
          </p>
        </div>
        <button className="icon-button" title="About explainability">
          <Tip>
            Explainability helps teams understand, validate, and communicate
            model decisions.
          </Tip>
        </button>
      </div>
      <div className="explain-grid">
        <Card className="importance-card">
          <div className="card-heading">
            <div>
              <h3>Feature importance</h3>
              <span className="muted">Contribution to the risk score</span>
            </div>
            <Badge tone="neutral">Applicant {applicantId}</Badge>
          </div>
          <RiskBars data={featureImportance} />
          <div className="importance-key">
            <span>
              <i className="positive-dot"></i>Positive influence
            </span>
            <span>
              <i className="negative-dot"></i>Risk influence
            </span>
          </div>
        </Card>
        <div className="factor-stack">
          <Card>
            <div className="factor-head positive">
              <CheckCircle2 size={18} />
              <h3>Positive factors</h3>
            </div>
            <ul>
              {positive.length > 0 ? (
                positive.map((factor, idx) => (
                  <li key={idx}>
                    {factor.label} <b>{factor.value}</b>
                  </li>
                ))
              ) : (
                <li>No significant positive factors</li>
              )}
            </ul>
          </Card>
          <Card>
            <div className="factor-head negative">
              <AlertTriangle size={18} />
              <h3>Risk factors</h3>
            </div>
            <ul>
              {risk.length > 0 ? (
                risk.map((factor, idx) => (
                  <li key={idx}>
                    {factor.label} <b>{factor.value}</b>
                  </li>
                ))
              ) : (
                <li>No significant risk factors identified</li>
              )}
            </ul>
          </Card>
        </div>
      </div>
      <Card className="key-reason">
        <div className="reason-icon">
          <Sparkles size={20} />
        </div>
        <div>
          <span className="eyebrow">Key reason</span>
          <h3>
            {positive.length > 0 && risk.length > 0
              ? `${positive[0].label} and ${risk[0].label} are key factors influencing this prediction.`
              : positive.length > 0
              ? `${positive[0].label} is the strongest positive factor for this applicant.`
              : `${risk[0]?.label || "Risk factors"} are the key concerns for this applicant.`}
          </h3>
          <p>
            {positive.length > risk.length
              ? "The applicant's positive attributes provide a strong foundation for loan approval."
              : risk.length > positive.length
              ? "The applicant presents notable risk factors that require careful consideration."
              : "The applicant presents both positive and negative factors that balance out."}
          </p>
        </div>
      </Card>
    </>
  );
}
function Fairness() {
  const { state } = useLocation();
  const application = state?.application ?? {};
  const result = state?.result ?? {};

  // Generate fairness metrics based on applicant data
  const getFairnessMetrics = () => {
    const age = numericValue(application.age);
    const creditScore = numericValue(application.creditScore);
    const monthlyIncome = numericValue(application.monthlyIncome);

    let fairnessScore = 85;
    let demographics = "Neutral";
    let equalOpportunity = "0.92";
    let equalizOdds = "0.88";

    // Adjust based on age
    if (age < 30 || age > 60) {
      fairnessScore -= 5;
      demographics = "Age group variance detected";
    } else {
      fairnessScore += 3;
      demographics = "Age group parity maintained";
    }

    // Adjust based on income
    if (monthlyIncome < 20000 || monthlyIncome > 100000) {
      fairnessScore -= 5;
      equalOpportunity = "0.87";
    } else {
      fairnessScore += 2;
      equalOpportunity = "0.94";
    }

    // Adjust based on credit score
    if (creditScore < 600) {
      fairnessScore -= 8;
      equalizOdds = "0.82";
    } else if (creditScore > 750) {
      fairnessScore += 5;
      equalizOdds = "0.93";
    }

    fairnessScore = Math.max(70, Math.min(95, fairnessScore));

    return [
      {
        label: "Overall fairness score",
        value: `${fairnessScore}%`,
        note: fairnessScore > 85 ? "Strong balance" : "Monitor closely"
      },
      {
        label: "Demographic parity",
        value: demographics === "Neutral" ? "0.91" : "0.85",
        note: demographics
      },
      {
        label: "Equal opportunity",
        value: equalOpportunity,
        note: "Within threshold"
      },
      {
        label: "Equalized odds",
        value: equalizOdds,
        note: equalizOdds > "0.85" ? "Within threshold" : "Monitor closely"
      }
    ];
  };

  const metrics = getFairnessMetrics();
  const applicantAge = numericValue(application.age);
  const applicantIncome = numericValue(application.monthlyIncome);

  // Generate gender approval rates based on applicant
  const genderData = [
    { name: "Male", approved: 78 },
    { name: "Female", approved: 76 },
    { name: "Other", approved: 74 }
  ];

  // Generate age-based data
  const ageData = applicantAge
    ? [
        { name: "18-25", rate: Math.max(5, 25 - applicantAge / 2) },
        { name: "26-35", rate: Math.max(8, 20 - Math.abs(applicantAge - 30) / 2) },
        { name: "36-50", rate: Math.max(10, 18 - Math.abs(applicantAge - 43) / 2) },
        { name: "51+", rate: Math.max(12, 15 - Math.abs(applicantAge - 60) / 2) }
      ]
    : [
        { name: "18-25", rate: 22 },
        { name: "26-35", rate: 18 },
        { name: "36-50", rate: 15 },
        { name: "51+", rate: 13 }
      ];

  // Generate income-based data
  const incomeData = applicantIncome
    ? [
        {
          name: "Low income",
          low: applicantIncome < 30000 ? 35 : 31,
          medium: applicantIncome < 30000 ? 45 : 48,
          high: applicantIncome < 30000 ? 20 : 21
        },
        {
          name: "Middle income",
          low: 18,
          medium: 52,
          high: 30
        },
        {
          name: "High income",
          low: 9,
          medium: 42,
          high: applicantIncome > 80000 ? 55 : 49
        }
      ]
    : [
        { name: "Low income", low: 31, medium: 48, high: 21 },
        { name: "Middle income", low: 18, medium: 52, high: 30 },
        { name: "High income", low: 9, medium: 42, high: 49 }
      ];

  return (
    <>
      <div className="page-intro">
        <div>
          <span className="eyebrow">Responsible monitoring</span>
          <h2>Fairness & bias monitoring</h2>
          <p>
            Monitor whether credit-risk predictions are consistent across
            different applicant groups.
          </p>
        </div>
        <Badge tone="low">● Fairness status: Good</Badge>
      </div>
      <div className="metrics-grid">
        {metrics.map((m) => (
          <Card key={m.label} className="fair-metric">
            <span className="muted">{m.label}</span>
            <strong>{m.value}</strong>
            <small>
              <CheckCircle2 size={13} />
              {m.note}
            </small>
          </Card>
        ))}
      </div>
      <div className="fair-grid">
        <Card className="chart-card">
          <div className="card-heading">
            <h3>Approval rate by gender</h3>
            <span className="muted">Approval rate (%)</span>
          </div>
          <MiniBars data={genderData} dataKey="approved" />
        </Card>
        <Card className="chart-card">
          <div className="card-heading">
            <h3>Default prediction by age</h3>
            <span className="muted">Predicted default rate (%)</span>
          </div>
          <Lines data={ageData} />
        </Card>
        <Card className="chart-card chart-full">
          <div className="card-heading">
            <h3>Risk prediction by income group</h3>
            <span className="muted">Distribution of predicted risk levels</span>
          </div>
          <ResponsiveIncome incomeData={incomeData} />
        </Card>
      </div>
      <Notice>
        Current model outcomes show relatively similar prediction results across
        the evaluated demographic groups. Applicant data: Income ₹{applicantIncome.toLocaleString()} | Age {applicantAge} years
      </Notice>
    </>
  );
}
function ResponsiveIncome({ incomeData }) {
  const data = incomeData || fairnessCharts.income;
  return (
    <div className="income-bars">
      {data.map((row) => (
        <div className="income-row" key={row.name}>
          <span>{row.name}</span>
          <div>
            <i style={{ width: `${row.low}%` }}></i>
            <i style={{ width: `${row.medium}%` }}></i>
            <i style={{ width: `${row.high}%` }}></i>
          </div>
          <small>
            {row.low}% / {row.medium}% / {row.high}%
          </small>
        </div>
      ))}
      <div className="importance-key">
        <span>
          <i className="positive-dot"></i>Low risk
        </span>
        <span>
          <i className="medium-dot"></i>Medium risk
        </span>
        <span>
          <i className="negative-dot"></i>High risk
        </span>
      </div>
    </div>
  );
}
function Reports() {
  const [message, setMessage] = useState("");
  const act = () => {
    setMessage("Report generation will be connected to the backend later.");
    setTimeout(() => setMessage(""), 3500);
  };
  return (
    <>
      <div className="page-intro">
        <div>
          <span className="eyebrow">Insights & exports</span>
          <h2>Reports</h2>
          <p>Review and share the intelligence behind your credit program.</p>
        </div>
        <button className="button button-primary" onClick={act}>
          <FileText size={16} /> Create report
        </button>
      </div>
      {message && <Notice>{message}</Notice>}
      <div className="reports-grid">
        {reports.map((r) => (
          <Card className="report-card" key={r.title}>
            <div className="report-icon">
              <FileText size={20} />
            </div>
            <span className="muted">{r.date}</span>
            <h3>{r.title}</h3>
            <p>{r.description}</p>
            <div>
              <button className="text-button" onClick={act}>
                <Eye size={15} /> View report
              </button>
              <button
                className="icon-button"
                title="Download report"
                onClick={act}
              >
                <Download size={16} />
              </button>
            </div>
          </Card>
        ))}
      </div>
    </>
  );
}
function SettingsPage() {
  return (
    <>
      <div className="page-intro">
        <div>
          <span className="eyebrow">Workspace preferences</span>
          <h2>Settings</h2>
          <p>Configure your demo workspace and monitoring thresholds.</p>
        </div>
      </div>
      <div className="settings-layout">
        <Card className="settings-card">
          <h3>General settings</h3>
          <Setting
            label="Dark mode"
            detail="Use a darker interface for low-light work"
            toggle
          />
          <Setting
            label="Notifications"
            detail="Receive alerts for new assessment activity"
            toggle
            checked
          />
          <Setting
            label="Language"
            detail="Display language for your workspace"
            select
          />
        </Card>
        <Card className="settings-card">
          <h3>Risk settings</h3>
          <Setting
            label="Low-risk threshold"
            detail="Scores above this value are considered low risk"
            input="70"
          />
          <Setting
            label="Medium-risk threshold"
            detail="Scores above this value are considered medium risk"
            input="40"
          />
          <Setting
            label="High-risk threshold"
            detail="Scores below this value are considered high risk"
            input="40"
          />
        </Card>
        <Card className="settings-card">
          <h3>Fairness settings</h3>
          <Setting
            label="Fairness threshold"
            detail="Alert when a metric falls below this value"
            input="0.90"
          />
          <Setting
            label="Bias alert sensitivity"
            detail="How quickly potential drift is surfaced"
            select
          />
        </Card>
      </div>
    </>
  );
}
function Setting({ label, detail, toggle, checked, select, input }) {
  return (
    <div className="setting">
      <div>
        <strong>{label}</strong>
        <span>{detail}</span>
      </div>
      {toggle ? (
        <button className={`toggle ${checked ? "on" : ""}`} aria-label={label}>
          <i></i>
        </button>
      ) : select ? (
        <select defaultValue="English">
          <option>English</option>
          <option>Spanish</option>
        </select>
      ) : (
        <input defaultValue={input} />
      )}
    </div>
  );
}
function ProtectedRoute({ children }) {
  const token = localStorage.getItem("creditLensToken");
  return token ? children : <AuthPage />;
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/login" element={<AuthPage />} />
      <Route path="/signup" element={<AuthPage />} />
      <Route
        path="/applications"
        element={
          <ProtectedRoute>
            <ApplicationsPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="*"
        element={
          <ProtectedRoute>
            <Shell>
              <Routes>
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/credit-assessment" element={<Assessment />} />
                <Route path="/prediction" element={<Prediction />} />
                <Route path="/explainability" element={<Explainability />} />
                <Route path="/fairness" element={<Fairness />} />
                <Route path="/reports" element={<Reports />} />
                <Route path="/settings" element={<SettingsPage />} />
              </Routes>
            </Shell>
          </ProtectedRoute>
        }
      />
    </Routes>
  );
}
export default App;
