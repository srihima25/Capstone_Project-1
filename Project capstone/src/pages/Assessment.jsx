import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AlertTriangle, CheckCircle2, AlertCircle } from 'lucide-react';
import { RiskGauge, Badge, Notice } from '../components/UI';
import { api } from '../api';

const LOAN_TYPES = [
  { value: 'personal', label: 'Personal Loan', description: 'Unsecured personal loan' },
  { value: 'home', label: 'Home Loan', description: 'Mortgage for property purchase' },
  { value: 'auto', label: 'Auto Loan', description: 'Vehicle financing' },
  { value: 'business', label: 'Business Loan', description: 'Business financing' },
  { value: 'education', label: 'Education Loan', description: 'Student/education financing' },
];

export default function AssessmentPage() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    applicantName: '',
    age: '',
    monthlyIncome: '',
    creditScore: '',
    loanAmount: '',
    loanType: 'personal',
    debtToIncome: '',
  });
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  // Simple credit risk calculation
  const calculateRisk = (data) => {
    let riskScore = 50; // Base score
    const dti = data.debtToIncome || (data.loanAmount / (data.monthlyIncome * 12)) * 100;

    // Credit score impact (0-100 score)
    if (data.creditScore > 750) riskScore -= 15;
    else if (data.creditScore > 700) riskScore -= 10;
    else if (data.creditScore > 650) riskScore -= 5;
    else if (data.creditScore < 600) riskScore += 20;

    // Income impact
    const loanToIncomeRatio = data.loanAmount / (data.monthlyIncome * 12);
    if (loanToIncomeRatio < 2) riskScore -= 10;
    else if (loanToIncomeRatio > 5) riskScore += 15;

    // Debt-to-income impact
    if (dti < 30) riskScore -= 8;
    else if (dti > 50) riskScore += 12;

    // Age impact
    if (data.age >= 25 && data.age <= 55) riskScore -= 5;
    else if (data.age < 25 || data.age > 65) riskScore += 5;

    // Loan type impact
    const loanTypeRisks = {
      personal: 5,
      home: -5,
      auto: 0,
      business: 10,
      education: -3,
    };
    riskScore += (loanTypeRisks[data.loanType] || 0);

    riskScore = Math.max(10, Math.min(90, riskScore)); // Clamp between 10-90

    let riskLevel = 'Low Risk';
    if (riskScore > 70) riskLevel = 'High Risk';
    else if (riskScore > 50) riskLevel = 'Medium Risk';

    const defaultProbability = Math.round((100 - riskScore) / 1.5);

    return {
      riskScore: Math.round(riskScore),
      riskLevel,
      defaultProbability: Math.min(50, Math.max(5, defaultProbability)),
      recommendation:
        riskScore > 70
          ? 'Loan Approval Not Recommended'
          : riskScore > 50
            ? 'Manual Review Recommended'
            : 'Loan Approval Recommended',
    };
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === 'age' || name === 'creditScore' ? parseInt(value) || '' : value,
    }));
    setError('');
  };

  const handleLoanTypeChange = (type) => {
    setFormData((prev) => ({
      ...prev,
      loanType: type,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      // Validation
      if (
        !formData.applicantName ||
        !formData.age ||
        !formData.monthlyIncome ||
        !formData.creditScore ||
        !formData.loanAmount
      ) {
        setError('Please fill in all required fields');
        setLoading(false);
        return;
      }

      // Calculate risk
      const riskData = calculateRisk({
        ...formData,
        age: parseInt(formData.age),
        monthlyIncome: parseFloat(formData.monthlyIncome),
        creditScore: parseInt(formData.creditScore),
        loanAmount: parseFloat(formData.loanAmount),
      });

      // Save to backend
      const application = await api.createApplication({
        ...formData,
        age: parseInt(formData.age),
        monthlyIncome: parseFloat(formData.monthlyIncome),
        creditScore: parseInt(formData.creditScore),
        loanAmount: parseFloat(formData.loanAmount),
        debtToIncome: formData.debtToIncome ? parseFloat(formData.debtToIncome) : null,
        ...riskData,
        status: riskData.riskLevel === 'Low Risk' ? 'Approved' : 'Review',
      });

      setResult(application);
      setSubmitted(true);
    } catch (err) {
      setError(err.message || 'Failed to assess credit risk');
    } finally {
      setLoading(false);
    }
  };

  const handleNewAssessment = () => {
    setFormData({
      applicantName: '',
      age: '',
      monthlyIncome: '',
      creditScore: '',
      loanAmount: '',
      loanType: 'personal',
      debtToIncome: '',
    });
    setResult(null);
    setSubmitted(false);
    setError('');
  };

  if (submitted && result) {
    const riskColor = result.riskLevel === 'Low Risk' ? 'low' : result.riskLevel === 'Medium Risk' ? 'medium' : 'high';

    return (
      <div className="panel assessment-result">
        <div className="result-header">
          <h2>Assessment Complete</h2>
          <p className="result-subtitle">Credit risk analysis for {result.applicantName}</p>
        </div>

        <div className="result-content">
          <div className="result-main">
            <div className="risk-visual">
              <RiskGauge score={result.riskScore} />
              <div className="risk-info">
                <span className="risk-label">Risk Score</span>
                <h3>{result.riskScore}</h3>
                <Badge tone={riskColor}>{result.riskLevel}</Badge>
              </div>
            </div>

            <div className="result-metrics">
              <div className="metric">
                <span>Default Probability</span>
                <strong>{result.defaultProbability}%</strong>
              </div>
              <div className="metric">
                <span>Loan Type</span>
                <strong>{LOAN_TYPES.find((t) => t.value === result.loanType)?.label || result.loanType}</strong>
              </div>
              <div className="metric">
                <span>Credit Score</span>
                <strong>{result.creditScore}</strong>
              </div>
              <div className="metric">
                <span>Loan Amount</span>
                <strong>₹{Number(result.loanAmount).toLocaleString('en-IN')}</strong>
              </div>
            </div>
          </div>

          <div className="result-recommendation">
            <div className={`recommendation-box ${riskColor}`}>
              {result.riskLevel === 'Low Risk' && <CheckCircle2 size={24} />}
              {result.riskLevel === 'Medium Risk' && <AlertCircle size={24} />}
              {result.riskLevel === 'High Risk' && <AlertTriangle size={24} />}
              <div>
                <h4>{result.recommendation}</h4>
                <p>
                  {result.riskLevel === 'Low Risk'
                    ? `${result.applicantName} shows strong financial indicators with low default probability.`
                    : result.riskLevel === 'Medium Risk'
                      ? `${result.applicantName} has moderate risk factors. Manual review recommended.`
                      : `${result.applicantName} has significant risk factors. Approval not recommended.`}
                </p>
              </div>
            </div>

            <div className="result-details">
              <h4>Assessment Details</h4>
              <dl>
                <dt>Applicant Name</dt>
                <dd>{result.applicantName}</dd>
                <dt>Age</dt>
                <dd>{result.age} years</dd>
                <dt>Monthly Income</dt>
                <dd>₹{Number(result.monthlyIncome).toLocaleString('en-IN')}</dd>
                <dt>Loan Type</dt>
                <dd>{LOAN_TYPES.find((t) => t.value === result.loanType)?.label || result.loanType}</dd>
                <dt>Loan Amount</dt>
                <dd>₹{Number(result.loanAmount).toLocaleString('en-IN')}</dd>
                <dt>Decision</dt>
                <dd>
                  <Badge tone={riskColor}>{result.status}</Badge>
                </dd>
              </dl>
            </div>
          </div>
        </div>

        <div className="result-actions">
          <button className="button button-primary" onClick={handleNewAssessment}>
            New Assessment
          </button>
          <button className="button button-ghost" onClick={() => navigate('/applications')}>
            View Applications
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="panel assessment-form">
      <div className="form-header">
        <h2>Credit Risk Assessment</h2>
        <p>Assess creditworthiness and predict default risk</p>
      </div>

      {error && (
        <div className="form-error">
          <AlertTriangle size={18} />
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit}>
        {/* Applicant Information */}
        <fieldset>
          <legend>Applicant Information</legend>

          <div className="form-group">
            <label htmlFor="applicantName">
              Name <span className="required">*</span>
            </label>
            <input
              type="text"
              id="applicantName"
              name="applicantName"
              value={formData.applicantName}
              onChange={handleInputChange}
              placeholder="Enter applicant name"
              required
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="age">
                Age <span className="required">*</span>
              </label>
              <input
                type="number"
                id="age"
                name="age"
                value={formData.age}
                onChange={handleInputChange}
                placeholder="Enter age"
                min="18"
                max="100"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="creditScore">
                Credit Score <span className="required">*</span>
              </label>
              <input
                type="number"
                id="creditScore"
                name="creditScore"
                value={formData.creditScore}
                onChange={handleInputChange}
                placeholder="300-900"
                min="300"
                max="900"
                required
              />
            </div>
          </div>
        </fieldset>

        {/* Financial Information */}
        <fieldset>
          <legend>Financial Information</legend>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="monthlyIncome">
                Monthly Income (₹) <span className="required">*</span>
              </label>
              <input
                type="number"
                id="monthlyIncome"
                name="monthlyIncome"
                value={formData.monthlyIncome}
                onChange={handleInputChange}
                placeholder="Enter monthly income"
                min="0"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="debtToIncome">
                Debt-to-Income Ratio (%)
              </label>
              <input
                type="number"
                id="debtToIncome"
                name="debtToIncome"
                value={formData.debtToIncome}
                onChange={handleInputChange}
                placeholder="Optional - calculated if not provided"
                min="0"
                max="100"
              />
            </div>
          </div>
        </fieldset>

        {/* Loan Information */}
        <fieldset>
          <legend>Loan Information</legend>

          <div className="form-group">
            <label>
              Loan Type <span className="required">*</span>
            </label>
            <div className="loan-type-grid">
              {LOAN_TYPES.map((type) => (
                <button
                  key={type.value}
                  type="button"
                  className={`loan-type-btn ${formData.loanType === type.value ? 'active' : ''}`}
                  onClick={() => handleLoanTypeChange(type.value)}
                >
                  <strong>{type.label}</strong>
                  <span>{type.description}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="loanAmount">
              Loan Amount (₹) <span className="required">*</span>
            </label>
            <input
              type="number"
              id="loanAmount"
              name="loanAmount"
              value={formData.loanAmount}
              onChange={handleInputChange}
              placeholder="Enter requested loan amount"
              min="0"
              required
            />
          </div>
        </fieldset>

        <div className="form-actions">
          <button type="submit" className="button button-primary" disabled={loading}>
            {loading ? 'Assessing...' : 'Assess Credit Risk'}
          </button>
        </div>
      </form>
    </div>
  );
}
