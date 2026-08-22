import { questions } from "../data/questions";

function QuestionSelector({
  value,
  onChange,
  language = "en"
}) {
  return (
    <div className="form-group full-width">

      <label>
        ❓{" "}
        {language === "hi"
          ? "किसान का सवाल / समस्या"
          : language === "mr"
          ? "शेतकऱ्याचा प्रश्न / समस्या"
          : "Farmer's Question / Problem"}
      </label>

      <select
        value={value}
        onChange={(e) =>
          onChange(e.target.value)
        }
      >

        <option value="">
          {language === "hi"
            ? "अपना सवाल चुनें"
            : language === "mr"
            ? "तुमचा प्रश्न निवडा"
            : "Select your question"}
        </option>

        {questions.map((question) => (
          <option
            key={question.id}
            value={question.id}
          >
            {question.name[language] ||
              question.name.en}
          </option>
        ))}

      </select>

    </div>
  );
}

export default QuestionSelector;