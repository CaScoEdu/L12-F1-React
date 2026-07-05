import React, { useState, useEffect } from "react";
import TeamBadge from "../components/TeamBadge"; // <-- Importiamo il badge (stessa cartella 'components')
import { getFlagByNationality } from "../config/nationalityMap"; //

export default function TeamsStandings({ season, onSelectTeam }) {
  const [standings, setStandings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);
    setError(null);

    fetch(`https://f1api.dev/api/${season}/constructors-championship`)
      .then((res) => {
        if (!res.ok)
          throw new Error("Impossibile caricare la classifica costruttori.");
        return res.json();
      })
      .then((data) => {
        setStandings(data.constructors_championship || []);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, [season]);

  if (loading)
    return <div className="loader">Caricamento classifica costruttori...</div>;
  if (error) return <div className="error-message">{error}</div>;

  return (
    <div className="table-container">
      <h2 style={{ textTransform: "uppercase" }}>
        Classifica Costruttori {season}
      </h2>
      <p style={{ color: "#888", fontSize: "0.9rem", marginBottom: "1rem" }}>
        💡 Clicca su una scuderia per aprire la scheda dettagliata istantanea.
      </p>
      <table>
        <thead>
          <tr>
            <th>Pos</th>
            <th>Scuderia</th>
            <th>Paese</th>
            <th>Vittorie</th>
            <th>Punti</th>
          </tr>
        </thead>
        <tbody>
          {standings.length === 0 ? (
            <tr>
              <td
                colSpan="5"
                style={{ textAlign: "center", color: "#aaa", padding: "2rem" }}
              >
                Dati non ancora disponibili per la stagione {season}.
              </td>
            </tr>
          ) : (
            standings.map((row) => {
              const currentTeam = row.team || {};
              const isPodium = row.position <= 3 ? "font-weight-bold" : "";
              const flagUrl = getFlagByNationality(currentTeam.country);

              // Costruiamo l'oggetto completo da passare a TeamDetails,
              // integrando il teamId che nell'API sta fuori dall'oggetto team
              const fullTeamData = {
                ...currentTeam,
                teamId: row.teamId,
              };

              // Usiamo l'ID nativo dell'API (row.teamId) come chiave sicura per il colore del badge
              const teamKeyForBadge = row.teamId || "";

              return (
                <tr key={row.teamId || row.classificationId || row.position}>
                  <td>
                    <span className={isPodium}>{row.position}</span>
                  </td>
                  <td>
                    {/* Sostituito il vecchio testo statico con il TeamBadge interattivo quadrato */}
                    <span
                      className="table-link"
                      onClick={() => onSelectTeam(fullTeamData)}
                      style={{ display: "inline-flex", alignItems: "center" }}
                    >
                      <TeamBadge teamKey={teamKeyForBadge} />
                    </span>
                  </td>
                  <td style={{ color: "#aaa" }}>
                    <div
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "10px",
                      }}
                    >
                      {flagUrl && (
                        <img
                          src={flagUrl}
                          alt=""
                          style={{
                            width: "20px",
                            height: "auto",
                            borderRadius: "2px",
                            boxShadow: "0 1px 3px rgba(0,0,0,0.4)",
                            flexShrink: 0,
                          }}
                        />
                      )}
                      <span
                        style={{
                          color: "#ffffff",
                          textTransform: "capitalize",
                        }}
                      >
                        {currentTeam.country}
                      </span>
                    </div>
                  </td>
                  <td>{row.wins ?? 0}</td>
                  <td>
                    <strong>{row.points ?? 0}</strong>
                  </td>
                </tr>
              );
            })
          )}
        </tbody>
      </table>
    </div>
  );
}
