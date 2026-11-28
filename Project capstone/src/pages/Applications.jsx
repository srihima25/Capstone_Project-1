import { useEffect, useState } from 'react';
import { api } from '../api';

export default function ApplicationsPage() {
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const load = async () => {
      try {
        const data = await api.getApplications();
        setRecords(data);
      } catch (err) {
        setError(err.message || 'Unable to load applications');
      } finally {
        setLoading(false);
      }
    };

    load();
  }, []);

  if (loading) return <div className="panel">Loading applications...</div>;

  return (
    <div className="panel">
      <h2>Applications</h2>
      {error && <div className="auth-error">{error}</div>}
      {records.length === 0 ? (
        <p>No applications yet.</p>
      ) : (
        <table className="data-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Income</th>
              <th>Credit score</th>
              <th>Loan Type</th>
              <th>Risk</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {records.map((item) => (
              <tr key={item.id}>
                <td>{item.applicantName}</td>
                <td>₹{Number(item.monthlyIncome).toLocaleString('en-IN')}</td>
                <td>{item.creditScore}</td>
                <td>{item.loanType || 'Personal'}</td>
                <td>{item.riskLevel || item.riskScore}</td>
                <td>{item.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
