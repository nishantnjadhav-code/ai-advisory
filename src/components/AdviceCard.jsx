import { useEffect } from "react";

function AdviceCard({ advice, image }) {

  // ============================================================
  // SAFETY
  // ============================================================

  if (!advice) {
    return null;
  }


  // ============================================================
  // GET SECTIONS
  // Supports:
  // 1. advice.sections
  // 2. old direct advice fields
  // ============================================================

  const sections = advice.sections || {};


  const whatToDo = Array.isArray(sections.whatToDo)
    ? sections.whatToDo
    : Array.isArray(advice.advice)
      ? advice.advice
      : [];


  const monitor = Array.isArray(sections.monitor)
    ? sections.monitor
    : Array.isArray(advice.monitor)
      ? advice.monitor
      : [];


  const fertilizer = Array.isArray(sections.fertilizer)
    ? sections.fertilizer
    : Array.isArray(advice.fertilizer)
      ? advice.fertilizer
      : [];


  const irrigation = Array.isArray(sections.irrigation)
    ? sections.irrigation
    : Array.isArray(advice.irrigation)
      ? advice.irrigation
      : [];


  const pestCare = Array.isArray(sections.pestCare)
    ? sections.pestCare
    : Array.isArray(advice.pestCare)
      ? advice.pestCare
      : [];


  const soilCare = Array.isArray(sections.soilCare)
    ? sections.soilCare
    : Array.isArray(advice.soilCare)
      ? advice.soilCare
      : [];


  const weatherCare = Array.isArray(sections.weatherCare)
    ? sections.weatherCare
    : Array.isArray(advice.weatherCare)
      ? advice.weatherCare
      : [];


  const whenToDo =
    sections.whenToDo ||
    advice.timing ||
    "";


  const caution =
    sections.caution ||
    advice.caution ||
    "";


  // ============================================================
  // REGION
  // ============================================================

  let regionName = "—";


  if (typeof advice.region === "string") {

    regionName = advice.region;

  } else if (advice.region?.displayName) {

    regionName = advice.region.displayName;

  } else if (advice.region?.districtName) {

    regionName = advice.region.districtName;

  } else if (advice.district || advice.state) {

    regionName =
      `${advice.district || ""}${
        advice.district && advice.state
          ? ", "
          : ""
      }${advice.state || ""}`;

  }


  // ============================================================
  // SAVE HISTORY
  // ============================================================

  useEffect(() => {

    if (!advice) {
      return;
    }


    try {

      const history = JSON.parse(
        localStorage.getItem(
          "agrisense_history"
        ) || "[]"
      );


      const sections =
        advice.sections || {};


      const historyItem = {

        id: Date.now(),

        date:
          new Date().toLocaleString(),

        crop:
          advice.crop || "",

        stage:
          advice.stage || "",

        region:
          typeof advice.region === "string"
            ? advice.region
            : advice.region?.displayName ||
              advice.region?.districtName ||
              `${advice.district || ""}${
                advice.district && advice.state
                  ? ", "
                  : ""
              }${advice.state || ""}`,

        question:
          advice.question || "",

        advice:
          Array.isArray(sections.whatToDo)
            ? sections.whatToDo
            : Array.isArray(advice.advice)
              ? advice.advice
              : [],

        timing:
          sections.whenToDo ||
          advice.timing ||
          "",

        monitor:
          Array.isArray(sections.monitor)
            ? sections.monitor
            : Array.isArray(advice.monitor)
              ? advice.monitor
              : [],

        fertilizer:
          Array.isArray(sections.fertilizer)
            ? sections.fertilizer
            : Array.isArray(advice.fertilizer)
              ? advice.fertilizer
              : [],

        irrigation:
          Array.isArray(sections.irrigation)
            ? sections.irrigation
            : Array.isArray(advice.irrigation)
              ? advice.irrigation
              : [],

        pestCare:
          Array.isArray(sections.pestCare)
            ? sections.pestCare
            : Array.isArray(advice.pestCare)
              ? advice.pestCare
              : [],

        soilCare:
          Array.isArray(sections.soilCare)
            ? sections.soilCare
            : Array.isArray(advice.soilCare)
              ? advice.soilCare
              : [],

        weatherCare:
          Array.isArray(sections.weatherCare)
            ? sections.weatherCare
            : Array.isArray(advice.weatherCare)
              ? advice.weatherCare
              : [],

        caution:
          sections.caution ||
          advice.caution ||
          "",

        language:
          advice.language || "en",

        source:
          advice.source ||
          advice.ruleLevel ||
          "AgriSense advisory rule",

        matchScore:
          advice.matchScore ?? 0

      };


      // ========================================================
      // DUPLICATE CHECK
      // ========================================================

      const alreadyExists =
        history.some(
          (item) =>
            item.crop === historyItem.crop &&
            item.stage === historyItem.stage &&
            item.region === historyItem.region &&
            item.question === historyItem.question
        );


      if (!alreadyExists) {

        const updatedHistory = [
          historyItem,
          ...history
        ].slice(0, 20);


        localStorage.setItem(
          "agrisense_history",
          JSON.stringify(
            updatedHistory
          )
        );


        window.dispatchEvent(
          new Event(
            "agrisense-history-updated"
          )
        );

      }

    } catch (error) {

      console.error(
        "History Save Error:",
        error
      );

    }

  }, [advice]);


  // ============================================================
  // SAFE IMAGE
  // ============================================================

  const imageSource =
    typeof image === "string"
      ? image
      : image?.preview;


  // ============================================================
  // RENDER
  // ============================================================

  return (

    <div className="advice-card">


      {/* ======================================================
          HEADER
      ====================================================== */}

      <div className="advice-top">

        <div>

          <span className="advice-badge">
            💡 AgriSense Advice
          </span>

          <h2>
            Your Crop Advisory
          </h2>

        </div>


        <div className="match-score">

          <span>
            Rule Match
          </span>

          <strong>
            {advice.matchScore ?? 0}%
          </strong>

        </div>

      </div>


      {/* ======================================================
          CONTEXT
      ====================================================== */}

      <div className="context-grid">


        <div>

          <span>
            🌾 Crop
          </span>

          <strong>
            {advice.crop || "—"}
          </strong>

        </div>


        <div>

          <span>
            🌱 Stage
          </span>

          <strong>
            {advice.stage || "—"}
          </strong>

        </div>


        <div>

          <span>
            📍 Region
          </span>

          <strong>
            {regionName}
          </strong>

        </div>


      </div>


      {/* ======================================================
          IMAGE
      ====================================================== */}

      {imageSource && (

        <div className="context-image">

          <img
            src={imageSource}
            alt="Crop context"
          />

          <span>
            📷 Image added as additional context
          </span>

        </div>

      )}


      {/* ======================================================
          FARMER QUESTION
      ====================================================== */}

      <div className="question-box">

        <span>
          Farmer's Question
        </span>

        <p>
          {advice.question || "—"}
        </p>

      </div>


      {/* ======================================================
          1. WHAT TO DO
      ====================================================== */}

      <div className="advice-section">

        <h3>
          1. What to do
        </h3>


        {whatToDo.length > 0 ? (

          <ul>

            {whatToDo.map(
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
            for the selected stage and field
            condition.
          </p>

        )}

      </div>


      {/* ======================================================
          2. WHEN TO DO
      ====================================================== */}

      <div className="advice-section">

        <h3>
          2. When to do it
        </h3>

        <p>

          {whenToDo ||

            "Follow the crop stage and field condition when planning the operation."}

        </p>

      </div>


      {/* ======================================================
          3. WHAT TO MONITOR
      ====================================================== */}

      <div className="advice-section">

        <h3>
          3. What to monitor
        </h3>


        {monitor.length > 0 ? (

          <ul>

            {monitor.map(
              (item, index) => (

                <li key={index}>
                  {item}
                </li>

              )
            )}

          </ul>

        ) : (

          <p>
            Monitor crop growth, soil moisture,
            nutrient symptoms, pests, diseases
            and weather-related stress.
          </p>

        )}

      </div>


      {/* ======================================================
          4. FERTILIZER
      ====================================================== */}

      {fertilizer.length > 0 && (

        <div className="advice-section">

          <h3>
            4. Fertilizer management
          </h3>


          <ul>

            {fertilizer.map(
              (item, index) => (

                <li key={index}>
                  {item}
                </li>

              )
            )}

          </ul>

        </div>

      )}


      {/* ======================================================
          5. IRRIGATION
      ====================================================== */}

      {irrigation.length > 0 && (

        <div className="advice-section">

          <h3>
            5. Irrigation
          </h3>


          <ul>

            {irrigation.map(
              (item, index) => (

                <li key={index}>
                  {item}
                </li>

              )
            )}

          </ul>

        </div>

      )}


      {/* ======================================================
          6. PEST CARE
      ====================================================== */}

      {pestCare.length > 0 && (

        <div className="advice-section">

          <h3>
            6. Pest care
          </h3>


          <ul>

            {pestCare.map(
              (item, index) => (

                <li key={index}>
                  {item}
                </li>

              )
            )}

          </ul>

        </div>

      )}


      {/* ======================================================
          7. SOIL CARE
      ====================================================== */}

      {soilCare.length > 0 && (

        <div className="advice-section">

          <h3>
            7. Soil care
          </h3>


          <ul>

            {soilCare.map(
              (item, index) => (

                <li key={index}>
                  {item}
                </li>

              )
            )}

          </ul>

        </div>

      )}


      {/* ======================================================
          8. WEATHER CARE
      ====================================================== */}

      {weatherCare.length > 0 && (

        <div className="advice-section">

          <h3>
            8. Weather care
          </h3>


          <ul>

            {weatherCare.map(
              (item, index) => (

                <li key={index}>
                  {item}
                </li>

              )
            )}

          </ul>

        </div>

      )}


      {/* ======================================================
          CAUTION
      ====================================================== */}

      {caution && (

        <div className="caution-section">

          <h3>
            ⚠️ Important Caution
          </h3>

          <p>
            {caution}
          </p>

        </div>

      )}


      {/* ======================================================
          SOURCE
      ====================================================== */}

      <div className="rule-source">

        <span>
          Advisory source
        </span>

        <strong>
          {advice.source ||
            advice.ruleLevel ||
            "AgriSense advisory rule"}
        </strong>

      </div>


    </div>

  );
}


export default AdviceCard;