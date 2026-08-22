import { useState } from "react";

import Header from "./components/Header";
import CropSelector from "./components/CropSelector";
import StageSelector from "./components/StageSelector";
import RegionSelector from "./components/RegionSelector";
import QuestionSelector from "./components/QuestionSelector";
import ImageUpload from "./components/ImageUpload";
import LanguageSelector from "./components/LanguageSelector";
import AdviceCard from "./components/AdviceCard";
import HistoryPanel from "./components/HistoryPanel";

import { getAdvisory } from "./services/advisoryEngine";

function App() {
  // =====================================================
  // FORM STATE
  // =====================================================

  const [crop, setCrop] = useState("");
  const [stage, setStage] = useState("");
  const [state, setState] = useState("");
  const [district, setDistrict] = useState("");
  const [question, setQuestion] = useState("");
  const [language, setLanguage] = useState("en");

  // =====================================================
  // APPLICATION STATE
  // =====================================================

  const [image, setImage] = useState(null);
  const [advice, setAdvice] = useState(null);
  const [loading, setLoading] = useState(false);

  // =====================================================
  // GET AGRICULTURAL ADVICE
  // =====================================================

  const handleGetAdvice = () => {
    // ---------------------------------------------------
    // VALIDATION
    // ---------------------------------------------------

    if (!crop || !stage || !state || !question) {
      alert(
        "Please select crop, stage, state and question."
      );

      return;
    }

    // ---------------------------------------------------
    // CLEAR PREVIOUS ADVICE
    // ---------------------------------------------------

    setAdvice(null);

    setLoading(true);

    // ---------------------------------------------------
    // LOG REQUEST
    // ---------------------------------------------------

    console.log("======================================");
    console.log("🌱 AGRISENSE ADVISORY REQUEST");
    console.log("======================================");

    console.log("Crop:", crop);
    console.log("Stage:", stage);
    console.log("State:", state);
    console.log("District:", district);
    console.log("Question:", question);
    console.log("Language:", language);

    console.log("======================================");

    // ---------------------------------------------------
    // GENERATE ADVISORY
    // ---------------------------------------------------

    setTimeout(() => {
      try {
        const result = getAdvisory({
          crop,
          stage,
          state,
          district,
          question,
          language
        });

        // ------------------------------------------------
        // LOG SUCCESSFUL RESULT
        // ------------------------------------------------

        console.log("======================================");
        console.log("✅ ADVISORY GENERATED SUCCESSFULLY");
        console.log("======================================");

        console.log("Advisory Result:");
        console.log(result);

        console.log("======================================");

        // ------------------------------------------------
        // SHOW ADVICE
        // ------------------------------------------------

        setAdvice(result);

      } catch (error) {
        // ------------------------------------------------
        // LOG REAL ERROR
        // ------------------------------------------------

        console.error("======================================");
        console.error("❌ ADVISORY GENERATION ERROR");
        console.error("======================================");

        console.error("Error:", error);
        console.error("Message:", error?.message);
        console.error("Stack:", error?.stack);

        console.error("======================================");

        // ------------------------------------------------
        // SHOW ACTUAL ERROR TO USER
        // ------------------------------------------------

        alert(
          `Unable to generate advisory.\n\n${
            error?.message ||
            "Unknown advisory engine error."
          }`
        );

      } finally {
        setLoading(false);
      }
    }, 400);
  };

  // =====================================================
  // RESET FORM
  // =====================================================

  const handleReset = () => {
    setCrop("");
    setStage("");
    setState("");
    setDistrict("");
    setQuestion("");
    setLanguage("en");

    setImage(null);
    setAdvice(null);

    console.log("🌱 Advisory form reset.");
  };

  // =====================================================
  // UI
  // =====================================================

  return (
    <div className="app">

      {/* =================================================
          HEADER
      ================================================= */}

      <Header />


      <main className="main-container">

        {/* =================================================
            HERO SECTION
        ================================================= */}

        <section className="hero-section">

          <div>

            <span className="hero-badge">
              🌱 SMART FARMING
            </span>


            <h1>
              AI-Powered
              <span> Agricultural Advisory</span>
            </h1>


            <p>
              Get simple, practical crop advice based on
              your crop, growth stage, region and farming
              problem.
            </p>

          </div>

        </section>


        {/* =================================================
            ADVISORY SECTION
        ================================================= */}

        <section
          id="advisory"
          className="advisory-layout"
        >

          {/* =================================================
              FORM CARD
          ================================================= */}

          <div className="form-card">

            {/* =================================================
                CARD HEADING
            ================================================= */}

            <div className="card-heading">

              <div>

                <h2>
                  Get Agricultural Advice
                </h2>

                <p>
                  Provide your crop information below.
                </p>

              </div>


              <div className="step-indicator">
                1
              </div>

            </div>


            {/* =================================================
                FORM
            ================================================= */}

            <div className="form-grid">

              {/* =================================================
                  CROP
              ================================================= */}

              <CropSelector
                value={crop}
                onChange={setCrop}
                language={language}
              />


              {/* =================================================
                  CURRENT STAGE
              ================================================= */}

              <StageSelector
                value={stage}
                onChange={setStage}
                language={language}
              />


              {/* =================================================
                  REGION
              ================================================= */}

              <RegionSelector
                state={state}
                district={district}
                onStateChange={setState}
                onDistrictChange={setDistrict}
                language={language}
              />


              {/* =================================================
                  QUESTION
              ================================================= */}

              <QuestionSelector
                value={question}
                onChange={setQuestion}
                language={language}
              />


              {/* =================================================
                  LANGUAGE
              ================================================= */}

              <LanguageSelector
                value={language}
                onChange={setLanguage}
              />

            </div>


            {/* =================================================
                IMAGE UPLOAD
            ================================================= */}

            <ImageUpload
              image={image}
              onChange={setImage}
            />


            {/* =================================================
                ACTION BUTTONS
            ================================================= */}

            <div className="form-actions">

              {/* RESET */}

              <button
                type="button"
                className="secondary-button"
                onClick={handleReset}
                disabled={loading}
              >
                Reset
              </button>


              {/* GET ADVICE */}

              <button
                type="button"
                className="primary-button"
                onClick={handleGetAdvice}
                disabled={loading}
              >

                {loading
                  ? "Generating..."
                  : "🌱 Get Advice"}

              </button>

            </div>

          </div>


          {/* =================================================
              ADVICE COLUMN
          ================================================= */}

          <div className="advice-column">

            {advice ? (

              <AdviceCard
                advice={advice}
                image={image}
              />

            ) : (

              <div className="empty-advice">

                {/* =================================================
                    EMPTY ICON
                ================================================= */}

                <div className="empty-icon">
                  🌾
                </div>


                {/* =================================================
                    EMPTY TITLE
                ================================================= */}

                <h2>
                  Your Advisory Will Appear Here
                </h2>


                {/* =================================================
                    EMPTY DESCRIPTION
                ================================================= */}

                <p>
                  Select your crop, stage, region and
                  question, then click{" "}
                  <strong>
                    Get Advice
                  </strong>.
                </p>


                {/* =================================================
                    FEATURES
                ================================================= */}

                <div className="empty-features">

                  <div>
                    ✓ Stage-specific advice
                  </div>

                  <div>
                    ✓ Region-aware rules
                  </div>

                  <div>
                    ✓ Farmer-friendly language
                  </div>

                  <div>
                    ✓ No external API required
                  </div>

                </div>

              </div>

            )}

          </div>

        </section>


        {/* =================================================
            HISTORY
        ================================================= */}

        <HistoryPanel />

      </main>

    </div>
  );
}

export default App;