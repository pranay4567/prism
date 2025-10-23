import React, { useState } from 'react';

// ... (Copy the full QUESTIONS array here, same as before)
const QUESTIONS = [
    {"skill": "Strategic Thinking", "text": "I regularly think about how today’s decisions can affect my long-term goals."},
    {"skill": "Strategic Thinking", "text": "I can anticipate future challenges or trends in situations I’m involved in."},
    {"skill": "Strategic Thinking", "text": "I enjoy connecting different ideas or events to see the bigger strategic picture."},
    {"skill": "Analytical Thinking", "text": "I like breaking down complex problems into smaller, manageable parts."},
    {"skill": "Analytical Thinking", "text": "I base my decisions on evidence and logical analysis rather than just intuition."},
    {"skill": "Analytical Thinking", "text": "I question assumptions—even commonly accepted ones—before reaching conclusions."},
    {"skill": "Decision-Making", "text": "I can make choices confidently even when the outcome is uncertain."},
    {"skill": "Decision-Making", "text": "I weigh both short-term and long-term effects before deciding on something important."},
    {"skill": "Decision-Making", "text": "I take responsibility for my decisions and reflect on them to improve future choices."},
    {"skill": "Problem-Solving", "text": "I stay calm and focused when faced with an unexpected challenge."},
    {"skill": "Problem-Solving", "text": "I can generate multiple possible solutions before choosing the best one."},
    {"skill": "Problem-Solving", "text": "I analyze the root cause of a problem instead of just treating its symptoms."},
    {"skill": "Emotional Intelligence", "text": "I can usually sense when someone around me feels uncomfortable or stressed."},
    {"skill": "Emotional Intelligence", "text": "I manage my emotions well, even during pressure or conflict."},
    {"skill": "Emotional Intelligence", "text": "I adjust my communication based on the emotional state of the person I’m interacting with."},
    {"skill": "Collaboration", "text": "I enjoy working with others to achieve shared goals."},
    {"skill": "Collaboration", "text": "I make an effort to ensure everyone’s ideas are heard in a team."},
    {"skill": "Collaboration", "text": "I help resolve disagreements in a group in a fair and constructive manner."},
    {"skill": "Cultural Intelligence", "text": "I enjoy interacting with people from different cultural or social backgrounds."},
    {"skill": "Cultural Intelligence", "text": "I adapt my behavior and communication style when working with people who think differently from me."},
    {"skill": "Cultural Intelligence", "text": "I actively try to learn from diverse perspectives to improve my worldview."},
    {"skill": "Leadership", "text": "I often step up to take responsibility when a group needs direction."},
    {"skill": "Leadership", "text": "I try to motivate others by aligning team goals with their personal interests."},
    {"skill": "Leadership", "text": "I reflect on how my actions and words influence the growth of people around me."},
    {"skill": "Communication", "text": "I express my ideas clearly in conversations or discussions."},
    {"skill": "Communication", "text": "I adapt my way of speaking or writing depending on the audience."},
    {"skill": "Communication", "text": "I use communication as a tool to persuade, inspire, or create alignment."},
    {"skill": "Ethical Integrity", "text": "I choose to do the right thing even when it’s not the easiest option."},
    {"skill": "Ethical Integrity", "text": "I consider fairness and honesty as key factors when making decisions."},
    {"skill": "Ethical Integrity", "text": "I am comfortable standing by ethical choices even if they go against group pressure."},
    {"skill": "Adaptability", "text": "I stay composed when plans suddenly change or things don’t go as expected."},
    {"skill": "Adaptability", "text": "I can easily adjust my approach when new information appears."},
    {"skill": "Adaptability", "text": "I view change as an opportunity to grow rather than something to resist."},
    {"skill": "Learning Agility", "text": "I enjoy learning new things, even if they are outside my comfort zone."},
    {"skill": "Learning Agility", "text": "I actively seek feedback and use it to improve myself."},
    {"skill": "Learning Agility", "text": "I reflect on past experiences to identify lessons I can apply to new situations."}
];

// InteractiveScale Component (This is unchanged)
const InteractiveScale = ({ onSelect, value }) => {
  const [hoverValue, setHoverValue] = useState(0);
  
  return (
    <div>
      <div 
        className="interactive-scale"
        onMouseLeave={() => setHoverValue(0)}
      >
        {[1, 2, 3, 4, 5].map((dotValue) => (
          <div
            key={dotValue}
            className={`scale-dot ${value >= dotValue || hoverValue >= dotValue ? 'active' : ''}`}
            onMouseEnter={() => setHoverValue(dotValue)}
            onClick={() => onSelect(dotValue)}
          />
        ))}
      </div>
      <div className="scale-labels">
        <span>Strongly Unlike Me</span>
        <span>Strongly Like Me</span>
      </div>
    </div>
  );
};

// --- MODIFICATION: WELCOME SCREEN IS REMOVED ---
// The 'started' state is gone. This component now starts on Q1.

const Questionnaire = ({ onComplete }) => {
  const [currentQ, setCurrentQ] = useState(0);
  const [responses, setResponses] = useState({});
  
  const progress = ((currentQ + 1) / QUESTIONS.length) * 100;
  const question = QUESTIONS[currentQ];
  const qKey = `Q${currentQ + 1}`;

  const handleResponse = (value) => {
    const newResponses = { ...responses, [qKey]: value };
    setResponses(newResponses);

    setTimeout(() => {
      if (currentQ < QUESTIONS.length - 1) {
        setCurrentQ(currentQ + 1);
      } else {
        onComplete(newResponses);
      }
    }, 200);
  };
  
  const handleBack = () => {
    if (currentQ > 0) {
      setCurrentQ(currentQ - 1);
    }
  }

  return (
    <div className="questionnaire-container">
      <div className="question-card">
        {/* Progress Bar */}
        <div className="question-progress">
          <div className="progress-info">
            <span>{question.skill}</span>
            <span>Question {currentQ + 1} of {QUESTIONS.length}</span>
          </div>
          <div className="progress-bar">
            <div 
              className="progress-bar-inner"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
        </div>

        {/* Question Text */}
        <h2>{question.text}</h2>
        
        {/* Interactive Scale */}
        <InteractiveScale 
          onSelect={handleResponse}
          value={responses[qKey] || 0}
        />

        {/* Navigation */}
        <div className="question-nav">
          {currentQ > 0 && (
            <button onClick={handleBack} className="button-back">
              ⬅️ Back
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default Questionnaire;