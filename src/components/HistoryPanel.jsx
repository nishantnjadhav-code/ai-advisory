import { useEffect, useState } from "react";

function HistoryPanel() {
  const [history, setHistory] = useState([]);
  const [selectedAdvice, setSelectedAdvice] = useState(null);

  const loadHistory = () => {
    const saved = JSON.parse(
      localStorage.getItem("agrisense_history") || "[]"
    );

    setHistory(saved);
  };

  useEffect(() => {
    loadHistory();

    window.addEventListener(
      "agrisense-history-updated",
      loadHistory
    );

    return () => {
      window.removeEventListener(
        "agrisense-history-updated",
        loadHistory
      );
    };
  }, []);

  const clearHistory = () => {
    localStorage.removeItem("agrisense_history");
    setHistory([]);
    setSelectedAdvice(null);
  };

  const openAdvice = (item) => {
    setSelectedAdvice(item);
  };

  const closeAdvice = () => {
    setSelectedAdvice(null);
  };

  return (
    <>
      {/* =====================================================
          HISTORY SECTION
      ===================================================== */}

      <section
        id="history"
        className="history-section"
      >

        <div className="history-header">

          <div>

            <span className="section-label">
              ADVISORY HISTORY
            </span>

            <h2>
              Previous Advice
            </h2>

            <p>
              Your previous advisory requests are stored locally.
            </p>

          </div>

          {history.length > 0 && (
            <button
              className="clear-history"
              onClick={clearHistory}
            >
              Clear History
            </button>
          )}

        </div>


        {/* =====================================================
            EMPTY HISTORY
        ===================================================== */}

        {history.length === 0 ? (

          <div className="no-history">

            <span>
              📋
            </span>

            <p>
              No advisory history yet.
            </p>

          </div>

        ) : (

          <div className="history-list">

            {history.map((item) => (

              <button
                type="button"
                className="history-item"
                key={item.id}
                onClick={() => openAdvice(item)}
              >

                <div className="history-main">

                  <div className="history-title">
                    🌾 {item.crop}
                  </div>

                  <div className="history-meta">
                    🌱 {item.stage}
                    {" · "}
                    📍 {item.region}
                  </div>

                  <p>
                    {item.question}
                  </p>

                </div>

                <div className="history-date">
                  {item.date}
                </div>

              </button>

            ))}

          </div>

        )}

      </section>


      {/* =====================================================
          FULL ADVISORY POPUP
      ===================================================== */}

      {selectedAdvice && (

        <div
          className="history-modal-overlay"
          onClick={closeAdvice}
        >

          <div
            className="history-modal"
            onClick={(e) => e.stopPropagation()}
          >

            {/* =================================================
                MODAL HEADER
            ================================================= */}

            <div className="history-modal-header">

              <div>

                <span className="advice-badge">
                  💡 AgriSense Advice
                </span>

                <h2>
                  Your Crop Advisory
                </h2>

              </div>

              <button
                type="button"
                className="history-close-button"
                onClick={closeAdvice}
                aria-label="Close advisory"
              >
                ✕
              </button>

            </div>


            {/* =================================================
                MATCH SCORE
            ================================================= */}

            <div className="history-match-score">

              <span>
                Rule Match
              </span>

              <strong>
                {selectedAdvice.matchScore ?? 0}%
              </strong>

            </div>


            {/* =================================================
                CONTEXT
            ================================================= */}

            <div className="context-grid">

              <div>

                <span>
                  🌾 Crop
                </span>

                <strong>
                  {selectedAdvice.crop || "—"}
                </strong>

              </div>


              <div>

                <span>
                  🌱 Stage
                </span>

                <strong>
                  {selectedAdvice.stage || "—"}
                </strong>

              </div>


              <div>

                <span>
                  📍 Region
                </span>

                <strong>
                  {selectedAdvice.region || "—"}
                </strong>

              </div>

            </div>


            {/* =================================================
                QUESTION
            ================================================= */}

            <div className="question-box">

              <span>
                Farmer's Question
              </span>

              <p>
                {selectedAdvice.question || "—"}
              </p>

            </div>


            {/* =================================================
                WHAT TO DO
            ================================================= */}

            <div className="advice-section">

              <h3>
                1. What to do
              </h3>

              {Array.isArray(selectedAdvice.advice) &&
              selectedAdvice.advice.length > 0 ? (

                <ul>

                  {selectedAdvice.advice.map(
                    (item, index) => (

                      <li key={index}>
                        {item}
                      </li>

                    )
                  )}

                </ul>

              ) : (

                <p>
                  Follow crop-specific recommendations
                  for the selected stage.
                </p>

              )}

            </div>


            {/* =================================================
                WHEN TO DO
            ================================================= */}

            <div className="advice-section">

              <h3>
                2. When to do it
              </h3>

              <p>
                {selectedAdvice.timing ||
                  "Follow the selected crop stage and field condition."}
              </p>

            </div>


            {/* =================================================
                MONITOR
            ================================================= */}

            <div className="advice-section">

              <h3>
                3. What to monitor
              </h3>

              {Array.isArray(selectedAdvice.monitor) &&
              selectedAdvice.monitor.length > 0 ? (

                <ul>

                  {selectedAdvice.monitor.map(
                    (item, index) => (

                      <li key={index}>
                        {item}
                      </li>

                    )
                  )}

                </ul>

              ) : (

                <p>
                  Monitor crop growth, soil moisture
                  and unusual crop symptoms.
                </p>

              )}

            </div>


            {/* =================================================
                FERTILIZER
            ================================================= */}

            {Array.isArray(selectedAdvice.fertilizer) &&
            selectedAdvice.fertilizer.length > 0 && (

              <div className="advice-section">

                <h3>
                  4. Fertilizer management
                </h3>

                <ul>

                  {selectedAdvice.fertilizer.map(
                    (item, index) => (

                      <li key={index}>
                        {item}
                      </li>

                    )
                  )}

                </ul>

              </div>

            )}


            {/* =================================================
                IRRIGATION
            ================================================= */}

            {Array.isArray(selectedAdvice.irrigation) &&
            selectedAdvice.irrigation.length > 0 && (

              <div className="advice-section">

                <h3>
                  5. Irrigation
                </h3>

                <ul>

                  {selectedAdvice.irrigation.map(
                    (item, index) => (

                      <li key={index}>
                        {item}
                      </li>

                    )
                  )}

                </ul>

              </div>

            )}


            {/* =================================================
                PEST CARE
            ================================================= */}

            {Array.isArray(selectedAdvice.pestCare) &&
            selectedAdvice.pestCare.length > 0 && (

              <div className="advice-section">

                <h3>
                  6. Pest care
                </h3>

                <ul>

                  {selectedAdvice.pestCare.map(
                    (item, index) => (

                      <li key={index}>
                        {item}
                      </li>

                    )
                  )}

                </ul>

              </div>

            )}


            {/* =================================================
                SOIL CARE
            ================================================= */}

            {Array.isArray(selectedAdvice.soilCare) &&
            selectedAdvice.soilCare.length > 0 && (

              <div className="advice-section">

                <h3>
                  7. Soil care
                </h3>

                <ul>

                  {selectedAdvice.soilCare.map(
                    (item, index) => (

                      <li key={index}>
                        {item}
                      </li>

                    )
                  )}

                </ul>

              </div>

            )}


            {/* =================================================
                WEATHER CARE
            ================================================= */}

            {Array.isArray(selectedAdvice.weatherCare) &&
            selectedAdvice.weatherCare.length > 0 && (

              <div className="advice-section">

                <h3>
                  8. Weather care
                </h3>

                <ul>

                  {selectedAdvice.weatherCare.map(
                    (item, index) => (

                      <li key={index}>
                        {item}
                      </li>

                    )
                  )}

                </ul>

              </div>

            )}


            {/* =================================================
                CAUTION
            ================================================= */}

            {selectedAdvice.caution && (

              <div className="caution-section">

                <h3>
                  ⚠️ Important Caution
                </h3>

                <p>
                  {selectedAdvice.caution}
                </p>

              </div>

            )}


            {/* =================================================
                SOURCE
            ================================================= */}

            <div className="rule-source">

              <span>
                Advisory source
              </span>

              <strong>
                {selectedAdvice.source ||
                  "AgriSense advisory rule"}
              </strong>

            </div>


            {/* =================================================
                CLOSE BUTTON
            ================================================= */}

            <div className="history-modal-actions">

              <button
                type="button"
                className="secondary-button"
                onClick={closeAdvice}
              >
                Close
              </button>

            </div>

          </div>

        </div>

      )}

    </>
  );
}

export default HistoryPanel;