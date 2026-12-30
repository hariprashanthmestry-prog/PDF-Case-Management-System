import { useState } from "react";
import { readFiles } from "../utils/fileStorage";
import "./download.css";

const generateCaptcha = (e) => String(Math.floor(1000 + Math.random() * 9000));

const formatFileSize = (size) => {
  if (size < 1024) return `${size} B`;
  if (size < 1024 * 1024) return `${(size / 1024).toFixed(1)} KB`;
  return `${(size / (1024 * 1024)).toFixed(1)} MB`;
};

export const Download = () => {
  const [captcha, setCaptcha] = useState(generateCaptcha);
  const [captchaInput, setCaptchaInput] = useState("");
  const [fileType, setFileType] = useState("");
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [matchingFiles, setMatchingFiles] = useState([]);
  const [message, setMessage] = useState("");

  const handleSubmit = async (event) => {
    event.preventDefault();
    setMatchingFiles([]);
    if (captchaInput !== captcha) {
      setMessage("The CAPTCHA does not match. Please try again.");
      return;
    }
    if (fromDate && toDate && fromDate > toDate) {
      setMessage("The start date must be on or before the end date.");
      return;
    }

    try {
      const files = await readFiles();
      const filteredFiles = files.filter((file) => {
        const uploadDate = file.uploadedAt.slice(0, 10);
        return (
          file.type === fileType &&
          (!fromDate || uploadDate >= fromDate) &&
          (!toDate || uploadDate <= toDate)
        );
      });
      setMatchingFiles(filteredFiles);
      setMessage(
        filteredFiles.length
          ? `${filteredFiles.length} matching file(s) found.`
          : "No files match the selected type and date range.",
      );
      setCaptcha(generateCaptcha());
      setCaptchaInput("");
    } catch (error) {
      console.error("Unable to read saved files:", error);
      setMessage("Saved files could not be read. Please try again.");
    }
  };

  const handleDownload = (file) => {
    const url = URL.createObjectURL(file.blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = file.name;
    document.body.append(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  return (
    <>
      <div className="header">
        <p>Download Files</p>
      </div>
      <form className="containers" onSubmit={handleSubmit}>
        <div className="taxex-colom">
          <label htmlFor="download-type">File type</label>
          <select
            id="download-type"
            value={fileType}
            onChange={(event) => setFileType(event.target.value)}
            required
          >
            <option value="">Select a type</option>
            <option value="IDT">IDT</option>
            <option value="IT">IT</option>
          </select>
        </div>
        <div className="fromdate">
          <label htmlFor="from-date">Uploaded from</label>
          <input
            id="from-date"
            type="date"
            value={fromDate}
            onChange={(event) => setFromDate(event.target.value)}
          />
        </div>
        <div className="todate">
          <label htmlFor="to-date">Uploaded to</label>
          <input
            id="to-date"
            type="date"
            value={toDate}
            onChange={(event) => setToDate(event.target.value)}
          />
        </div>
        <div className="tosubmitcaptha">
          <label htmlFor="captcha-input">CAPTCHA</label>
          <div className="captcha-display">
            <output
              id="captcha"
              className="captcha-code"
              aria-label="CAPTCHA code"
              onCopy={(event) => event.preventDefault()}
              onSelect={(event) => event.preventDefault()}
              onContextMenu={(event) => event.preventDefault()}
            >
              {captcha}
            </output>
            <button
              type="button"
              onClick={() => {
                setCaptcha(generateCaptcha());
                setCaptchaInput("");
              }}
              aria-label="Refresh CAPTCHA"
            >
              <i className="bi bi-arrow-clockwise" aria-hidden="true" />
            </button>
          </div>
          <input
            id="captcha-input"
            type="text"
            inputMode="numeric"
            autoComplete="off"
            value={captchaInput}
            onChange={(event) => setCaptchaInput(event.target.value)}
            required
          />
        </div>
        <div className="submit">
          <button type="submit">Find Files</button>
        </div>
        <p className="download-message" role="status">
          {message}
        </p>
        {matchingFiles.length > 0 && (
          <div className="download-results">
            <h2>Matching files</h2>
            {matchingFiles.map((file) => (
              <div className="download-result" key={file.id}>
                <span>
                  {file.name} ({file.type}, {formatFileSize(file.size)})
                </span>
                <button type="button" onClick={() => handleDownload(file)}>
                  Download
                </button>
              </div>
            ))}
          </div>
        )}
      </form>
      <p className="download-note">
        Files are available only in the browser where they were saved.
      </p>
    </>
  );
};
