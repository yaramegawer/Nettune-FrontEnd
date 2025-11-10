import React from 'react';

const Test = () => {
  return (
    <div style={{
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      height: '100vh',
      width: '100vw',
      backgroundColor: '#0f0f0f',
      color: '#ffffff',
      fontSize: '2rem',
      textAlign: 'center',
      padding: '20px',
      boxSizing: 'border-box'
    }}>
      <div>
        <h1>Nettune App</h1>
        <p>If you can see this, React is working!</p>
      </div>
    </div>
  );
};

export default Test;
