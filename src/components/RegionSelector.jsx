import { regions } from "../data/regions";

function RegionSelector({
  state,
  district,
  onStateChange,
  onDistrictChange,
  language = "en"
}) {
  const selectedState = regions.find(
    (item) => item.id === state
  );

  const districts =
    selectedState?.districts || [];

  return (
    <div className="region-group">

      {/* =========================
          STATE
      ========================= */}

      <div className="form-group">

        <label>
          📍{" "}
          {language === "hi"
            ? "राज्य"
            : language === "mr"
            ? "राज्य"
            : "State"}
        </label>

        <select
          value={state}
          onChange={(e) => {
            const newState = e.target.value;

            onStateChange(newState);

            // Reset district whenever state changes
            onDistrictChange("");
          }}
        >

          <option value="">
            {language === "hi"
              ? "राज्य चुनें"
              : language === "mr"
              ? "राज्य निवडा"
              : "Select state"}
          </option>

          {regions.map((region) => (
            <option
              key={region.id}
              value={region.id}
            >
              {region.name[language] ||
                region.name.en}
            </option>
          ))}

        </select>

      </div>


      {/* =========================
          DISTRICT
      ========================= */}

      <div className="form-group">

        <label>
          📍{" "}
          {language === "hi"
            ? "जिला / क्षेत्र"
            : language === "mr"
            ? "जिल्हा / परिसर"
            : "District / Area"}
        </label>

        <select
          value={district}
          onChange={(e) =>
            onDistrictChange(
              e.target.value
            )
          }
          disabled={!state}
        >

          <option value="">
            {language === "hi"
              ? "जिला चुनें"
              : language === "mr"
              ? "जिल्हा निवडा"
              : "Select district"}
          </option>

          {districts.map((item) => (
            <option
              key={item.id}
              value={item.id}
            >
              {item.name[language] ||
                item.name.en}
            </option>
          ))}

        </select>

      </div>

    </div>
  );
}

export default RegionSelector;