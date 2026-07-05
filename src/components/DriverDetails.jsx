import React from 'react';

export default function DriverDetails({ driver }) {
    console.log("Dati ricevuti nel modale pilota:", driver);
  if (!driver) return null;

  // Helper per formattare la data di nascita (visto che l'API ha formati misti)
  const formatBirthday = (dateStr) => {
    if (!dateStr) return 'N/A';
    if (dateStr.includes('/')) return dateStr;
    const parsedDate = new Date(dateStr);
    if (!isNaN(parsedDate.getTime())) {
      return parsedDate.toLocaleDateString('it-IT');
    }
    return dateStr;
  };

  return (
    <div>
      <h2 className="modal-header-title" style={{ margin: 0, color: '#fff', textTransform: 'uppercase' }}>
        {driver.name} {driver.surname}
      </h2>
      <div className="modal-subtitle" style={{ color: '#e10600', fontWeight: '600', marginTop: '0.2rem', fontSize: '0.9rem' }}>
        Scheda Pilota Ufficiale {driver.number ? `N° ${driver.number}` : ''}
      </div>
      
      <ul className="modal-meta-list" style={{ listStyle: 'none', padding: 0, marginTop: '1.5rem' }}>
        <li style={{ marginBottom: '0.5rem' }}>
          <strong>Sigla:</strong> <span style={{ textTransform: 'uppercase', fontWeight: 'bold' }}>{driver.shortName || 'N/A'}</span>
        </li>
        <li style={{ marginBottom: '0.5rem' }}>
          <strong>Nazionalità:</strong> {driver.nationality || 'N/A'}
        </li>
        <li style={{ marginBottom: '0.5rem' }}>
          <strong>Data di Nascita:</strong> {formatBirthday(driver.birthday)}
        </li>
        {driver.url && (
          <li style={{ marginTop: '1.5rem' }}>
            <a 
              href={driver.url} 
              target="_blank" 
              rel="noreferrer" 
              style={{ color: '#e10600', textDecoration: 'none', fontWeight: 'bold' }}
            >
              Biografia Wikipedia &rarr;
            </a>
          </li>
        )}
      </ul>
    </div>
  );
}