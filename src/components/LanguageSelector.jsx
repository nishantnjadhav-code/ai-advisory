function LanguageSelector({ value, onChange }) {
  return (
    <div className="form-group">
      <label>
        🌐 Language
      </label>

      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
      >
        <option value="en">
          🇬🇧 English
        </option>

        <option value="hi">
          🇮🇳 हिंदी
        </option>

        <option value="mr">
          🇮🇳 मराठी
        </option>
      </select>
    </div>
  );
}

export default LanguageSelector;