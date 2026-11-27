
import { useState } from "react";
import {
  Copy,
  Check,
  ExternalLink,
  Trash2,
  MousePointerClick,
  CalendarDays,
} from "lucide-react";
import { deleteUrl } from "../services/api";

function UrlCard({ url, onDelete }) {
  const [copied, setCopied] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const shortUrl =
    url.shortUrl ||
    `${window.location.origin.replace(":5173", ":5000")}/${url.shortCode}`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(shortUrl);
      setCopied(true);

      setTimeout(() => setCopied(false), 2000);
    } catch {
      alert("Unable to copy the link.");
    }
  };

  const handleDelete = async () => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this URL?"
    );

    if (!confirmDelete) return;

    try {
      setDeleting(true);
      await deleteUrl(url.shortCode);
      onDelete(url.shortCode);
    } catch (error) {
      alert(
        error.response?.data?.message ||
        "Unable to delete URL."
      );
    } finally {
      setDeleting(false);
    }
  };

  return (
    <article className="url-card">
      <div className="url-card-content">
        <div className="url-details">
          <span className="url-label">ORIGINAL URL</span>

          <p className="original-url" title={url.originalUrl}>
            {url.originalUrl}
          </p>

          <span className="url-label">SHORT URL</span>

          <a
            href={shortUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="short-url"
          >
            {shortUrl}
          </a>
        </div>

        <div className="url-card-actions">
          <button
            className="copy-button"
            onClick={handleCopy}
          >
            {copied ? <Check size={17} /> : <Copy size={17} />}
            {copied ? "Copied" : "Copy"}
          </button>

          <a
            href={shortUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="open-button"
            aria-label="Open short URL"
          >
            <ExternalLink size={17} />
          </a>

          <button
            className="delete-button"
            onClick={handleDelete}
            disabled={deleting}
            aria-label="Delete URL"
          >
            <Trash2 size={17} />
          </button>
        </div>
      </div>

      <div className="url-card-footer">
        <span>
          <MousePointerClick size={15} />
          {url.clicks || 0} clicks
        </span>

        <span>
          <CalendarDays size={15} />
          {url.createdAt
            ? new Date(url.createdAt).toLocaleDateString()
            : "Recently created"}
        </span>
      </div>
    </article>
  );
}

export default UrlCard;
