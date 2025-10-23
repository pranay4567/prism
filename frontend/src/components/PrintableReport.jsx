import React, { forwardRef } from 'react';
import RadarChart from './RadarChart';

// We use forwardRef to pass the ref from ResultsDashboard to this component's DOM node
const PrintableReport = forwardRef(({ data, userInfo }, ref) => {
  const { archetype, domain_scores, feedback, game_plan } = data;

  return (
    // This 'ref' is what html2canvas will capture
    <div ref={ref} className="printable-report">
      
      {/* --- Page 1: Title & Profile --- */}
      <div className="pdf-page">
        <div className="pdf-header">
          <h1>Prism Report</h1>
          <p>Prepared for: {userInfo.name}</p>
        </div>
        
        <div className="pdf-archetype">
          <span>{archetype.emoji}</span>
          <h2>You are an: {archetype.name}</h2>
          <p>{archetype.desc}</p>
          <div className="pdf-user-info">
            <p><strong>Age:</strong> {userInfo.age}</p>
            <p><strong>Gender:</strong> {userInfo.gender}</p>
            <p><strong>Status:</strong> {userInfo.status}</p>
          </div>
        </div>
        
        <div className="pdf-section">
          <h3>Your Skill Spectrum</h3>
          <div className="pdf-chart-container">
            <RadarChart domainScores={domain_scores} />
          </div>
          <div className="pdf-scores">
            {Object.entries(domain_scores).map(([domain, score]) => (
              <div key={domain} className="pdf-score-item">
                <strong>{domain}:</strong> {(score * 100).toFixed(0)}%
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* --- Page 2: Strengths --- */}
      <div className="pdf-page">
        <div className="pdf-header">
          <h2>Your Top 5 Strengths 🌟</h2>
        </div>
        <div className="pdf-list">
          {feedback.strengths.map((item) => (
            <div key={item.skill} className="pdf-list-item">
              <h4>{item.skill} ({(item.score * 100).toFixed(0)}%)</h4>
              <p dangerouslySetInnerHTML={{ __html: `<strong>Complementary Skill:</strong> ${item.feedback}` }} />
            </div>
          ))}
        </div>
      </div>
      
      {/* --- Page 3: Growth Areas --- */}
      <div className="pdf-page">
        <div className="pdf-header">
          <h2>Your Top 5 Growth Areas 🌱</h2>
        </div>
        <div className="pdf-list">
          {feedback.weaknesses.map((item) => (
            <div key={item.skill} className="pdf-list-item">
              <h4>{item.skill} ({(item.score * 100).toFixed(0)}%)</h4>
              <p dangerouslySetInnerHTML={{ __html: `<strong>First Step:</strong> ${item.feedback}` }} />
            </div>
          ))}
        </div>
      </div>

      {/* --- Page 4: Game Plan --- */}
      <div className="pdf-page">
        <div className="pdf-header">
          <h2>Your 30-Day Game Plan 🎯</h2>
        </div>
        <div className="pdf-list">
          {game_plan.map((item) => (
            <div key={item.skill} className="pdf-list-item">
              <h4>Focus: {item.skill}</h4>
              <p><strong>Goal:</strong> {item.details.goal}</p>
              <p><strong>Action:</strong> {item.details.action}</p>
            </div>
          ))}
        </div>
      </div>
      
    </div>
  );
});

export default PrintableReport;