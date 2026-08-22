import { stages } from "../data/stages";

function StageSelector({
  value,
  onChange,
  language = "en"
}) {
  return (
    <div className="form-group">

      <label>
        🌱{" "}
        {language === "hi"
          ? "वर्तमान अवस्था"
          : language === "mr"
          ? "सध्याची अवस्था"
          : "Current Stage"}
      </label>

      <select
        value={value}
        onChange={(e) => {
          onChange(e.target.value);
        }}
      >

        <option value="">
          {language === "hi"
            ? "फसल की अवस्था चुनें"
            : language === "mr"
            ? "पिकाची अवस्था निवडा"
            : "Select crop stage"}
        </option>

        {stages.map((stage) => (
          <option
            key={stage.id}
            value={stage.id}
          >
            {stage.icon}{" "}
            {stage.name[language] ||
              stage.name.en}
          </option>
        ))}

      </select>

    </div>
  );
}

export default StageSelector;