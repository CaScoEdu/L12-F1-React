import React from 'react';

const Header = () => {
  return (
    <div style={{
      backgroundColor: '#ed1c24', // Rosso F1
      padding: '14px 24px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      borderBottom: '4px solid #b31015',
      fontFamily: 'sans-serif',
      boxShadow: '0 4px 10px rgba(0,0,0,0.3)'
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
        {/* Logo F1 Stilizzato */}
        <span style={{
          fontStyle: 'italic',
          fontWeight: '900',
          fontSize: '26px',
          letterSpacing: '-1.5px',
          color: '#ffffff',
          backgroundColor: '#000000',
          padding: '4px 12px',
          borderRadius: '4px',
          display: 'inline-block',
          transform: 'skewX(-10deg)' // Effetto velocità racing
        }}>
          F1
        </span>
        
        {/* Titolo Applicazione */}
        <h1 style={{
          fontSize: '18px',
          fontWeight: 'bold',
          textTransform: 'uppercase',
          letterSpacing: '2px',
          color: '#ffffff',
          margin: 0
        }}>
          Circuit Database & Analytics
        </h1>
      </div>

      {/* Opzionale: Badge o info live */}
      <div style={{
        fontSize: '11px',
        fontWeight: 'bold',
        backgroundColor: 'rgba(0,0,0,0.2)',
        padding: '4px 10px',
        borderRadius: '20px',
        color: '#fff',
        textTransform: 'uppercase',
        letterSpacing: '1px'
      }}>
        Dashboard Live
      </div>
    </div>
  );
};

export default Header;