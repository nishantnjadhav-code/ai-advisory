import { useRef } from "react";

function ImageUpload({ image, onChange }) {
  const inputRef = useRef(null);

  const handleFileChange = (event) => {
    const file = event.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      alert("Please select an image file.");
      return;
    }

    const reader = new FileReader();

    reader.onload = () => {
      onChange({
        name: file.name,
        type: file.type,
        preview: reader.result
      });
    };

    reader.readAsDataURL(file);
  };

  const removeImage = () => {
    onChange(null);

    if (inputRef.current) {
      inputRef.current.value = "";
    }
  };

  return (
    <div className="image-upload">
      <div className="upload-heading">
        <div>
          <label>📷 Crop Photo</label>

          <p>
            Optional — used as additional context only.
          </p>
        </div>

        <span>OPTIONAL</span>
      </div>

      {!image ? (
        <div
          className="upload-box"
          onClick={() => inputRef.current?.click()}
        >
          <div className="upload-icon">
            📷
          </div>

          <h3>Upload Crop Image</h3>

          <p>
            JPG, PNG or WEBP
          </p>

          <button
            type="button"
            className="upload-button"
          >
            Choose Image
          </button>

          <input
            ref={inputRef}
            type="file"
            accept="image/*"
            hidden
            onChange={handleFileChange}
          />
        </div>
      ) : (
        <div className="image-preview-container">
          <img
            src={image.preview}
            alt="Uploaded crop"
            className="image-preview"
          />

          <div className="image-info">
            <strong>{image.name}</strong>

            <button
              type="button"
              onClick={removeImage}
              className="remove-image"
            >
              Remove
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default ImageUpload;