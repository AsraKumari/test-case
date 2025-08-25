import React, { useState } from 'react';

/**
 * A simple counter component that displays a count and two buttons
 * to increment and decrement the value.
 * @returns {JSX.Element} The rendered Counter component.
 */
const Counter = () => {
  const [count, setCount] = useState(0);

  const increment = () => setCount(prevCount => prevCount + 1);
  const decrement = () => setCount(prevCount => prevCount - 1);

  return (
    <div style={{
      fontFamily: 'sans-serif',
      textAlign: 'center',
      padding: '32px',
      margin: '40px auto',
      maxWidth: '400px',
      backgroundColor: '#1e293b',
      border: '1px solid #334155',
      borderRadius: '12px',
      boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)'
    }}>
      <h2 style={{ color: '#22d3ee', marginBottom: '16px', fontSize: '1.5rem' }}>
        Counter Component
      </h2>
      <p data-testid="count-display" style={{ color: 'white', fontSize: '3.75rem', fontWeight: 'bold', margin: '24px 0' }}>
        {count}
      </p>
      <div style={{ display: 'flex', justifyContent: 'center', gap: '16px' }}>
        <button
          onClick={decrement}
          style={{ backgroundColor: '#ef4444', color: 'white', fontWeight: 'bold', padding: '8px 24px', borderRadius: '8px', border: 'none', cursor: 'pointer' }}
        >
          Decrement
        </button>
        <button
          onClick={increment}
          style={{ backgroundColor: '#22c55e', color: 'white', fontWeight: 'bold', padding: '8px 24px', borderRadius: '8px', border: 'none', cursor: 'pointer' }}
        >
          Increment
        </button>
      </div>
    </div>
  );
};

export default Counter;
