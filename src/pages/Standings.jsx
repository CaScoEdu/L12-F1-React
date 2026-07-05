import React, { useState, useEffect } from "react";
import TeamBadge from "../components/TeamBadge"; // <-- Importiamo il componente badge
import { getFlagByNationality } from "../config/nationalityMap"; //

export default function Standings({ season, onSelectDriver, onSelectTeam }) {
  const [standings, setStandings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);
    setError(null);

    fetch(`https://f1api.dev/api/${season}/drivers-championship`)
      .then((res) => {
        if (!res.ok)
          throw new Error("Impossibile caricare la classifica piloti.");
        return res.json();
      })
      .then((data) => {
        setStandings(data.drivers_championship || []);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, [season]);

  if (loading)
    return <div className="loader">Caricamento classifica piloti...</div>;
  if (error) return <div className="error-message">{error}</div>;

  return (
    <div className="table-container">
      <h2 style={{ textTransform: "uppercase" }}>Classifica Piloti {season}</h2>
      <p style={{ color: "#888", fontSize: "0.9rem", marginBottom: "1rem" }}>
        💡 Clicca su un pilota o una scuderia per aprire la scheda dettagliata.
      </p>
      <table>
        <thead>
          <tr>
            <th>Pos</th>
            <th>Pilota</th>
            <th>Scuderia</th>
            <th>Vittorie</th>
            <th>Punti</th>
          </tr>
        </thead>
        <tbody>
          {standings.map((row) => {
            const currentDriver = row.driver || {};
            const currentTeam = row.team || {};
            const isPodium = row.position <= 3 ? "font-weight-bold" : "";

            // Mappiamo l'ID prioritario del team per accendere il colore del badge
            const teamKeyForBadge =
              row.teamId || currentTeam.teamId || currentTeam.teamName || "";
            const flagUrl = getFlagByNationality(currentDriver.nationality);
            return (
              <tr key={row.driverId || row.classificationId}>
                <td>
                  <span className={isPodium}>{row.position}</span>
                </td>
                <td>
                  <span
                    className="table-link"
                    onClick={() => onSelectDriver(currentDriver)}
                    // Il 'gap' distanzia automaticamente tutti gli elementi figli (bandiera e testo) di 10px
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "10px",
                    }}
                  >
                    {/* Se l'URL esiste, renderizza la mini-bandiera grafica ad alta definizione */}
                    {flagUrl && (
                      <img
                        src={flagUrl}
                        alt=""
                        style={{
                          width: "20px",
                          height: "auto",
                          borderRadius: "2px",
                          boxShadow: "0 1px 3px rgba(0,0,0,0.3)", // Un leggero bordo ombra che stacca sullo sfondo scuro
                          flexShrink: 0,
                        }}
                      />
                    )}
                    <strong>
                      {currentDriver.name} {currentDriver.surname}
                    </strong>
                  </span>
                  {currentDriver.shortName && (
                    <span
                      style={{
                        fontSize: "0.8rem",
                        color: "#888",
                        marginLeft: "0.5rem",
                      }}
                    >
                      ({currentDriver.shortName})
                    </span>
                  )}
                </td>
                <td>
                  {/* Sostituito il testo con il TeamBadge per mostrare la striscia colorata */}
                  <span
                    className="table-link"
                    onClick={() => onSelectTeam(currentTeam)}
                    style={{ display: "inline-flex", alignItems: "center" }}
                  >
                    <TeamBadge teamKey={teamKeyForBadge} />
                  </span>
                </td>
                <td>{row.wins ?? 0}</td>
                <td>
                  <strong>{row.points ?? 0}</strong>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
