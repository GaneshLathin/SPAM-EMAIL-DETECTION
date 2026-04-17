import { useState } from 'react';
import './App.css';
import Background3D from './components/Background3D';
import AnimatedCard from './components/AnimatedCard';
import { motion, AnimatePresence } from 'framer-motion';
import { gsap } from 'gsap';
import { useEffect, useRef } from 'react';

function App() {
  const [email, setEmail] = useState('');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [metrics, setMetrics] = useState(null);
  const [metricsLoading, setMetricsLoading] = useState(false);

  const exampleEmails = {
    spam: [
      "Congratulations! You've won a FREE iPhone 15 Pro Max! Claim your prize now!",
      "URGENT: Your account has been compromised! Click here immediately to verify.",
      "Make $5000/week working from home! No experience needed!"
    ],
    ham: [
      "Hey, are we still on for coffee tomorrow at 3pm?",
      "Your Amazon order has been shipped and will arrive Thursday.",
      "Meeting reminder: Team standup tomorrow at 10am."
    ]
  };

  const classifyEmail = async () => {
    if (!email.trim()) {
      setError('Please enter an email to classify');
      return;
    }

    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const response = await fetch('http://localhost:5000/api/classify', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email }),
      });

      if (!response.ok) {
        throw new Error('Failed to classify email');
      }

      const data = await response.json();
      setResult(data);
    } catch (err) {
      setError(err.message || 'An error occurred. Make sure the backend is running.');
    } finally {
      setLoading(false);
    }
  };

  const loadMetrics = async () => {
    setMetricsLoading(true);
    try {
      const response = await fetch('http://localhost:5000/api/metrics');
      if (!response.ok) throw new Error('Failed to load metrics');
      const data = await response.json();
      setMetrics(data);
    } catch (err) {
      console.error('Error loading metrics:', err);
    } finally {
      setMetricsLoading(false);
    }
  };

  const loadExample = (type, index) => {
    setEmail(exampleEmails[type][index]);
    setResult(null);
    setError(null);
  };

  const clearAll = () => {
    setEmail('');
    setResult(null);
    setError(null);
  };

  return (
    <div className="app">
      <Background3D />

      <div className="container">
        <header className="header">
          <div className="logo">
            <motion.svg
              width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ color: 'var(--primary)' }}
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            >
              <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
              <polyline points="22,6 12,13 2,6"></polyline>
            </motion.svg>
          </div>
          <h1>Spam Email <span>Detector</span></h1>
          <p className="subtitle">Professional AI-Powered Classification System</p>
          <button className="btn-metrics" onClick={loadMetrics}>
            {metricsLoading ? 'Loading...' : metrics ? 'Refresh Metrics' : 'View Model Metrics'}
          </button>
        </header>

        {metrics && (
          <div className="metrics-dashboard">
            <h2>Model Performance Metrics</h2>
            <div className="metrics-grid">
              <AnimatedCard key="accuracy" className="metric-card accuracy" delay={0.1}>
                <div className="metric-icon">
                  <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ color: 'var(--primary)' }}>
                    <circle cx="12" cy="12" r="10" />
                    <circle cx="12" cy="12" r="6" />
                    <circle cx="12" cy="12" r="2" />
                  </svg>
                </div>
                <div className="metric-value">{(metrics.accuracy * 100).toFixed(2)}%</div>
                <div className="metric-label">Accuracy</div>
              </AnimatedCard>
              <AnimatedCard key="precision" className="metric-card precision" delay={0.2}>
                <div className="metric-icon">
                  <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ color: 'var(--primary)' }}>
                    <circle cx="11" cy="11" r="8" />
                    <line x1="21" y1="21" x2="16.65" y2="16.65" />
                  </svg>
                </div>
                <div className="metric-value">{(metrics.precision * 100).toFixed(2)}%</div>
                <div className="metric-label">Precision</div>
              </AnimatedCard>
              <AnimatedCard key="recall" className="metric-card recall" delay={0.3}>
                <div className="metric-icon">
                  <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ color: 'var(--primary)' }}>
                    <path d="M12 20V10" />
                    <path d="M18 20V4" />
                    <path d="M6 20v-4" />
                  </svg>
                </div>
                <div className="metric-value">{(metrics.recall * 100).toFixed(2)}%</div>
                <div className="metric-label">Recall</div>
              </AnimatedCard>
              <AnimatedCard key="f1" className="metric-card f1" delay={0.4}>
                <div className="metric-icon">
                  <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ color: 'var(--primary)' }}>
                    <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
                  </svg>
                </div>
                <div className="metric-value">{(metrics.f1_score * 100).toFixed(2)}%</div>
                <div className="metric-label">F1 Score</div>
              </AnimatedCard>
            </div>
            <div className="dataset-stats">
              <div className="stat-item">
                <span className="stat-label">Total Samples:</span>
                <span className="stat-value">{metrics.total_samples.toLocaleString()}</span>
              </div>
              <div className="stat-item">
                <span className="stat-label">Spam Emails:</span>
                <span className="stat-value">{metrics.spam_count.toLocaleString()}</span>
              </div>
              <div className="stat-item">
                <span className="stat-label">Ham Emails:</span>
                <span className="stat-value">{metrics.ham_count.toLocaleString()}</span>
              </div>
              <div className="stat-item">
                <span className="stat-label">Test Set Size:</span>
                <span className="stat-value">{metrics.test_samples.toLocaleString()}</span>
              </div>
            </div>
          </div>
        )}

        <AnimatedCard className="main-card">
          <div className="input-section">
            <label htmlFor="email-input">Enter Email Text</label>
            <textarea
              id="email-input"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Paste your email content here..."
              rows="8"
            />

            <div className="button-group">
              <button
                className="btn btn-primary"
                onClick={classifyEmail}
                disabled={loading}
              >
                {loading ? (
                  <>
                    <span className="spinner"></span>
                    Analyzing...
                  </>
                ) : (
                  <>
                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                      <path d="M10 2L12 8L18 10L12 12L10 18L8 12L2 10L8 8L10 2Z" fill="currentColor" />
                    </svg>
                    Classify Email
                  </>
                )}
              </button>
              <button className="btn btn-secondary" onClick={clearAll}>
                Clear
              </button>
            </div>
          </div>

          <AnimatePresence>
            {error && (
              <motion.div
                className="alert alert-error"
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
              >
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                  <circle cx="10" cy="10" r="8" stroke="currentColor" strokeWidth="2" />
                  <path d="M10 6V10M10 14H10.01" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                </svg>
                {error}
              </motion.div>
            )}

            {result && (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ type: "spring", stiffness: 200, damping: 20 }}
              >
                <div className={`result-card ${result.prediction === 'spam' ? 'spam' : 'ham'}`}>
                  <div className="result-header">
                    <div className="result-icon">
                      {result.prediction === 'spam' ? (
                        <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#ef4444" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
                          <line x1="12" y1="9" x2="12" y2="13" />
                          <line x1="12" y1="17" x2="12.01" y2="17" />
                        </svg>
                      ) : (
                        <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#10b981" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                          <polyline points="22 4 12 14.01 9 11.01" />
                        </svg>
                      )}
                    </div>
                    <div>
                      <h3>{result.message}</h3>
                      <p className="result-action">{result.action}</p>
                    </div>
                  </div>

                  <div className="confidence-section">
                    <div className="confidence-label">
                      <span>Confidence Score</span>
                      <span className="confidence-value">{(result.confidence * 100).toFixed(2)}%</span>
                    </div>
                    <div className="confidence-bar">
                      <motion.div
                        className="confidence-fill"
                        initial={{ width: 0 }}
                        animate={{ width: `${result.confidence * 100}%` }}
                        transition={{ duration: 1, ease: "circOut" }}
                      ></motion.div>
                    </div>
                  </div>

                  <div className="probabilities">
                    <div className="prob-item">
                      <span className="prob-label">Ham (Legitimate)</span>
                      <span className="prob-value">{(result.probabilities.ham * 100).toFixed(1)}%</span>
                    </div>
                    <div className="prob-item">
                      <span className="prob-label">Spam</span>
                      <span className="prob-value">{(result.probabilities.spam * 100).toFixed(1)}%</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="examples-section">
            <h3>Try Example Emails</h3>
            <div className="examples-grid">
              <div className="example-category">
                <h4>Spam Examples</h4>
                {exampleEmails.spam.map((example, index) => (
                  <motion.button
                    key={index}
                    className="example-btn spam-example"
                    whileHover={{ scale: 1.02, x: 5 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => loadExample('spam', index)}
                  >
                    {example.substring(0, 50)}...
                  </motion.button>
                ))}
              </div>
              <div className="example-category">
                <h4>Legitimate Examples</h4>
                {exampleEmails.ham.map((example, index) => (
                  <motion.button
                    key={index}
                    className="example-btn ham-example"
                    whileHover={{ scale: 1.02, x: 5 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => loadExample('ham', index)}
                  >
                    {example.substring(0, 50)}...
                  </motion.button>
                ))}
              </div>
            </div>
          </div>
        </AnimatedCard>

        <footer className="footer">
          <p>Powered by Multinomial Naive Bayes • Accuracy: ~98.6%</p>
        </footer>
      </div>
    </div>
  );
}

export default App;
