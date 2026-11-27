
import { useEffect, useState } from "react";
import {
  Link2,
  MousePointerClick,
  TrendingUp,
  RefreshCw,
} from "lucide-react";

import Navbar from "../components/Navbar";
import AnalyticsCard from "../components/AnalyticsCard";
import { getAllUrls } from "../services/api";

function Analytics() {
  const [urls, setUrls] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchAnalytics = async () => {
    try {
      setError("");
      const data = await getAllUrls();
      setUrls(data);
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to load analytics."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAnalytics();
  }, []);

  const totalClicks = urls.reduce(
    (total, url) => total + (url.clicks || 0),
    0
  );

  const mostClickedUrl = [...urls].sort(
    (a, b) => (b.clicks || 0) - (a.clicks || 0)
  )[0];

  return (
    <div className="app-container">
      <Navbar />

      <main className="main-content analytics-page">
        <section className="page-heading">
          <span className="hero-badge">
            <TrendingUp size={15} />
            LINK PERFORMANCE
          </span>

          <h1>Analytics overview</h1>
          <p>
            Understand how your shortened links are performing.
          </p>
        </section>

        {loading ? (
          <div className="loading-state">
            Loading analytics...
          </div>
        ) : error ? (
          <div className="error-state">
            <p>{error}</p>
            <button onClick={fetchAnalytics}>
              Try again
            </button>
          </div>
        ) : (
          <>
            <div className="section-title-row">
              <div>
                <h2>Performance summary</h2>
                <p>Your overall link statistics</p>
              </div>

              <button
                className="refresh-button"
                onClick={fetchAnalytics}
              >
                <RefreshCw size={17} />
                Refresh
              </button>
            </div>

            <AnalyticsCard urls={urls} />

            <section className="performance-section">
              <h2>Link performance</h2>
              <p>Click activity for each shortened URL</p>

              {urls.length === 0 ? (
                <div className="empty-state">
                  <Link2 size={35} />
                  <h3>No analytics available</h3>
                  <p>Create a shortened URL to see its performance.</p>
                </div>
              ) : (
                <div className="performance-table-wrapper">
                  <table className="performance-table">
                    <thead>
                      <tr>
                        <th>Original URL</th>
                        <th>Short Code</th>
                        <th>Clicks</th>
                        <th>Created</th>
                      </tr>
                    </thead>

                    <tbody>
                      {urls.map((url) => (
                        <tr key={url.shortCode}>
                          <td
                            className="table-original-url"
                            title={url.originalUrl}
                          >
                            {url.originalUrl}
                          </td>
                          <td>{url.shortCode}</td>
                          <td>
                            <span className="click-count">
                              <MousePointerClick size={15} />
                              {url.clicks || 0}
                            </span>
                          </td>
                          <td>
                            {url.createdAt
                              ? new Date(url.createdAt).toLocaleDateString()
                              : "—"}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </section>

            {mostClickedUrl && (
              <section className="top-link-card">
                <div className="top-link-icon">
                  <TrendingUp size={23} />
                </div>

                <div>
                  <span>MOST CLICKED LINK</span>
                  <h3>{mostClickedUrl.shortCode}</h3>
                  <p title={mostClickedUrl.originalUrl}>
                    {mostClickedUrl.originalUrl}
                  </p>
                  <strong>
                    {mostClickedUrl.clicks || 0} clicks
                  </strong>
                </div>
              </section>
            )}
          </>
        )}
      </main>

      <footer className="footer">
        <p>
          © {new Date().getFullYear()} LinkLite.
          Built with React and Express.
        </p>
      </footer>
    </div>
  );
}

export default Analytics;
