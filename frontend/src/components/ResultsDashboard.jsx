import React, { useState, useRef } from 'react'; // <-- Import useRef
import RadarChart from './RadarChart';
import FlipCard from './FlipCard';
import PrintableReport from './PrintableReport'; // <-- NEW
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

// New Download Icon SVG
const DownloadIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
    <path d="M.5 9.9a.5.5 0 0 1 .5.5v2.5a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-2.5a.5.5 0 0 1 1 0v2.5a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2v-2.5a.5.5 0 0 1 .5-.5z"/>
    <path d="M7.646 11.854a.5.5 0 0 0 .708 0l3-3a.5.5 0 0 0-.708-.708L8.5 10.293V1.5a.5.5 0 0 0-1 0v8.793L5.354 8.146a.5.5 0 1 0-.708.708l3 3z"/>
  </svg>
);

const TabButton = ({ name, activeTab, setActiveTab }) => (
  <button
    onClick={() => setActiveTab(name)}
    className={`tab-button ${activeTab === name ? 'active' : ''}`}
  >
    {name}
  </button>
);

// ... (all your imports at the top: useState, useRef, RadarChart, etc.)
// ... (DownloadIcon, TabButton components are the same)

// Accept userInfo as a prop
const ResultsDashboard = ({ data, userInfo, onRestart }) => {
  const [activeTab, setActiveTab] = useState('Profile');
  const [isDownloading, setIsDownloading] = useState(false);
  const reportRef = useRef();

  // --- NEW: REPLACED PDF DOWNLOAD FUNCTION ---
  const handleDownload = async () => {
    setIsDownloading(true);
    const reportElement = reportRef.current;
    
    // Get all the individual .pdf-page elements
    const pages = reportElement.querySelectorAll('.pdf-page');
    const doc = new jsPDF('p', 'mm', 'a4'); // Create the PDF document
    const pdfWidth = doc.internal.pageSize.getWidth();
    const pdfHeight = doc.internal.pageSize.getHeight();

    for (let i = 0; i < pages.length; i++) {
      const page = pages[i];
      
      // Add a page to the PDF (except for the first one)
      if (i > 0) {
        doc.addPage();
      }

      // Take a screenshot of the current page
      const canvas = await html2canvas(page, {
        scale: 2, // Good resolution
        useCORS: true,
        width: page.scrollWidth, // Ensure it captures the full width
        height: page.scrollHeight // Ensure it captures the full height
      });
      
      const imgData = canvas.toDataURL('image/png');
      const imgProps = doc.getImageProperties(imgData);
      
      // Calculate aspect ratio
      const imgWidth = pdfWidth;
      const imgHeight = (imgProps.height * imgWidth) / imgProps.width;

      // Check if it fits, otherwise scale it down (though it should)
      let finalHeight = imgHeight;
      if (imgHeight > pdfHeight) {
          finalHeight = pdfHeight; // Fit to page height if it's somehow too tall
      }
      
      doc.addImage(imgData, 'PNG', 0, 0, pdfWidth, finalHeight);
    }
    
    // Save the complete, multi-page PDF
    doc.save(`Prism_Report_${userInfo.name.replace(' ', '_')}.pdf`);
    setIsDownloading(false);
  };
  // --- END OF NEW FUNCTION ---

  // ... (renderTabContent function is unchanged)
  // ... (The main return JSX is unchanged, including the download button)
  // ... (Make sure the hidden PrintableReport div is still there at the bottom)
  
  // PASTE THE NEW handleDownload FUNCTION OVER THE OLD ONE
  
  // The rest of your ResultsDashboard component...
  
  const renderTabContent = () => {
    // ... (This function is unchanged)
    switch (activeTab) {
      case 'Profile':
        return (
          <div className="profile-grid">
            <div className="chart-container">
              <h3>Your Skill Spectrum</h3>
              <RadarChart domainScores={data.domain_scores} />
            </div>
            <div className="domain-scores">
              <h3>Domain Scores</h3>
              {Object.entries(data.domain_scores).map(([domain, score]) => {
                const xp = (score * 500).toFixed(0);
                return (
                  <div key={domain} className="domain-score-item">
                    <div className="info">
                      <span>{domain}</span>
                      <span>{xp} / 500 XP</span>
                    </div>
                    <div className="progress-bar">
                      <div
                        className="progress-bar-inner"
                        style={{ width: `${score * 100}%` }}
                      ></div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        );
      case 'Strengths':
        return (
          <div>
            <h3>Your Top 5 Strengths 🌟</h3>
            <div className="card-grid">
              {data.feedback.strengths.map((item) => (
                <FlipCard key={item.skill} type="strength" item={item} />
              ))}
            </div>
          </div>
        );
      case 'Growth':
        return (
          <div>
            <h3>Your Top 5 Growth Areas 🌱</h3>
            <div className="card-grid">
              {data.feedback.weaknesses.map((item) => (
                <FlipCard key={item.skill} type="growth" item={item} />
              ))}
            </div>
          </div>
        );
      case 'Game Plan':
        return (
          <div>
            <h3>Your 30-Day Game Plan 🎯</h3>
            <p style={{textAlign: 'center', marginTop: '-1rem', marginBottom: '1.5rem', color: 'var(--text-muted)'}}>
              Based on your growth areas. Click each card to see your action plan.
            </p>
            <div className="card-grid">
              {data.game_plan.map((item) => (
                <FlipCard key={item.skill} type="plan" item={item} />
              ))}
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="results-container">
      <div className="results-header">
        <button 
          className="download-button" 
          onClick={handleDownload}
          disabled={isDownloading}
        >
          {isDownloading ? <div className="mini-spinner"></div> : <DownloadIcon />}
          {isDownloading ? 'Generating...' : 'Download Report'}
        </button>
        
        <span>{data.archetype.emoji}</span>
        <h2>You are an: {data.archetype.name}</h2>
        <p>{data.archetype.desc}</p>
        <div className="badge">{data.archetype.badge}</div>
        
        {/* --- MODIFICATION: User Info Display --- */}
        <div className="header-user-info">
          <span>{userInfo.name}</span>
        </div>
      </div>

      <nav className="tabs-nav">
        {/* ... (tabs are unchanged) ... */}
        <TabButton name="Profile" activeTab={activeTab} setActiveTab={setActiveTab} />
        <TabButton name="Strengths" activeTab={activeTab} setActiveTab={setActiveTab} />
        <TabButton name="Growth" activeTab={activeTab} setActiveTab={setActiveTab} />
        <TabButton name="Game Plan" activeTab={activeTab} setActiveTab={setActiveTab} />
      </nav>

      <div className="tab-content">
        {renderTabContent()}
      </div>

      <div className="restart-button">
        <button onClick={onRestart} className="button-back">
          Retake Assessment
        </button>
      </div>

      {/* --- HIDDEN REPORT (Crucial for PDF) --- */}
      {/* This MUST be 800px wide for html2canvas to work well */}
      <div style={{ position: 'absolute', left: '-9999px', top: 0, width: '800px', background: '#fff' }}>
        <PrintableReport ref={reportRef} data={data} userInfo={userInfo} />
      </div>
    </div>
  );
};

export default ResultsDashboard;