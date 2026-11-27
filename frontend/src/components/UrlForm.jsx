
import { useState } from "react";
import { Link2, Sparkles, Loader2 } from "lucide-react";
import { shortenUrl } from "../services/api";

function UrlForm({ onUrlCreated }) {
  const [originalUrl, setOriginalUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");

    if (!originalUrl.trim()) {
      setError("Please enter a URL.");
      return;
    }

    try {
      setLoading(true);

      const result = await shortenUrl(originalUrl.trim());

      onUrlCreated(result);

      setOriginalUrl("");
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to shorten URL. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="url-form-section">
      <div className="section-heading">
        <div>
          <span className="section-tag">
            <Sparkles size={15} />
            QUICK AND EASY
          </span>

          <h2>Shorten your long URL</h2>

          <p>
            Paste your destination link below and create a
            shorter, shareable URL.
          </p>
        </div>
      </div>

      <form className="url-form" onSubmit={handleSubmit}>
        <div className="input-wrapper">
          <Link2 size={20} />

          <input
            type="url"
            placeholder="https://example.com/your-long-url"
            value={originalUrl}
            onChange={(e) => setOriginalUrl(e.target.value)}
            disabled={loading}
          />
        </div>

        <button type="submit" disabled={loading}>
          {loading ? (
            <>
              <Loader2 size={18} className="spin" />
              Shortening...
            </>
          ) : (
            <>
              <Sparkles size={18} />
              Shorten URL
            </>
          )}
        </button>
      </form>

      {error && (
        <p className="error-message">{error}</p>
      )}
    </section>
  );
}

export default UrlForm;
