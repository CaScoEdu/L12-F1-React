import React, { useState, useEffect } from "react";
import Header from "./components/Header";
import Races from "./pages/Races";
import RaceResults from "./pages/RaceResults";
import Standings from "./pages/Standings";
import TeamsStandings from "./pages/TeamsStandings";
import Modal from "./components/Modal";
import CircuitDetails from "./components/CircuitDetails";
import DriverDetails from "./components/DriverDetails";
import TeamDetails from "./components/TeamDetails";

export default function App() {
  const [seasons, setSeasons] = useState([]);
  const [season, setSeason] = useState("2026");
  const [currentView, setCurrentView] = useState("standings"); // Vista iniziale: Classifica Piloti
  const [selectedRound, setSelectedRound] = useState(null); // Round selezionato per i risultati gara

  // Stati per la gestione centralizzata dei Pop-up Modali
  const [activeDriver, setActiveDriver] = useState(null);
  const [activeTeam, setActiveTeam] = useState(null);
  const [activeCircuit, setActiveCircuit] = useState(null);

  // 2. Caricamento iniziale delle stagioni disponibili
  useEffect(() => {
    fetch("https://f1api.dev/api/seasons")
      .then((res) => {
        if (!res.ok) throw new Error("Errore nel caricamento delle stagioni");
        return res.json();
      })
      .then((data) => {
        const championships = data.championships || [];
        // Estraiamo solo gli anni (es: [2026, 2025, 2024, ...])
        const years = championships.map((c) => c.year);
        setSeasons(years);

        // Impostiamo di default l'anno più recente (il primo dell'array)
        if (years.length > 0) {
          setSeason(years[0].toString());
        }
      })
      .catch((err) => {
        console.error("Impossibile recuperare le stagioni, uso fallback:", err);
        // Fallback di sicurezza se l'API dovesse fallire
        setSeasons([2026, 2025, 2024, 2023, 2022, 2021]);
        setSeason("2026");
      });
  }, []);

  // Quando si cambia stagione, azzeriamo l'eventuale round selezionato nel calendario
  const handleSeasonChange = (e) => {
    setSeason(e.target.value);
    setSelectedRound(null);
  };

  // Se le stagioni stanno ancora caricando, mostriamo un caricamento minimale
  if (!season) {
    return <div className="loader">Inizializzazione applicazione F1...</div>;
  }

  return (
    <div className="app-container">
      {/* 1. INTESTAZIONE F1 GLOBALE */}
      <Header />

      {/* 2. LA TUA BARRA DI NAVIGAZIONE ATTUALE */}
      <header className="app-header">
        <nav className="nav-controls">
          <select
            value={season}
            onChange={(e) => {
              setSeason(e.target.value);
              setSelectedRound(null); // Azzera i risultati se cambi anno
            }}
            className="season-select"
          >
            {seasons.map((year) => (
              <option key={year} value={year}>
                {year}
              </option>
            ))}
          </select>

          {/* Navigazione Viste perfettamente allineata al tuo style.css */}
          <div className="nav-controls" style={{ marginBottom: "2rem" }}>
            <button
              className={`nav-btn ${currentView === "standings" ? "active" : ""}`}
              onClick={() => setCurrentView("standings")}
            >
              Classifica Piloti
            </button>

            <button
              className={`nav-btn ${currentView === "teams-standings" ? "active" : ""}`}
              onClick={() => setCurrentView("teams-standings")}
            >
              Classifica Costruttori
            </button>

            <button
              className={`nav-btn ${currentView === "races" ? "active" : ""}`}
              onClick={() => {
                setCurrentView("races");
                setSelectedRound(null);
              }}
            >
              Calendario & Risultati
            </button>
          </div>
        </nav>
      </header>

      {/* CONTENUTO PRINCIPALE DINAMICO */}
      <div className="app-content" style={{ marginTop: "2rem" }}>
        {/* 1. Vista Calendario / Risultati Gara */}
        {currentView === "races" &&
          (!selectedRound ? (
            <Races
              season={season}
              onSelectRace={setSelectedRound}
              onSelectCircuit={setActiveCircuit}
              onSelectDriver={setActiveDriver}
            />
          ) : (
            <RaceResults
              season={season}
              round={selectedRound}
              onBack={() => setSelectedRound(null)}
              onSelectDriver={setActiveDriver}
              onSelectTeam={setActiveTeam}
            />
          ))}

        {/* 2. Vista Classifica Piloti */}
        {currentView === "standings" && (
          <Standings
            season={season}
            onSelectDriver={setActiveDriver} // Passa l'intero oggetto alla funzione dello stato
            onSelectTeam={setActiveTeam} // Passa l'intero oggetto alla funzione dello stato
          />
        )}

        {/* 3. Vista Classifica Costruttori */}
        {currentView === "teams-standings" && (
          <TeamsStandings season={season} onSelectTeam={setActiveTeam} />
        )}
      </div>

      {/* ------------------------------------------------------------- */}
      {/* POP-UP MODALI (Si aprono on-demand se l'ID corrispondente è attivo) */}
      {/* ------------------------------------------------------------- */}

      {/* Modale Dettagli Pilota */}
      <Modal isOpen={!!activeDriver} onClose={() => setActiveDriver(null)}>
        <DriverDetails driver={activeDriver} />
      </Modal>

      {/* Modale Dettagli Scuderia */}
      <Modal isOpen={!!activeTeam} onClose={() => setActiveTeam(null)}>
        <TeamDetails team={activeTeam} />
      </Modal>

      {/* Modale Dettagli Circuito */}
      <Modal isOpen={!!activeCircuit} onClose={() => setActiveCircuit(null)}>
        <CircuitDetails circuit={activeCircuit} />
      </Modal>
    </div>
  );
}
