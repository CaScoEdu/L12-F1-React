import React, { useState, useEffect } from "react";
import TeamBadge from "../components/TeamBadge"; // <-- Assicurati che il percorso sia corretto (es. se sono nella stessa cartella usa "./TeamBadge")
import { getFlagByNationality } from "../config/nationalityMap"; //

export default function RaceResults({
  season,
  round,
  onBack,
  onSelectDriver,
  onSelectTeam,
}) {
  const [results, setResults] = useState([]);
  const [raceInfo, setRaceInfo] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);
    setError(null);
    fetch(`https://f1api.dev/api/${season}/${round}/race`)
      .then((res) => {
        if (!res.ok)
          throw new Error("Impossibile caricare i risultati di questa gara.");
        return res.json();
      })
      .then((data) => {
        const info = data.races || {};
        setRaceInfo(info);
        setResults(info.results || []);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, [season, round]);

  if (loading)
    return <div className="loader">Caricamento ordine d'arrivo...</div>;
  if (error) return <div className="error-message">{error}</div>;

  return (
    <div>
      <button
        onClick={onBack}
        className="nav-btn"
        style={{ marginBottom: "1.5rem", background: "#333" }}
      >
        &larr; Torna al Calendario
      </button>

      <div
        style={{
          marginBottom: "2rem",
          background: "#2a2a2a",
          padding: "1.5rem",
          borderRadius: "8px",
          borderLeft: "4px solid #e10600",
        }}
      >
        <h2 style={{ margin: 0, textTransform: "uppercase" }}>
          {raceInfo?.raceName || "Risultati Gara"}
        </h2>
        <p
          style={{
            color: "#e10600",
            fontWeight: "bold",
            margin: "0.5rem 0 0 0",
          }}
        >
          Stagione {season} | Round {round}
        </p>

        {raceInfo?.circuit && raceInfo.circuit.length > 0 && (
          <p
            style={{
              margin: "0.5rem 0 0 0",
              color: "#aaa",
              fontSize: "0.9rem",
            }}
          >
            📍 {raceInfo.circuit[0].circuitName} — {raceInfo.circuit[0].city},{" "}
            {raceInfo.circuit[0].country}
          </p>
        )}
      </div>

      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>Pos</th>
              <th>Griglia</th>
              <th>Pilota</th>
              <th>Scuderia</th>
              <th>Tempo / Stato</th>
              <th>Punti</th>
            </tr>
          </thead>
          <tbody>
            {results.length === 0 ? (
              <tr>
                <td colSpan="6" style={{ textAlign: "center", color: "#aaa" }}>
                  Dati non ancora disponibili.
                </td>
              </tr>
            ) : (
              results.map((row) => {
                const driver = row.driver || {};
                const team = row.team || {};
                const isPodium = row.position <= 3 ? "font-weight-bold" : "";

                // Gestione del testo in caso di ritiro o distacco
                const statusText = row.retired ? (
                  <span style={{ color: "#ff4444" }}>Ritirato</span>
                ) : (
                  row.time || "Concluso"
                );

                // Ricaviamo un nome pulito del team da passare come chiave al Badge
                const teamKeyForBadge = team.teamId;
                const flagUrl = getFlagByNationality(driver.nationality);
                return (
                  <tr key={row.position}>
                    <td>
                      <span className={isPodium}>{row.position}</span>
                    </td>
                    <td style={{ color: "#888" }}>{row.grid || "--"}</td>
                    <td>
                      <span
                        className="table-link"
                        onClick={() => onSelectDriver(driver)}
                        // Il 'gap' distanzia automaticamente tutti gli elementi figli (bandiera e testo) di 10px
                        style={{
                          display: "inline-flex",
                          alignItems: "center",
                          gap: "10px",
                        }}
                      >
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
                        <strong>
                          {driver.name} {driver.surname}
                        </strong>
                      </span>
                    </td>
                    <td>
                      {/* Sostituito il testo grezzo con il componente interattivo TeamBadge */}
                      <span
                        className="table-link"
                        onClick={() => onSelectTeam(team)}
                        style={{ display: "inline-flex", alignItems: "center" }}
                      >
                        <TeamBadge teamKey={teamKeyForBadge} />
                      </span>
                    </td>
                    <td>{statusText}</td>
                    <td>
                      <strong
                        style={{ color: row.points > 0 ? "#e10600" : "#fff" }}
                      >
                        +{row.points}
                      </strong>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
