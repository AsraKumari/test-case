import React, { useState, useEffect } from 'react';

// The Counter component with the new hover effect applied via CSS
const Counter = () => {
  const [count, setCount] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  
  // This effect handles the number pop animation
  useEffect(() => {
    if (isAnimating) {
      const timer = setTimeout(() => setIsAnimating(false), 300);
      return () => clearTimeout(timer);
    }
  }, [isAnimating]);

  const handleIncrement = () => {
    setCount(prevCount => prevCount + 1);
    setIsAnimating(true);
  };

  const handleDecrement = () => {
    setCount(prevCount => prevCount - 1);
    setIsAnimating(true);
  };

  // Style objects for elements inside the card
  const titleStyles = {
    color: '#e5e7eb',
    marginBottom: '16px',
    fontSize: '1.75rem',
    fontWeight: 'bold',
  };

  const countStyles = {
    color: 'white',
    fontSize: '5rem',
    fontWeight: 'bold',
    margin: '24px 0',
    textShadow: '0 0 20px rgba(255, 255, 255, 0.5)',
  };
  
  const buttonContainerStyles = {
    display: 'flex',
    justifyContent: 'center',
    gap: '20px',
  };

  return (
    // The card now uses a className for its styling
    <div className="card">
      <h2 style={titleStyles}>Counter</h2>
      <p className={isAnimating ? 'count-pop' : ''} style={countStyles}>
        {count}
      </p>
      <div style={buttonContainerStyles}>
        <button onClick={handleDecrement} className="btn btn-decrement">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line></svg>
          <span>Minus</span>
        </button>
        <button onClick={handleIncrement} className="btn btn-increment">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
          <span>Plus</span>
        </button>
      </div>
    </div>
  );
};

// Main App component with the animated gradient background
function App() {
  const appStyles = {
    background: 'linear-gradient(45deg, #000000ff, #181127ff, #4b069aff, #000000ff)',
    backgroundSize: '400% 400%',
    animation: 'gradient-animation 15s ease infinite',
    minHeight: '100vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '20px',
  };

  return (
    <div style={appStyles}>
      <Counter />
    </div>
  );
}

export default App;