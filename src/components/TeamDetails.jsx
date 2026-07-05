import React from 'react';

export default function TeamDetails({ team }) {
  if (!team) return null;

  // L'API a volte chiama il campo 'nationality' o 'teamNationality', gestiamo entrambi
  const nationality = team.teamNationality || team.nationality || team.country || 'N/A';
  
  // Gestione del piccolo refuso dell'API per il debutto (firstAppeareance o firstAppearance)
  const appearance = team.firstAppeareance || team.firstAppearance || team.firstParticipationYear || 'N/A';

  const displayName = team.teamName || 'Dettagli Scuderia';

  return (
    <div>
      <h2 className="modal-header-title" style={{ textTransform: 'uppercase', margin: 0, color: '#fff' }}>
        {displayName}
      </h2>
      <div className="modal-subtitle" style={{ color: '#e10600', fontWeight: '600', marginTop: '0.2rem', fontSize: '0.9rem' }}>
        Scheda Tecnica Istantanea
      </div>
      
      <ul className="modal-meta-list" style={{ listStyle: 'none', padding: 0, marginTop: '1.5rem' }}>
        <li style={{ marginBottom: '0.5rem' }}>
          <strong>Nazionalità Licenza:</strong> {nationality}
        </li>
        <li style={{ marginBottom: '0.5rem' }}>
          <strong>Debutto in F1:</strong> {appearance}
        </li>
        <li style={{ marginBottom: '0.5rem' }}>
          <strong>Mondiali Costruttori:</strong> <span style={{ color: '#e10600', fontWeight: 'bold' }}>{team.constructorsChampionships ?? 0}</span>
        </li>
        <li style={{ marginBottom: '0.5rem' }}>
          <strong>Mondiali Piloti:</strong> <span style={{ color: '#e10600', fontWeight: 'bold' }}>{team.driversChampionships ?? 0}</span>
        </li>
        {team.url && (
          <li style={{ marginTop: '1.5rem' }}>
            <a 
              href={team.url} 
              target="_blank" 
              rel="noreferrer" 
              style={{ color: '#e10600', textDecoration: 'none', fontWeight: 'bold' }}
            >
              Wikipedia Ufficiale &rarr;
            </a>
          </li>
        )}
      </ul>
    </div>
  );
}