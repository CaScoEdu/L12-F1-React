import React from "react";

export default function CircuitDetails({ circuit }) {
  if (!circuit) return null;

  const displayName = circuit.circuitName || "Dettagli Circuito";

  return (
    <div>
      <h2
        className="modal-header-title"
        style={{ textTransform: "uppercase", margin: 0, color: "#fff" }}
      >
        {displayName}
      </h2>
      <div
        className="modal-subtitle"
        style={{
          color: "#e10600",
          fontWeight: "600",
          marginTop: "0.2rem",
          fontSize: "0.9rem",
        }}
      >
        Scheda Tecnica Tracciato ({circuit.country})
      </div>

      <ul
        className="modal-meta-list"
        style={{ listStyle: "none", padding: 0, marginTop: "1.5rem" }}
      >
        <li style={{ marginBottom: "0.5rem" }}>
          <strong>Città / Località:</strong> {circuit.city || "N/A"}
        </li>
        <li style={{ marginBottom: "0.5rem" }}>
          <strong>Lunghezza Tracciato:</strong> {circuit.circuitLength || "N/A"}
        </li>
        <li style={{ marginBottom: "0.5rem" }}>
          <strong>Numero di Curve:</strong> {circuit.corners || "N/A"}
        </li>
        <li style={{ marginBottom: "0.5rem" }}>
          <strong>Primo GP disputato:</strong>{" "}
          {circuit.firstParticipationYear || "N/A"}
        </li>
        <li style={{ marginBottom: "0.5rem" }}>
          <strong>Record sul Giro:</strong>{" "}
          <span style={{ color: "#e10600", fontWeight: "bold" }}>
            {circuit.lapRecord || "N/A"}
          </span>
        </li>
        {(circuit.fastestLapDriverId || circuit.fastestLapYear) && (
          <li
            style={{
              marginBottom: "0.5rem",
              fontSize: "0.9rem",
              color: "#aaa",
            }}
          >
            Detenuto da:{" "}
            <span style={{ textTransform: "capitalize" }}>
              {circuit.fastestLapDriverId?.replace(/_/g, " ")}
            </span>{" "}
            ({circuit.fastestLapYear})
          </li>
        )}
        {circuit.url && (
          <li style={{ marginTop: "1.5rem" }}>
            <a
              href={circuit.url}
              target="_blank"
              rel="noreferrer"
              style={{
                color: "#e10600",
                textDecoration: "none",
                fontWeight: "bold",
              }}
            >
              Wikipedia Circuito &rarr;
            </a>
          </li>
        )}
      </ul>
    </div>
  );
}
