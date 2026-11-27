
import { useEffect, useState } from "react";
import { Link2, RefreshCw } from "lucide-react";

import Navbar from "../components/Navbar";
import UrlForm from "../components/UrlForm";
import UrlCard from "../components/UrlCard";
import AnalyticsCard from "../components/AnalyticsCard";

import { getAllUrls } from "../services/api";

function Home() {
  const [urls, setUrls] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchUrls = async () => {
    try {
      setError("");
      const data = await getAllUrls();
      setUrls(data);
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to load your URLs. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUrls();
  }, []);

  const handleUrlCreated = (newUrl) => {
    setUrls((previousUrls) => [newUrl, ...previousUrls]);
  };

  const handleDelete = (shortCode) => {
    setUrls((previousUrls) =>
      previousUrls.filter((url) => url.shortCode !== shortCode)
    );
  };

  return (
    <div className="app-container">
      <Navbar />

      <main className="main-content">
        <section className="hero-section">
          <span className="hero-badge">
            <Link2 size={15} />
            SIMPLE. FAST. SMART.
          </span>

          <h1>
            Shorten links.
            <span> Share smarter.</span>
          </h1>

          <p>
            Turn long URLs into short, shareable links.
            Manage your links and track their performance
            with LinkLite.
          </p>
        </section>

        <UrlForm onUrlCreated={handleUrlCreated} />

        <section className="dashboard-section">
          <div className="section-title-row">
            <div>
              <h2>Your dashboard</h2>
              <p>Overview of your shortened links</p>
            </div>

            <button
              className="refresh-button"
              onClick={fetchUrls}
              disabled={loading}
            >
              <RefreshCw size={17} />
              Refresh
            </button>
          </div>

          <AnalyticsCard urls={urls} />

          <div className="url-list-section">
            <div className="section-title-row">
              <div>
                <h2>Your recent links</h2>
                <p>Manage your shortened URLs</p>
              </div>

              <span className="url-count">
                {urls.length} URLs
              </span>
            </div>

            {loading ? (
              <div className="loading-state">
                Loading your links...
              </div>
            ) : error ? (
              <div className="error-state">
                <p>{error}</p>
                <button onClick={fetchUrls}>
                  Try again
                </button>
              </div>
            ) : urls.length === 0 ? (
              <div className="empty-state">
                <Link2 size={35} />
                <h3>No links yet</h3>
                <p>
                  Create your first shortened URL above.
                </p>
              </div>
            ) : (
              <div className="url-list">
                {urls.map((url) => (
                  <UrlCard
                    key={url.shortCode}
                    url={url}
                    onDelete={handleDelete}
                  />
                ))}
              </div>
            )}
          </div>
        </section>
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

export default Home;
