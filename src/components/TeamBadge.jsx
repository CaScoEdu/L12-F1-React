import React from 'react';
import { F1_TEAMS } from '../config/teamsConfig'; // Controlla che teamsConfig sia nella stessa cartella, altrimenti usa '../config/teamsConfig'

const TeamBadge = ({ teamKey }) => {
  if (!teamKey) return <span style={{ color: '#aaa' }}>N/A</span>;

  // Sostituiamo gli spazi con i trattini bassi per mappare gli ID dell'API
  const cleanKey = teamKey.toLowerCase().trim().replace(/\s/g, '_');

  // Cerca la scuderia nel nostro database esteso
  const team = F1_TEAMS[cleanKey];

  // Fallback se il team non viene trovato (mostra un quadratino grigio con il nome dell'API)
  if (!team) {
    return (
      <div style={{ display: 'inline-flex', alignItems: 'center', gap: '10px', fontFamily: 'sans-serif' }}>
        <span style={{ 
          width: '12px',      // Reso quadrato
          height: '12px',     // Reso quadrato
          backgroundColor: '#555555', 
          borderRadius: '3px', // Smussatura leggera agli angoli
          display: 'inline-block' 
        }} />
        <span style={{ fontWeight: '600', fontSize: '14px', color: '#ffffff' }}>
          {teamKey.replace(/[_-]/g, ' ')}
        </span>
      </div>
    );
  }

  return (
    <div style={{
      display: 'inline-flex',
      alignItems: 'center',
      gap: '10px',
      fontFamily: 'sans-serif'
    }}>
      {/* Il quadratino colorato ufficiale del team */}
      <span style={{
        width: '14px',        // Larghezza aumentata per farlo quadrato
        height: '14px',       // Altezza proporzionata
        backgroundColor: team.color,
        borderRadius: '3px',  // Angoli leggermente arrotondati (stile app icon)
        display: 'inline-block',
        boxShadow: `0 0 6px ${team.color}60`, // Mantiene un leggero effetto illuminato
        flexShrink: 0         // Impedisce al quadratino di rimpicciolirsi se il testo è lungo
      }} />

      {/* Nome della scuderia */}
      <span style={{
        fontWeight: '600',
        fontSize: '14px',
        color: '#ffffff'
      }}>
        {team.name}
      </span>
    </div>
  );
};

export default TeamBadge;