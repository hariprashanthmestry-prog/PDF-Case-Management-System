import { useState } from "react";
import { saveFiles } from "../utils/fileStorage";
import "./upload.css";

export const Upload = () => {
  const [fileType, setFileType] = useState("");
  const [selectedFiles, setSelectedFiles] = useState([]);
  const [message, setMessage] = useState("");
  const [isSaving, setIsSaving] = useState(false);

  const handleTypeChange = (event) => {
    setFileType(event.target.value);
    setSelectedFiles([]);
    setMessage("");
  };

  const handleFileChange = (event) => {
    setSelectedFiles(Array.from(event.target.files || []));
    setMessage("");
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!fileType || selectedFiles.length === 0) {
      setMessage("Select a file type and at least one file.");
      return;
    }

    setIsSaving(true);
    try {
      await saveFiles(selectedFiles, fileType);
      setMessage(`${selectedFiles.length} file(s) saved in this browser.`);
      setSelectedFiles([]);
      event.target.reset();
      setFileType("");
    } catch (error) {
      console.error("Unable to save selected files:", error);
      setMessage("Files could not be saved in this browser. Please try again.");
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <>
      <div className="header">
        <p>Upload Files</p>
      </div>
      <div className="upload-container">
        <form className="upload-box" onSubmit={handleSubmit}>
          <label className="visually-hidden" htmlFor="file-type">
            File type
          </label>
          <select
            id="file-type"
            value={fileType}
            onChange={handleTypeChange}
            required
          >
            <option value="">Select File Type</option>
            <option value="IDT">IDT File</option>
            <option value="IT">IT File</option>
          </select>

          <div className="upload-icon" aria-hidden="true">📁</div>
          <h2>Upload Your Files</h2>
          <p>Choose one or multiple files from your device</p>
          <label htmlFor="file-upload" className="upload-btn">
            Choose Files
          </label>
          <input
            id="file-upload"
            key={fileType}
            type="file"
            multiple
            onChange={handleFileChange}
            disabled={!fileType}
          />

          {selectedFiles.length > 0 && (
            <div className="file-list">
              <h3>Selected files</h3>
              {selectedFiles.map((file, index) => (
                <p key={`${file.name}-${file.lastModified}-${index}`}>
                  {file.name}
                </p>
              ))}
            </div>
          )}

          <div className="submit">
            <button type="submit" disabled={isSaving}>
              {isSaving ? "Saving..." : "Save Files"}
            </button>
          </div>
          <p className="upload-message" role="status">{message}</p>
          <p className="upload-note">
            Files are saved in this browser only; this demo does not upload to a server.
          </p>
        </form>
      </div>
    </>
  );
};
