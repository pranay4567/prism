import React from 'react';

// Custom SVG Logo for "Prism"
const Logo = () => (
  <svg className="logo" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M50 0L100 25V75L50 100L0 75V25L50 0Z" fill="#F4F7FF" fillOpacity="0.1"/>
    <path d="M50 100V50L0 25V75L50 100Z" fill="url(#grad1)"/>
    <path d="M50 100V50L100 25V75L50 100Z" fill="url(#grad2)"/>
    <path d="M50 0L0 25L50 50L100 25L50 0Z" fill="#FFFFFF"/>
    <defs>
      <linearGradient id="grad1" x1="0" y1="62.5" x2="50" y2="62.5" gradientUnits="userSpaceOnUse">
        <stop stopColor="#00F5D4"/>
        <stop offset="1" stopColor="#00F5D4" stopOpacity="0.5"/>
      </linearGradient>
      <linearGradient id="grad2" x1="50" y1="62.5" x2="100" y2="62.5" gradientUnits="userSpaceOnUse">
        <stop stopColor="#00F5D4" stopOpacity="0.5"/>
        <stop offset="1" stopColor="#00F5D4"/>
      </linearGradient>
    </defs>
  </svg>
);

const LandingPage = ({ onStart }) => {
  return (
    <div className="landing-page">
      <Logo />
      <h1>Prism</h1>
      <h2 className="headline">Find Your Edge.</h2>
      <p>
        Don't just know your strengths. Understand your spectrum.
        <br />
        A 36-question analysis for modern leaders and professionals.
      </p>
      <button onClick={onStart} className="button-primary">
        Discover Your Profile
      </button>
    </div>
  );
};

export default LandingPage;