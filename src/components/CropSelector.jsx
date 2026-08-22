import { crops } from "../data/crops";

function CropSelector({
  value,
  onChange,
  language = "en"
}) {
  return (
    <div className="form-group">

      <label>
        🌾{" "}
        {language === "hi"
          ? "फसल"
          : language === "mr"
          ? "पीक"
          : "Crop"}
      </label>

      <select
        value={value}
        onChange={(e) => {
          onChange(e.target.value);
        }}
      >

        <option value="">
          {language === "hi"
            ? "फसल चुनें"
            : language === "mr"
            ? "पीक निवडा"
            : "Select crop"}
        </option>

        {crops.map((crop) => (
          <option
            key={crop.id}
            value={crop.id}
          >
            {crop.icon}{" "}
            {crop.name[language] ||
              crop.name.en}
          </option>
        ))}

      </select>

    </div>
  );
}

export default CropSelector;