import React from 'react';

const FlipCard = ({ type, item }) => {
  
  const renderFront = () => {
    if (type === 'strength') {
      return (
        <div className="flip-card-front strength">
          <div>
            <span className="type-icon">🌟</span>
            <h4>{item.skill}</h4>
          </div>
          <div>
            <h3 className="score">{(item.score * 100).toFixed(0)}%</h3>
            <p className="prompt">Click for analysis</p>
          </div>
        </div>
      );
    }
    
    if (type === 'growth') {
      return (
        <div className="flip-card-front growth">
          <div>
            <span className="type-icon">🌱</span>
            <h4>{item.skill}</h4>
          </div>
          <div>
            <h3 className="score">{(item.score * 100).toFixed(0)}%</h3>
            <p className="prompt">Click for advice</p>
          </div>
        </div>
      );
    }
    
    if (type === 'plan') {
      return (
        <div className="flip-card-front plan">
          <div>
            <span className="type-icon">🎯</span>
            <h4>Game Plan</h4>
          </div>
          <div>
            <h3 className="score">{item.skill}</h3>
            <p className="prompt">Click for action plan</p>
          </div>
        </div>
      );
    }
  };

  const renderBack = () => {
    let title, content;
    
    if (type === 'strength') {
      title = "Complementary Skill";
      content = item.feedback;
    } else if (type === 'growth') {
      title = "First Step";
      content = item.feedback;
    } else { // plan
      title = "Your Goal";
      content = `<strong>${item.details.goal}</strong><br/><br/><strong>Action:</strong> ${item.details.action}`;
    }

    return (
      <div className="flip-card-back">
        <h5>{title}</h5>
        <p dangerouslySetInnerHTML={{ __html: content }} />
      </div>
    );
  };

  return (
    <div className="flip-card">
      <div className="flip-card-inner">
        {renderFront()}
        {renderBack()}
      </div>
    </div>
  );
};

export default FlipCard;