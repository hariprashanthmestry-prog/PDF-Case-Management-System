import { useEffect, useState } from "react";
import "./dashboard.css";
import { Outlet, Link } from "react-router-dom";
import { readFiles } from "../utils/fileStorage";

export const Dashboard = () => {
  const [files, setFiles] = useState([]);
  const [fileLoadError, setFileLoadError] = useState("");
  const [monthRange, setMonthRange] = useState(6);

  useEffect(() => {
    readFiles()
      .then(setFiles)
      .catch((error) => {
        console.error("Unable to load dashboard file statistics:", error);
        setFileLoadError("Saved file statistics are currently unavailable.");
      });
  }, []);

  const months = Array.from({ length: monthRange }, (_, index) => {
    const date = new Date();
    date.setDate(1);
    date.setMonth(date.getMonth() - monthRange + index + 1);
    const monthKey = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`;
    return {
      label: date.toLocaleString(undefined, { month: "short" }),
      count: files.filter((file) => file.uploadedAt.startsWith(monthKey)).length,
    };
  });
  const highestMonthlyCount = Math.max(...months.map(({ count }) => count), 1);

  return (
    <div className="dashboard">
      {/* Main Content */}
      <main className="main-content">
        <section className="welcome">
          <div>
            <span>OVERVIEW</span>
            <h2>Good morning, Hariprashanth!</h2>
            <p>Here's what's happening with your business today.</p>
          </div>

          <Link to="upload">
            <button className="primary-btn">+ Add New Files 📁</button>
          </Link>
        </section>

        {/* Statistics */}
        <section className="stats-grid">
          <div className="stat-card">
            <div className="stat-top">
              <span>Total Files</span>
              <div className="stat-icon blue">📁</div>
            </div>

            <h2>{files.length}</h2>
            <p className="positive">IDT &amp; IT files saved here</p>
          </div>

          <div className="stat-card">
            <div className="stat-top">
              <span>Indirect Tax Files</span>
              <div className="stat-icon green">IDT</div>
            </div>

            <h2>{files.filter((file) => file.type === "IDT").length}</h2>
            <p className="positive">IDT files</p>
          </div>

          <div className="stat-card">
            <div className="stat-top">
              <span>Direct Tax Files</span>
              <div className="stat-icon purple">IT</div>
            </div>

            <h2>{files.filter((file) => file.type === "IT").length}</h2>
            <p className="positive">IT files</p>
          </div>
        </section>

        {/* Content Grid */}
        <section className="content-grid">
          {/* Chart */}
          <div className="dashboard-card chart-card">
            <div className="card-header">
              <div>
                <h3>Uploaded Files Overview</h3>
                <p>Monthly performance Of Uploading</p>
              </div>

              <select
                aria-label="Chart date range"
                value={monthRange}
                onChange={(event) => setMonthRange(Number(event.target.value))}
              >
                <option value="6">Last 6 months</option>
                <option value="12">Last year</option>
              </select>
            </div>

            <div className="chart">
              <div className="chart-line">
                <span></span>
                <span></span>
                <span></span>
                <span></span>
                <span></span>
                <span></span>
                <span></span>
              </div>

              <div className="chart-bars" aria-label="Files saved per month">
                {months.map(({ label, count }) => (
                  <div
                    key={label}
                    title={`${label}: ${count} file(s)`}
                    style={{
                      height: `${count ? (count / highestMonthlyCount) * 100 : 0}%`,
                    }}
                  />
                ))}
              </div>
            </div>

            <div className="months">
              {months.map(({ label }) => <span key={label}>{label}</span>)}
            </div>
            {fileLoadError && <p role="alert">{fileLoadError}</p>}
          </div>
        </section>

        <Outlet />
      </main>
    </div>
  );
};
