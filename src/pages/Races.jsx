import React, { useState, useEffect } from "react";

// 1. Aggiungiamo onSelectDriver tra i parametri ricevuti dal componente
export default function Races({
  season,
  onSelectRace,
  onSelectCircuit,
  onSelectDriver,
}) {
  const [racesList, setRacesList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);
    setError(null);

    fetch(`https://f1api.dev/api/${season}`)
      .then((res) => {
        if (!res.ok)
          throw new Error("Impossibile caricare il calendario delle gare.");
        return res.json();
      })
      .then((data) => {
        setRacesList(data.races || []);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, [season]);

  if (loading)
    return <div className="loader">Caricamento calendario gare...</div>;
  if (error) return <div className="error-message">{error}</div>;

  return (
    <div className="table-container">
      <h2 style={{ textTransform: "uppercase" }}>Calendario Gare {season}</h2>
      <p style={{ color: "#888", fontSize: "0.9rem", marginBottom: "1rem" }}>
        💡 Clicca sul Gran Premio per l'ordine d'arrivo, sul Circuito o sul
        Vincitore per le schede di dettaglio.
      </p>
      <table>
        <thead>
          <tr>
            <th>Round</th>
            <th>Gran Premio</th>
            <th>Circuito</th>
            <th>Data Gara</th>
            <th>Vincitore</th>
          </tr>
        </thead>
        <tbody>
          {racesList.length === 0 ? (
            <tr>
              <td
                colSpan="5"
                style={{ textAlign: "center", color: "#aaa", padding: "2rem" }}
              >
                Nessuna gara in programma o dati non disponibili per la stagione{" "}
                {season}.
              </td>
            </tr>
          ) : (
            racesList.map((race) => {
              const circuitInfo = race.circuit || null;
              const rawDate = race.schedule?.race?.date || race.date;
              const raceDate = rawDate
                ? new Date(rawDate).toLocaleDateString("it-IT")
                : "--";
              const winner = race.winner;

              return (
                <tr key={race.round || race.raceId}>
                  <td>
                    <strong>{race.round}</strong>
                  </td>
                  <td>
                    <span
                      className="table-link"
                      onClick={() => onSelectRace(race.round)}
                      style={{ fontWeight: "bold" }}
                    >
                      {race.raceName || race.raceId?.replace(/_/g, " ")}
                    </span>
                  </td>
                  <td>
                    {circuitInfo ? (
                      <span
                        className="table-link"
                        onClick={() =>
                          onSelectCircuit && onSelectCircuit(circuitInfo)
                        }
                        style={{ cursor: "pointer" }}
                      >
                        <strong>{circuitInfo.circuitName}</strong>{" "}
                        <small style={{ color: "#888" }}>
                          ({circuitInfo.city})
                        </small>
                      </span>
                    ) : (
                      <span style={{ color: "#888" }}>--</span>
                    )}
                  </td>
                  <td>{raceDate}</td>
                  <td>
                    {winner ? (
                      // 2. Trasformiamo il vincitore in un link interattivo protetto
                      <span
                        className="table-link"
                        onClick={() => onSelectDriver && onSelectDriver(winner)}
                        style={{
                          color: "#e10600",
                          fontWeight: "600",
                          cursor: "pointer",
                        }}
                      >
                        🥇{" "}
                        {winner.shortName ||
                          `${winner.name[0]}. ${winner.surname}`}
                      </span>
                    ) : (
                      <span style={{ color: "#666", fontSize: "0.85rem" }}>
                        Non disponibile
                      </span>
                    )}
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
