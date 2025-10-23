import React, { useState } from 'react';

const UserInfoCollection = ({ onInfoSubmit }) => {
  const [userInfo, setUserInfo] = useState({
    name: '',
    age: '',
    gender: 'Prefer not to say',
    status: 'Student'
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setUserInfo(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onInfoSubmit(userInfo);
  };

  return (
    <div className="questionnaire-container" style={{ maxWidth: '800px' }}>
      <form onSubmit={handleSubmit}>
        <div className="briefing-screen" style={{ padding: 0 }}>
          <h2>First, a few details...</h2>
          <p>This information will be added to your final report. It is not stored or shared.</p>
          
          <div className="user-info-form">
            <div className="form-group">
              <label htmlFor="name">Full Name</label>
              <input
                type="text"
                id="name"
                name="name"
                value={userInfo.name}
                onChange={handleChange}
                placeholder="e.g., Jane Doe"
                required
              />
            </div>
            
            <div className="form-group-row">
              <div className="form-group">
                <label htmlFor="age">Age</label>
                <input
                  type="number"
                  id="age"
                  name="age"
                  value={userInfo.age}
                  onChange={handleChange}
                  placeholder="e.g., 25"
                  required
                />
              </div>
              
              <div className="form-group">
                <label htmlFor="gender">Gender</label>
                <select
                  id="gender"
                  name="gender"
                  value={userInfo.gender}
                  onChange={handleChange}
                >
                  <option>Prefer not to say</option>
                  <option>Male</option>
                  <option>Female</option>
                  <option>Non-binary</option>
                </select>
              </div>
            </div>
            
            <div className="form-group">
              <label htmlFor="status">Current Status</label>
              <select
                id="status"
                name="status"
                value={userInfo.status}
                onChange={handleChange}
              >
                <option>Student</option>
                <option>Working Professional</option>
                <option>Seeking Opportunities</option>
                <option>Other</option>
              </select>
            </div>
          </div>

          <div className="briefing-steps">
            <div className="step-card">
              <span className="step-icon">🎯</span>
              <h3>Answer Honestly</h3>
              <p>There are no right or wrong answers. This is about discovering your unique profile.</p>
            </div>
            <div className="step-card">
              <span className="step-icon">⏱️</span>
              <h3>36 Questions</h3>
              <p>It takes about 5-7 minutes. Use the scale to show how much a statement sounds like you.</p>
            </div>
            <div className="step-card">
              <span className="step-icon">📊</span>
              <h3>Get Your Profile</h3>
              <p>Instantly receive your archetype, strength analysis, and a personalized game plan.</p>
            </div>
          </div>
          
          <button type="submit" className="button-primary">
            Start Assessment
          </button>
        </div>
      </form>
    </div>
  );
};

export default UserInfoCollection;